import React from 'react';
import { Clock, Shield, Sparkles, Terminal } from 'lucide-react';

export default function PlaceholderPage({ title, description, phase, features = [] }) {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Title Header */}
      <div className="pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-mono font-medium px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
            {phase || 'Phase 2 / Phase 3'}
          </span>
        </div>
        <h2 className="text-xl font-bold text-slate-100">{title}</h2>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>

      {/* Main Notice Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center space-y-4">
        <div className="inline-flex p-3 rounded-full bg-slate-800 border border-slate-700 text-blue-400 mb-2">
          <Clock className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-semibold text-slate-100">
          Coming in a later phase
        </h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
          The foundation and communication scaffolding for this module are configured in Phase 1.
          Active network capture, real hardware metrics, and specialized analysis will be implemented in subsequent phases.
        </p>
      </div>

      {/* Planned Capabilities Roadmap */}
      {features.length > 0 && (
        <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-6 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
            Planned Module Capabilities
          </h4>
          <ul className="space-y-2 text-xs text-slate-300 font-mono">
            {features.map((feat, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="text-blue-400 select-none">›</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
