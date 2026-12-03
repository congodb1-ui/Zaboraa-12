// Zaboraa HomePage — restructured 2026-12-02 (Light Theme + Hero Founder Portrait)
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
  MapPin,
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
  const portraitPosition = siteConfig.founder?.photoStyle?.objectPosition || 'top';

  const handleBookBriefing = () => {
    if (onBookBriefing) {
      onBookBriefing();
      return;
    }
    setIsBriefingModalOpen(true);
  };

  return (
    <div className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* SCREEN 1 — HERO */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.06),_transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.08),_transparent_55%)]"
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
                EXECUTIVE CLOUD ADVISORY · FOUNDER-LED
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1] [text-wrap:balance]">
                Minimal Downtime VMware Cloud &amp; Hyperscaler Migration Authority
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                Architecting mission-critical enterprise cloud evacuations and automated disaster recovery across Azure AVS, Nutanix NC2, AWS VMC, and Google Cloud GCVE.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/tools"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-bold text-sm sm:text-base transition-colors shadow-sm"
                >
                  <Wrench className="w-4 h-4 shrink-0" />
                  <span>Explore Tools</span>
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-700 dark:text-slate-100 font-semibold text-sm sm:text-base transition-colors shadow-sm"
                >
                  <span>Meet Principal Architect</span>
                  <ArrowRight className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0" />
                </Link>
              </div>
            </div>

            {/* Executive Founder Portrait Card (Above the Fold) */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 sm:p-6 shadow-sm flex flex-col items-center text-center gap-4">
                <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border-2 border-blue-200 dark:border-cyan-400/50 bg-slate-100 dark:bg-slate-950 shadow-sm shrink-0">
                  <img
                    src={founderPortrait}
                    alt="Wasim Sayyed — Founder & Principal VMware Architect"
                    width={160}
                    height={160}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: portraitPosition }}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src && !target.src.endsWith('/assets/images/Wasim-Pic-02.webp')) {
                        target.src = '/assets/images/Wasim-Pic-02.webp';
                      }
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {siteConfig.founder?.name || 'Wasim Sayyed'}
                  </h2>
                  <p className="text-xs font-semibold text-blue-600 dark:text-cyan-400">
                    {siteConfig.founder?.role || 'Founder & Principal VMware Architect'}
                  </p>
                  <p className="inline-flex items-center justify-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{siteConfig.founder?.location || 'Pune & Global Advisory'}</span>
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-1.5 w-full">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 font-mono text-[10px] text-slate-700 dark:text-slate-300">
                    NCP-CI-Azure 6.10
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 font-mono text-[10px] text-slate-700 dark:text-slate-300">
                    VCAP-DCV Design
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 font-mono text-[10px] text-slate-700 dark:text-slate-300">
                    VCP-NV 2023
                  </span>
                </div>
                <Link
                  to="/about"
                  className="text-xs font-mono font-semibold text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300 inline-flex items-center gap-1"
                >
                  <span>Credentials &amp; Track Record</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* 3 Self-Selection Service Path Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Card 1: NC2 on Azure */}
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-500/50 p-6 flex flex-col justify-between gap-5 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    NC2 on Azure Migration
                  </h2>
                  <span className="px-2 py-0.5 rounded bg-amber-50 border border-amber-300 text-amber-700 dark:bg-amber-500/15 dark:border-amber-500/40 font-mono text-[10px] font-bold uppercase tracking-wider dark:text-amber-300 shrink-0">
                    TRENDING
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  VMware workloads to{' '}
                  <Link
                    to="/nc2-on-azure"
                    className="text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300 underline underline-offset-4 font-medium"
                  >
                    NC2 on Azure migration
                  </Link>
                  . Runbook-driven wave planning and DR.
                </p>
              </div>
              <Link
                to="/nc2-on-azure"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-800 dark:bg-amber-500/10 dark:hover:bg-amber-500/20 dark:border-amber-500/40 dark:text-amber-200 font-semibold text-sm transition-colors"
              >
                <span>Explore NC2 Path →</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>

            {/* Card 2: Azure VMware Solution */}
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-cyan-400/60 p-6 flex flex-col justify-between gap-5 transition-colors shadow-sm">
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Azure VMware Solution (AVS)
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Lift-and-shift VMware to{' '}
                  <Link
                    to="/azure-vmware-solution"
                    className="text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300 underline underline-offset-4 font-medium"
                  >
                    Azure VMware Solution
                  </Link>
                  . HCX migration, NSX-T zero-trust, ANF storage.
                </p>
              </div>
              <Link
                to="/azure-vmware-solution"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200 text-blue-600 dark:bg-slate-950 dark:hover:bg-slate-800 dark:border-slate-700 dark:text-cyan-400 font-semibold text-sm transition-colors"
              >
                <span>Explore AVS Path →</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>

            {/* Card 3: GCVE & VMC */}
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-cyan-400/60 p-6 flex flex-col justify-between gap-5 transition-colors shadow-sm">
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">GCVE &amp; VMC</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Google Cloud VMware Engine and VMware Cloud on AWS architecture and migration.
                </p>
              </div>
              <Link
                to="/gcve-vmc"
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200 text-blue-600 dark:bg-slate-950 dark:hover:bg-slate-800 dark:border-slate-700 dark:text-cyan-400 font-semibold text-sm transition-colors"
              >
                <span>Explore GCVE/VMC →</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 2 — PROOF STRIP */}
      <section className="bg-white dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROOF_METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 px-5 py-4"
              >
                <div className="font-mono text-2xl sm:text-3xl font-bold text-blue-600 dark:text-cyan-400 tabular-nums">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 3 — NC2 ON AZURE SPOTLIGHT */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400">
                TRENDING SERVICE · NC2 ON AZURE
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
                Nutanix NC2 on Azure: Enterprise VMware Migration &amp; DR
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Transition vSphere estates off legacy hypervisor licensing with a structured{' '}
                <Link
                  to="/nc2-on-azure"
                  className="text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300 underline underline-offset-4 font-medium"
                >
                  NC2 on Azure migration
                </Link>{' '}
                architecture engineered for deterministic cutover windows.
              </p>

              <ul className="space-y-3.5 text-sm sm:text-base text-slate-700 dark:text-slate-200">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span>Runbook-driven wave planning from on-prem VMware to NC2</span>
                </li>
                <li className="flex items-start gap-3">
                  <Cpu className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span>Nutanix Move migration with zero business-hour downtime</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span>Disaster recovery with RPO 5–15 min / RTO 1–2 hr</span>
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span>NCP-CI-Azure 6.10 certified architecture</span>
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  to="/nc2-on-azure"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-slate-950 font-bold text-sm transition-colors shadow-sm"
                >
                  <span>See NC2 Architecture →</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
                <div className="flex items-center justify-between px-4 py-3 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 font-semibold">
                    <Terminal className="w-4 h-4 shrink-0" />
                    <span>nc2-azure-migration-path.txt</span>
                  </div>
                  <span className="text-slate-500">AHV · MOVE</span>
                </div>
                <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm space-y-4 text-slate-700 dark:text-slate-200">
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-4 text-blue-700 dark:text-cyan-400 font-semibold leading-relaxed">
                    On-Prem VMware → (via Nutanix Move) → NC2 on Azure → Nutanix Leap / Zerto DR
                  </div>
                  <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <span className="text-slate-500 dark:text-slate-400">01. Source</span>
                      <span className="font-medium text-slate-900 dark:text-slate-200">
                        vSphere ESXi + RVTools Audit
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <span className="text-slate-500 dark:text-slate-400">02. Replication</span>
                      <span className="font-medium text-slate-900 dark:text-slate-200">
                        Nutanix Move + VirtIO Prep
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <span className="text-slate-500 dark:text-slate-400">03. Target</span>
                      <span className="font-medium text-slate-900 dark:text-slate-200">
                        Azure Bare-Metal NC2 (AHV / DSF)
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 dark:text-slate-400">04. Resilience</span>
                      <span className="text-amber-700 dark:text-amber-300 font-semibold">
                        RPO 5–15 min · RTO 1–2 hr
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 4 — AZURE VMWARE SOLUTION (AVS) SECTION */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
          <div className="max-w-4xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
              ENTERPRISE MIGRATION · AZURE VMware SOLUTION
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
              Azure VMware Solution: Lift-and-Shift with Zero Business-Hour Downtime
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Preserve existing vSphere operations while scaling into Microsoft Azure via{' '}
              <Link
                to="/azure-vmware-solution"
                className="text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300 underline underline-offset-4 font-medium"
              >
                Azure VMware Solution
              </Link>{' '}
              with ExpressRoute FastPath and decoupled storage engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 flex items-start gap-3.5">
              <Network className="w-5 h-5 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
              <span className="text-sm sm:text-base text-slate-700 dark:text-slate-200">
                HCX Network Extension L2 stretching
              </span>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 flex items-start gap-3.5">
              <HardDrive className="w-5 h-5 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
              <span className="text-sm sm:text-base text-slate-700 dark:text-slate-200">
                ANF external NFS datastore for decoupled storage sizing
              </span>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 flex items-start gap-3.5">
              <Shield className="w-5 h-5 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
              <span className="text-sm sm:text-base text-slate-700 dark:text-slate-200">
                NSX-T microsegmentation with Aria Operations for Networks discovery
              </span>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 flex items-start gap-3.5">
              <Cpu className="w-5 h-5 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
              <span className="text-sm sm:text-base text-slate-700 dark:text-slate-200">
                <Link
                  to="/tools"
                  className="text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300 underline underline-offset-4 font-medium"
                >
                  AVS sizing calculator included
                </Link>
              </span>
            </div>
          </div>

          <div>
            <Link
              to="/azure-vmware-solution"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-bold text-sm transition-colors shadow-sm"
            >
              <span>See AVS Architecture →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SCREEN 5 — FREE ENGINEERING TOOLS */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
              FREE ENGINEERING WORKBENCH · 6 TOOLS
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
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
                  className="group rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-cyan-400/60 p-6 flex flex-col justify-between gap-4 transition-colors shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-slate-950 border border-blue-200 dark:border-slate-700 flex items-center justify-center text-blue-600 dark:text-cyan-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-blue-600 dark:text-cyan-400 inline-flex items-center gap-1.5">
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
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-blue-600 dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-700 dark:text-cyan-400 font-bold text-sm transition-colors shadow-sm"
            >
              <span>Open Workbench →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SCREEN 6 — CASE STUDIES */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
              PROOF · ANONYMISED CASE STUDIES
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
              Enterprise Migrations Delivered Across 14+ Government Entities
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {FEATURED_CASE_STUDIES.map((cs) => (
              <Link
                key={cs.title}
                to={cs.to}
                className="group rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-cyan-400/60 p-6 sm:p-8 flex flex-col justify-between gap-5 transition-colors shadow-sm"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {cs.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-700 dark:text-slate-200 tabular-nums">
                    {cs.highlights.map((metric) => (
                      <span
                        key={metric}
                        className="px-2.5 py-1 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {cs.summary}
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-cyan-400 inline-flex items-center gap-1.5">
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors"
            >
              <span>View all 7 case studies →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SCREEN 7 — BOOK BRIEFING CTA */}
      <section className="bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-cyan-400/40 p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-sm">
            <div className="space-y-4 max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
                DIRECT ARCHITECTURAL REVIEW · NO SALES TEAM
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
                Zero-Cost Technical Architecture Briefing
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Review your RVTools inventory, cluster sizing trade-offs across NC2 on Azure, AVS, GCVE, or VMC, and DR runbook requirements directly with the principal architect.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {CERTIFICATIONS.map((cert) => (
                  <span
                    key={cert}
                    className="px-2.5 py-1 rounded bg-slate-50 dark:bg-slate-950 border border-blue-200 dark:border-cyan-400/40 font-mono text-[11px] text-slate-700 dark:text-slate-200"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={handleBookBriefing}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-bold text-base transition-colors shrink-0 cursor-pointer shadow-sm"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book Briefing</span>
            </button>
          </div>

          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 text-center">
            Founder-led advisory. No sales team. Direct access to Wasim Sayyed.
          </p>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
