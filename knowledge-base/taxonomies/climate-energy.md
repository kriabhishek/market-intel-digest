# Climate & Energy Sector Taxonomy

> Used by the LLM to classify news items, filter for relevance, and tag signals
> for climate/energy-focused investors. Each sector includes sub-sectors, key
> companies, data sources, and an investor lens.

---

## 1. Energy Storage & Grid Flexibility

The backbone of the energy transition. Storage unlocks intermittent renewables,
enables grid stability, and creates new market structures (arbitrage, ancillary
services, capacity markets).

### Sub-sectors

| Sub-sector | Description |
|---|---|
| Lithium-ion batteries | Dominant chemistry for EVs and short-duration grid storage (1-4 hrs). NMC, LFP variants. Cost curve still declining. |
| Sodium-ion batteries | Emerging alternative to lithium-ion. Lower energy density but cheaper, more abundant materials. Grid-scale sweet spot. |
| Solid-state batteries | Next-gen lithium batteries with solid electrolyte. Higher energy density, safer. Pre-commercial for EVs. |
| Thermal storage | Stores energy as heat in molten salt, heated bricks, or liquid metal. Ideal for industrial process heat and long-duration. |
| Long-duration energy storage (LDES) | 10-100+ hour storage. Iron-air, flow batteries, compressed air, gravity. Critical for seasonal balancing. |
| Grid-scale BESS | Utility-scale battery energy storage systems. 100 MW+ deployments. Revenue from capacity, ancillary services, arbitrage. |
| Virtual power plants (VPPs) | Aggregated distributed assets (batteries, EVs, thermostats) dispatched as a single resource. Software-defined flexibility. |

### Key Companies

**Public / Large-cap**
- Tesla (Megapack) — dominant grid-scale BESS supplier
- CATL — world's largest battery manufacturer, sodium-ion leader
- Fluence (FLNC) — Siemens/AES JV, grid-scale storage software + hardware
- BYD — vertically integrated batteries + EVs
- EnerSys (ENS) — industrial batteries and energy storage

**Private / Startup**
- Form Energy — iron-air 100-hour storage, DOE-backed
- Rondo Energy — thermal storage (heated bricks) for industrial heat
- Antora Energy — solid carbon thermal storage + thermophotovoltaic power
- RedoxBlox — high-temperature thermochemical storage
- ESS Inc. — iron flow batteries for long-duration
- Sunrun / Swell Energy — residential VPP aggregators

### Data Sources
- EIA Electric Power Monthly — utility-scale storage capacity additions
- BloombergNEF Battery Price Survey — annual lithium-ion cost benchmarks
- LDES Council reports — long-duration storage technology and market updates
- Wood Mackenzie Energy Storage Monitor — quarterly deployment tracker
- California ISO (CAISO) battery dispatch data

### Investor Lens
- **Watch for**: LDES demonstration projects reaching commercial scale; sodium-ion supply chain announcements; VPP participation in wholesale markets; IRA 45X manufacturing credits flowing to battery plants
- **Key signals**: $/kWh cost milestones (sub-$100 pack-level), utility RFPs specifying 8+ hour duration, FERC orders enabling storage market participation, grid interconnection queue data for storage projects
- **Red flags**: Companies with no deployed projects after 5+ years of funding; over-reliance on single chemistry; revenue models dependent on unsustainable arbitrage spreads

---

## 2. Industrial Decarbonization

Heavy industry (steel, cement, chemicals, refining) accounts for ~30% of global
CO2 emissions. Hardest sectors to abate due to high-temperature process heat,
chemical feedstock requirements, and long asset lifetimes.

### Sub-sectors

| Sub-sector | Description |
|---|---|
| Industrial heat electrification | Replacing fossil-fired boilers and furnaces with electric resistance, heat pumps, or induction heating. Up to ~400C covers majority of industrial heat demand. |
| Green hydrogen production | Water electrolysis powered by renewables. PEM, alkaline, and solid oxide electrolyzer technologies. Feedstock for ammonia, steel, refining. |
| Carbon capture (point source) | Capturing CO2 from industrial flue gas (cement, steel, power). Amine scrubbing, membrane, cryogenic separation. |
| Direct air capture (DAC) | Removing CO2 directly from ambient air. Solid sorbent or liquid solvent systems. High cost (~$400-600/ton) but declining. |
| Industrial process efficiency | Software and hardware to reduce energy intensity. Waste heat recovery, process optimization, smart manufacturing. |

### Key Companies

**Public / Large-cap**
- Plug Power (PLUG) — PEM electrolyzers and green hydrogen infrastructure
- Nel ASA (NEL) — alkaline and PEM electrolyzers
- Air Products (APD) — industrial gases, major green hydrogen project developer
- Linde (LIN) — industrial gases, carbon capture engineering
- Baker Hughes (BKR) — carbon capture equipment and services

**Private / Startup**
- Electric Hydrogen — low-cost 100 MW+ PEM electrolyzers for industrial scale
- ITM Power — PEM electrolyzers (UK-listed but small-cap)
- Climeworks — DAC with solid sorbent, operating Orca and Mammoth plants in Iceland
- CarbonCure — CO2 mineralization in concrete
- Sublime Systems — electrochemical cement (no kiln, no limestone calcination)

### Data Sources
- IEA Global Hydrogen Review — annual hydrogen production and policy tracker
- Global CCS Institute — carbon capture project database and status tracker
- DOE Industrial Decarbonization Roadmap
- Hydrogen Council reports — industry outlook and cost projections
- EPA GHGRP — facility-level emissions data for US industrial sites

### Investor Lens
- **Watch for**: Electrolyzer cost reductions and manufacturing scale-up; 45V clean hydrogen production tax credit guidance and qualification criteria; DAC hubs funded under the Bipartisan Infrastructure Law; industrial offtake agreements for green hydrogen
- **Key signals**: Electrolyzer $/kW installed cost (target: sub-$300/kW); green hydrogen production cost (target: $2/kg by 2030); carbon capture rate and energy penalty metrics; cement and steel companies announcing low-carbon product lines
- **Red flags**: Hydrogen projects without secured renewable power offtake; carbon capture projects with <90% capture rate; companies relying on gray hydrogen labeled as "clean"

---

## 3. Power & Utilities

The generation, transmission, and distribution of electricity. Undergoing a
structural transformation driven by renewables, electrification of everything,
and load growth from data centers and EVs.

### Sub-sectors

| Sub-sector | Description |
|---|---|
| Solar generation | Utility-scale (>1 MW), commercial, and residential PV. Module manufacturing, project development, O&M. |
| Wind generation | Onshore and offshore wind. Turbine manufacturing, project development, floating offshore emerging. |
| Nuclear (SMRs) | Small modular reactors (50-300 MW). Next-gen designs: NuScale, TerraPower, X-energy, Kairos. Firm clean power. |
| Transmission & distribution | Grid modernization: HVDC lines, dynamic line rating, grid-enhancing technologies (GETs), reconductoring. |
| Distributed energy resources | Behind-the-meter solar, storage, EVs, demand response. Managed via DERMS platforms. |
| Smart grid | Advanced metering (AMI), distribution automation, ADMS, grid sensors, cybersecurity. |

### Key Companies

**Public / Large-cap**
- NextEra Energy (NEE) — largest US renewable energy developer and utility
- First Solar (FSLR) — US thin-film solar manufacturer, IRA beneficiary
- Vestas (VWS) — global wind turbine leader
- GE Vernova (GEV) — gas turbines, wind, grid solutions (spun out of GE)
- Quanta Services (PWR) — utility infrastructure construction and grid services

**Private / Startup**
- NuScale Power — first SMR to receive NRC design certification
- TerraPower — Bill Gates-backed Natrium reactor (sodium-cooled fast reactor)
- Kairos Power — molten salt-cooled pebble bed reactor
- LineVision — dynamic line rating sensors for transmission capacity optimization
- Utilidata — AI-enabled grid edge computing chips for distribution transformers

### Data Sources
- EIA Electricity Data — generation, capacity, wholesale prices, demand
- FERC filings — utility rate cases, transmission planning, interconnection queues
- Lawrence Berkeley National Lab — Queued Up report (interconnection queue analysis)
- S&P Global Market Intelligence — utility financial data and regulatory tracker
- CAISO, PJM, ERCOT, MISO market data — real-time and day-ahead pricing

### Investor Lens
- **Watch for**: Data center load growth driving re-evaluation of grid capacity needs; SMR demonstration timelines and NRC approvals; transmission permitting reform (federal siting authority); grid-enhancing technology adoption by utilities
- **Key signals**: Interconnection queue volumes and withdrawal rates; utility capex plans in IRP filings; PPA prices for renewables + storage; FERC transmission planning rule implementation (Order 1920)
- **Red flags**: Utilities with unresolved rate case disputes; offshore wind projects with escalating costs and canceled PPAs; SMR developers missing milestones without clear explanation

---

## 4. Physical AI & Industrial Automation

AI moving from digital to physical. Robots, drones, autonomous systems, and
digital twins applied to energy infrastructure. Early but accelerating —
driven by labor shortages, safety requirements, and asset complexity.

### Sub-sectors

| Sub-sector | Description |
|---|---|
| Robotics for energy | Inspection robots (pipelines, wind turbines, substations), construction robots, autonomous welding and maintenance. |
| Autonomous inspection | Drones and crawlers for power line inspection, solar panel monitoring, offshore platform surveys. Reduces human risk. |
| Digital twins | Virtual replicas of physical energy assets (plants, grids, pipelines). Used for simulation, optimization, predictive maintenance. |
| AI for grid operations | Machine learning for demand forecasting, renewable integration, congestion management, outage prediction. |
| Predictive maintenance | Sensor data + ML to predict equipment failure before it happens. Reduces downtime, extends asset life. |

### Key Companies

**Public / Large-cap**
- Honeywell (HON) — industrial automation, building management, process control
- Emerson Electric (EMR) — process automation for energy and industrial
- Rockwell Automation (ROK) — industrial automation and digital transformation
- ABB (ABB) — robotics, grid automation, electrification
- Trimble (TRMB) — digital twins, construction tech, geospatial

**Private / Startup**
- Gecko Robotics — wall-climbing robots for industrial asset inspection
- Percepto — autonomous drone-in-a-box for energy infrastructure inspection
- Urbint — AI for utility damage prevention and worker safety
- Span.IO — smart electrical panel (physical + software for home electrification)
- Kelvin — AI-powered industrial process optimization

### Data Sources
- IFR World Robotics Report — industrial robot deployment statistics
- Gartner digital twin market reports
- DOE Grid Modernization Initiative publications
- MarketsandMarkets / Precedence Research — industrial automation market sizing
- Company press releases and pilot project announcements (primary signal source)

### Investor Lens
- **Watch for**: Utilities and energy companies moving from pilot to production deployments of autonomous inspection; digital twin platforms achieving measurable ROI; AI-driven grid optimization reducing curtailment
- **Key signals**: Contract wins with major utilities or energy companies; recurring revenue models vs. one-time hardware sales; integration with existing SCADA/OT systems; labor shortage data in energy sector
- **Red flags**: Robotics companies burning cash with no path to unit economics; digital twin platforms that are glorified dashboards; AI companies with no domain-specific training data

---

## 5. Climate Software & Data

The picks-and-shovels layer for climate action. Carbon accounting, ESG reporting,
climate risk analytics, and energy management. Regulatory tailwinds (SEC, EU CSRD)
driving mandatory adoption.

### Sub-sectors

| Sub-sector | Description |
|---|---|
| Carbon accounting | Scope 1/2/3 emissions measurement, reporting, and reduction tracking. Enterprise SaaS. |
| ESG data platforms | Aggregated ESG scores, supply chain transparency, sustainability reporting tools. |
| Climate risk analytics | Physical and transition risk modeling for real estate, infrastructure, financial portfolios. |
| Energy management software | Building and industrial energy optimization, demand response orchestration, microgrid control. |
| Carbon markets / offsets | Voluntary and compliance carbon credit registries, verification, trading platforms. |

### Key Companies

**Public / Large-cap**
- Schneider Electric (SU.PA) — EcoStruxure energy management platform, sustainability consulting
- Siemens (SIE.DE) — building automation, grid software, industrial IoT
- MSCI (MSCI) — ESG ratings and climate risk analytics
- S&P Global (SPGI) — Trucost climate data, ESG benchmarks
- Enverus — energy data analytics (private but large)

**Private / Startup**
- Persefoni — AI-powered carbon accounting platform
- Watershed — enterprise carbon measurement and reduction (Stripe, Airbnb backing)
- Jupiter Intelligence — climate risk analytics (physical risk modeling)
- Arcadia — utility data platform and community solar
- Patch / Cloverly — carbon credit API marketplaces

### Data Sources
- SEC climate disclosure rule updates — US mandatory reporting timeline
- EU Corporate Sustainability Reporting Directive (CSRD) implementation tracker
- CDP (Carbon Disclosure Project) — corporate emissions disclosure database
- GHG Protocol updates — Scope 3 methodology evolution
- SBTi (Science Based Targets initiative) — corporate target-setting trends

### Investor Lens
- **Watch for**: Regulatory mandates driving enterprise adoption (SEC, CSRD, California SB 253); consolidation among carbon accounting vendors; energy management platforms expanding into grid services
- **Key signals**: Enterprise contract sizes and expansion rates; number of companies with validated science-based targets; regulatory compliance deadlines; carbon credit price trends (voluntary vs. compliance markets)
- **Red flags**: Companies selling offsets without rigorous verification; ESG data providers with opaque methodologies; energy management software with no hardware integration or utility partnerships

---

## 6. Clean Transportation

Electrification of mobility and decarbonization of hard-to-abate transport
(aviation, maritime, heavy trucking). EV infrastructure build-out is the
near-term investable wave.

### Sub-sectors

| Sub-sector | Description |
|---|---|
| EV charging infrastructure | Level 2 (AC) and DC fast charging (DCFC) networks. Hardware, software, site development, grid interconnection. |
| Fleet electrification | Commercial fleet conversion: delivery vans, buses, trucks. Fleet management software, depot charging optimization. |
| Sustainable aviation fuel (SAF) | Drop-in jet fuel from waste oils, alcohols, or power-to-liquid (e-SAF). Mandated blending targets in EU. |
| Maritime decarbonization | Green methanol, ammonia, and hydrogen as marine fuels. Shore power. IMO regulations driving adoption. |
| EV manufacturing supply chain | Battery materials (lithium, nickel, cobalt), cell manufacturing, pack assembly, recycling. |

### Key Companies

**Public / Large-cap**
- ChargePoint (CHPT) — largest US EV charging network operator
- EVgo (EVGO) — DC fast charging network, GM partnership
- Blink Charging (BLNK) — EV charging hardware and services
- Rivian (RIVN) — electric trucks and vans (Amazon fleet deal)
- Neste (NESTE.HE) — world's largest SAF and renewable diesel producer

**Private / Startup**
- TeraWatt Infrastructure — EV charging real estate and development
- Electra (formerly WiTricity) — wireless EV charging
- Amogy — ammonia-to-power for maritime and heavy transport
- Universal Hydrogen — green hydrogen distribution for aviation
- Zeem Solutions — zero-emission fleet-as-a-service for trucks

### Data Sources
- DOE Alternative Fuels Station Locator — EV charger deployment data
- NEVI (National Electric Vehicle Infrastructure) program tracker — federal funding rollout
- ICAO CORSIA updates — international aviation emissions framework
- IMO GHG strategy documents — maritime decarbonization targets
- BloombergNEF EV Outlook — annual EV adoption and infrastructure forecast

### Investor Lens
- **Watch for**: NEVI funding unlocking utility-scale charging corridors; fleet electrification TCO crossover points for different vehicle classes; SAF production capacity coming online; port electrification mandates
- **Key signals**: Charger utilization rates (key unit economics driver); fleet operator announcements on electrification timelines; SAF offtake agreements and blending mandates; DCFC hardware cost reductions
- **Red flags**: Charging companies with low utilization and no path to profitability; SAF producers dependent on single feedstock with supply constraints; maritime fuel companies with no pilot deployments

---

## 7. Circular Economy & Waste

Closing material loops. Recycling technology, waste-to-value, and materials
recovery — particularly for batteries and electronics. Regulatory push (EU
Battery Regulation) and supply chain security driving investment.

### Sub-sectors

| Sub-sector | Description |
|---|---|
| Battery recycling | Hydrometallurgical and pyrometallurgical recovery of lithium, nickel, cobalt from spent batteries. Direct recycling emerging. |
| Advanced recycling | Chemical recycling of plastics (pyrolysis, depolymerization). Mixed waste processing. |
| Waste-to-energy | Thermal (incineration, gasification) and biological (anaerobic digestion) conversion of waste to power or fuels. |
| Materials recovery | Sorting technology (AI-powered robotics), urban mining, rare earth recovery from e-waste. |
| Sustainable packaging | Compostable, reusable, and recyclable packaging alternatives. Bioplastics and fiber-based substitutes. |

### Key Companies

**Public / Large-cap**
- Waste Management (WM) — largest US waste hauler, expanding into recycling tech
- Republic Services (RSG) — waste management with polymer center investments
- Li-Cycle (LICY) — lithium-ion battery recycler (spoke-and-hub model)
- Umicore (UMI.BR) — battery materials and recycling (Belgian multinational)
- MP Materials (MP) — rare earth mining and processing (US supply chain)

**Private / Startup**
- Redwood Materials — JB Straubel's battery recycling company (Tesla co-founder)
- Nth Cycle — electro-extraction for critical mineral recovery
- AMP Robotics — AI-powered robotic sorting for recycling facilities
- Circ — textile-to-textile recycling technology
- Twelve (formerly Opus 12) — CO2 electrolysis to chemicals and materials

### Data Sources
- EPA Facts and Figures about Materials, Waste, and Recycling
- EU Battery Regulation implementation updates
- USGS Mineral Commodity Summaries — critical mineral supply data
- Circular Economy Initiative reports (Ellen MacArthur Foundation)
- DOE ReCell Center — battery recycling R&D and cost analysis

### Investor Lens
- **Watch for**: Battery recycling capacity scaling ahead of the EV battery retirement wave (~2028-2030); EU Battery Regulation mandating recycled content minimums; critical mineral supply chain reshoring driving domestic recycling investment
- **Key signals**: Recovery rates by mineral (lithium recovery historically low, improving); recycling cost vs. virgin material cost parity; EPR (Extended Producer Responsibility) legislation in new jurisdictions; automaker recycling partnerships
- **Red flags**: Recyclers with no feedstock agreements; companies dependent on subsidies with no path to economic viability; chemical recycling claims without third-party mass balance verification

---

## Cross-cutting Themes

These themes span multiple sectors and should be tagged alongside sector labels:

| Theme | Description | Relevant Sectors |
|---|---|---|
| IRA / Federal Policy | Inflation Reduction Act credits, DOE loan programs, IIJA funding | All |
| Critical Minerals | Lithium, cobalt, nickel, rare earths — supply chain security | 1, 6, 7 |
| Grid Load Growth | Data centers, EVs, electrification driving unprecedented demand | 1, 3, 4 |
| Permitting Reform | Transmission siting, NEPA modernization, state-level permitting | 3, 6 |
| Carbon Markets | Compliance (EU ETS, CA cap-and-trade) and voluntary markets | 2, 5 |
| China Competition | Manufacturing dominance in solar, batteries, EVs, electrolyzers | 1, 3, 6, 7 |
| Workforce | Labor shortages in energy construction, operations, maintenance | 3, 4 |
| Utility Business Models | Rate design, performance-based regulation, utility-owned DERs | 1, 3, 5 |

---

## Classification Instructions

When classifying a news item:
1. Assign a **primary sector** (1-7) based on the main subject
2. Assign up to 2 **secondary sectors** if the item spans categories
3. Tag relevant **cross-cutting themes**
4. Rate **investor relevance** (high / medium / low) based on:
   - Does it signal a market shift, new funding, or policy change? → high
   - Does it provide useful context or data? → medium
   - Is it general news with no clear investment implication? → low
5. Extract **named entities**: companies, investors, amounts, geographies
