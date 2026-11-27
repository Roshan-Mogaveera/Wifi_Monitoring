import React from 'react';
import { Layers, Flame, Eye } from 'lucide-react';
import ModuleHeader from '../components/ModuleHeader';

export default function CoverageHeatmap() {
  return (
    <ModuleHeader
      title="Coverage Heatmap"
      currentView="Signal distribution"
      primarySignal="-48 dBm average"
      systemStatus="3 active bands"
    >
      <div className="space-y-6">
        <div className="bg-[#0c141b] border border-[#15222d] rounded-xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#15222d]">
            <div className="flex items-center space-x-2 text-xs font-mono">
              <Flame className="w-4 h-4 text-[#2dd4bf]" />
              <span className="text-white font-bold uppercase tracking-wider">
                RF Spectrum Propagation Model (IDW)
              </span>
            </div>
            <span className="text-[10px] font-mono text-[#55697a]">Atlas HQ · Floor 02 Heatmap</span>
          </div>

          {/* Visual Heatmap representation */}
          <div className="h-64 rounded-xl bg-[#070b0e] border border-[#15222d] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#10b981]/20 via-[#06b6d4]/10 to-transparent" />
            <div className="text-center space-y-2 z-10">
              <div className="text-sm font-bold text-white">Spatial Propagation Computed</div>
              <p className="text-xs text-[#627688] max-w-sm font-mono">
                Inverse Distance Weighting (IDW) shows 94.8% optimal signal intensity across primary zones.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ModuleHeader>
  );
}
