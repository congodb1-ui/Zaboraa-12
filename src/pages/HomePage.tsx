// Zaboraa HomePage — restructured 2026-12-02
import React from 'react';
import { Link } from 'react-router-dom';
import { useCustomization } from '../context/CustomizationContext';
import { resolveMediaUrl } from '../data/mediaAssets';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Cpu,
  FileSpreadsheet,
  HardDrive,
  Layers,
  Network,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
  Wrench
} from 'lucide-react';

export interface HomePageProps {
  onBookBriefing?: () => void;
}

const PROOF_METRICS = [
  { value: '13+', label: 'Years Enterprise Infrastructure' },
  { value: '25+', label: 'Hyperscaler Migrations Executed' },
  { value: '6×', label: 'Verified Cloud Certifications' },
  { value: '100%', label: 'Runbook-Driven Cutovers' }
];

const WORKBENCH_TOOLS = [
  {
    title: 'RVTools Analyzer',
    description: 'Upload your RVTools export and get a migration readiness report.',
    to: '/tools/rvtools-analyzer',
    icon: FileSpreadsheet
  },
  {
    title: 'AVS Node Sizing',
    description: 'Size your Azure VMware Solution cluster from your VM inventory.',
    to: '/tools/sizing',
    icon: HardDrive
  },
  {
    title: 'NC2 Assessment',
    description: 'Assess VMware to Nutanix NC2 on Azure compatibility and sizing.',
    to: '/tools/nutanix-nc2-assessment',
    icon: Cpu
  },
  {
    title: 'VMC Node Sizing',
    description: 'Size your VMware Cloud on AWS cluster.',
    to: '/tools/sizing',
    icon: Server
  },
  {
    title: 'DR Planner',
    description: 'Calculate RPO/RTO, replication bandwidth and WAN delta.',
    to: '/tools/dr-planner',
    icon: ShieldCheck
  },
  {
    title: 'Blueprint Generator',
    description: 'Generate a full hybrid cloud architecture blueprint with BOM.',
    to: '/tools/design-generator',
    icon: Layers
  }
];

const FEATURED_CASE_STUDIES = [
  {
    title: 'Middle East Government — Sovereign VMware Private Cloud',
    highlights: [
      '50–100 VMs',
      'RPO 5–15 min',
      'RTO 1–2 hr',
      'zero business-hour downtime'
    ],
    summary:
      'Standardised HCX Replication-Assisted vMotion and Bulk migration framework engineered for sovereign public-sector workloads with verified semi-annual DR validation.',
    to: '/case-studies/middle-east-gov-avs-framework'
  },
  {
    title: 'Middle East Government — Hyperscaler Cloud Evacuation',
    highlights: [
      '100–300 VMs',
      'HCX RAV migration',
      'NSX-T zero-trust'
    ],
    summary:
      'Sovereign inter-region private cloud evacuation and East-West Distributed Firewall enforcement orchestrated without disrupting citizen-facing systems during business hours.',
    to: '/case-studies/avs-to-avs-cross-region'
  }
];

const CERTIFICATIONS = [
  'NCP-CI-Azure 6.10',
  'VCAP-DCV Design 2023',
  'VCP-NV 2023',
  'VCP-DCV 2023',
  'VCF Specialist 2023',
  'Master Specialist VMware Cloud on AWS 2023'
];

export function HomePage({ onBookBriefing }: HomePageProps) {
  const { siteConfig, setIsBriefingModalOpen } = useCustomization();
  const founderPortrait = resolveMediaUrl(
    siteConfig.founder?.portraitImage,
    '/assets/images/Wasim-Pic-02.webp'
  );

  const handleBookBriefing = () => {
    if (onBookBriefing) {
      onBookBriefing();
      return;
    }
    setIsBriefingModalOpen(true);
  };

  return (
    <div className="bg-[#020617] text-slate-100">
      {/* SCREEN 1 — HERO */}
      <section
        data-theme-container="dark"
        className="relative min-h-[calc(100vh-4rem)] flex items-center border-b border-[#334155]/70 bg-[#020617]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.08),_transparent_55%)]"
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
          <div className="max-w-4xl space-y-5">
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#22d3ee]">
              EXECUTIVE CLOUD ADVISORY · FOUNDER-LED
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance]">
              Minimal Downtime VMware Cloud &amp; Hyperscaler Migration Authority
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              Architecting mission-critical enterprise cloud evacuations and automated disaster recovery across Azure AVS, Nutanix NC2, AWS VMC, and Google Cloud GCVE.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/tools"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#22d3ee] hover:bg-cyan-300 text-[#020617] font-bold text-sm sm:text-base transition-colors shadow-lg shadow-cyan-500/15"
              >
                <Wrench className="w-4 h-4 shrink-0" />
                <span>Explore Tools</span>
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0f172a] hover:bg-slate-800 border border-[#334155] text-slate-100 font-semibold text-sm sm:text-base transition-colors"
              >
                <span>Meet Principal Architect</span>
                <ArrowRight className="w-4 h-4 text-[#22d3ee] shrink-0" />
              </Link>
            </div>
          </div>

          {/* 3 Self-Selection Service Path Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Card 1: NC2 on Azure */}
            <div className="rounded-xl bg-[#0f172a] border border-amber-500/50 p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-white">NC2 on Azure Migration</h2>
                  <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/40 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300 shrink-0">
                    TRENDING
                  </span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  VMware workloads to{' '}
                  <Link
                    to="/nc2-on-azure"
                    className="text-[#22d3ee] hover:text-cyan-300 underline underline-offset-4"
                  >
                    NC2 on Azure migration
                  </Link>
                  . Runbook-driven wave planning and DR.
                </p>
              </div>
              <Link
                to="/nc2-on-azure"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/40 text-amber-200 font-semibold text-sm transition-colors"
              >
                <span>Explore NC2 Path →</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>

            {/* Card 2: Azure VMware Solution */}
            <div className="rounded-xl bg-[#0f172a] border border-[#334155] hover:border-[#22d3ee]/60 p-6 flex flex-col justify-between gap-5 transition-colors">
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-white">Azure VMware Solution (AVS)</h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Lift-and-shift VMware to{' '}
                  <Link
                    to="/azure-vmware-solution"
                    className="text-[#22d3ee] hover:text-cyan-300 underline underline-offset-4"
                  >
                    Azure VMware Solution
                  </Link>
                  . HCX migration, NSX-T zero-trust, ANF storage.
                </p>
              </div>
              <Link
                to="/azure-vmware-solution"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-[#334155] text-[#22d3ee] font-semibold text-sm transition-colors"
              >
                <span>Explore AVS Path →</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>

            {/* Card 3: GCVE & VMC */}
            <div className="rounded-xl bg-[#0f172a] border border-[#334155] hover:border-[#22d3ee]/60 p-6 flex flex-col justify-between gap-5 transition-colors">
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-white">GCVE &amp; VMC</h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Google Cloud VMware Engine and VMware Cloud on AWS architecture and migration.
                </p>
              </div>
              <Link
                to="/gcve-vmc"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-[#334155] text-[#22d3ee] font-semibold text-sm transition-colors"
              >
                <span>Explore GCVE/VMC →</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 2 — PROOF STRIP */}
      <section data-theme-container="dark" className="bg-[#0f172a]/70 border-b border-[#334155]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROOF_METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-lg bg-[#020617] border border-[#334155] px-5 py-4"
              >
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#22d3ee] tabular-nums">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-200 mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 3 — NC2 ON AZURE SPOTLIGHT */}
      <section data-theme-container="dark" className="border-b border-[#334155]/70 bg-[#020617]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400">
                TRENDING SERVICE · NC2 ON AZURE
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                Nutanix NC2 on Azure: Enterprise VMware Migration &amp; DR
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Transition vSphere estates off legacy hypervisor licensing with a structured{' '}
                <Link
                  to="/nc2-on-azure"
                  className="text-[#22d3ee] hover:text-cyan-300 underline underline-offset-4"
                >
                  NC2 on Azure migration
                </Link>{' '}
                architecture engineered for deterministic cutover windows.
              </p>

              <ul className="space-y-3.5 text-sm sm:text-base text-slate-200">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Runbook-driven wave planning from on-prem VMware to NC2</span>
                </li>
                <li className="flex items-start gap-3">
                  <Cpu className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Nutanix Move migration with zero business-hour downtime</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Disaster recovery with RPO 5–15 min / RTO 1–2 hr</span>
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>NCP-CI-Azure 6.10 certified architecture</span>
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  to="/nc2-on-azure"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#020617] font-bold text-sm transition-colors"
                >
                  <span>See NC2 Architecture →</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl bg-[#0f172a] border border-[#334155] overflow-hidden shadow-xl">
                <div className="flex items-center justify-between px-4 py-3 bg-[#020617] border-b border-[#334155] font-mono text-xs text-slate-400">
                  <div className="flex items-center gap-2 text-amber-300">
                    <Terminal className="w-4 h-4 shrink-0" />
                    <span>nc2-azure-migration-path.txt</span>
                  </div>
                  <span className="text-slate-500">AHV · MOVE</span>
                </div>
                <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm space-y-4 text-slate-200">
                  <div className="rounded-lg bg-[#020617] border border-[#334155] p-4 text-[#22d3ee] leading-relaxed">
                    On-Prem VMware → Nutanix Move → NC2 on Azure → SRM/Zerto DR
                  </div>
                  <div className="space-y-2 text-xs text-slate-300">
                    <div className="flex items-center justify-between border-b border-[#334155]/60 pb-2">
                      <span className="text-slate-400">01. Source</span>
                      <span>vSphere ESXi + RVTools Audit</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#334155]/60 pb-2">
                      <span className="text-slate-400">02. Replication</span>
                      <span>Nutanix Move + VirtIO Prep</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#334155]/60 pb-2">
                      <span className="text-slate-400">03. Target</span>
                      <span>Azure Bare-Metal NC2 (AHV / DSF)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">04. Resilience</span>
                      <span className="text-amber-300">RPO 5–15 min · RTO 1–2 hr</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 4 — AZURE VMWARE SOLUTION (AVS) SECTION */}
      <section data-theme-container="dark" className="border-b border-[#334155]/70 bg-[#0f172a]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
          <div className="max-w-4xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22d3ee]">
              ENTERPRISE MIGRATION · AZURE VMware SOLUTION
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Azure VMware Solution: Lift-and-Shift with Zero Business-Hour Downtime
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Preserve existing vSphere operations while scaling into Microsoft Azure via{' '}
              <Link
                to="/azure-vmware-solution"
                className="text-[#22d3ee] hover:text-cyan-300 underline underline-offset-4"
              >
                Azure VMware Solution
              </Link>{' '}
              with ExpressRoute FastPath and decoupled storage engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#0f172a] border border-[#334155] p-5 flex items-start gap-3.5">
              <Network className="w-5 h-5 text-[#22d3ee] shrink-0 mt-0.5" />
              <span className="text-sm sm:text-base text-slate-200">
                HCX Network Extension L2 stretching
              </span>
            </div>
            <div className="rounded-xl bg-[#0f172a] border border-[#334155] p-5 flex items-start gap-3.5">
              <HardDrive className="w-5 h-5 text-[#22d3ee] shrink-0 mt-0.5" />
              <span className="text-sm sm:text-base text-slate-200">
                ANF external NFS datastore for decoupled storage sizing
              </span>
            </div>
            <div className="rounded-xl bg-[#0f172a] border border-[#334155] p-5 flex items-start gap-3.5">
              <Shield className="w-5 h-5 text-[#22d3ee] shrink-0 mt-0.5" />
              <span className="text-sm sm:text-base text-slate-200">
                NSX-T microsegmentation with Aria Operations for Networks discovery
              </span>
            </div>
            <div className="rounded-xl bg-[#0f172a] border border-[#334155] p-5 flex items-start gap-3.5">
              <Cpu className="w-5 h-5 text-[#22d3ee] shrink-0 mt-0.5" />
              <span className="text-sm sm:text-base text-slate-200">
                <Link to="/tools" className="text-[#22d3ee] hover:text-cyan-300 underline underline-offset-4">
                  AVS sizing calculator included
                </Link>
              </span>
            </div>
          </div>

          <div>
            <Link
              to="/azure-vmware-solution"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#22d3ee] hover:bg-cyan-300 text-[#020617] font-bold text-sm transition-colors"
            >
              <span>See AVS Architecture →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SCREEN 5 — FREE ENGINEERING TOOLS */}
      <section data-theme-container="dark" className="border-b border-[#334155]/70 bg-[#020617]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22d3ee]">
              FREE ENGINEERING WORKBENCH · 6 TOOLS
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Browser-Based Tools. No Login Required.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WORKBENCH_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.title}
                  to={tool.to}
                  className="group rounded-xl bg-[#0f172a] border border-[#334155] hover:border-[#22d3ee]/60 p-6 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-[#020617] border border-[#334155] flex items-center justify-center text-[#22d3ee]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#22d3ee] transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{tool.description}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#22d3ee] inline-flex items-center gap-1.5">
                    <span>Launch Tool</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0f172a] hover:bg-slate-800 border border-[#334155] text-[#22d3ee] font-bold text-sm transition-colors"
            >
              <span>Open Workbench →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SCREEN 6 — CASE STUDIES */}
      <section data-theme-container="dark" className="border-b border-[#334155]/70 bg-[#0f172a]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22d3ee]">
              PROOF · ANONYMISED CASE STUDIES
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Enterprise Migrations Delivered Across 14+ Government Entities
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {FEATURED_CASE_STUDIES.map((cs) => (
              <Link
                key={cs.title}
                to={cs.to}
                className="group rounded-xl bg-[#0f172a] border border-[#334155] hover:border-[#22d3ee]/60 p-6 sm:p-8 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#22d3ee] transition-colors">
                    {cs.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-200 tabular-nums">
                    {cs.highlights.map((metric) => (
                      <span
                        key={metric}
                        className="px-2.5 py-1 rounded bg-[#020617] border border-[#334155]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{cs.summary}</p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#22d3ee] inline-flex items-center gap-1.5">
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#22d3ee] hover:text-cyan-300 transition-colors"
            >
              <span>View all 7 case studies →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SCREEN 7 — FOUNDER + BOOK BRIEFING CTA */}
      <section data-theme-container="dark" className="bg-[#020617]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 rounded-xl bg-[#0f172a] border border-[#334155] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#22d3ee]/50 bg-[#020617] shrink-0">
                  <img
                    src={founderPortrait}
                    alt="Wasim Sayyed"
                    width={96}
                    height={96}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: siteConfig.founder?.photoStyle?.objectPosition || 'top' }}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src && !target.src.endsWith('/assets/images/Wasim-Pic-02.webp')) {
                        target.src = '/assets/images/Wasim-Pic-02.webp';
                      }
                    }}
                  />
                </div>
                <div className="space-y-1.5">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22d3ee]">
                    PRINCIPAL ADVISORY LEADERSHIP
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">Wasim Sayyed</h2>
                  <p className="text-base font-semibold text-[#22d3ee]">
                    Founder &amp; Principal VMware Architect
                  </p>
                  <p className="font-mono text-xs text-slate-400">Pune &amp; Global Advisory</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Verified Cloud &amp; Infrastructure Certifications
                </div>
                <div className="flex flex-wrap gap-2">
                  {CERTIFICATIONS.map((cert) => (
                    <span
                      key={cert}
                      className="px-3 py-1.5 rounded bg-[#020617] border border-[#22d3ee]/40 font-mono text-xs text-slate-200"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#0f172a] border border-[#22d3ee]/40 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-white [text-wrap:balance]">
                  Zero-Cost Technical Architecture Briefing
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Review your RVTools inventory, cluster sizing trade-offs across NC2 on Azure, AVS, GCVE, or VMC, and DR runbook requirements directly with the principal architect.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={handleBookBriefing}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-lg bg-[#22d3ee] hover:bg-cyan-300 text-[#020617] font-bold text-base transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>Book Briefing</span>
                </button>
              </div>
            </div>
          </div>

          <p className="text-xs font-mono text-slate-400 text-center">
            Founder-led advisory. No sales team. Direct access to Wasim Sayyed.
          </p>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
