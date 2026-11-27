import React, { useState } from 'react';
import { RotateCw, Maximize2, Radio } from 'lucide-react';

const NODES = [
  { id: 'A-01', name: 'Access Point A-01', x: 34, y: 24, status: 'Active', signal: '88%' },
  { id: 'A-02', name: 'Access Point A-02', x: 44, y: 52, status: 'Active', signal: '92%' },
  { id: 'A-03', name: 'Access Point A-03', x: 64, y: 32, status: 'Optimal', signal: '97%', isPrimary: true },
  { id: 'A-04', name: 'Access Point A-04', x: 78, y: 68, status: 'Active', signal: '84%' },
  { id: 'A-05', name: 'Access Point A-05', x: 50, y: 80, status: 'Strong', signal: '94%' },
  { id: 'A-06', name: 'Access Point A-06', x: 26, y: 84, status: 'Active', signal: '79%' },
];

const LINKS = [
  ['A-01', 'A-02'],
  ['A-01', 'A-03'],
  ['A-02', 'A-03'],
  ['A-02', 'A-05'],
  ['A-02', 'A-06'],
  ['A-03', 'A-04'],
  ['A-03', 'A-05'],
  ['A-04', 'A-05'],
  ['A-05', 'A-06'],
];

export default function TopologyMap({ selectedNode, onSelectNode }) {
  const [viewMode, setViewMode] = useState('Orbit'); // 'Orbit' | 'Top down' | 'Signal'
  const activeNodeId = selectedNode || 'A-03';
  const activeNode = NODES.find((n) => n.id === activeNodeId) || NODES[2];

  return (
    <div className="bg-[#0c141b] border border-[#15222d] rounded-xl overflow-hidden shadow-2xl flex flex-col justify-between relative">
      {/* Top Header of Map */}
      <div className="p-4 border-b border-[#15222d] flex items-center justify-between z-10 bg-[#0c141b]/90 backdrop-blur">
        <div className="flex items-center space-x-3">
          <span className="text-xs font-mono font-bold text-[#627688]">01</span>
          <span className="text-sm font-bold text-white tracking-wide">Spatial coverage</span>
        </div>

        {/* View Mode Tabs */}
        <div className="flex items-center bg-[#070b0e] p-1 rounded-lg border border-[#15222d] text-xs font-mono">
          {['Orbit', 'Top down', 'Signal'].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1 rounded-md text-[11px] font-medium transition-colors ${
                viewMode === mode
                  ? 'bg-[#122824] text-[#2dd4bf] border border-[#15463f]'
                  : 'text-[#627688] hover:text-[#c4d4e2]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Topology Canvas Area */}
      <div className="relative h-[430px] w-full overflow-hidden bg-[#070a0e] flex items-center justify-center select-none">
        {/* Subtle Watermark Label */}
        <div className="absolute top-4 left-5 flex items-center space-x-3 text-[10px] font-mono text-[#445869] tracking-wider z-10 pointer-events-none">
          <span className="flex items-center gap-1.5 text-[#2dd4bf]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-ping" />
            LIVE TOPOLOGY
          </span>
          <span>·</span>
          <span>ATLAS HQ · FLOOR 02</span>
        </div>

        {/* 2.5D Isometric SVG Container */}
        <div
          className={`w-full h-full transition-transform duration-700 ease-out ${
            viewMode === 'Orbit'
              ? 'scale-100'
              : viewMode === 'Top down'
              ? 'scale-95'
              : 'scale-105'
          }`}
        >
          <svg className="w-full h-full" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet">
            <defs>
              {/* Radial gradient for signal ripples */}
              <radialGradient id="signalGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                <stop offset="60%" stopColor="#06b6d4" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
              </radialGradient>

              {/* Gradient for node mesh links */}
              <linearGradient id="linkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e3e4a" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#2dd4bf" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#1e3e4a" stopOpacity="0.4" />
              </linearGradient>

              {/* Isometric grid pattern */}
              <pattern id="isoGrid" width="60" height="40" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 20 L 60 40 Z" fill="none" stroke="#101e28" strokeWidth="0.8" />
                <path d="M 0 0 L 60 20 L 0 40 Z" fill="none" stroke="#101e28" strokeWidth="0.8" />
              </pattern>
            </defs>

            {/* Background Perspective Grid */}
            <rect width="1000" height="600" fill="url(#isoGrid)" opacity="0.6" />

            {/* Floorplan contour outline paths */}
            <path
              d="M 180 120 L 820 120 L 880 500 L 120 500 Z"
              fill="none"
              stroke="#152836"
              strokeWidth="1.2"
              strokeDasharray="6 4"
            />
            <path
              d="M 280 200 L 720 200 L 760 440 L 240 440 Z"
              fill="none"
              stroke="#12202c"
              strokeWidth="1"
            />

            {/* Signal Ripple Waves under Active Node */}
            {activeNode && (
              <g transform={`translate(${activeNode.x * 10}, ${activeNode.y * 6})`}>
                <circle r="70" fill="url(#signalGlow)" className="animate-pulse" />
                <circle
                  r="110"
                  fill="none"
                  stroke="#2dd4bf"
                  strokeWidth="1"
                  strokeOpacity="0.4"
                  strokeDasharray="4 4"
                  className="animate-spin-slow"
                />
                <circle
                  r="150"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="0.8"
                  strokeOpacity="0.25"
                />
              </g>
            )}

            {/* Interconnecting Mesh Lines */}
            {LINKS.map(([sourceId, targetId], idx) => {
              const src = NODES.find((n) => n.id === sourceId);
              const tgt = NODES.find((n) => n.id === targetId);
              if (!src || !tgt) return null;

              const x1 = src.x * 10;
              const y1 = src.y * 6;
              const x2 = tgt.x * 10;
              const y2 = tgt.y * 6;

              const isHighlighted =
                src.id === activeNodeId || tgt.id === activeNodeId;

              return (
                <g key={idx}>
                  {/* Base link */}
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isHighlighted ? '#2dd4bf' : '#142a36'}
                    strokeWidth={isHighlighted ? 1.6 : 1}
                    strokeOpacity={isHighlighted ? 0.8 : 0.4}
                  />

                  {/* Animated glowing packet pulse moving along the wire */}
                  {isHighlighted && (
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#34d399"
                      strokeWidth="2"
                      strokeDasharray="8 60"
                      strokeDashoffset={idx * 15}
                      className="animate-pulse"
                    />
                  )}
                </g>
              );
            })}

            {/* Access Point Node Badges */}
            {NODES.map((node) => {
              const cx = node.x * 10;
              const cy = node.y * 6;
              const isSelected = node.id === activeNodeId;

              return (
                <g
                  key={node.id}
                  transform={`translate(${cx}, ${cy})`}
                  onClick={() => onSelectNode && onSelectNode(node.id)}
                  className="cursor-pointer group"
                >
                  {/* Subtle target hit zone */}
                  <circle r="30" fill="transparent" />

                  {/* Outer ring */}
                  <circle
                    r={isSelected ? 16 : 10}
                    fill={isSelected ? '#0c2825' : '#0a161f'}
                    stroke={isSelected ? '#10b981' : '#1b3a4a'}
                    strokeWidth={isSelected ? 2 : 1.2}
                    className="transition-all duration-300 group-hover:stroke-[#2dd4bf]"
                  />

                  {/* Center glowing beacon */}
                  <circle
                    r={isSelected ? 5 : 3.5}
                    fill={isSelected ? '#2dd4bf' : '#38bdf8'}
                    className={isSelected ? 'animate-ping-slow' : ''}
                  />

                  {/* Node Title Box */}
                  <foreignObject
                    x="-45"
                    y={isSelected ? '-48' : '-38'}
                    width="90"
                    height="32"
                    className="overflow-visible pointer-events-none"
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-tight border transition-all ${
                          isSelected
                            ? 'bg-[#0f2420] text-[#34d399] border-[#165a4c] shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                            : 'bg-[#09131a]/90 text-[#8ba2b5] border-[#142834]'
                        }`}
                      >
                        {node.id}
                      </div>
                      {node.status && (
                        <span className="text-[8px] font-mono text-[#526b7d] uppercase tracking-wider mt-0.5">
                          {node.status}
                        </span>
                      )}
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Bottom Controls Bar of Map */}
      <div className="p-3 bg-[#0a1016] border-t border-[#15222d] flex items-center justify-between text-xs font-mono text-[#627688]">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-[#415362] uppercase text-[10px] tracking-wider">
              FOCUS NODE:
            </span>
            <span className="font-bold text-white bg-[#0e1c24] px-2 py-0.5 rounded border border-[#162e3c]">
              {activeNode.id}
            </span>
          </div>

          <div className="hidden sm:flex items-center space-x-2">
            <Radio className="w-3.5 h-3.5 text-[#2dd4bf]" />
            <span className="text-[#2dd4bf]">{activeNode.signal}</span>
          </div>

          <div className="hidden md:flex items-center space-x-2">
            <span className="text-[#415362] uppercase text-[10px] tracking-wider">
              PROJECTION:
            </span>
            <span className="text-white">{viewMode.toUpperCase()}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectNode && onSelectNode('A-03')}
          className="text-[11px] text-[#627688] hover:text-[#2dd4bf] transition-colors flex items-center gap-1"
        >
          <RotateCw className="w-3 h-3" />
          <span>Reset focus</span>
        </button>
      </div>
    </div>
  );
}
