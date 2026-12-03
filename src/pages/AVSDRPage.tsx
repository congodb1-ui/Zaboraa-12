// AVSDRPage — /azure-vmware-solution-dr — built by AI Studio 2026-12-02 (Light Theme + Dark Mode Support)
// FAQ Schema + Accordion — AVS Disaster Recovery — built by AI Studio 2026-12-02
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCustomization } from '../context/CustomizationContext';
import {
  Activity,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ShieldAlert,
  ShieldCheck
} from 'lucide-react';

export interface AVSDRPageProps {
  onBookBriefing?: () => void;
}

const DR_METRICS = [
  { label: 'RPO', value: '5–15 minutes', note: 'vSphere Replication SLA window' },
  { label: 'RTO', value: '1–2 hours', note: 'Sequenced recovery plan' },
  { label: 'Test failover', value: 'Non-disruptive', note: 'No production impact' },
  {
    label: 'Replication',
    value: 'vSphere Replication',
    note: 'Encrypted delta sync over ExpressRoute'
  }
];

const DR_TOOLS_COMPARISON = [
  {
    tool: 'VMware SRM + vSphere Replication',
    rpo: '5–15 min',
    rto: '1–2 hr',
    bestFor: 'Standard AVS DR',
    note: 'Recommended for most deployments; native SRM integration'
  },
  {
    tool: 'Zerto for AVS',
    rpo: '<1 min',
    rto: '<15 min',
    bestFor: 'Financial / transactional',
    note: 'Higher RPO precision, journal-based; higher cost'
  },
  {
    tool: 'JetStream DR for AVS',
    rpo: 'Near-zero',
    rto: 'Minutes',
    bestFor: 'Tier-0 app protection',
    note: 'Microsoft-partnered; built into AVS marketplace'
  }
];

const AVS_DR_FAQS = [
  {
    question: 'What RPO and RTO can Azure VMware Solution SRM achieve?',
    answer:
      'With VMware Site Recovery Manager (SRM) and vSphere Replication over ExpressRoute, AVS DR achieves RPO of 5–15 minutes and RTO of 1–2 hours for typical enterprise workloads. Lower RPO targets (under 1 minute) are achievable with Zerto for AVS using journal-based continuous replication, at higher cost.'
  },
  {
    question: 'What is the difference between SRM and Zerto for AVS disaster recovery?',
    answer:
      'VMware SRM with vSphere Replication is the standard AVS DR solution — included in AVS licensing, well-documented, and appropriate for RPO targets of 5–15 minutes. Zerto for AVS provides journal-based continuous replication for near-zero RPO, suited to financial and transactional workloads where every second of data loss matters. JetStream DR for AVS is a third option, Microsoft-integrated via the AVS marketplace, suited to Tier-0 application protection.'
  },
  {
    question: 'How do I test AVS disaster recovery without impacting production?',
    answer:
      'VMware SRM supports non-disruptive test failover — it spins up recovered VMs in an isolated network bubble inside the AVS recovery site without interrupting production replication. This allows quarterly DR drills without risk. Zaboraa documents every test failover result in the runbook and uses the results to validate the RTO sequencing before the next scheduled drill.'
  },
  {
    question: 'Can AVS disaster recovery protect workloads in multiple Azure regions?',
    answer:
      'Yes. The standard AVS DR topology is on-premises to AVS primary site (for initial migration resilience), then AVS primary to AVS secondary across Azure regions for cloud-native resilience. SRM supports both topologies. Cross-region AVS DR uses Azure ExpressRoute Global Reach or Azure Route Server for the replication path between regions.'
  }
];

export function AVSDRFAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/35">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="space-y-3 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
            FAQ · AVS DISASTER RECOVERY
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Frequently Asked Questions — AVS Disaster Recovery
          </h2>
        </div>

        <div className="space-y-3">
          {AVS_DR_FAQS.map((item, idx) => {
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

export default function AVSDRPage({ onBookBriefing }: AVSDRPageProps) {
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
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(244,63,94,0.06),_transparent_55%)]"
        />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-rose-50 border border-rose-200 text-rose-700 dark:bg-rose-500/15 dark:border-rose-500/40 font-mono text-xs font-bold uppercase tracking-wider dark:text-rose-400">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            <span>MISSION CRITICAL · DR &amp; RESILIENCE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12] [text-wrap:balance]">
            Azure VMware Solution Disaster Recovery: SRM Architecture &amp; DR Validation
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Architect, validate, and automate disaster recovery for AVS workloads using VMware Site Recovery Manager (SRM), vSphere Replication, and runbook-driven failover. Engineered by Wasim Sayyed.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/tools#dr"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-bold text-sm sm:text-base transition-colors shadow-sm"
            >
              <Activity className="w-4 h-4 shrink-0" />
              <span>Try DR Planner Tool</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 2 — DR ARCHITECTURE OVERVIEW */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-5">
          <div className="max-w-4xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">
              CONTINUOUS PROTECTION &amp; RECOVERY ORCHESTRATION
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              AVS Disaster Recovery Architecture Overview
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Azure VMware Solution disaster recovery is typically architected using VMware Site Recovery Manager (SRM) paired with vSphere Replication, deployed either as an on-premises-to-AVS standby topology during initial cloud transition or as a dedicated AVS-to-AVS pairing across geographically separated Azure regions for sovereign cloud resilience. Building upon your core{' '}
              <Link
                to="/azure-vmware-solution"
                className="text-blue-600 hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300 underline underline-offset-4 font-semibold"
              >
                AVS migration architecture
              </Link>
              , SRM automates both planned migrations and unplanned emergency failovers by organizing virtual machines into strict priority groups that respect database-before-application RTO sequencing.
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              vSphere Replication executes continuous delta block synchronization over ExpressRoute or encrypted VPN circuits, supporting deterministic 5–15 minute RPO commitments without array-specific hardware lock-in. When Tier-0 transactional workloads demand sub-minute recovery point objectives, Zerto for AVS or Microsoft-integrated JetStream DR replaces standard replication appliances. Every deployed recovery plan is validated through scheduled non-disruptive test failovers inside isolated NSX bubble networks, ensuring predictable failover and failback execution long before a real incident occurs.
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Proper AVS SRM architecture separates replication control-plane traffic from workload East-West eastbound routes, pre-validates recovery VM IP re-mapping rules against NSX-T Tier-1 gateways, and documents exact ExpressRoute Gateway and Global Reach failover behaviours. By pre-staging DNS TTL reductions, Active Directory trust validation, and storage protection group priorities inside tested SRM recovery plans, infrastructure teams eliminate manual troubleshooting during actual outage declarations.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3 — RPO/RTO TARGETS */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DR_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 space-y-1.5 shadow-sm"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  {metric.label}
                </div>
                <div className="font-mono text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{metric.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — DR OPTIONS COMPARISON TABLE */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
              REPLICATION ENGINE SELECTION
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              AVS Disaster Recovery Options Comparison
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Match application tier recovery point and recovery time objectives to the appropriate replication engine across standard SRM, journal-based CDP, and object-backed AVS marketplace orchestration.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 font-mono text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  <th className="py-3.5 px-5">Tool</th>
                  <th className="py-3.5 px-5 text-rose-600 dark:text-rose-400">RPO</th>
                  <th className="py-3.5 px-5 text-blue-600 dark:text-cyan-400">RTO</th>
                  <th className="py-3.5 px-5">Best for</th>
                  <th className="py-3.5 px-5">Zaboraa note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {DR_TOOLS_COMPARISON.map((row) => (
                  <tr key={row.tool}>
                    <td className="py-4 px-5 font-semibold text-slate-900 dark:text-white">
                      {row.tool}
                    </td>
                    <td className="py-4 px-5 font-mono text-xs sm:text-sm text-rose-600 dark:text-rose-400 font-semibold">
                      {row.rpo}
                    </td>
                    <td className="py-4 px-5 font-mono text-xs sm:text-sm text-blue-600 dark:text-cyan-400 font-semibold">
                      {row.rto}
                    </td>
                    <td className="py-4 px-5 text-slate-700 dark:text-slate-200">{row.bestFor}</td>
                    <td className="py-4 px-5 text-slate-600 dark:text-slate-300">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 5 — DR RUNBOOK APPROACH */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">
              100% RUNBOOK-DRIVEN CUTOVERS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Runbook-Driven Failover: No Heroics, No Guesswork
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              With 13+ years of enterprise infrastructure delivery and 25+ hyperscaler migrations executed, resilience depends on repeatable engineering documentation rather than emergency improvisation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 space-y-2.5 shadow-sm">
              <div className="font-mono text-xs text-blue-600 dark:text-cyan-400 font-semibold">
                01 · QUARTERLY DRILLS
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                Every failover step is pre-documented in a numbered runbook, tested quarterly in non-disruptive mode.
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 space-y-2.5 shadow-sm">
              <div className="font-mono text-xs text-blue-600 dark:text-cyan-400 font-semibold">
                02 · TIERED SEQUENCING
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                SRM recovery plans enforce sequencing: database tier before application tier before presentation tier.
              </p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 space-y-2.5 shadow-sm">
              <div className="font-mono text-xs text-blue-600 dark:text-cyan-400 font-semibold">
                03 · WAN DELTA SIZING
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                WAN delta is modelled before cutover to validate replication bandwidth against RPO targets.
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Model your daily change rates, link saturation, and recovery timelines using the free{' '}
            <Link to="/tools" className="text-blue-600 dark:text-cyan-400 hover:underline font-semibold">
              DR Planner tool on /tools
            </Link>{' '}
            before provisioning ExpressRoute or replication appliances.
          </p>
        </div>
      </section>

      {/* SECTION 6 — DR PLANNER TOOL CTA */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-rose-200 dark:border-rose-500/40 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-xs text-rose-600 dark:text-rose-400 uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>BROWSER-BASED DR SIZING ENGINE</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Use the Free DR Planner Tool
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Calculate replication bandwidth, WAN delta, and RPO/RTO targets for your AVS DR design. Browser-based, no login.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-bold text-sm transition-colors shrink-0 shadow-sm"
            >
              <span>Open DR Planner →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7 — PROOF */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
              VERIFIED PRODUCTION DR VALIDATION
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Government DR Validation Evidence
            </h2>
          </div>

          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Middle East Government — AVS DR Validation
              </h3>
              <span className="px-3 py-1 rounded bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-500 dark:text-slate-400">
                Anonymised by policy
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs sm:text-sm">
              <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-4">
                <div className="text-rose-600 dark:text-rose-400 font-bold">
                  RPO 5–15 min / RTO 1–2 hr achieved
                </div>
                <div className="text-slate-500 dark:text-slate-400 mt-1">Verified end-to-end SLA</div>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-4">
                <div className="text-blue-600 dark:text-cyan-400 font-bold">
                  SRM non-disruptive test failover completed
                </div>
                <div className="text-slate-500 dark:text-slate-400 mt-1">
                  Isolated bubble validation
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-4">
                <div className="text-emerald-700 dark:text-emerald-400 font-bold">
                  Zero business-hour impact
                </div>
                <div className="text-slate-500 dark:text-slate-400 mt-1">
                  Citizen services unaffected
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              In production sovereign deployments, SRM recovery plans protected mission-critical virtual machines across multi-tier database, middleware, and presentation workloads with formal six-monthly failover and failback rehearsals. Test failovers executed inside air-gapped NSX-T bubble segments verified database consistency checks, service boot ordering, and ExpressRoute BGP failover paths without interrupting active citizen services or altering production DNS records. Detailed change-board sign-off artefacts, actual RTO timings, and delta replication bandwidth logs were archived after every drill.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 8 — FAQ ACCORDION */}
      <AVSDRFAQSection />

      {/* SECTION 9 — BOOK BRIEFING */}
      <section className="bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-sm">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">
                WASIM SAYYED · PRINCIPAL VMWARE ARCHITECT
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Book a Zero-Cost DR Architecture Briefing
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Walk away with an RPO/RTO target, DR tool recommendation, and a replication bandwidth model.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                  <span>SRM / Zerto / JetStream Trade-Offs</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                  <span>100% Runbook-Driven Validation</span>
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleBookBriefing}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-bold text-base transition-colors shrink-0 cursor-pointer shadow-sm"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Book DR Briefing</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
