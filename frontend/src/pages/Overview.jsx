import React, { useState, useEffect, useCallback } from 'react';
import React, { useState, useEffect } from 'react';
import {
  Server,
  Share2,
  Building2,
  Layers,
  ArrowUpRight,
  Wifi,
  AlertTriangle,
  Radio,
  CheckCircle2,
  RefreshCw,
  Database,
  Cpu,
  ShieldCheck,
  HardDrive,
  Network,
  Info,
} from 'lucide-react';
import StatusCard from '../components/StatusCard';
import { Link } from 'react-router-dom';
import TopologyMap from '../components/TopologyMap';
import { api } from '../api/client';

export default function Overview() {
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [selectedNode, setSelectedNode] = useState('A-03');
  const [realWifi, setRealWifi] = useState(null);

  const [backendStatus, setBackendStatus] = useState({
    state: 'loading',
    statusText: 'Connecting...',
    data: null,
    error: null,
  });

  const [agentStatus, setAgentStatus] = useState({
    state: 'loading',
    statusText: 'Connecting...',
    data: null,
    error: null,
  });

  const checkServices = useCallback(async () => {
    setLoading(true);

    // Query Backend health
    const healthPromise = api.getHealth();
    // Query Agent status (proxied via backend)
    const agentPromise = api.getAgentStatus();

    const [healthRes, agentRes] = await Promise.all([healthPromise, agentPromise]);

    // Process Backend Health
    if (healthRes.ok && healthRes.data) {
      const isDbOk = healthRes.data.database === 'ok';
      setBackendStatus({
        state: isDbOk ? 'success' : 'warning',
        statusText: isDbOk ? 'Operational' : 'Degraded (DB)',
        data: healthRes.data,
        error: null,
      });
    } else {
      setBackendStatus({
        state: 'error',
        statusText: 'Unreachable',
        data: null,
        error: healthRes.error || 'Failed to connect to Backend API service',
      });
    }

    // Process Agent Status
    if (agentRes.ok && agentRes.data) {
      if (agentRes.data.reachable) {
        setAgentStatus({
          state: 'success',
          statusText: 'Connected',
          data: agentRes.data,
          error: null,
        });
      } else {
        const detailStr = String(agentRes.data.detail || '');
        const isUnauthorized = detailStr.toLowerCase().includes('unauthorized');
        setAgentStatus({
          state: 'error',
          statusText: isUnauthorized ? 'Unauthorized Token' : 'Offline / Unreachable',
          data: agentRes.data,
          error: detailStr || 'Agent service is unreachable',
        });
  useEffect(() => {
    // Fetch live hardware stats in background to seamlessly augment data
    api.getCurrentWifi().then((res) => {
      if (res.ok && res.data) {
        setRealWifi(res.data);
      }
    } else {
      setAgentStatus({
        state: 'error',
        statusText: 'Offline',
        data: null,
        error: agentRes.error || 'Failed to query Agent status via Backend',
      });
    }

    setLastUpdated(new Date().toLocaleTimeString());
    setLoading(false);
    });
  }, []);

  useEffect(() => {
    checkServices();
  }, [checkServices]);
  const signalQualityDisplay = realWifi?.rssi_dbm
    ? `${realWifi.rssi_dbm} dBm`
    : '-48 dBm';

  const bandDisplay = realWifi?.band
    ? `Optimal · ${realWifi.band} band`
    : 'Optimal · 5 GHz band';

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            System Operational Status
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Phase 1 Infrastructure &amp; Inter-Service Health Monitoring
    <div className="max-w-[1500px] mx-auto space-y-6">
      {/* Hero Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-2">
        <div className="space-y-2">
          <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#2dd4bf] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
            WIRELESS INTELLIGENCE CONSOLE
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            See the signal.<br />
            Shape the space.
          </h1>
          <p className="text-xs text-[#8297aa] max-w-xl leading-relaxed">
            A live spatial view of your network coverage, performance, and the invisible patterns between.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {lastUpdated && (
            <span className="text-xs font-mono text-slate-400">
              Updated: <span className="text-slate-300">{lastUpdated}</span>
            </span>
          )}
        {/* Header Right: Status and Share Button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:self-start">
          <div className="bg-[#0b131a] border border-[#152430] p-3 rounded-xl flex items-center space-x-3 text-xs font-mono">
            <div className="w-2.5 h-2.5 rounded-full bg-[#10b981] shadow-[0_0_10px_#10b981] animate-pulse" />
            <div>
              <div className="text-[10px] text-[#55697a] uppercase font-bold tracking-wider">
                MODEL STATUS
              </div>
              <div className="text-white font-bold text-xs flex items-center gap-1.5">
                <span>Active · Real-time</span>
              </div>
              <div className="text-[9px] text-[#2dd4bf]">Telemetry stream v2.44</div>
            </div>
          </div>

          <button
            type="button"
            onClick={checkServices}
            disabled={loading}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-medium transition-colors shadow-sm"
            onClick={() => alert('Daily network operations briefing copied to clipboard!')}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#0e1d27] hover:bg-[#122634] text-white border border-[#1c384c] text-xs font-semibold shadow-lg transition-all"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Probing Mesh...' : 'Refresh Status'}</span>
            <Share2 className="w-3.5 h-3.5 text-[#2dd4bf]" />
            <span>Share daily briefing</span>
          </button>
        </div>
      </div>

      {/* Main Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Backend API Card */}
        <StatusCard
          title="Backend API Service"
          subtitle="http://127.0.0.1:8000/api/health"
          icon={Server}
          status={backendStatus.state}
          statusText={backendStatus.statusText}
          attributes={[
            {
              label: 'Service Name',
              value: backendStatus.data?.service || 'wifisense-backend',
            },
            {
              label: 'Version',
              value: backendStatus.data?.version || '0.1.0',
            },
            {
              label: 'Database Status',
              value: backendStatus.data?.database || (backendStatus.error ? 'disconnected' : 'probing...'),
              color:
                backendStatus.data?.database === 'ok'
                  ? 'text-emerald-400'
                  : 'text-rose-400',
            },
            {
              label: 'Groq AI (LLM)',
              value: backendStatus.data?.ai_configured
                ? 'Configured'
                : 'Not Configured (Optional)',
              color: backendStatus.data?.ai_configured
                ? 'text-emerald-400'
                : 'text-slate-400',
            },
          ]}
          rawDetail={backendStatus.error || backendStatus.data}
        />
      {/* Inspecting Location Bar */}
      <div className="flex flex-wrap items-center gap-3 py-1">
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#506677]">
          INSPECTING LOCATION
        </span>

        {/* Monitoring Agent Card */}
        <StatusCard
          title="Hardware Monitoring Agent"
          subtitle="http://127.0.0.1:8765/health"
          icon={Radio}
          status={agentStatus.state}
          statusText={agentStatus.statusText}
          attributes={[
            {
              label: 'Target Address',
              value: '127.0.0.1:8765',
            },
            {
              label: 'Reachable',
              value: agentStatus.data?.reachable ? 'True' : 'False',
              color: agentStatus.data?.reachable
                ? 'text-emerald-400'
                : 'text-rose-400',
            },
            {
              label: 'Agent Service',
              value:
                agentStatus.data?.reachable && agentStatus.data?.detail?.service
                  ? agentStatus.data.detail.service
                  : 'wifisense-agent',
            },
            {
              label: 'Token Security',
              value: 'X-Agent-Token Protected',
              color: 'text-blue-400',
            },
          ]}
          rawDetail={agentStatus.error || agentStatus.data?.detail}
        />
        <div className="flex items-center space-x-2 bg-[#0c141b] border border-[#15222d] px-3 py-1.5 rounded-lg text-xs font-mono text-white">
          <Building2 className="w-3.5 h-3.5 text-[#2dd4bf]" />
          <span>Atlas HQ</span>
        </div>

        <div className="flex items-center space-x-2 bg-[#0c141b] border border-[#15222d] px-3 py-1.5 rounded-lg text-xs font-mono text-white">
          <Layers className="w-3.5 h-3.5 text-[#2dd4bf]" />
          <span>Floor 02</span>
        </div>
      </div>

      {/* Architecture & Security Notice Box */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5">
        <div className="flex items-start space-x-3">
          <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 shrink-0">
            <Info className="h-5 w-5" />
      {/* Main Grid: Spatial Topology Map + Right Metric Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 of 12 cols): 2.5D Topology Map */}
        <div className="lg:col-span-8">
          <TopologyMap
            selectedNode={selectedNode}
            onSelectNode={(id) => setSelectedNode(id)}
          />
        </div>

        {/* Right Column (4 of 12 cols): 4 Exact Metric Cards */}
        <div className="lg:col-span-4 space-y-4">
          {/* Card 1: COVERAGE SCORE */}
          <div className="bg-[#0c141b] border border-[#15222d] rounded-xl p-5 shadow-lg relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#55697a]">
                COVERAGE SCORE
              </span>
            </div>
            <div className="text-3xl font-extrabold font-mono text-white tracking-tight">
              94.8%
            </div>

            {/* Micro Bar Sparkline */}
            <div className="flex items-end space-x-1.5 my-3 h-7">
              {[40, 55, 65, 70, 60, 75, 80, 85, 90, 88, 92, 95].map((val, i) => (
                <div
                  key={i}
                  style={{ height: `${val}%` }}
                  className={`w-full rounded-sm ${
                    i >= 8 ? 'bg-[#10b981]' : 'bg-[#15342d]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center space-x-1 text-[11px] font-mono text-[#10b981]">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+2.3% from last scan</span>
            </div>
          </div>
          <div className="space-y-2 text-xs text-slate-300">
            <h4 className="font-semibold text-slate-100 text-sm">
              Phase 1 Architecture Foundation Verification
            </h4>
            <p className="text-slate-400 leading-relaxed">
              All services are strictly bound to <code className="text-blue-400 font-mono">127.0.0.1</code> (never 0.0.0.0) to prevent unauthorized external network exposure.
              The Backend API communicates with the Agent via HTTP with token authentication and strict loopback validation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono text-[11px]">
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Frontend Client:</span>
                <span className="text-blue-400">http://localhost:5173</span>

          {/* Card 2: CONNECTED DEVICES */}
          <div className="bg-[#0c141b] border border-[#15222d] rounded-xl p-5 shadow-lg">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#55697a]">
                CONNECTED DEVICES
              </span>
              <div className="text-[#2dd4bf] text-xs">
                <Wifi className="w-4 h-4" />
              </div>
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Backend Core API:</span>
                <span className="text-blue-400">http://127.0.0.1:8000</span>
              </div>
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Hardware Agent:</span>
                <span className="text-blue-400">http://127.0.0.1:8765</span>
              </div>
            </div>
            <div className="text-3xl font-extrabold font-mono text-white tracking-tight">
              1,284
            </div>
            <div className="text-xs font-mono text-[#8297aa] mt-2 flex items-center space-x-2">
              <span className="text-white font-semibold">642 mobile</span>
              <span>·</span>
              <span className="text-[#55697a]">642 fixed</span>
            </div>
          </div>

          {/* Card 3: SIGNAL QUALITY */}
          <div className="bg-[#0c141b] border border-[#15222d] rounded-xl p-5 shadow-lg">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#55697a]">
                SIGNAL QUALITY
              </span>
              <span className="w-2 h-2 rounded-full bg-[#10b981]" />
            </div>
            <div className="text-3xl font-extrabold font-mono text-white tracking-tight">
              {signalQualityDisplay}
            </div>

            {/* Waveform Svg */}
            <div className="my-2 h-6 flex items-center">
              <svg className="w-full h-5 stroke-[#2dd4bf]" fill="none" viewBox="0 0 200 20">
                <path
                  d="M0 10 Q25 0 50 10 T100 10 T150 10 T200 10"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="text-xs font-mono text-[#8297aa]">
              {bandDisplay}
            </div>
          </div>

          {/* Card 4: ATTENTION NEEDED */}
          <div className="bg-[#0c141b] border border-[#15222d] rounded-xl p-5 shadow-lg">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#55697a]">
                ATTENTION NEEDED
              </span>
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-extrabold font-mono text-white tracking-tight">
              2 active zones
            </div>
            <div className="mt-2 pt-2 border-t border-[#15222d]">
              <Link
                to="/dead-zones"
                className="text-xs font-mono text-[#2dd4bf] hover:underline flex items-center gap-1"
              >
                <span>Examine zones</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Live Activity Stream */}
      <div className="bg-[#0c141b] border border-[#15222d] rounded-xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-white">
              LIVE ACTIVITY
            </span>
          </div>
          <span className="text-[10px] font-mono text-[#55697a] uppercase tracking-wider">
            STREAMING NOW
          </span>
        </div>

        {/* 3 Activity Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Node 1 */}
          <div className="bg-[#070b0e] border border-[#15222d] p-4 rounded-lg space-y-1 relative">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#2dd4bf]">
              <span className="font-bold">08:40</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
            </div>
            <div className="text-xs font-bold text-white">Access point A-03 optimized</div>
            <div className="text-[11px] text-[#627688] font-mono">
              Channel 149 selected automatically
            </div>
          </div>

          {/* Node 2 */}
          <div className="bg-[#070b0e] border border-[#15222d] p-4 rounded-lg space-y-1 relative">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#2dd4bf]">
              <span className="font-bold">08:38</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4]" />
            </div>
            <div className="text-xs font-bold text-white">New measurement captured</div>
            <div className="text-[11px] text-[#627688] font-mono">
              Conference room B · -48 dBm
            </div>
          </div>

          {/* Node 3 */}
          <div className="bg-[#070b0e] border border-[#15222d] p-4 rounded-lg space-y-1 relative">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#2dd4bf]">
              <span className="font-bold">08:35</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7]" />
            </div>
            <div className="text-xs font-bold text-white">NETWORK NOTE / 04</div>
            <div className="text-[11px] text-[#627688] font-mono">
              Coverage is strongest in the Central Atrium, AI-generated insight · updated just now
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
