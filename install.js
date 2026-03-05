#!/usr/bin/env node
/**
 * Market Intelligence Digest — Cross-Platform Installer
 *
 * Checks dependencies, copies skill files, creates data directories,
 * and runs first-time onboarding if needed.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execSync } = require('child_process');
const readline = require('readline');

const HOME = os.homedir();
const SKILL_DIR = path.join(HOME, '.claude', 'skills', 'market-intel');
const DATA_DIR = path.join(HOME, '.claude', 'data', 'market-intel-digest');
const KB_DIR = path.join(DATA_DIR, 'knowledge-base');
const DIGESTS_DIR = path.join(DATA_DIR, 'digests');
const REPO_DIR = path.dirname(path.resolve(__filename));
const IS_WIN = process.platform === 'win32';

// ─── Utilities ──────────────────────────────────────────────

function log(msg) { console.log(`  ${msg}`); }
function ok(msg) { console.log(`  ✓ ${msg}`); }
function warn(msg) { console.log(`  ⚠ ${msg}`); }
function err(msg) { console.log(`  ✗ ${msg}`); }
function header(msg) { console.log(`\n── ${msg} ${'─'.repeat(Math.max(0, 56 - msg.length))}`); }

function commandExists(cmd) {
  try {
    const check = IS_WIN ? `where ${cmd}` : `which ${cmd}`;
    execSync(check, { stdio: 'pipe' });
    return true;
  } catch {
    // Also check common npm global paths
    const npmPaths = [
      path.join(HOME, '.npm-global', 'bin', cmd),
      path.join(HOME, 'node_modules', '.bin', cmd),
    ];
    return npmPaths.some(p => fs.existsSync(p));
  }
}

function mkdirSafe(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function copyIfMissing(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.copyFileSync(src, dest);
    return true;
  }
  return false;
}

function copyDirContents(srcDir, destDir) {
  mkdirSafe(destDir);
  for (const file of fs.readdirSync(srcDir)) {
    const srcPath = path.join(srcDir, file);
    const destPath = path.join(destDir, file);
    if (fs.statSync(srcPath).isDirectory()) {
      copyDirContents(srcPath, destPath);
    } else {
      copyIfMissing(srcPath, destPath);
    }
  }
}

// ─── Dependency Checks ─────────────────────────────────────

function checkDependencies() {
  const status = { firecrawl: false, exa: false, playwright: false, whisper: false };

  header('Checking dependencies');

  // Firecrawl CLI
  if (commandExists('firecrawl')) {
    ok('Firecrawl CLI found');
    status.firecrawl = true;
  } else {
    warn('Firecrawl CLI not found (optional but recommended)');
    log('  Install: npm install -g firecrawl-cli');
    log('  Then:    firecrawl login --browser');
  }

  // Exa MCP
  try {
    const claudeJsonPath = path.join(HOME, '.claude.json');
    if (fs.existsSync(claudeJsonPath)) {
      const claudeJson = JSON.parse(fs.readFileSync(claudeJsonPath, 'utf8'));
      const servers = claudeJson.mcpServers || {};
      const hasExa = Object.values(servers).some(s =>
        (s.url && s.url.includes('exa.ai')) || (s.command && s.command.includes('exa'))
      );
      if (hasExa) {
        ok('Exa MCP server configured');
        status.exa = true;
      } else {
        warn('Exa MCP not configured (optional but recommended)');
        log('  Add to ~/.claude.json under mcpServers:');
        log('  "exa": { "type": "http", "url": "https://mcp.exa.ai/mcp" }');
      }
    } else {
      warn('~/.claude.json not found — Exa MCP not configured');
    }
  } catch {
    warn('Could not read ~/.claude.json — Exa MCP status unknown');
  }

  // Playwright
  const pwDir = path.join(HOME, '.claude', 'tools', 'playwright');
  const pwModules = path.join(pwDir, 'node_modules', 'playwright');
  if (fs.existsSync(pwModules)) {
    ok('Playwright found (for PDF generation)');
    status.playwright = true;
  } else {
    warn('Playwright not found (needed for PDF output)');
    log('  Will attempt to install during setup...');
  }

  // Whisper (optional)
  if (commandExists('whisper-cli') || commandExists('whisper')) {
    ok('Whisper found (podcast transcription available)');
    status.whisper = true;
  } else {
    log('  Whisper not found (optional — show notes used by default)');
  }

  return status;
}

// ─── Install Playwright ─────────────────────────────────────

function installPlaywright() {
  const pwDir = path.join(HOME, '.claude', 'tools', 'playwright');
  const pwModules = path.join(pwDir, 'node_modules', 'playwright');

  if (fs.existsSync(pwModules)) return true;

  header('Installing Playwright (for PDF generation)');
  try {
    mkdirSafe(pwDir);
    const pkgPath = path.join(pwDir, 'package.json');
    if (!fs.existsSync(pkgPath)) {
      fs.writeFileSync(pkgPath, JSON.stringify({ name: 'playwright-tools', version: '1.0.0', private: true }, null, 2));
    }
    log('Installing playwright package...');
    execSync('npm install playwright', { cwd: pwDir, stdio: 'pipe' });
    log('Installing Chromium browser...');
    execSync('npx playwright install chromium', { cwd: pwDir, stdio: 'pipe' });
    ok('Playwright + Chromium installed');
    return true;
  } catch (e) {
    warn('Playwright installation failed. PDF generation will be unavailable.');
    log(`  Error: ${e.message}`);
    log('  Manual install: cd ~/.claude/tools/playwright && npm install playwright && npx playwright install chromium');
    return false;
  }
}

// ─── Copy Skill & Data Files ────────────────────────────────

function installSkill() {
  header('Installing skill files');

  // Create directories
  mkdirSafe(SKILL_DIR);
  mkdirSafe(DATA_DIR);
  mkdirSafe(KB_DIR);
  mkdirSafe(DIGESTS_DIR);

  // Copy SKILL.md
  const skillSrc = path.join(REPO_DIR, 'SKILL.md');
  const skillDest = path.join(SKILL_DIR, 'SKILL.md');
  if (fs.existsSync(skillSrc)) {
    fs.copyFileSync(skillSrc, skillDest);
    ok('SKILL.md installed to ~/.claude/skills/market-intel-digest/');
  } else {
    err('SKILL.md not found in repo. Make sure you cloned the full repository.');
    process.exit(1);
  }

  // Copy knowledge base (taxonomies, sources, query-banks)
  const kbSrc = path.join(REPO_DIR, 'knowledge-base');
  if (fs.existsSync(kbSrc)) {
    copyDirContents(kbSrc, KB_DIR);
    ok('Knowledge base files copied');
  }

  // Copy example profiles
  const profilesSrc = path.join(REPO_DIR, 'profiles');
  const profilesDest = path.join(KB_DIR, 'profiles');
  if (fs.existsSync(profilesSrc)) {
    copyDirContents(profilesSrc, profilesDest);
    ok('Example profiles copied');
  }

  // Copy HTML template
  const templateSrc = path.join(REPO_DIR, 'templates');
  const templateDest = path.join(KB_DIR, 'templates');
  if (fs.existsSync(templateSrc)) {
    copyDirContents(templateSrc, templateDest);
    ok('Digest template copied');
  }

  // Initialize state.json if not exists
  const statePath = path.join(DATA_DIR, 'state.json');
  if (!fs.existsSync(statePath)) {
    const initialState = {
      last_run: null,
      total_runs: 0,
      rotation_index: 0,
      dedup_registry: { urls_covered: [], topics_covered: [] },
      source_health: {},
      podcast_state: {},
      cost_tracking: {
        exa_queries_today: 0,
        firecrawl_credits_today: 0,
        total_exa_queries: 0,
        total_firecrawl_credits: 0
      },
      feedback: []
    };
    fs.writeFileSync(statePath, JSON.stringify(initialState, null, 2));
    ok('State file initialized');
  } else {
    log('  State file already exists (preserved)');
  }
}

// ─── Onboarding ─────────────────────────────────────────────

async function runOnboarding() {
  const profilePath = path.join(KB_DIR, 'profile.json');
  if (fs.existsSync(profilePath)) {
    log('  Profile already exists. Run /market-intel setup to reconfigure.');
    return;
  }

  header('First-time setup — building your investor profile');
  log('  Answer a few questions so the digest is tailored to you.\n');

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const ask = (q) => new Promise(resolve => rl.question(`  ${q} `, resolve));

  const name = await ask('Your name:');
  const firm = await ask('Your firm:');
  const role = await ask('Your role (e.g., Investment Associate, Partner):');

  console.log('\n  Sector presets available:');
  console.log('    1. Climate & Energy (energy storage, industrial decarb, grid, physical AI)');
  console.log('    2. India B2B Services (TIC, staffing, FM, vertical SaaS)');
  console.log('    3. Custom (you specify your sectors)');
  const sectorChoice = await ask('Choose [1/2/3]:');

  let focusSectors, taxonomyFile, sourcesFile, queryBankFile;
  if (sectorChoice === '1') {
    focusSectors = ['energy-storage', 'industrial-decarbonization', 'grid-modernization', 'physical-ai', 'climate-software'];
    taxonomyFile = 'climate-energy.md';
    sourcesFile = 'climate-energy-sources.json';
    queryBankFile = 'climate-energy-queries.json';
  } else if (sectorChoice === '2') {
    focusSectors = ['testing-inspection', 'facilities-management', 'staffing', 'vertical-saas', 'healthcare-b2b'];
    taxonomyFile = 'india-b2b.md';
    sourcesFile = 'general-sources.json';
    queryBankFile = 'general-queries.json';
  } else {
    const customSectors = await ask('List your focus sectors (comma-separated):');
    focusSectors = customSectors.split(',').map(s => s.trim().toLowerCase().replace(/\s+/g, '-'));
    taxonomyFile = 'general.md';
    sourcesFile = 'general-sources.json';
    queryBankFile = 'general-queries.json';
  }

  const geoInput = await ask('Geographic focus (comma-separated, e.g., US, EU, India):');
  const geoFocus = geoInput.split(',').map(s => s.trim());

  const thesis = await ask('Your investment thesis (1-2 sentences):');

  console.log('\n  What matters most to you? (comma-separated)');
  console.log('  e.g., "grid storage deals, industrial decarb M&A, DOE policy updates"');
  const mattersInput = await ask('What matters:');
  const whatMatters = mattersInput.split(',').map(s => s.trim());

  console.log('\n  Digest cadence:');
  console.log('    1. Daily');
  console.log('    2. Weekly');
  const cadenceChoice = await ask('Choose [1/2]:');
  const cadence = cadenceChoice === '2' ? 'weekly' : 'daily';

  rl.close();

  const profile = {
    user: {
      name,
      firm,
      role,
      focus_sectors: focusSectors,
      geographic_focus: geoFocus,
      investment_thesis: thesis,
      what_matters: whatMatters
    },
    digest: {
      cadence,
      delivery: 'local',
      sections: ['headlines', 'public_markets', 'policy', 'private_markets', 'tech', 'podcasts']
    },
    sources_file: sourcesFile,
    taxonomy_file: taxonomyFile,
    query_bank_file: queryBankFile,
    created_at: new Date().toISOString().split('T')[0],
    last_updated: new Date().toISOString().split('T')[0]
  };

  fs.writeFileSync(profilePath, JSON.stringify(profile, null, 2));
  ok(`Profile saved to ${profilePath}`);
}

// ─── Main ───────────────────────────────────────────────────

async function main() {
  console.log('\n╔══════════════════════════════════════════════════════════╗');
  console.log('║         Market Intelligence Digest — Installer          ║');
  console.log('╚══════════════════════════════════════════════════════════╝');

  const status = checkDependencies();

  // Try to install Playwright if missing
  if (!status.playwright) {
    status.playwright = installPlaywright();
  }

  installSkill();
  await runOnboarding();

  // ─── Summary ──────────────────────────────────────────────
  header('Setup complete');
  console.log('');
  log('Tool status:');
  log(`  Exa MCP:       ${status.exa ? '✓ Ready' : '⚠ Not configured (degraded mode)'}`);
  log(`  Firecrawl CLI: ${status.firecrawl ? '✓ Ready' : '⚠ Not installed (degraded mode)'}`);
  log(`  Playwright:    ${status.playwright ? '✓ Ready (PDF output)' : '⚠ Not available (HTML output only)'}`);
  log(`  Whisper:       ${status.whisper ? '✓ Ready (podcast transcription)' : '— Not installed (show notes only)'}`);
  console.log('');
  log('To run your first digest:');
  log('  Open Claude Code and type: /market-intel');
  console.log('');
  log('Other commands:');
  log('  /market-intel setup     — Edit your profile');
  log('  /market-intel sources   — View source status');
  log('  /market-intel feedback  — Rate last digest items');
  log('  /market-intel cost      — View tool usage stats');
  console.log('');
}

main().catch(e => {
  err(`Installation failed: ${e.message}`);
  process.exit(1);
});
