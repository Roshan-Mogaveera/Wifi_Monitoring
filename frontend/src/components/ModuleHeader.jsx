import React from 'react';
import { Radio } from 'lucide-react';

export default function ModuleHeader({
  title,
  currentView,
  primarySignal,
  systemStatus,
  children,
}) {
  return (
    <div className="max-w-[1500px] mx-auto space-y-6">
      {/* Top Tag & Title */}
      <div className="space-y-2">
        <div className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-widest text-[#2dd4bf] bg-[#0c1f24] border border-[#14474e]">
          WORKSPACE MODULE
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          {title} at a glance.
        </h1>
        <p className="text-xs text-[#8297aa] leading-relaxed">
          A focused view for monitoring the network layer that matters most right now.
        </p>
      </div>

      {/* 3 Metric Summary Cards in a row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
        <div className="bg-[#0c141b] border border-[#15222d] p-5 rounded-xl">
          <div className="text-[10px] text-[#55697a] uppercase font-bold tracking-wider">
            CURRENT VIEW
          </div>
          <div className="text-lg font-bold text-white mt-1">{currentView}</div>
        </div>

        <div className="bg-[#0c141b] border border-[#15222d] p-5 rounded-xl">
          <div className="text-[10px] text-[#55697a] uppercase font-bold tracking-wider">
            PRIMARY SIGNAL
          </div>
          <div className="text-lg font-bold text-white mt-1">{primarySignal}</div>
        </div>

        <div className="bg-[#0c141b] border border-[#15222d] p-5 rounded-xl">
          <div className="text-[10px] text-[#55697a] uppercase font-bold tracking-wider">
            SYSTEM STATUS
          </div>
          <div className="text-lg font-bold text-white mt-1">{systemStatus}</div>
        </div>
      </div>

      {/* Futuristic Orbital Ring Container */}
      <div className="bg-[#0c141b] border border-[#15222d] rounded-xl p-8 shadow-xl flex flex-col items-center justify-center relative overflow-hidden">
        {/* Subtle Background Radial Glow */}
        <div className="absolute inset-0 bg-radial from-[#06b6d4]/5 via-transparent to-transparent pointer-events-none" />

        <div className="relative flex flex-col items-center space-y-3 py-4">
          {/* Animated 3D Orbital Rings */}
          <div className="relative w-24 h-12 flex items-center justify-center">
            {/* Horizontal glowing ellipse */}
            <div className="absolute inset-0 border border-[#2dd4bf]/40 rounded-[100%] shadow-[0_0_15px_rgba(45,212,191,0.2)] animate-pulse" />
            <div className="absolute inset-1 border border-[#06b6d4]/20 rounded-[100%] animate-spin-slow" />
            {/* Center Radio Signal Icon */}
            <div className="text-[#2dd4bf] z-10">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
          </div>

          <div className="text-center">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#2dd4bf] uppercase">
              MODULE READY
            </span>
          </div>
        </div>
      </div>

      {/* Live Interactive Action Center (if children provided) */}
      {children && (
        <div className="pt-2">
          {children}
        </div>
      )}
    </div>
  );
}
