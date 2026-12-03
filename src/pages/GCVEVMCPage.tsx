// GCVEVMCPage — /gcve-vmc (Light Theme + Dark Mode Support)
import React from 'react';
import { Link } from 'react-router-dom';
import { useCustomization } from '../context/CustomizationContext';
import { ArrowRight, Cloud, Cpu, HardDrive, Network, ShieldCheck } from 'lucide-react';

export interface GCVEVMCPageProps {
  onBookBriefing?: () => void;
}

export default function GCVEVMCPage({ onBookBriefing }: GCVEVMCPageProps) {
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
      <section className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
            MULTI-CLOUD VMWARE ARCHITECTURE · GOOGLE CLOUD &amp; AWS
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
            Google Cloud VMware Engine (GCVE) &amp; VMware Cloud on AWS (VMC)
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Enterprise bare-metal VMware SDDC design, network peering, and decoupled external NFS storage across Google Cloud and AWS. Engineered by Wasim Sayyed — Founder &amp; Principal VMware Architect, Master Specialist VMware Cloud on AWS 2023.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/tools/sizing"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-bold text-sm transition-colors shadow-sm"
            >
              <Cpu className="w-4 h-4" />
              <span>Size GCVE &amp; VMC Clusters</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-8 flex flex-col justify-between gap-6 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-blue-600 dark:text-cyan-400 uppercase">
                <Cloud className="w-4 h-4" />
                <span>Google Cloud VMware Engine</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                GCVE Architecture &amp; Peering
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Run native vSphere, vSAN, and NSX-T on dedicated Google Cloud bare-metal ve1-standard-72 and ve2-standard-128 nodes with sub-millisecond Private Services Access (PSA) peering to BigQuery and GCP VPC services.
              </p>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <Network className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-1" />
                  <span>Private Services Access (PSA) &amp; Cloud DNS peering validation</span>
                </li>
                <li className="flex items-start gap-2">
                  <HardDrive className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-1" />
                  <span>Decoupled Google Cloud NetApp Volumes NFS datastore integration</span>
                </li>
              </ul>
            </div>
            <Link
              to="/disciplines/gcve"
              className="inline-flex items-center justify-between px-4 py-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-cyan-400/60 text-blue-600 dark:text-cyan-400 text-sm font-semibold transition-colors"
            >
              <span>View GCVE Reference Architecture</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-8 flex flex-col justify-between gap-6 shadow-sm">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-blue-600 dark:text-cyan-400 uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>VMware Cloud on AWS</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                VMC on AWS &amp; Multi-AZ Resilience
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Deploy stretched Multi-AZ clusters on AWS bare-metal i4i.metal and i3en.metal hosts connected over 25 Gbps Connected VPC Elastic Network Interfaces (ENIs) and AWS Transit Gateway.
              </p>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <Network className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-1" />
                  <span>Connected VPC cross-account ENI routing &amp; VMware Transit Connect</span>
                </li>
                <li className="flex items-start gap-2">
                  <HardDrive className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-1" />
                  <span>Amazon FSx for NetApp ONTAP Multi-AZ external NFS storage</span>
                </li>
              </ul>
            </div>
            <Link
              to="/disciplines/vmc-dr"
              className="inline-flex items-center justify-between px-4 py-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-cyan-400/60 text-blue-600 dark:text-cyan-400 text-sm font-semibold transition-colors"
            >
              <span>View VMC on AWS Reference Architecture</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Evaluating Azure Alongside GCVE or VMC?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Compare multi-cloud footprints with our dedicated{' '}
              <Link
                to="/azure-vmware-solution"
                className="text-blue-600 dark:text-cyan-400 hover:underline font-medium"
              >
                Azure VMware Solution
              </Link>{' '}
              and{' '}
              <Link
                to="/nc2-on-azure"
                className="text-blue-600 dark:text-cyan-400 hover:underline font-medium"
              >
                NC2 on Azure migration
              </Link>{' '}
              architecture guides or inspect our anonymised{' '}
              <Link
                to="/case-studies/private-gcve-vmc-migration"
                className="text-blue-600 dark:text-cyan-400 hover:underline font-medium"
              >
                private enterprise GCVE &amp; VMC case study
              </Link>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={handleBookBriefing}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-bold text-sm transition-colors shrink-0 cursor-pointer shadow-sm"
          >
            <span>Book Briefing</span>
          </button>
        </div>
      </section>
    </div>
  );
}
