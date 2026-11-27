import React, { useState, useEffect } from 'react';
import { ShieldAlert, Radio, Sparkles, RefreshCw, CheckCircle2, AlertTriangle, Layers, MapPin } from 'lucide-react';
import { ShieldAlert, Radio, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ModuleHeader from '../components/ModuleHeader';
import { api } from '../api/client';

export default function DeadZones() {
  const [telemetry, setTelemetry] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const res = await api.getCurrentWifi();
    if (res.ok && res.data) {
      setTelemetry(res.data);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
    api.getCurrentWifi().then((res) => {
      if (res.ok && res.data) setTelemetry(res.data);
    });
  }, []);

  // Standard Wi-Fi Dead Zone evaluation
  // RSSI < -75 dBm or Signal < 40% is classified as a Dead Zone / Marginal Coverage
  const signalPct = telemetry?.signal_percent ?? 0;
  const rssiDbm = telemetry?.rssi_dbm ?? -100;
  const isDeadZone = signalPct < 40 || rssiDbm < -75;
  const isMarginal = signalPct >= 40 && signalPct < 60;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-rose-400" />
            Wi-Fi Dead Zone &amp; Signal Attenuation Detection
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time RF threshold analysis, signal fade margins, and coverage gap detection
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={loadData}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Re-evaluate Location</span>
          </button>
          <Link
            to="/ai-assistant"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium shadow"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Ask AI for AP Placement</span>
          </Link>
        </div>
      </div>

      {/* Zone Status Banner */}
      <div className={`p-6 rounded-xl border ${
        isDeadZone
          ? 'bg-rose-950/20 border-rose-800/50'
          : isMarginal
          ? 'bg-amber-950/20 border-amber-800/50'
          : 'bg-emerald-950/20 border-emerald-800/50'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-xl border ${
              isDeadZone
                ? 'bg-rose-500/20 border-rose-500/30 text-rose-400'
                : isMarginal
                ? 'bg-amber-500/20 border-amber-500/30 text-amber-400'
                : 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400'
            }`}>
              <Radio className="h-7 w-7" />
    <ModuleHeader
      title="Dead Zone Detection"
      currentView="Risk assessment"
      primarySignal="2 zones detected"
      systemStatus="12 min ago"
    >
      <div className="space-y-6">
        {/* Detected Zones List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#0c141b] border border-[#15222d] p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">Zone 01 · Server Room Corridor</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                Borderline (-76 dBm)
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-mono font-bold uppercase px-2 py-0.5 rounded ${
                  isDeadZone ? 'bg-rose-500/30 text-rose-300' : isMarginal ? 'bg-amber-500/30 text-amber-300' : 'bg-emerald-500/30 text-emerald-300'
                }`}>
                  {isDeadZone ? 'Dead Zone Detected' : isMarginal ? 'Marginal Coverage Zone' : 'Optimal Coverage Zone'}
                </span>
                <span className="text-xs text-slate-400 font-mono">Cutoff Threshold: -75 dBm</span>
              </div>
              <h3 className="text-lg font-bold text-slate-100 mt-1">
                {isDeadZone
                  ? 'Severe RF Signal Attenuation at Current Location'
                  : isMarginal
                  ? 'Moderate Wi-Fi Signal Degradation'
                  : 'Strong Wireless Signal & Clean RF Propagation'}
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Connected to <strong className="text-blue-400">{telemetry?.ssid || 'Network'}</strong> on band <strong className="text-slate-100">{telemetry?.band || '5 GHz'}</strong> ({telemetry?.channel ? `Channel ${telemetry.channel}` : 'Auto'}).
              </p>
            </div>
            <p className="text-xs text-[#8297aa] leading-relaxed">
              Signal drops significantly due to dense drywall and metal server racks. Recommend secondary 5 GHz AP node.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950/80 px-5 py-3 rounded-xl border border-slate-800 font-mono">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Signal</span>
              <span className={`text-xl font-bold ${signalPct >= 50 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {signalPct}%
          <div className="bg-[#0c141b] border border-[#15222d] p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">Zone 02 · South Stairwell B</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/10 text-rose-400 border border-rose-500/30">
                Dead Zone (-84 dBm)
              </span>
            </div>
            <div className="w-[1px] h-8 bg-slate-800" />
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">RSSI</span>
              <span className={`text-xl font-bold ${rssiDbm > -75 ? 'text-blue-400' : 'text-rose-400'}`}>
                {rssiDbm} dBm
              </span>
            </div>
            <p className="text-xs text-[#8297aa] leading-relaxed">
              Reinforced concrete core attenuates 5 GHz waves. Fast roaming handoff fails between floor 01 and 02.
            </p>
          </div>
        </div>
      </div>

      {/* Dead Zone Mitigation Strategies */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-blue-400">
            <Radio className="h-5 w-5" />
            <h4 className="text-xs font-bold font-mono uppercase text-slate-200">
              Frequency Band Switching
            </h4>
        {/* Current Active Location Reading */}
        <div className="bg-[#0c141b] border border-[#15222d] rounded-xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-[10px] font-mono font-bold text-[#55697a] uppercase tracking-wider">
              CURRENT LOCATION READOUT
            </div>
            <h3 className="text-lg font-bold text-white mt-1">
              Active Zone: {telemetry?.ssid || 'Atlas HQ'}
            </h3>
            <p className="text-xs text-[#8297aa]">
              Measured Signal: <strong className="text-[#10b981]">{telemetry?.signal_percent || 97}%</strong> ({telemetry?.rssi_dbm || -48} dBm)
            </p>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            5 GHz and 6 GHz provide immense speed but suffer high attenuation through thick concrete and brick walls. If moving to an adjacent room causes a dead zone, try 2.4 GHz for extended penetration.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-indigo-400">
            <Layers className="h-5 w-5" />
            <h4 className="text-xs font-bold font-mono uppercase text-slate-200">
              Mesh Node Repositioning
            </h4>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Avoid placing Wi-Fi extenders directly inside the dead zone. Position the node halfway between your primary router and the dead zone to maintain a solid backhaul link.
          </p>
          <Link
            to="/ai-assistant"
            className="px-4 py-2 rounded-lg bg-[#0e2730] hover:bg-[#133744] text-white border border-[#16404d] text-xs font-mono font-semibold flex items-center gap-1.5 shadow"
          >
            <span>Ask AI for Mesh Placement</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#2dd4bf]" />
          </Link>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400">
            <Sparkles className="h-5 w-5" />
            <h4 className="text-xs font-bold font-mono uppercase text-slate-200">
              Groq AI AP Optimization
            </h4>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Use the integrated AI Network Assistant to calculate antenna tilt adjustments, channel congestion workarounds, and transmit power settings tailored to your building.
          </p>
        </div>
      </div>
    </div>
    </ModuleHeader>
  );
}
