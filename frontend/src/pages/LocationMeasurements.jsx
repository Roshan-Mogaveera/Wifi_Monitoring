import React from 'react';
import { MapPin, Plus, CheckCircle2 } from 'lucide-react';
import ModuleHeader from '../components/ModuleHeader';

export default function LocationMeasurements() {
  const points = [
    { name: 'Executive Suite 201', signal: '-42 dBm', status: 'Optimal', channel: 149 },
    { name: 'Conference Room B', signal: '-48 dBm', status: 'Optimal', channel: 149 },
    { name: 'Open Workspace Alpha', signal: '-52 dBm', status: 'Strong', channel: 36 },
    { name: 'Engineering Pod C', signal: '-58 dBm', status: 'Strong', channel: 44 },
    { name: 'Server Core Corridor', signal: '-76 dBm', status: 'Borderline', channel: 149 },
    { name: 'Cafeteria & Lounge', signal: '-54 dBm', status: 'Strong', channel: 6 },
  ];

  return (
    <ModuleHeader
      title="Location Measurements"
      currentView="Floor plan survey"
      primarySignal="42 measurement points"
      systemStatus="92% mapped"
    >
      <div className="space-y-6">
        <div className="bg-[#0c141b] border border-[#15222d] rounded-xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-[#15222d] flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Facility Measurement Survey Registry
            </h3>
            <span className="text-[10px] font-mono text-[#55697a]">Floor 02 · Atlas HQ</span>
          </div>

          <div className="divide-y divide-[#15222d] font-mono text-xs">
            {points.map((pt, i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-[#0e1720] transition-colors">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-[#2dd4bf]" />
                  <span className="font-semibold text-white font-sans">{pt.name}</span>
                </div>

                <div className="flex items-center space-x-6 text-[11px]">
                  <span className="text-[#55697a]">Ch {pt.channel}</span>
                  <span className="text-[#2dd4bf] font-bold">{pt.signal}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    pt.status === 'Optimal'
                      ? 'bg-[#122824] text-[#34d399]'
                      : pt.status === 'Strong'
                      ? 'bg-[#0f232e] text-[#38bdf8]'
                      : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {pt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ModuleHeader>
  );
}
