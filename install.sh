#!/bin/bash
# Market Intelligence Digest — Installer (macOS/Linux)
# Usage: ./install.sh

set -e

if ! command -v node &>/dev/null; then
  echo "Error: Node.js is required but not installed."
  echo "Install from https://nodejs.org (v18+ recommended)"
  exit 1
fi

NODE_VERSION=$(node -v | sed 's/v//' | cut -d. -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
  echo "Error: Node.js v18+ required. You have $(node -v)."
  echo "Update from https://nodejs.org"
  exit 1
fi

node "$(dirname "$0")/install.js" "$@"
