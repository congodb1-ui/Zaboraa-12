// AVSPage — /azure-vmware-solution — built by AI Studio 2026-12-02 (Light Theme + Dark Mode Support)
// FAQ Schema + Accordion — Azure VMware Solution — built by AI Studio 2026-12-02
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCustomization } from '../context/CustomizationContext';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Cpu,
  HardDrive,
  Layers,
  Network,
  Shield,
  ShieldCheck,
  Terminal
} from 'lucide-react';

export interface AVSPageProps {
  onBookBriefing?: () => void;
}

const AVS_MIGRATION_STEPS = [
  {
    step: '01',
    title: 'RVTools Discovery',
    description:
      'Analyse on-prem VMware inventory for AVS compatibility. Identify vSAN storage requirements and NSX-T dependency mapping using Aria Operations for Networks (vRNI) IPFIX flow discovery.'
  },
  {
    step: '02',
    title: 'AVS Cluster Sizing',
    description:
      'Size AV36P or AV52 node count using CPU, RAM, and vSAN storage projections. Decouple external storage using Azure NetApp Files (ANF) to prevent cluster over-provisioning.'
  },
  {
    step: '03',
    title: 'HCX Migration',
    description:
      'Deploy HCX Connector on-prem and HCX Cloud in AVS. Use Replication-Assisted vMotion (RAV) for Tier-0 VMs, Bulk migration for the rest. Extend L2 with Network Extension (NE).'
  },
  {
    step: '04',
    title: 'NSX-T Microsegmentation',
    description:
      'Discover east-west traffic flows before cutover using vRNI IPFIX. Convert flows to NSX-T Distributed Firewall (DFW) rules. Apply zero-trust segmentation by application tier.'
  },
  {
    step: '05',
    title: 'DR & Validation',
    description:
      'Configure VMware Site Recovery Manager (SRM) between on-prem and AVS (or AVS-to-AVS across regions). Run non-disruptive test failover. Target RPO 5–15 min / RTO 1–2 hr.'
  }
];

const AVS_FAQS = [
  {
    question: 'How many AVS nodes do I need for my VMware workloads?',
    answer:
      "AVS node count is determined by CPU, RAM, and vSAN storage requirements of your VM inventory. A common mistake is letting storage demand drive node count upward unnecessarily. Zaboraa's approach decouples external storage using Azure NetApp Files (ANF) as an NFS datastore inside AVS, separating the storage scaling axis from compute — typically reducing node count by 30–50% in storage-heavy environments."
  },
  {
    question: 'What is VMware HCX and do I need it for AVS migration?',
    answer:
      'VMware HCX is the standard migration engine for AVS. It provides live vMotion, Replication-Assisted vMotion (RAV) for large VMs, Bulk migration for non-critical workloads, and L2 Network Extension to stretch on-prem VLANs into AVS without IP changes. HCX is included in AVS at no additional cost and is the recommended migration path for most enterprises.'
  },
  {
    question: 'Can I use my existing storage with Azure VMware Solution?',
    answer:
      "AVS includes vSAN storage built into the nodes, but you can also attach Azure NetApp Files (ANF) as an external NFS datastore. ANF is recommended for large storage footprints to avoid over-provisioning nodes for storage alone. This is called the decoupled storage architecture and is a core part of Zaboraa's AVS sizing methodology."
  },
  {
    question: 'What is the difference between AVS and VMware Cloud on AWS (VMC)?',
    answer:
      'Both run native VMware vSphere on bare-metal in a hyperscaler. The key differences are: AVS is a Microsoft first-party service with deeper Azure native integration (ExpressRoute, ANF, Azure AD); VMC on AWS is a VMware/AWS joint offering with deeper AWS native integration (FSx for NetApp ONTAP, Transit Gateway). The choice is typically driven by which hyperscaler the organisation has a primary commercial relationship with.'
  },
  {
    question: 'How is NSX-T microsegmentation deployed in AVS?',
    answer:
      "NSX-T is included in AVS and provides east-west microsegmentation via the Distributed Firewall (DFW). Zaboraa's approach uses Aria Operations for Networks (vRNI) with IPFIX flow discovery to map all east-west traffic before writing a single DFW rule — ensuring no application is inadvertently blocked at cutover. This zero-trust discovery-first approach is part of every Zaboraa AVS engagement."
  }
];

export function AVSFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/35">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="space-y-3 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
            FAQ · AZURE VMWARE SOLUTION
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Frequently Asked Questions — Azure VMware Solution
          </h2>
        </div>

        <div className="space-y-3">
          {AVS_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-100/70 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <span className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-blue-600 dark:text-cyan-400 shrink-0 transition-transform duration-200 ${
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
                    <p className="px-6 pb-5 pt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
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

export default function AVSPage({ onBookBriefing }: AVSPageProps) {
  const { setIsBriefingModalOpen } = useCustomization();

  const handleBookBriefing = () => {
    if (onBookBriefing) {
      onBookBriefing();
      return;
    }
    setIsBriefingModalOpen(true);
  };

  return (
    <div className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* SECTION 1 — HERO */}
      <section className="relative border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.06),_transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.08),_transparent_55%)]"
        />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
            MICROSOFT FIRST-PARTY SDDC · EXPRESSROUTE FASTPATH · HCX
          </p>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12] [text-wrap:balance]">
            Azure VMware Solution (AVS): Enterprise Migration &amp; Architecture
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Lift-and-shift VMware workloads to Azure VMware Solution with zero business-hour downtime. HCX migration, NSX-T zero-trust, ANF decoupled storage — architected by Wasim Sayyed, VCAP-DCV Design 2023.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/tools#avs"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-bold text-sm sm:text-base transition-colors shadow-sm"
            >
              <Cpu className="w-4 h-4 shrink-0" />
              <span>Try AVS Sizing Tool</span>
            </Link>
          </div>

          <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
            <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3 shadow-sm">
              <div className="text-blue-600 dark:text-cyan-400 font-bold text-lg">13+</div>
              <div className="text-slate-600 dark:text-slate-300">Years VMware Infra</div>
            </div>
            <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3 shadow-sm">
              <div className="text-blue-600 dark:text-cyan-400 font-bold text-lg">25+</div>
              <div className="text-slate-600 dark:text-slate-300">Hyperscaler Migrations</div>
            </div>
            <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3 shadow-sm">
              <div className="text-blue-600 dark:text-cyan-400 font-bold text-lg">VCAP-DCV</div>
              <div className="text-slate-600 dark:text-slate-300">Design 2023 Certified</div>
            </div>
            <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-3 shadow-sm">
              <div className="text-blue-600 dark:text-cyan-400 font-bold text-lg">VCP-NV</div>
              <div className="text-slate-600 dark:text-slate-300">2023 NSX-T Design</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — WHAT IS AVS */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
          <div className="max-w-4xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
              SERVICE ARCHITECTURE · NATIVE VSPHERE ON AZURE
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              What Is Azure VMware Solution (AVS)?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Azure VMware Solution (AVS) is a Microsoft first-party service that delivers dedicated, single-tenant Azure bare-metal clusters running full VMware vSphere, vSAN, and NSX-T directly inside global Azure regions. Because the underlying hypervisor, virtual hardware semantics, and vCenter APIs mirror an on-premises enterprise SDDC, organisations migrate critical virtual machines into Azure without re-platforming, rewriting automation scripts, or re-architecting operating systems.
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Using ExpressRoute FastPath and Global Reach transit, AVS establishes deterministic low-latency connectivity back to on-premises datacenters while placing workloads on the same internal backbone as native Azure Virtual Networks, Azure NetApp Files, and PaaS data platforms. VMware HCX serves as the standard workload mobility engine—stretching Layer-2 VLAN segments safely during phased cutovers so production services transition with minimal disruption and consistent operational governance.
            </p>
          </div>

          <div className="rounded-xl bg-amber-50/70 dark:bg-slate-950 border border-amber-300 dark:border-amber-500/40 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-slate-700 dark:text-slate-200">
              Considering a VMware license exit? See our{' '}
              <Link
                to="/nc2-on-azure"
                className="text-amber-700 hover:text-amber-800 dark:text-amber-300 dark:hover:text-amber-200 underline underline-offset-4 font-semibold"
              >
                NC2 on Azure
              </Link>{' '}
              path →
            </p>
            <Link
              to="/nc2-on-azure"
              className="font-mono text-xs text-amber-700 hover:text-amber-800 dark:text-amber-300 dark:hover:text-amber-200 inline-flex items-center gap-1 shrink-0 font-semibold"
            >
              <span>Compare NC2 Path</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3 — ZABORAA AVS MIGRATION PATH */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
              5-STEP DELIVERY METHODOLOGY
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Zaboraa AVS Migration Path
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Every AVS migration programme follows a deterministic sequence combining inventory discovery, right-sized cluster economics, phased HCX replication, and zero-trust security cutover.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {AVS_MIGRATION_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="space-y-2.5">
                  <div className="font-mono text-xs font-bold text-blue-600 dark:text-cyan-400">
                    STEP {item.step}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {idx === 4 && (
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                    See full{' '}
                    <Link
                      to="/azure-vmware-solution-dr"
                      className="text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300 underline underline-offset-4 font-semibold"
                    >
                      disaster recovery architecture
                    </Link>
                    .
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — AVS STORAGE ARCHITECTURE */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
              INFRASTRUCTURE ECONOMICS · EXTERNAL NFS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
              Decoupled Storage: Prevent AVS Cluster Over-Provisioning
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              The most common and costly Azure VMware Solution sizing mistake is landing all virtual machine capacity onto local vSAN disk groups inside bare-metal AV36P or AV52 hosts. Because vSAN ties raw NVMe capacity directly to physical ESXi node count, storage-heavy file servers, historical SQL archives, and backup repositories force teams to purchase extra bare-metal nodes solely for disk space—leaving expensive CPU cores and memory heavily underutilised.
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Zaboraa&apos;s reference architecture avoids cluster over-provisioning by decoupling bulk storage onto Azure NetApp Files (ANF) mounted directly as an external NFSv3 datastore inside AVS. Separating the storage scaling axis from the compute scaling axis typically cuts required bare-metal node count by 30–50% in storage-intensive environments while keeping sub-millisecond datastore performance over ExpressRoute-backed Azure infrastructure. The exact same decoupled NFS strategy applies cleanly to AWS VMC deployments using Amazon FSx for NetApp ONTAP.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
              <div className="px-4 py-3 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between font-mono text-xs text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-2 text-blue-600 dark:text-cyan-400 font-semibold">
                  <Terminal className="w-4 h-4" />
                  <span>anf-storage-decoupling.diff</span>
                </span>
                <span>AV36P / AV52</span>
              </div>
              <div className="p-5 font-mono text-xs space-y-3">
                <div className="rounded bg-white dark:bg-slate-950 border border-rose-300 dark:border-rose-500/40 p-3.5 text-slate-600 dark:text-slate-300">
                  <div className="text-rose-600 dark:text-rose-400 font-bold mb-1">
                    - vSAN-Only Sizing Trap
                  </div>
                  <div>Storage demand dictates cluster host count; idle compute &amp; memory wasted.</div>
                </div>
                <div className="rounded bg-white dark:bg-slate-950 border border-emerald-300 dark:border-emerald-500/40 p-3.5 text-slate-700 dark:text-slate-200">
                  <div className="text-emerald-700 dark:text-emerald-400 font-bold mb-1">
                    + ANF External NFS Datastore
                  </div>
                  <div>
                    Compute nodes sized strictly to CPU/RAM demand; 30–50% host reduction on storage-heavy estates.
                  </div>
                </div>
                <div className="rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-3.5 text-slate-600 dark:text-slate-300">
                  <div className="text-blue-600 dark:text-cyan-400 font-bold mb-1">
                    Cross-Cloud Parallel
                  </div>
                  <div>AWS VMC achieves identical separation using Amazon FSx for NetApp ONTAP.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — NSX-T ZERO-TRUST SECTION */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
              SECURITY ARCHITECTURE · VCP-NV 2023 DESIGN
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
              NSX-T Microsegmentation Before, During, and After Migration
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Migration windows should strengthen lateral security posture rather than carrying flat legacy VLAN exposure into Azure. Every workload group transitions through three telemetry-backed microsegmentation stages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 font-mono text-xs text-blue-600 dark:text-cyan-400 uppercase font-semibold">
                <Network className="w-4 h-4" />
                <span>Pre-Migration</span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                Use vRNI IPFIX flow discovery to map all east-west traffic before writing a single DFW rule.
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 font-mono text-xs text-blue-600 dark:text-cyan-400 uppercase font-semibold">
                <Layers className="w-4 h-4" />
                <span>During Migration</span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                Extend NSX-T segments to on-prem via HCX Network Extension. Maintain policy continuity.
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 font-mono text-xs text-blue-600 dark:text-cyan-400 uppercase font-semibold">
                <Shield className="w-4 h-4" />
                <span>Post-Migration</span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                Enforce zero-trust by application tier. VCP-NV 2023 certified design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — PROOF */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
              VERIFIED PRODUCTION DELIVERY
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Sovereign AVS Production Track Record
            </h2>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Middle East Government — AVS Sovereign Cloud Migration
              </h3>
              <span className="px-3 py-1 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-500 dark:text-slate-400">
                Anonymised by policy
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono text-xs sm:text-sm">
              <div className="rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-4">
                <div className="text-blue-600 dark:text-cyan-400 font-bold">100–300 VMs</div>
                <div className="text-slate-500 dark:text-slate-400 mt-1">Production estate scale</div>
              </div>
              <div className="rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-4">
                <div className="text-blue-600 dark:text-cyan-400 font-bold">HCX RAV migration</div>
                <div className="text-slate-500 dark:text-slate-400 mt-1">Live state transfer</div>
              </div>
              <div className="rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-4">
                <div className="text-blue-600 dark:text-cyan-400 font-bold">
                  NSX-T zero-trust enforced
                </div>
                <div className="text-slate-500 dark:text-slate-400 mt-1">Tiered DFW policies</div>
              </div>
              <div className="rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-4">
                <div className="text-emerald-700 dark:text-emerald-400 font-bold">
                  Zero business-hour downtime
                </div>
                <div className="text-slate-500 dark:text-slate-400 mt-1">Verified cutover runbook</div>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Across sovereign public-sector migration programmes, standardised pre-migration discovery using RVTools and Aria Operations for Networks eliminated hidden East-West firewall breaks and storage sizing surprises prior to ExpressRoute FastPath turn-up. By pairing HCX Replication-Assisted vMotion for latency-sensitive databases with Bulk migration waves for application tiers and decoupled Azure NetApp Files NFS storage, each department transitioned inside approved maintenance windows without disrupting citizen services or operational compliance postures.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 7 — AVS SIZING TOOL CTA */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-cyan-400/40 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-xs text-blue-600 dark:text-cyan-400 uppercase">
                <HardDrive className="w-4 h-4" />
                <span>FREE BROWSER-BASED WORKBENCH</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Use the Free AVS Node Sizing Calculator
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Size your Azure VMware Solution cluster from your RVTools export. Accounts for ANF storage decoupling. No login required.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-bold text-sm transition-colors shrink-0 shadow-sm"
            >
              <span>Open AVS Sizing Tool →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8 — FAQ ACCORDION */}
      <AVSFAQSection />

      {/* SECTION 9 — BOOK BRIEFING */}
      <section className="bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-sm">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
                WASIM SAYYED · VCAP-DCV DESIGN 2023 · VCP-NV 2023
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Book a Zero-Cost AVS Architecture Briefing
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Direct access to Wasim Sayyed. Walk away with a cluster sizing estimate, storage architecture recommendation, and HCX migration wave plan.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                  <span>AV36P / AV52 / AV64 Sizing</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                  <span>HCX RAV &amp; Network Extension Plan</span>
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleBookBriefing}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-bold text-base transition-colors shrink-0 cursor-pointer shadow-sm"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book AVS Briefing</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
