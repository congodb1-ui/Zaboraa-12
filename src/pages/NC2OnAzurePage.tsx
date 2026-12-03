// NC2OnAzurePage — /nc2-on-azure — built by AI Studio 2026-12-02
// FAQ Schema + Accordion — NC2 on Azure — built by AI Studio 2026-12-02
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCustomization } from '../context/CustomizationContext';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  Cpu,
  HardDrive,
  Network,
  Shield,
  Terminal
} from 'lucide-react';

export interface NC2OnAzurePageProps {
  onBookBriefing?: () => void;
}

const MIGRATION_STEPS = [
  {
    step: '01',
    title: 'Discovery & RVTools Analysis',
    summary:
      'Inventory on-prem VMware VMs, storage, and networking using RVTools. Identify compatibility issues with AHV.',
    detail:
      'Audit virtual hardware versions, multi-writer flags, physical-mode RDMs, legacy E1000 NICs, and snapshot chains before wave sequencing.'
  },
  {
    step: '02',
    title: 'NC2 Cluster Sizing',
    summary:
      'Size the Nutanix NC2 node count using CPU/RAM/storage projections. Account for RF2 redundancy and growth.',
    detail:
      'Model Azure bare-metal AN36, AN36P, AN64, or AN100 capacity with Distributed Storage Fabric (DSF) RF2/RF3 overhead and N+1 failover headroom.'
  },
  {
    step: '03',
    title: 'Nutanix Move Migration',
    summary:
      'Use Nutanix Move to replicate VMs from vSphere to AHV. Seed transfer over ExpressRoute. Cutover in maintenance window.',
    detail:
      'Automated VirtIO driver injection, SCSI controller translation, and incremental snapshot delta sync minimize maintenance window exposure.'
  },
  {
    step: '04',
    title: 'NSX-T / VNet Integration',
    summary:
      'Connect NC2 workloads to Azure VNet using VNet peering or ExpressRoute. Apply security groups.',
    detail:
      'Align Nutanix Flow Virtual Networking overlays with Azure Route Server, ExpressRoute gateways, and enterprise egress firewall policies.'
  },
  {
    step: '05',
    title: 'DR Validation',
    summary:
      'Configure SRM or Zerto for NC2. Test failover. Achieve RPO 5–15 min / RTO 1–2 hr.',
    detail:
      'Execute non-disruptive recovery rehearsals, validate DNS/IP orchestration, and certify SLA compliance in production runbooks.'
  }
];

const COMPARISON_ROWS = [
  {
    criterion: 'Hypervisor',
    nc2: 'Nutanix AHV',
    avs: 'VMware vSphere'
  },
  {
    criterion: 'VMware license required',
    nc2: 'No (exit VMware licensing)',
    avs: 'Yes (included in service price)'
  },
  {
    criterion: 'Best for',
    nc2: 'VMware license exit, Nutanix-native workloads',
    avs: 'Pure lift-and-shift, keeping vSphere tools'
  },
  {
    criterion: 'Storage model',
    nc2: 'Nutanix DSF (distributed storage fabric)',
    avs: 'vSAN or Azure NetApp Files'
  },
  {
    criterion: 'Migration tool',
    nc2: 'Nutanix Move',
    avs: 'VMware HCX'
  },
  {
    criterion: 'Zaboraa certified',
    nc2: 'NCP-CI-Azure 6.10 ✓',
    avs: 'VCAP-DCV Design 2023 ✓'
  }
];

const NC2_FAQS = [
  {
    question: 'What is the difference between NC2 on Azure and Azure VMware Solution (AVS)?',
    answer:
      'NC2 on Azure runs Nutanix AHV as the hypervisor on Azure bare-metal nodes, eliminating the need for VMware licensing entirely. Azure VMware Solution (AVS) runs VMware vSphere on Azure bare-metal and requires VMware licensing included in the service price. NC2 is the preferred path for organisations exiting VMware licensing under the Broadcom acquisition. AVS is preferred for pure lift-and-shift where maintaining vSphere tooling is a priority.'
  },
  {
    question: 'How long does an NC2 on Azure migration take?',
    answer:
      'A typical 50–100 VM wave migrates within a planned maintenance window using Nutanix Move, with pre-seeding over ExpressRoute completed in advance. The actual cutover phase for a prepared wave is typically under 4 hours. Full programme timelines for 300+ VM estates run 8–16 weeks including discovery, sizing, staging, and DR validation.'
  },
  {
    question: 'Does NC2 on Azure require a VMware license?',
    answer:
      'No. NC2 on Azure uses Nutanix AHV as the hypervisor, which does not require a VMware vSphere license. This is one of the primary reasons enterprises are choosing NC2 as their VMware exit path following the Broadcom acquisition of VMware, which has increased licensing costs significantly.'
  },
  {
    question: 'What is Nutanix Move and how does it work for NC2 migration?',
    answer:
      'Nutanix Move is a free VM migration tool that replicates virtual machines from VMware vSphere (ESXi) to Nutanix AHV. It works by seeding VM disk data asynchronously over ExpressRoute before the cutover window, then performing a final delta sync and cutover during a brief maintenance window. It automatically injects VirtIO storage and network drivers, eliminating manual driver work.'
  },
  {
    question: 'What RPO and RTO can NC2 on Azure disaster recovery achieve?',
    answer:
      'With a properly architected DR solution on NC2 — using VMware SRM, Zerto, or Nutanix Leap — target RPO of 5–15 minutes and RTO of 1–2 hours is achievable for enterprise workloads. These targets are validated through non-disruptive test failover drills before go-live.'
  }
];

export function NC2FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section data-theme-container="dark" className="border-b border-[#334155]/70 bg-[#020617]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="space-y-3 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22d3ee]">
            FAQ · NC2 ON AZURE
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Frequently Asked Questions — NC2 on Azure
          </h2>
        </div>

        <div className="space-y-3">
          {NC2_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-xl bg-[#0f172a] border border-[#334155] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40 transition-colors"
                >
                  <span className="font-semibold text-sm sm:text-base text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#22d3ee] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 pt-1 text-sm text-slate-400 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function NC2OnAzurePage({ onBookBriefing }: NC2OnAzurePageProps) {
  const { setIsBriefingModalOpen } = useCustomization();

  const handleBookBriefing = () => {
    if (onBookBriefing) {
      onBookBriefing();
      return;
    }
    setIsBriefingModalOpen(true);
  };

  return (
    <div className="bg-[#020617] text-slate-100">
      {/* SECTION 1 — HERO */}
      <section
        data-theme-container="dark"
        className="relative border-b border-[#334155]/70 bg-[#020617]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.08),_transparent_55%)]"
        />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-500/15 border border-amber-500/40 font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
            <span>TRENDING: NC2 on Azure</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12] [text-wrap:balance]">
            NC2 on Azure Migration: Enterprise VMware to Nutanix Architecture
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Runbook-driven VMware workload migration to Nutanix Cloud Clusters (NC2) on Microsoft Azure. Minimal downtime. Certified architecture by Wasim Sayyed, NCP-CI-Azure 6.10.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/tools#nc2"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#22d3ee] hover:bg-cyan-300 text-[#020617] font-bold text-sm sm:text-base transition-colors"
            >
              <Cpu className="w-4 h-4 shrink-0" />
              <span>Try NC2 Assessment Tool</span>
            </Link>
          </div>

          <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
            <div className="rounded-lg bg-[#0f172a] border border-[#334155] px-4 py-3">
              <div className="text-[#22d3ee] font-bold text-lg">13+</div>
              <div className="text-slate-300">Years Enterprise Infra</div>
            </div>
            <div className="rounded-lg bg-[#0f172a] border border-[#334155] px-4 py-3">
              <div className="text-[#22d3ee] font-bold text-lg">25+</div>
              <div className="text-slate-300">Hyperscaler Migrations</div>
            </div>
            <div className="rounded-lg bg-[#0f172a] border border-[#334155] px-4 py-3">
              <div className="text-amber-300 font-bold text-lg">NCP-CI-Azure</div>
              <div className="text-slate-300">6.10 Certified Design</div>
            </div>
            <div className="rounded-lg bg-[#0f172a] border border-[#334155] px-4 py-3">
              <div className="text-[#22d3ee] font-bold text-lg">RPO 5–15m</div>
              <div className="text-slate-300">RTO 1–2 hr SLA</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — WHAT IS NC2 ON AZURE */}
      <section data-theme-container="dark" className="border-b border-[#334155]/70 bg-[#0f172a]/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22d3ee]">
              PLATFORM FUNDAMENTALS · NUTANIX ON AZURE BARE-METAL
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
              What Is Nutanix Cloud Clusters (NC2) on Azure?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Nutanix Cloud Clusters (NC2) on Azure is an enterprise cloud infrastructure service that runs Nutanix AOS software directly on dedicated Microsoft Azure bare-metal nodes, allowing VMware workloads to migrate onto the Nutanix AHV hypervisor while running natively inside an Azure region. Unlike nested virtualization platforms, NC2 operates with single-tenant bare-metal isolation, Distributed Storage Fabric (DSF) data locality, and direct Azure Virtual Network integration through native Azure VNet flow routing and ExpressRoute circuits.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              NC2 differs fundamentally from Azure VMware Solution (AVS) in both hypervisor architecture and licensing economics. While AVS runs VMware vSphere, vSAN, and NSX-T for lift-and-shift continuity, NC2 replaces the ESXi stack with Nutanix AHV—making it the preferred architectural path for organisations seeking a structured exit from VMware licensing following the Broadcom acquisition. Using Nutanix Move as the orchestration and replication engine, engineering teams pre-seed virtual machine disks asynchronously over ExpressRoute, inject VirtIO storage and network drivers automatically, and execute deterministic maintenance-window cutovers with zero business-hour downtime and full NC2 disaster recovery protection on Azure.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl bg-[#0f172a] border border-[#334155] overflow-hidden">
              <div className="px-4 py-3 bg-[#020617] border-b border-[#334155] flex items-center justify-between font-mono text-xs text-slate-400">
                <span className="flex items-center gap-2 text-[#22d3ee]">
                  <Terminal className="w-4 h-4" />
                  <span>nc2-azure-stack.spec</span>
                </span>
                <span>AZURE BARE-METAL</span>
              </div>
              <div className="p-5 font-mono text-xs space-y-3 text-slate-300">
                <div className="p-3 rounded bg-[#020617] border border-[#334155]">
                  <div className="text-amber-300 font-semibold">Hypervisor &amp; Control Plane</div>
                  <div className="mt-1">Nutanix AHV + Prism Central HA</div>
                </div>
                <div className="p-3 rounded bg-[#020617] border border-[#334155]">
                  <div className="text-[#22d3ee] font-semibold">Storage Layer</div>
                  <div className="mt-1">Distributed Storage Fabric (RF2 / RF3) + NVMe Tiering</div>
                </div>
                <div className="p-3 rounded bg-[#020617] border border-[#334155]">
                  <div className="text-[#22d3ee] font-semibold">Network &amp; Security</div>
                  <div className="mt-1">Flow Virtual Networking + Azure VNet / ExpressRoute</div>
                </div>
                <div className="p-3 rounded bg-[#020617] border border-[#334155]">
                  <div className="text-[#22d3ee] font-semibold">Migration &amp; DR Engine</div>
                  <div className="mt-1">Nutanix Move + SRM/Zerto or Leap DR (RPO 5–15 min)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — MIGRATION PATH */}
      <section data-theme-container="dark" className="border-b border-[#334155]/70 bg-[#020617]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22d3ee]">
              EXECUTION METHODOLOGY · 5-STAGE RUNBOOK
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              VMware to Nutanix NC2 on Azure Migration Path
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Every Nutanix NC2 Azure migration executes against pre-validated engineering gates so guest OS drivers, ExpressRoute throughput, and Azure VNet routing are certified prior to application cutover.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {MIGRATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-[#0f172a] border border-[#334155] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="font-mono text-xs font-bold text-amber-300">STAGE {item.step}</div>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{item.summary}</p>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed border-t border-[#334155]/70 pt-3">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — WHY NC2 OVER AVS */}
      <section data-theme-container="dark" className="border-b border-[#334155]/70 bg-[#0f172a]/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22d3ee]">
              ARCHITECTURAL TRADE-OFF MATRIX
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              NC2 on Azure vs Azure VMware Solution (AVS)
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Selecting between Nutanix NC2 on Azure and Azure VMware Solution depends on whether your organisation prioritises full VMware license elimination or native vSphere tooling continuity.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#334155] bg-[#0f172a]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#334155] bg-[#020617] font-mono text-xs uppercase tracking-wider text-slate-300">
                  <th className="py-3.5 px-5">Architecture Dimension</th>
                  <th className="py-3.5 px-5 text-amber-300">NC2 on Azure</th>
                  <th className="py-3.5 px-5 text-[#22d3ee]">Azure VMware Solution (AVS)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#334155]/70">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion}>
                    <td className="py-3.5 px-5 font-semibold text-white">{row.criterion}</td>
                    <td className="py-3.5 px-5 text-slate-200">{row.nc2}</td>
                    <td className="py-3.5 px-5 text-slate-300">{row.avs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            Need to retain vSphere, HCX, and NSX-T operational tooling in Azure instead of replatforming to AHV? Compare the full{' '}
            <Link
              to="/azure-vmware-solution"
              className="text-[#22d3ee] hover:text-cyan-300 underline underline-offset-4 font-semibold"
            >
              Azure VMware Solution
            </Link>{' '}
            architecture path and storage decoupling model.
          </p>
        </div>
      </section>

      {/* SECTION 5 — PROOF */}
      <section data-theme-container="dark" className="border-b border-[#334155]/70 bg-[#020617]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22d3ee]">
              VERIFIED PRODUCTION DELIVERY
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Enterprise &amp; Government Migration Proof
            </h2>
          </div>

          <div className="rounded-xl bg-[#0f172a] border border-[#334155] p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-white">
                Middle East Government Entity — NC2 Architecture
              </h3>
              <span className="px-3 py-1 rounded bg-[#020617] border border-[#334155] font-mono text-xs text-slate-400">
                Anonymised by policy
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs sm:text-sm">
              <div className="rounded-lg bg-[#020617] border border-[#334155] p-4">
                <div className="text-[#22d3ee] font-bold">50–100 VMs migrated</div>
                <div className="text-slate-400 mt-1">Staged Nutanix Move waves</div>
              </div>
              <div className="rounded-lg bg-[#020617] border border-[#334155] p-4">
                <div className="text-emerald-400 font-bold">Zero business-hour downtime</div>
                <div className="text-slate-400 mt-1">Runbook-driven maintenance cutover</div>
              </div>
              <div className="rounded-lg bg-[#020617] border border-[#334155] p-4">
                <div className="text-amber-300 font-bold">RPO 5–15 min / RTO 1–2 hr</div>
                <div className="text-slate-400 mt-1">Validated failover choreography</div>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Delivered sovereign workload mobility from legacy on-premises vSphere clusters onto redundant bare-metal infrastructure with deterministic pre-checks, segmented management planes, and tested disaster recovery orchestration validated across formal change-board drills.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6 — NC2 ASSESSMENT TOOL CTA */}
      <section data-theme-container="dark" className="border-b border-[#334155]/70 bg-[#0f172a]/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="rounded-xl bg-[#0f172a] border border-[#22d3ee]/40 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-xs text-[#22d3ee] uppercase">
                <HardDrive className="w-4 h-4" />
                <span>BROWSER-BASED ASSESSMENT UTILITY</span>
              </div>
              <h2 className="text-2xl font-bold text-white">Use the Free NC2 Assessment Tool</h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Upload your RVTools export and get an NC2 sizing estimate, AHV compatibility report, and wave plan in your browser. No login required.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#22d3ee] hover:bg-cyan-300 text-[#020617] font-bold text-sm transition-colors shrink-0"
            >
              <span>Open NC2 Assessment →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7 — FAQ ACCORDION */}
      <NC2FAQSection />

      {/* SECTION 8 — BOOK BRIEFING */}
      <section data-theme-container="dark" className="bg-[#020617]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-2xl bg-[#0f172a] border border-[#334155] p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22d3ee]">
                WASIM SAYYED · NCP-CI-AZURE 6.10 · PRINCIPAL ARCHITECT
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Book a Zero-Cost NC2 Architecture Briefing
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Direct access to Wasim Sayyed. No sales team. Walk away with a sizing estimate and migration roadmap.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#22d3ee]" />
                  <span>AN36 / AN36P / AN64 Node Sizing</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Network className="w-4 h-4 text-[#22d3ee]" />
                  <span>ExpressRoute &amp; VNet Peering Review</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#22d3ee]" />
                  <span>NDA Protected</span>
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleBookBriefing}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg bg-[#22d3ee] hover:bg-cyan-300 text-[#020617] font-bold text-base transition-colors shrink-0 cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book NC2 Briefing</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
