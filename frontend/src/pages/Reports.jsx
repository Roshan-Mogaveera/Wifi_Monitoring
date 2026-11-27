import React from 'react';
import { FileText, Download, CheckCircle2 } from 'lucide-react';
import ModuleHeader from '../components/ModuleHeader';

export default function Reports() {
  const reportsList = [
    { title: 'Weekly Wireless Operations Audit #48', date: '2026-11-22', rating: '94.8%', size: '2.4 MB' },
    { title: 'Floor 02 Dead Zone Mitigation Briefing', date: '2026-11-19', rating: '91.2%', size: '1.8 MB' },
    { title: 'Mesh Handoff & Latency Benchmark Report', date: '2026-11-15', rating: '96.0%', size: '3.1 MB' },
  ];

  return (
    <ModuleHeader
      title="Reports & Audits"
      currentView="Audit archive"
      primarySignal="14 reports generated"
      systemStatus="ReportLab PDF ready"
    >
      <div className="space-y-6">
        <div className="bg-[#0c141b] border border-[#15222d] rounded-xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-[#15222d] flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Exported Intelligence Dossiers
            </h3>
            <span className="text-[10px] font-mono text-[#55697a]">PDF Archive</span>
          </div>

          <div className="divide-y divide-[#15222d] font-mono text-xs">
            {reportsList.map((rep, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between hover:bg-[#0e1720] transition-colors">
                <div className="flex items-center space-x-3">
                  <FileText className="w-4 h-4 text-[#2dd4bf]" />
                  <div>
                    <div className="font-semibold text-white font-sans">{rep.title}</div>
                    <div className="text-[10px] text-[#55697a]">{rep.date} · {rep.size}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-[#122824] text-[#34d399] font-bold">
                    Score: {rep.rating}
                  </span>
                  <button
                    type="button"
                    onClick={() => alert(`Downloading ${rep.title}...`)}
                    className="p-1.5 rounded hover:bg-[#152430] text-[#2dd4bf]"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModuleHeader>
  );
}
