# Zaboraa Homepage & SEO Rebuild — AI Studio Prompt Guide

## How to use this guide

This document gives you **6 sequential steps**. Each step contains:

1. A **ready-to-paste AI Studio prompt** — copy it exactly, paste it into AI Studio, and run it.
2. **What to do with the output** — where to put the code or content in your Zaboraa codebase.
3. A **checkpoint** — what the result should look like before you move to the next step.

**Rules before you start:**

- Use each prompt exactly as written. Do not paraphrase or shorten it.
- If AI Studio asks a clarifying question, use the note beneath each prompt labelled "If asked".
- After each step, confirm the output looks correct before proceeding.
- Each step builds on the last. Do not skip steps.

**Brand constants — never let AI change these:**

- Brand name: **Zaboraa** (never "Zaboraa Technologies")
- Founder: **Wasim Sayyed — Founder & Principal VMware Architect**
- Stats: 13+ years · 25+ hyperscaler migrations · 6 verified certifications · 100% Runbook-Driven Cutovers
- Colours: dark bg `#020617`, surface `#0f172a`, accent cyan `#22d3ee`
- Fonts: Plus Jakarta Sans (headings/body), JetBrains Mono (mono/technical)
- Primary CTA text: **Book Briefing**
- Never invent: pricing pages, credits, billing, mobile apps, consumer AI tools, named clients, or videos (not live yet)

---

## Step 1 — Restructure the homepage

### What this step does

Slims your homepage from a long, repetitive scroll into a focused 7-screen page. It creates three service path cards at the top (NC2 on Azure, AVS, GCVE/VMC) so the right visitor self-selects in 5 seconds.

### AI Studio instructions

1. Open [Google AI Studio](https://aistudio.google.com) or your preferred AI Studio interface.
2. Start a **new chat** (do not use an existing one).
3. Set the model to **Gemini 2.5 Pro** or **Claude Sonnet** (whichever is available).
4. Paste the entire prompt below — including the opening and closing lines — into the message box.
5. Click **Run** (or Send).
6. Copy the full output. It will be a React component (`.tsx` file).
7. In your Zaboraa codebase, replace the contents of `src/pages/HomePage.tsx` (or your equivalent homepage component) with the output.
8. Run `npm run dev` and check the page locally before deploying.

---

### PROMPT — Copy everything between the lines

```
You are a senior React/TypeScript developer working on the Zaboraa website (zaboraa.com).

Zaboraa is a founder-led enterprise VMware cloud architecture advisory. It is NOT a consumer AI platform.
Founder: Wasim Sayyed — Founder & Principal VMware Architect.
Brand colours: dark background #020617, surface #0f172a, border #334155, accent cyan #22d3ee.
Fonts: Plus Jakarta Sans (body/headings), JetBrains Mono (technical/mono labels).
Primary CTA: "Book Briefing" (opens a modal — keep the existing onClick handler prop).
Secondary CTA: "Explore Tools" (links to /tools).

Rewrite the homepage React component (TypeScript, Tailwind CSS) with this exact 7-screen structure:

SCREEN 1 — HERO (full viewport height)
- Eyebrow label (monospace, uppercase, cyan): "EXECUTIVE CLOUD ADVISORY · FOUNDER-LED"
- H1 headline: "Minimal Downtime VMware Cloud & Hyperscaler Migration Authority"
- Subheadline (1 sentence): "Architecting mission-critical enterprise cloud evacuations and automated disaster recovery across Azure AVS, Nutanix NC2, AWS VMC, and Google Cloud GCVE."
- Three service path cards arranged side by side (or stacked on mobile):
  Card 1: Title "NC2 on Azure Migration" · Badge "TRENDING" in amber · 2-line description: "VMware workloads to Nutanix NC2 on Azure. Runbook-driven wave planning and DR." · CTA button: "Explore NC2 Path →" linking to /nc2-on-azure
  Card 2: Title "Azure VMware Solution (AVS)" · 2-line description: "Lift-and-shift VMware to AVS. HCX migration, NSX-T zero-trust, ANF storage." · CTA button: "Explore AVS Path →" linking to /azure-vmware-solution
  Card 3: Title "GCVE & VMC" · 2-line description: "Google Cloud VMware Engine and VMware Cloud on AWS architecture and migration." · CTA button: "Explore GCVE/VMC →" linking to /gcve-vmc
- Primary CTA button: "Book Briefing" (large, cyan, opens booking modal)

SCREEN 2 — PROOF STRIP (single row, dark, no extra content)
- Four stat tiles: "13+ Years Enterprise Infrastructure" · "25+ Hyperscaler Migrations Executed" · "6× Verified Cloud Certifications" · "100% Runbook-Driven Cutovers"
- Nothing else on this screen.

SCREEN 3 — NC2 ON AZURE SPOTLIGHT (most prominent service section)
- Section label (monospace, amber): "TRENDING SERVICE · NC2 ON AZURE"
- H2: "Nutanix NC2 on Azure: Enterprise VMware Migration & DR"
- 4 bullet outcomes (use icons):
  · Runbook-driven wave planning from on-prem VMware to NC2
  · Nutanix Move migration with zero business-hour downtime
  · Disaster recovery with RPO 5–15 min / RTO 1–2 hr
  · NCP-CI-Azure 6.10 certified architecture
- CTA: "See NC2 Architecture →" linking to /nc2-on-azure
- Right side: a dark code/terminal-style block showing a simplified migration path:
  On-Prem VMware → Nutanix Move → NC2 on Azure → SRM/Zerto DR

SCREEN 4 — AZURE VMWARE SOLUTION (AVS) SECTION
- Section label (monospace, cyan): "ENTERPRISE MIGRATION · AZURE VMware SOLUTION"
- H2: "Azure VMware Solution: Lift-and-Shift with Zero Business-Hour Downtime"
- 4 bullet outcomes:
  · HCX Network Extension L2 stretching
  · ANF external NFS datastore for decoupled storage sizing
  · NSX-T microsegmentation with Aria Operations for Networks discovery
  · AVS sizing calculator included (links to /tools)
- CTA: "See AVS Architecture →" linking to /azure-vmware-solution

SCREEN 5 — FREE ENGINEERING TOOLS
- Section label (monospace): "FREE ENGINEERING WORKBENCH · 6 TOOLS"
- H2: "Browser-Based Tools. No Login Required."
- Six tool cards in a 3×2 grid:
  1. RVTools Analyzer · "Upload your RVTools export and get a migration readiness report."
  2. AVS Node Sizing · "Size your Azure VMware Solution cluster from your VM inventory."
  3. NC2 Assessment · "Assess VMware to Nutanix NC2 on Azure compatibility and sizing."
  4. VMC Node Sizing · "Size your VMware Cloud on AWS cluster."
  5. DR Planner · "Calculate RPO/RTO, replication bandwidth and WAN delta."
  6. Blueprint Generator · "Generate a full hybrid cloud architecture blueprint with BOM."
- CTA below grid: "Open Workbench →" linking to /tools

SCREEN 6 — CASE STUDIES (2 featured only)
- Section label (monospace): "PROOF · ANONYMISED CASE STUDIES"
- H2: "Enterprise Migrations Delivered Across 14+ Government Entities"
- Show exactly 2 case study cards. Use these anonymised details:
  Case 1: "Middle East Government — Sovereign VMware Private Cloud" · 50–100 VMs · RPO 5–15 min · RTO 1–2 hr · zero business-hour downtime
  Case 2: "Middle East Government — Hyperscaler Cloud Evacuation" · 100–300 VMs · HCX RAV migration · NSX-T zero-trust
- Link below: "View all 7 case studies →" linking to /case-studies

SCREEN 7 — FOUNDER + BOOK BRIEFING CTA
- Left: Wasim Sayyed's name, title "Founder & Principal VMware Architect", location "Pune & Global Advisory"
- 6 certifications listed as badge chips (small dark chips, cyan border):
  NCP-CI-Azure 6.10 · VCAP-DCV Design 2023 · VCP-NV 2023 · VCP-DCV 2023 · VCF Specialist 2023 · Master Specialist VMware Cloud on AWS 2023
- Right: a dark card with headline "Zero-Cost Technical Architecture Briefing" and CTA button "Book Briefing" (large, cyan)
- Footer note (small, muted): "Founder-led advisory. No sales team. Direct access to Wasim Sayyed."

CODING RULES:
- Output a single self-contained React TypeScript component. Use Tailwind CSS classes only.
- Do not use any placeholder images or img tags unless you use a simple dark gradient div instead.
- Do not invent any services, tools, pricing pages, or stats not listed above.
- Keep all section headings exactly as written above.
- The BookBriefingModal open handler should be called via an `onBookBriefing` prop passed to the component.
- Export the component as default: `export default function HomePage`.
- Include a brief comment at the top: `// Zaboraa HomePage — restructured by AI Studio [DATE]
```

---

### If AI Studio asks

- "What framework?" → Answer: **React with TypeScript and Tailwind CSS**.
- "Do you want animations?" → Answer: **No animations. Static, clean, dark layout only.**
- "Should I use any external libraries?" → Answer: **No. Tailwind CSS classes and standard React only.**

### Checkpoint — before proceeding to Step 2

- [ ] The output is a single `.tsx` React component.
- [ ] It has all 7 screens in order.
- [ ] The 3 service path cards appear at the top (NC2, AVS, GCVE).
- [ ] Stats are correct: 13+, 25+, 6×, 100% Runbook-Driven.
- [ ] No pricing, no credits, no "Zaboraa Technologies" anywhere.
- [ ] The page compiles and renders locally without errors.

Once all checkboxes pass → **proceed to Step 2**.

---

## Step 2 — Create the NC2 on Azure dedicated page

### What this step does

Builds a dedicated, SEO-optimised landing page at `/nc2-on-azure` targeting the keyword "NC2 on Azure migration". This is your highest-priority page because it targets the fastest-growing service query in your space right now.

### AI Studio instructions

1. Start a **new chat** in AI Studio (do not continue from Step 1).
2. Paste the entire prompt below and run it.
3. The output will be two things: (a) a React page component and (b) SEO metadata. Keep both.
4. In your codebase:
   - Save the React component as `src/pages/NC2OnAzurePage.tsx`
   - Add the route to your router: `path: '/nc2-on-azure'` → `element: <NC2OnAzurePage />`
   - Add the route to your `ROUTE_MANIFEST` in `src/seo/routes.ts` with the title and description from the output.
5. Run `npm run build` (not just dev) so the page gets prerendered to static HTML for search engine crawlers.

---

### PROMPT — Copy everything between the lines

```
You are a senior React/TypeScript developer AND an enterprise cloud SEO specialist. You are building a page for Zaboraa (zaboraa.com).

Zaboraa is a founder-led enterprise VMware cloud architecture advisory. Founder: Wasim Sayyed — Founder & Principal VMware Architect. NCP-CI-Azure 6.10 certified. 13+ years enterprise infrastructure. 25+ hyperscaler migrations executed.

Brand: dark background #020617, surface #0f172a, accent cyan #22d3ee, font Plus Jakarta Sans. Tailwind CSS.

Create a dedicated landing page component for the route /nc2-on-azure. This page must rank for the keyword "NC2 on Azure migration" and related terms: "Nutanix NC2 Azure", "VMware to Nutanix NC2", "NC2 disaster recovery Azure".

PAGE STRUCTURE:

SECTION 1 — HERO
- H1 (must contain keyword): "NC2 on Azure Migration: Enterprise VMware to Nutanix Architecture"
- Subheadline: "Runbook-driven VMware workload migration to Nutanix Cloud Clusters (NC2) on Microsoft Azure. Minimal downtime. Certified architecture by Wasim Sayyed, NCP-CI-Azure 6.10."
- Two CTA buttons: "Book NC2 Briefing" (primary, cyan, opens onBookBriefing prop) · "Try NC2 Assessment Tool" (secondary, links to /tools#nc2)
- Amber badge: "TRENDING: NC2 on Azure"

SECTION 2 — WHAT IS NC2 ON AZURE (200 words, written as paragraph prose, not bullets)
Explain: Nutanix Cloud Clusters (NC2) on Azure is a service that lets enterprises run Nutanix AOS software on Azure bare-metal nodes, allowing VMware workloads to migrate to Nutanix AHV while remaining in the Azure region. It is different from Azure VMware Solution (AVS): NC2 uses Nutanix AHV as the hypervisor rather than VMware vSphere, making it the preferred path for organisations exiting VMware licensing under the Broadcom acquisition. Mention Nutanix Move as the migration engine.

SECTION 3 — MIGRATION PATH (visual timeline or step flow)
Show 5 steps in a dark horizontal step flow (desktop) / vertical (mobile):
1. Discovery & RVTools Analysis — Inventory on-prem VMware VMs, storage, and networking using RVTools. Identify compatibility issues with AHV.
2. NC2 Cluster Sizing — Size the Nutanix NC2 node count using CPU/RAM/storage projections. Account for RF2 redundancy and growth.
3. Nutanix Move Migration — Use Nutanix Move to replicate VMs from vSphere to AHV. Seed transfer over ExpressRoute. Cutover in maintenance window.
4. NSX-T / VNet Integration — Connect NC2 workloads to Azure VNet using VNet peering or ExpressRoute. Apply security groups.
5. DR Validation — Configure SRM or Zerto for NC2. Test failover. Achieve RPO 5–15 min / RTO 1–2 hr.

SECTION 4 — WHY NC2 OVER AVS (comparison table)
Create a simple dark comparison table: NC2 on Azure vs Azure VMware Solution (AVS). Rows:
- Hypervisor: NC2 = Nutanix AHV · AVS = VMware vSphere
- VMware license required: NC2 = No (exit VMware licensing) · AVS = Yes (included in service price)
- Best for: NC2 = VMware license exit, Nutanix-native workloads · AVS = Pure lift-and-shift, keeping vSphere tools
- Storage model: NC2 = Nutanix DSF (distributed storage fabric) · AVS = vSAN or Azure NetApp Files
- Migration tool: NC2 = Nutanix Move · AVS = VMware HCX
- Zaboraa certified: NC2 = NCP-CI-Azure 6.10 ✓ · AVS = VCAP-DCV Design 2023 ✓

SECTION 5 — PROOF (case study teaser)
One dark card: "Middle East Government Entity — NC2 Architecture" · 50–100 VMs migrated · Zero business-hour downtime · RPO 5–15 min / RTO 1–2 hr · Anonymised by policy.

SECTION 6 — NC2 ASSESSMENT TOOL CTA
Dark card with: "Use the Free NC2 Assessment Tool" headline · Description: "Upload your RVTools export and get an NC2 sizing estimate, AHV compatibility report, and wave plan in your browser. No login required." · Button: "Open NC2 Assessment →" linking to /tools

SECTION 7 — BOOK BRIEFING
Full-width dark CTA: H2 "Book a Zero-Cost NC2 Architecture Briefing" · paragraph: "Direct access to Wasim Sayyed. No sales team. Walk away with a sizing estimate and migration roadmap." · Button: "Book NC2 Briefing" (large, cyan, calls onBookBriefing prop).

AFTER THE COMPONENT, output an SEO METADATA BLOCK in this format:
Title: [title tag, 60 chars max]
Description: [meta description, 160 chars max]
Canonical: https://zaboraa.com/nc2-on-azure
Keywords: [comma-separated list]

CODING RULES:
- Single self-contained React TypeScript component.
- Tailwind CSS only. No external libraries.
- Accept props: `onBookBriefing: () => void`
- Export as default: `export default function NC2OnAzurePage`
- Comment at top: `// NC2OnAzurePage — /nc2-on-azure — built by AI Studio [DATE]`
- Write at least 800 words of real readable body copy across all sections (not placeholder text).
- Do not invent certifications, stats, or case-study details beyond what is listed above.
```

---

### If AI Studio asks

- "How long should the page be?" → Answer: **At least 800 words of real body text. This is an SEO page.**
- "Should I add images?" → Answer: **No images. Use dark gradient divs or terminal-style code blocks for visual interest.**
- "What is Nutanix Move?" → Answer: **It is Nutanix's free VM migration tool that replicates VMs from VMware vSphere to Nutanix AHV. Include it in the migration path.**

### Checkpoint — before proceeding to Step 3

- [ ] The H1 contains the phrase "NC2 on Azure Migration".
- [ ] All 7 sections are present.
- [ ] The comparison table (NC2 vs AVS) is included.
- [ ] The SEO metadata block appears at the end of the output.
- [ ] Stats used are exactly: 13+, 25+, NCP-CI-Azure 6.10, RPO 5–15 min / RTO 1–2 hr.
- [ ] No pricing, no credits, no named clients.
- [ ] Route added to `ROUTE_MANIFEST` in `src/seo/routes.ts`.
- [ ] Page builds and prerendered HTML is visible in `dist/nc2-on-azure/index.html`.

Once all checkboxes pass → **proceed to Step 3**.

---

## Step 3 — Create the Azure VMware Solution (AVS) dedicated page

### What this step does

Builds a dedicated, SEO-optimised landing page at `/azure-vmware-solution` targeting the keyword "Azure VMware Solution migration" and "AVS consultant". This is your second-highest-priority page.

### AI Studio instructions

1. Start a **new chat** in AI Studio.
2. Paste the entire prompt below and run it.
3. Save the output component as `src/pages/AVSPage.tsx`.
4. Add route `/azure-vmware-solution` to your router and to `ROUTE_MANIFEST` in `src/seo/routes.ts`.
5. Run `npm run build` to prerender the page.

---

### PROMPT — Copy everything between the lines

```
You are a senior React/TypeScript developer AND an enterprise cloud SEO specialist. You are building a page for Zaboraa (zaboraa.com).

Zaboraa is a founder-led enterprise VMware cloud architecture advisory. Founder: Wasim Sayyed — Founder & Principal VMware Architect. VCAP-DCV Design 2023 certified. VCP-NV 2023. 13+ years enterprise infrastructure. 25+ hyperscaler migrations executed.

Brand: dark background #020617, surface #0f172a, accent cyan #22d3ee, font Plus Jakarta Sans. Tailwind CSS.

Create a dedicated landing page component for the route /azure-vmware-solution. This page must rank for: "Azure VMware Solution migration", "AVS migration consultant", "AVS architecture", "Azure VMware Solution sizing".

PAGE STRUCTURE:

SECTION 1 — HERO
- H1 (must contain keyword): "Azure VMware Solution (AVS): Enterprise Migration & Architecture"
- Subheadline: "Lift-and-shift VMware workloads to Azure VMware Solution with zero business-hour downtime. HCX migration, NSX-T zero-trust, ANF decoupled storage — architected by Wasim Sayyed, VCAP-DCV Design 2023."
- Two CTA buttons: "Book AVS Briefing" (primary, cyan, calls onBookBriefing prop) · "Try AVS Sizing Tool" (secondary, links to /tools#avs)

SECTION 2 — WHAT IS AVS (150–200 words, prose)
Explain: Azure VMware Solution (AVS) is a Microsoft first-party service that runs VMware vSphere, vSAN, and NSX-T on dedicated Azure bare-metal nodes. It allows enterprises to migrate VMware workloads to Azure without re-platforming — the same vSphere management tools, the same VM formats, just running in an Azure region. AVS is the preferred path for organisations that want to maintain VMware tooling while gaining Azure cloud economics, ExpressRoute connectivity, and Azure-native service integration. VMware HCX is the standard migration engine.

SECTION 3 — ZABORAA AVS MIGRATION PATH (5-step flow)
1. RVTools Discovery — Analyse on-prem VMware inventory for AVS compatibility. Identify vSAN storage requirements and NSX-T dependency mapping using Aria Operations for Networks (vRNI) IPFIX flow discovery.
2. AVS Cluster Sizing — Size AV36P or AV52 node count using CPU, RAM, and vSAN storage projections. Decouple external storage using Azure NetApp Files (ANF) to prevent cluster over-provisioning.
3. HCX Migration — Deploy HCX Connector on-prem and HCX Cloud in AVS. Use Replication-Assisted vMotion (RAV) for Tier-0 VMs, Bulk migration for the rest. Extend L2 with Network Extension (NE).
4. NSX-T Microsegmentation — Discover east-west traffic flows before cutover using vRNI IPFIX. Convert flows to NSX-T Distributed Firewall (DFW) rules. Apply zero-trust segmentation by application tier.
5. DR & Validation — Configure VMware Site Recovery Manager (SRM) between on-prem and AVS (or AVS-to-AVS across regions). Run non-disruptive test failover. Target RPO 5–15 min / RTO 1–2 hr.

SECTION 4 — AVS STORAGE ARCHITECTURE (key differentiator section)
- H2: "Decoupled Storage: Prevent AVS Cluster Over-Provisioning"
- Explain in 150 words: The most common AVS sizing mistake is storing all data on vSAN inside AVS nodes, which forces node count up to meet storage demand rather than compute demand. Zaboraa's approach decouples external storage using Azure NetApp Files (ANF) mounted as an NFS datastore inside AVS. This separates the storage scaling axis from the compute scaling axis, reducing node count by 30–50% in storage-heavy environments. The same technique applies to AWS VMC using Amazon FSx for NetApp ONTAP.

SECTION 5 — NSX-T ZERO-TRUST SECTION
- H2: "NSX-T Microsegmentation Before, During, and After Migration"
- 3 bullet points:
  · Pre-migration: Use vRNI IPFIX flow discovery to map all east-west traffic before writing a single DFW rule.
  · During migration: Extend NSX-T segments to on-prem via HCX Network Extension. Maintain policy continuity.
  · Post-migration: Enforce zero-trust by application tier. VCP-NV 2023 certified design.

SECTION 6 — PROOF
One dark case study card: "Middle East Government — AVS Sovereign Cloud Migration" · 100–300 VMs · HCX RAV migration · NSX-T zero-trust enforced · Zero business-hour downtime · Anonymised by policy.

SECTION 7 — AVS SIZING TOOL CTA
Dark card: "Use the Free AVS Node Sizing Calculator" · "Size your Azure VMware Solution cluster from your RVTools export. Accounts for ANF storage decoupling. No login required." · Button: "Open AVS Sizing Tool →" linking to /tools.

SECTION 8 — BOOK BRIEFING
Full-width dark CTA: H2 "Book a Zero-Cost AVS Architecture Briefing" · paragraph: "Direct access to Wasim Sayyed. Walk away with a cluster sizing estimate, storage architecture recommendation, and HCX migration wave plan." · Button: "Book AVS Briefing" (large, cyan, calls onBookBriefing prop).

AFTER THE COMPONENT, output an SEO METADATA BLOCK:
Title: [60 chars max]
Description: [160 chars max]
Canonical: https://zaboraa.com/azure-vmware-solution
Keywords: [comma-separated]

CODING RULES:
- Single self-contained React TypeScript component, Tailwind CSS only.
- Accept props: `onBookBriefing: () => void`
- Export as default: `export default function AVSPage`
- Comment at top: `// AVSPage — /azure-vmware-solution — built by AI Studio [DATE]`
- Write at least 900 words of real body copy across all sections.
- Do not invent stats, certifications, or case-study details beyond what is listed above.
```

---

### If AI Studio asks

- "What is ANF?" → Answer: **Azure NetApp Files. A Microsoft-Netapp managed NFS storage service used to decouple storage from AVS nodes.**
- "What is HCX RAV?" → Answer: **Replication-Assisted vMotion — a VMware HCX migration mode that pre-seeds VM data before the final vMotion, reducing cutover time for large VMs.**

### Checkpoint — before proceeding to Step 4

- [ ] H1 contains "Azure VMware Solution".
- [ ] All 8 sections are present.
- [ ] The ANF storage decoupling section is included (this is a key differentiator).
- [ ] NSX-T microsegmentation section is present.
- [ ] SEO metadata block is at the end.
- [ ] Route added to router and `ROUTE_MANIFEST`.
- [ ] Page builds and prerendered HTML exists at `dist/azure-vmware-solution/index.html`.

Once all checkboxes pass → **proceed to Step 4**.

---

## Step 4 — Create the AVS Disaster Recovery page

### What this step does

Builds a third dedicated SEO page at `/azure-vmware-solution-dr` targeting searchers looking for "AVS disaster recovery", "AVS SRM", "Azure VMware Solution DR architecture". This page captures the DR/resilience buyer persona — a distinct decision-maker from the migration buyer.

### AI Studio instructions

1. Start a **new chat** in AI Studio.
2. Paste the entire prompt below and run it.
3. Save the output as `src/pages/AVSDRPage.tsx`.
4. Add route `/azure-vmware-solution-dr` to your router and `ROUTE_MANIFEST`.
5. Run `npm run build`.

---

### PROMPT — Copy everything between the lines

```
You are a senior React/TypeScript developer AND an enterprise cloud SEO specialist. You are building a page for Zaboraa (zaboraa.com).

Zaboraa is a founder-led enterprise VMware cloud architecture advisory. Founder: Wasim Sayyed — Founder & Principal VMware Architect. 13+ years enterprise infrastructure. 25+ hyperscaler migrations. 100% Runbook-Driven Cutovers.

Brand: dark background #020617, surface #0f172a, accent cyan #22d3ee, secondary accent rose #fb7185 (for DR/alert themes). Font: Plus Jakarta Sans. Tailwind CSS.

Create a landing page for the route /azure-vmware-solution-dr. Target keywords: "AVS disaster recovery", "Azure VMware Solution SRM", "AVS DR architecture", "VMware SRM AVS".

PAGE STRUCTURE:

SECTION 1 — HERO
- H1: "Azure VMware Solution Disaster Recovery: SRM Architecture & DR Validation"
- Subheadline: "Architect, validate, and automate disaster recovery for AVS workloads using VMware Site Recovery Manager (SRM), vSphere Replication, and runbook-driven failover. Engineered by Wasim Sayyed."
- CTA buttons: "Book DR Briefing" (primary, calls onBookBriefing prop) · "Try DR Planner Tool" (secondary, links to /tools#dr)
- Rose/red badge: "MISSION CRITICAL · DR & RESILIENCE"

SECTION 2 — DR ARCHITECTURE OVERVIEW (prose, 150 words)
Explain: AVS disaster recovery is typically architected using VMware Site Recovery Manager (SRM) with vSphere Replication, deployed either as on-premises-to-AVS (for initial migration DR) or AVS-to-AVS across Azure regions (for cloud-native resilience). SRM orchestrates planned and unplanned failover of VMs in priority groups, respecting RTO sequencing. vSphere Replication handles delta sync over ExpressRoute or VPN. For lower-RPO requirements, Zerto or JetStream DR for AVS (now Microsoft-integrated) can replace vSphere Replication. The architecture is validated with non-disruptive test failovers on a schedule defined by the RPO/RTO SLA commitment.

SECTION 3 — RPO/RTO TARGETS (dark metrics card row)
Four metric tiles:
- RPO: 5–15 minutes
- RTO: 1–2 hours
- Test failover: Non-disruptive (no production impact)
- Replication: vSphere Replication over ExpressRoute

SECTION 4 — DR OPTIONS COMPARISON TABLE
Compare three DR tools for AVS (dark table):
Columns: Tool · RPO · RTO · Best for · Zaboraa note
Row 1: VMware SRM + vSphere Replication · 5–15 min · 1–2 hr · Standard AVS DR · Recommended for most deployments; native SRM integration
Row 2: Zerto for AVS · <1 min · <15 min · Financial/transactional · Higher RPO precision, journal-based; higher cost
Row 3: JetStream DR for AVS · Near-zero · Minutes · Tier-0 app protection · Microsoft-partnered; built into AVS marketplace

SECTION 5 — DR RUNBOOK APPROACH
- H2: "Runbook-Driven Failover: No Heroics, No Guesswork"
- 3 bullet points:
  · Every failover step is pre-documented in a numbered runbook, tested quarterly in non-disruptive mode.
  · SRM recovery plans enforce sequencing: database tier before application tier before presentation tier.
  · WAN delta is modelled before cutover to validate replication bandwidth against RPO targets.
- Mention the free DR Planner tool on /tools for bandwidth and RPO/RTO calculation.

SECTION 6 — DR PLANNER TOOL CTA
Dark card: "Use the Free DR Planner Tool" · "Calculate replication bandwidth, WAN delta, and RPO/RTO targets for your AVS DR design. Browser-based, no login." · Button: "Open DR Planner →" linking to /tools.

SECTION 7 — PROOF
One case study card: "Middle East Government — AVS DR Validation" · RPO 5–15 min / RTO 1–2 hr achieved · SRM non-disruptive test failover completed · Zero business-hour impact · Anonymised by policy.

SECTION 8 — BOOK BRIEFING
Full-width dark CTA: H2 "Book a Zero-Cost DR Architecture Briefing" · "Walk away with an RPO/RTO target, DR tool recommendation, and a replication bandwidth model." · Button: "Book DR Briefing" (large, cyan, calls onBookBriefing prop).

AFTER THE COMPONENT, output an SEO METADATA BLOCK:
Title: [60 chars max]
Description: [160 chars max]
Canonical: https://zaboraa.com/azure-vmware-solution-dr
Keywords: [comma-separated]

CODING RULES:
- Single self-contained React TypeScript component, Tailwind CSS only.
- Accept props: `onBookBriefing: () => void`
- Export as: `export default function AVSDRPage`
- Comment at top: `// AVSDRPage — /azure-vmware-solution-dr — built by AI Studio [DATE]`
- Write at least 700 words of real body copy. Do not use placeholder text.
- Do not invent stats or certifications beyond what is listed above.
```

---

### Checkpoint — before proceeding to Step 5

- [ ] H1 contains "Azure VMware Solution Disaster Recovery".
- [ ] RPO/RTO metrics are correct: 5–15 min / 1–2 hr.
- [ ] The 3-tool DR comparison table is present (SRM, Zerto, JetStream).
- [ ] SEO metadata block is at the end.
- [ ] Route added to router and `ROUTE_MANIFEST`.
- [ ] Page builds and prerendered HTML exists.

Once all checkboxes pass → **proceed to Step 5**.

---

## Step 5 — Internal linking & page title SEO

### What this step does

Connects all the new pages together with correct internal links and updates your `ROUTE_MANIFEST` page titles and meta descriptions so every page sends the right signal to Google. This step uses AI Studio to generate the exact code changes — no manual editing.

### AI Studio instructions

1. Start a **new chat** in AI Studio.
2. Paste the prompt below and run it.
3. The output will be: (a) updated `ROUTE_MANIFEST` entries and (b) a list of internal link placements to make across the site.
4. Apply the `ROUTE_MANIFEST` changes to `src/seo/routes.ts`.
5. Apply the internal link additions to the relevant page components.

---

### PROMPT — Copy everything between the lines

````
You are an enterprise SEO specialist working on Zaboraa (zaboraa.com).

Zaboraa is a founder-led VMware cloud architecture advisory. It runs on React with build-time prerendering (every route in ROUTE_MANIFEST generates a static HTML file at build).

TASK 1 — Output updated ROUTE_MANIFEST entries (TypeScript object format) for these 4 pages:

1. Homepage /
   Title: "Zaboraa - VMware Cloud Migration: NC2 on Azure, AVS & GCVE"
   Description: "Enterprise VMware to cloud migration architecture by Wasim Sayyed. NC2 on Azure, Azure VMware Solution, GCVE. Free sizing tools, runbook-driven cutovers, 25+ migrations executed."

2. /nc2-on-azure
   Title: "NC2 on Azure Migration: Enterprise VMware to Nutanix | Zaboraa"
   Description: "Runbook-driven VMware to Nutanix NC2 on Azure migration. NCP-CI-Azure 6.10 certified. Free NC2 Assessment Tool. Zero business-hour downtime. Book a briefing with Wasim Sayyed."

3. /azure-vmware-solution
   Title: "Azure VMware Solution (AVS) Migration & Architecture | Zaboraa"
   Description: "AVS migration with HCX, NSX-T zero-trust, ANF decoupled storage. VCAP-DCV Design 2023 certified. Free AVS Sizing Tool. Book a briefing with Wasim Sayyed at Zaboraa."

4. /azure-vmware-solution-dr
   Title: "AVS Disaster Recovery: SRM Architecture & DR Validation | Zaboraa"
   Description: "VMware SRM disaster recovery for Azure VMware Solution. RPO 5–15 min, RTO 1–2 hr. Free DR Planner tool. Non-disruptive failover testing. Book a DR briefing at Zaboraa."

Format each entry as:
```ts
'/path': {
  title: '...',
  description: '...',
  canonical: 'https://zaboraa.com/path',
}
````

TASK 2 — Output a list of internal link placements to add across the site. For each placement, give:

- SOURCE PAGE: the page where the link should appear
- ANCHOR TEXT: the exact words to link
- DESTINATION: the URL it links to
- WHERE TO PLACE IT: which section or paragraph

Use these placements:

1. Source: HomePage · Anchor: "NC2 on Azure migration" · Destination: /nc2-on-azure · Where: hero service card and NC2 spotlight section
2. Source: HomePage · Anchor: "Azure VMware Solution" · Destination: /azure-vmware-solution · Where: hero service card and AVS section
3. Source: AVSPage · Anchor: "disaster recovery architecture" · Destination: /azure-vmware-solution-dr · Where: end of Section 5 (DR & Validation step)
4. Source: AVSPage · Anchor: "NC2 on Azure" · Destination: /nc2-on-azure · Where: a one-line callout: "Considering a VMware license exit? See our NC2 on Azure path →"
5. Source: NC2OnAzurePage · Anchor: "Azure VMware Solution" · Destination: /azure-vmware-solution · Where: comparison table section, below the table
6. Source: AVSDRPage · Anchor: "AVS migration architecture" · Destination: /azure-vmware-solution · Where: hero subheadline or Section 2
7. Source: All KB articles and tool pages · Anchor: varies by content · Destination: whichever of /nc2-on-azure, /azure-vmware-solution, /azure-vmware-solution-dr is most relevant · Where: at the end of each article, one sentence: "For architecture guidance, see \[anchor text\]."

Output Task 1 and Task 2 clearly separated. No extra explanation needed.

```

---

### Checkpoint — before proceeding to Step 6

- [ ] `ROUTE_MANIFEST` entries updated for all 4 pages in `src/seo/routes.ts`.
- [ ] All internal links from Task 2 added to the relevant page components.
- [ ] `npm run build` completes without errors.
- [ ] Check `dist/nc2-on-azure/index.html` and confirm the `<title>` and `<meta name="description">` tags are correct.
- [ ] Check `dist/azure-vmware-solution/index.html` — same check.

Once all checkboxes pass → **proceed to Step 6**.

---

## Step 6 — Google Search Console & LinkedIn quick wins

### What this step does

Gets your new pages indexed by Google as fast as possible, and generates a LinkedIn post about NC2 on Azure to drive early direct traffic and backlink signal. These are manual steps — no AI Studio prompt needed.

### Instructions

**6A — Submit new pages to Google Search Console**

1. Go to [Google Search Console](https://search.google.com/search-console) and open the `zaboraa.com` property.
2. In the left sidebar, click **URL Inspection**.
3. Paste `https://zaboraa.com/nc2-on-azure` into the search bar and press Enter.
4. Click **Request Indexing**. Wait for the confirmation toast.
5. Repeat for `https://zaboraa.com/azure-vmware-solution`.
6. Repeat for `https://zaboraa.com/azure-vmware-solution-dr`.
7. Go to **Sitemaps** in the left sidebar. If your sitemap URL is not already submitted, submit `https://zaboraa.com/sitemap.xml`.

**Expected result:** Google will crawl and index the pages within 24–72 hours. You can re-check URL Inspection the next day to confirm.

---

**6B — LinkedIn post (AI Studio prompt)**

Use AI Studio for this. Start a new chat and paste this prompt:

```

Write a LinkedIn post for Wasim Sayyed, Founder & Principal VMware Architect at Zaboraa (zaboraa.com).

Tone: authoritative, technical, no hype. Speaks to CIOs, infrastructure architects, and IT directors. Length: 200–250 words. No emoji. No hashtag spam — maximum 3 relevant hashtags at the end.

Topic: NC2 on Azure is the fastest-growing VMware exit path in 2026. With the Broadcom acquisition pushing VMware licensing costs up 2–5×, enterprises are evaluating alternatives. Nutanix NC2 on Azure is the leading alternative: it runs Nutanix AHV on Azure bare-metal, eliminates VMware licensing, and allows migration via Nutanix Move.

Include:

- One specific technical insight (mention Nutanix Move, AHV, or NC2 sizing on Azure bare-metal nodes)
- One outcome stat: RPO 5–15 min / RTO 1–2 hr for NC2 DR on Azure
- A clear call to action linking to: https://zaboraa.com/nc2-on-azure
- End with: "Direct access — no sales team. Book a briefing at zaboraa.com"
- Hashtags: #VMware #NutanixNC2 #CloudMigration

Do not use: "game-changer", "revolutionary", "excited to share", "thrilled", "amazing", or any AI-sounding filler.

```

Post the output to Wasim Sayyed's personal LinkedIn profile (not the company page — personal posts get more reach). Post on a Tuesday or Wednesday morning between 8–10 AM IST.

---

**6C — Repeat the LinkedIn post cycle**

After the NC2 post, schedule one post per week alternating between:
- Week 2: Azure VMware Solution (link to /azure-vmware-solution)
- Week 3: AVS Disaster Recovery (link to /azure-vmware-solution-dr)
- Week 4: Free engineering tools (link to /tools)

Use the same AI Studio prompt structure, changing the topic each time.

---

### Final checklist — all 6 steps complete

- [ ] Homepage restructured and deployed (Step 1)
- [ ] /nc2-on-azure page live and indexed (Steps 2 + 6A)
- [ ] /azure-vmware-solution page live and indexed (Steps 3 + 6A)
- [ ] /azure-vmware-solution-dr page live and indexed (Steps 4 + 6A)
- [ ] Internal links and ROUTE_MANIFEST updated (Step 5)
- [ ] LinkedIn NC2 post published (Step 6B)
- [ ] GSC sitemap submitted (Step 6A)

Once all items are checked, your three priority services are:
1. Discoverable by search (dedicated pages with 700–900 words, correct titles, prerendered HTML)
2. Linked internally (Google sees the topic cluster)
3. Promoted on LinkedIn (early traffic and social signal)

Return to this document in 2 weeks and check Google Search Console → Performance to see which keywords are generating impressions on the new pages.
```
