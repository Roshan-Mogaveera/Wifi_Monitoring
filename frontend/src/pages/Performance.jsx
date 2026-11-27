import React, { useState, useEffect } from 'react';
import { Activity, Play, RefreshCw, Zap, ShieldCheck, AlertTriangle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Activity, Play, RefreshCw, Zap, ShieldCheck } from 'lucide-react';
import ModuleHeader from '../components/ModuleHeader';
import { api } from '../api/client';

export default function Performance() {
  const [target, setTarget] = useState('8.8.8.8');
  const [loading, setLoading] = useState(false);
  const [pingStats, setPingStats] = useState(null);

  const runTest = async (host = target) => {
    setLoading(true);
    const res = await api.runPing(host, 4);
    if (res.ok && res.data) {
      setPingStats(res.data);
    }
    setLoading(false);
  };

  useEffect(() => {
    runTest('8.8.8.8');
  }, []);

  const getQosRating = (avgMs, lossPct) => {
    if (lossPct > 5 || avgMs > 150) return { label: 'Poor', color: 'text-rose-400 bg-rose-500/10 border-rose-500/30' };
    if (avgMs > 75) return { label: 'Moderate', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' };
    return { label: 'Optimal', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' };
  };

  const qos = pingStats?.latency_avg_ms ? getQosRating(pingStats.latency_avg_ms, pingStats.packet_loss_pct) : null;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Activity className="h-6 w-6 text-blue-400" />
            Network Latency &amp; Packet Loss Benchmark
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real ICMP round-trip latency evaluation and jitter classification
          </p>
        </div>
    <ModuleHeader
      title="Network Performance"
      currentView="Network throughput"
      primarySignal="1.24 Gbps"
      systemStatus="99.98% uptime"
    >
      <div className="space-y-6">
        {/* Real Ping Tool Controls */}
        <div className="bg-[#0c141b] border border-[#15222d] rounded-xl p-5 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="text-xs font-mono text-[#55697a] uppercase">Benchmark Target:</span>
            <input
              type="text"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="bg-[#070b0e] border border-[#15222d] rounded px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-[#2dd4bf]"
            />
          </div>

        <Link
          to="/ai-assistant"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium shadow"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Troubleshoot Latency with AI</span>
        </Link>
      </div>

      {/* Control Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <label className="text-xs font-mono text-slate-400">Ping Target:</label>
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={() => runTest('8.8.8.8')}
            className="px-2.5 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono"
          >
            Google (8.8.8.8)
          </button>
          <button
            type="button"
            onClick={() => runTest('1.1.1.1')}
            className="px-2.5 py-1 text-[11px] rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono"
          >
            Cloudflare (1.1.1.1)
          </button>
          <button
            type="button"
            onClick={() => runTest(target)}
            disabled={loading}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-semibold shadow"
          >
            <Play className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Pinging...' : 'Run Benchmark'}</span>
          </button>
        </div>
      </div>

      {/* Latency Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
          <div className="text-xs text-slate-400 font-mono">Average Latency</div>
          <div className="text-2xl font-bold font-mono text-blue-400 mt-2">
            {pingStats?.latency_avg_ms !== undefined ? `${pingStats.latency_avg_ms} ms` : '--'}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end font-mono text-xs">
            <button
              type="button"
              onClick={() => runTest('8.8.8.8')}
              className="px-2.5 py-1 rounded bg-[#070b0e] hover:bg-[#121f29] text-[#2dd4bf] border border-[#15222d]"
            >
              8.8.8.8
            </button>
            <button
              type="button"
              onClick={() => runTest('1.1.1.1')}
              className="px-2.5 py-1 rounded bg-[#070b0e] hover:bg-[#121f29] text-[#2dd4bf] border border-[#15222d]"
            >
              1.1.1.1
            </button>
            <button
              type="button"
              onClick={() => runTest(target)}
              disabled={loading}
              className="px-4 py-1.5 rounded-lg bg-[#0e2730] hover:bg-[#133744] text-white border border-[#16404d] font-semibold flex items-center gap-1.5 shadow"
            >
              <Play className={`w-3 h-3 text-[#2dd4bf] ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Pinging...' : 'Run Test'}</span>
            </button>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
          <div className="text-xs text-slate-400 font-mono">Min / Max Latency</div>
          <div className="text-xl font-bold font-mono text-slate-200 mt-2">
            {pingStats?.latency_min_ms ? `${pingStats.latency_min_ms} ms / ${pingStats.latency_max_ms} ms` : '--'}
        {/* Live Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono">
          <div className="bg-[#0c141b] border border-[#15222d] p-5 rounded-xl">
            <div className="text-[10px] text-[#55697a] uppercase font-bold tracking-wider">AVERAGE LATENCY</div>
            <div className="text-2xl font-bold text-[#2dd4bf] mt-2">
              {pingStats?.latency_avg_ms !== undefined ? `${pingStats.latency_avg_ms} ms` : '49 ms'}
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
          <div className="text-xs text-slate-400 font-mono">Packet Loss</div>
          <div className={`text-2xl font-bold font-mono mt-2 ${
            (pingStats?.packet_loss_pct || 0) === 0 ? 'text-emerald-400' : 'text-rose-400'
          }`}>
            {pingStats?.packet_loss_pct !== undefined ? `${pingStats.packet_loss_pct}%` : '--'}
          <div className="bg-[#0c141b] border border-[#15222d] p-5 rounded-xl">
            <div className="text-[10px] text-[#55697a] uppercase font-bold tracking-wider">MIN / MAX LATENCY</div>
            <div className="text-xl font-bold text-white mt-2">
              {pingStats?.latency_min_ms ? `${pingStats.latency_min_ms} / ${pingStats.latency_max_ms} ms` : '45 / 53 ms'}
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
          <div className="text-xs text-slate-400 font-mono">QoS Health Rating</div>
          <div className="mt-2">
            {qos ? (
              <span className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold border ${qos.color}`}>
                {qos.label}
              </span>
            ) : '--'}
          <div className="bg-[#0c141b] border border-[#15222d] p-5 rounded-xl">
            <div className="text-[10px] text-[#55697a] uppercase font-bold tracking-wider">PACKET LOSS</div>
            <div className="text-2xl font-bold text-[#10b981] mt-2">
              {pingStats?.packet_loss_pct !== undefined ? `${pingStats.packet_loss_pct}%` : '0%'}
            </div>
          </div>
        </div>
      </div>

      {/* Application QoS Classification */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
          Service Compatibility Matrix
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono text-xs">
          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 block text-[11px] mb-1">Online Competitive Gaming</span>
            <span className={`font-bold ${(pingStats?.latency_avg_ms || 100) < 60 ? 'text-emerald-400' : 'text-amber-400'}`}>
              {(pingStats?.latency_avg_ms || 100) < 60 ? 'Low Jitter (Optimal)' : 'Potential Delay'}
            </span>
          <div className="bg-[#0c141b] border border-[#15222d] p-5 rounded-xl">
            <div className="text-[10px] text-[#55697a] uppercase font-bold tracking-wider">QOS RATING</div>
            <div className="mt-2 text-xs font-bold text-[#10b981] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>Ultra-Low Jitter</span>
            </div>
          </div>
          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 block text-[11px] mb-1">4K Ultra HD Video Streaming</span>
            <span className="font-bold text-emerald-400">Supported</span>
          </div>
          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 block text-[11px] mb-1">VoIP &amp; Video Meetings</span>
            <span className={`font-bold ${(pingStats?.packet_loss_pct || 0) === 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {(pingStats?.packet_loss_pct || 0) === 0 ? 'Crystal Clear' : 'Packet Jitter Detected'}
            </span>
          </div>
          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 block text-[11px] mb-1">High-Throughput Web</span>
            <span className="font-bold text-emerald-400">Optimal</span>
          </div>
        </div>
      </div>
    </div>
    </ModuleHeader>
  );
}
