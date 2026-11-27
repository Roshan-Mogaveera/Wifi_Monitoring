import React from 'react';
import { Sliders, ShieldCheck, Key, Server } from 'lucide-react';
import ModuleHeader from '../components/ModuleHeader';

export default function Settings() {
  return (
    <ModuleHeader
      title="Settings & Configuration"
      currentView="Hardware & LLM configuration"
      primarySignal="Groq API active"
      systemStatus="127.0.0.1 loopback secure"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Agent Parameters */}
          <div className="bg-[#0c141b] border border-[#15222d] p-6 rounded-xl space-y-4">
            <div className="flex items-center space-x-2 text-xs font-mono text-white font-bold">
              <Server className="w-4 h-4 text-[#2dd4bf]" />
              <span>Telemetry Agent Parameters</span>
            </div>
            <div className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-[#55697a] block text-[10px] uppercase mb-1">Target Address</label>
                <input
                  type="text"
                  readOnly
                  value="127.0.0.1:8765"
                  className="w-full bg-[#070b0e] border border-[#15222d] rounded px-3 py-1.5 text-white"
                />
              </div>
              <div>
                <label className="text-[#55697a] block text-[10px] uppercase mb-1">Security Token</label>
                <input
                  type="password"
                  readOnly
                  value="wifisense-foundation-secure-token-2026"
                  className="w-full bg-[#070b0e] border border-[#15222d] rounded px-3 py-1.5 text-[#2dd4bf]"
                />
              </div>
            </div>
          </div>

          {/* Groq LLM Configuration */}
          <div className="bg-[#0c141b] border border-[#15222d] p-6 rounded-xl space-y-4">
            <div className="flex items-center space-x-2 text-xs font-mono text-white font-bold">
              <Key className="w-4 h-4 text-[#10b981]" />
              <span>Groq Intelligence Engine</span>
            </div>
            <div className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-[#55697a] block text-[10px] uppercase mb-1">Configured Model</label>
                <input
                  type="text"
                  readOnly
                  value="qwen/qwen3.8-27b"
                  className="w-full bg-[#070b0e] border border-[#15222d] rounded px-3 py-1.5 text-[#10b981]"
                />
              </div>
              <div>
                <label className="text-[#55697a] block text-[10px] uppercase mb-1">API Key Status</label>
                <div className="px-3 py-1.5 rounded bg-[#122824] border border-[#15463f] text-[#34d399] flex items-center justify-between">
                  <span>gsk_...3x3j (Connected)</span>
                  <ShieldCheck className="w-4 h-4 text-[#10b981]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ModuleHeader>
  );
}
