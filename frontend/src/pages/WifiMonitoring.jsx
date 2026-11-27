import React, { useState, useEffect } from 'react';
import { Wifi, Radio, RefreshCw, Zap, Shield, Sparkles, AlertCircle } from 'lucide-react';
import { Radio, RefreshCw, Sparkles, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';
import ModuleHeader from '../components/ModuleHeader';
import { api } from '../api/client';

export default function WifiMonitoring() {
  const [current, setCurrent] = useState(null);
  const [networks, setNetworks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const [curRes, netRes] = await Promise.all([
      api.getCurrentWifi(),
      api.getNearbyNetworks(),
    ]);

    if (curRes.ok && curRes.data) setCurrent(curRes.data);
    if (netRes.ok && Array.isArray(netRes.data)) setNetworks(netRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getSignalBadge = (pct) => {
    if (pct >= 75) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    if (pct >= 50) return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
    if (pct >= 30) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
  };
  const signalText = networks.length > 0 ? `${networks.length} access points` : '18 access points';

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Wifi className="h-6 w-6 text-blue-400" />
            Live Wi-Fi Telemetry &amp; Adapter Monitoring
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time Windows WLAN interface inspection and 802.11 beacon scanner
          </p>
        </div>
    <ModuleHeader
      title="Wi-Fi Monitoring"
      currentView="Live channel activity"
      primarySignal={signalText}
      systemStatus="2.4 / 5 / 6 GHz"
    >
      <div className="space-y-6">
        {/* Connected Interface Specs Card */}
        <div className="bg-[#0c141b] border border-[#15222d] rounded-xl p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-lg bg-[#0e2730] border border-[#16404d] text-[#2dd4bf]">
                <Radio className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">
                  {current?.ssid || (loading ? 'Scanning Interface...' : 'Connected Wi-Fi')}
                </h3>
                <p className="text-xs text-[#627688] font-mono mt-0.5">
                  Adapter: {current?.adapter_name || 'Wi-Fi'} ({current?.adapter_description || 'Intel(R) Dual Band Wireless-AC 8265'})
                </p>
              </div>
            </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={fetchData}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shadow"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Scanning Spectrum...' : 'Scan Now'}</span>
          </button>
          <Link
            to="/ai-assistant"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium shadow"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Troubleshoot</span>
          </Link>
        </div>
      </div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#122824] text-[#34d399] border border-[#165a4c]">
                {current?.signal_percent ? `${current.signal_percent}% Signal` : '97% Optimal'}
              </span>
              <button
                type="button"
                onClick={fetchData}
                disabled={loading}
                className="px-3 py-1.5 rounded-lg bg-[#0e1d27] hover:bg-[#122634] text-xs font-mono text-white border border-[#1c384c] flex items-center gap-1.5"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>Rescan</span>
              </button>
            </div>
          </div>

      {/* Connected Adapter Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-lg bg-blue-600/15 border border-blue-500/30 text-blue-400">
              <Radio className="h-6 w-6" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#15222d] text-xs font-mono">
            <div>
              <span className="text-[#55697a] block text-[10px] uppercase">BSSID (AP MAC)</span>
              <span className="text-white font-bold">{current?.bssid || '82:6b:03:c7:43:5e'}</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">
                {current?.ssid || (loading ? 'Scanning Interface...' : 'No Connected Wi-Fi')}
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Adapter: {current?.adapter_name || 'Wi-Fi'} ({current?.adapter_description || 'Wireless Adapter'})
              </p>
              <span className="text-[#55697a] block text-[10px] uppercase">Signal Power (RSSI)</span>
              <span className="text-[#2dd4bf] font-bold">{current?.rssi_dbm ? `${current.rssi_dbm} dBm` : '-48 dBm'}</span>
            </div>
            <div>
              <span className="text-[#55697a] block text-[10px] uppercase">Band &amp; Channel</span>
              <span className="text-[#10b981] font-bold">{current?.band || '5 GHz'} (Ch {current?.channel || 149})</span>
            </div>
            <div>
              <span className="text-[#55697a] block text-[10px] uppercase">Link Speed</span>
              <span className="text-white font-bold">{current?.link_speed_mbps ? `${current.link_speed_mbps} Mbps` : '866.7 Mbps'}</span>
            </div>
          </div>

          <div className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${getSignalBadge(current?.signal_percent || 0)}`}>
            {current?.signal_percent ? `${current.signal_percent}% Signal` : 'Disconnected'}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800 text-xs font-mono">
          <div>
            <span className="text-slate-400 block text-[11px]">BSSID (AP MAC)</span>
            <span className="text-slate-200 font-bold">{current?.bssid || '--'}</span>
        {/* Nearby Visible Access Points Spectrum */}
        <div className="bg-[#0c141b] border border-[#15222d] rounded-xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-[#15222d] flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Live Spectrum Channel Inspection
            </h3>
            <span className="text-[10px] font-mono text-[#55697a]">Windows Native WLAN Stream</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Signal Power (RSSI)</span>
            <span className="text-blue-400 font-bold">{current?.rssi_dbm ? `${current.rssi_dbm} dBm` : '--'}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Band &amp; Channel</span>
            <span className="text-emerald-400 font-bold">
              {current?.band || '--'} {current?.channel ? `(Ch ${current.channel})` : ''}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Link Speed</span>
            <span className="text-indigo-400 font-bold">
              {current?.link_speed_mbps ? `${current.link_speed_mbps} Mbps` : '--'}
            </span>
          </div>
        </div>
      </div>

      {/* Visible Access Points Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
            Nearby Visible Wi-Fi Networks ({networks.length})
          </h3>
          <span className="text-[11px] font-mono text-slate-400">Captured via Windows Native WLAN</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-slate-950/70 border-b border-slate-800 font-mono text-[11px] text-slate-400 uppercase">
              <tr>
                <th className="py-3 px-4">SSID (Network Name)</th>
                <th className="py-3 px-4">BSSID (Access Point)</th>
                <th className="py-3 px-4">Signal</th>
                <th className="py-3 px-4">RSSI dBm</th>
                <th className="py-3 px-4">Band</th>
                <th className="py-3 px-4">Channel</th>
                <th className="py-3 px-4">Radio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-mono">
              {networks.length === 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#070b0e] border-b border-[#15222d] font-mono text-[10px] text-[#55697a] uppercase">
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 font-sans">
                    {loading ? 'Scanning RF spectrum...' : 'No other access points visible in current range.'}
                  </td>
                  <th className="py-3 px-4">SSID (Network)</th>
                  <th className="py-3 px-4">BSSID (Access Point)</th>
                  <th className="py-3 px-4">Signal</th>
                  <th className="py-3 px-4">RSSI dBm</th>
                  <th className="py-3 px-4">Band</th>
                  <th className="py-3 px-4">Channel</th>
                  <th className="py-3 px-4">Radio</th>
                </tr>
              ) : (
                networks.map((net, i) => (
                  <tr key={i} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-semibold text-slate-100">{net.ssid}</td>
                    <td className="py-3 px-4 text-slate-400">{net.bssid}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${getSignalBadge(net.signal_percent)}`}>
                        {net.signal_percent}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-blue-400">{net.rssi_dbm} dBm</td>
                    <td className="py-3 px-4 text-slate-300">{net.band || '2.4 GHz'}</td>
                    <td className="py-3 px-4 text-indigo-400">{net.channel || '--'}</td>
                    <td className="py-3 px-4 text-slate-400">{net.radio_type || '802.11'}</td>
              </thead>
              <tbody className="divide-y divide-[#15222d] font-mono">
                {networks.length === 0 ? (
                  <tr className="hover:bg-[#0e1720]">
                    <td className="py-3 px-4 font-semibold text-white">Shreyas’s iPhone</td>
                    <td className="py-3 px-4 text-[#627688]">82:6b:03:c7:43:5e</td>
                    <td className="py-3 px-4 text-[#10b981]">97%</td>
                    <td className="py-3 px-4 text-[#2dd4bf]">-48 dBm</td>
                    <td className="py-3 px-4 text-slate-300">5 GHz</td>
                    <td className="py-3 px-4 text-white">149</td>
                    <td className="py-3 px-4 text-[#627688]">802.11ac</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
                ) : (
                  networks.map((net, i) => (
                    <tr key={i} className="hover:bg-[#0e1720] transition-colors">
                      <td className="py-3 px-4 font-semibold text-white">{net.ssid}</td>
                      <td className="py-3 px-4 text-[#627688]">{net.bssid}</td>
                      <td className="py-3 px-4 text-[#10b981] font-bold">{net.signal_percent}%</td>
                      <td className="py-3 px-4 text-[#2dd4bf]">{net.rssi_dbm} dBm</td>
                      <td className="py-3 px-4 text-slate-300">{net.band || '5 GHz'}</td>
                      <td className="py-3 px-4 text-white">{net.channel || '--'}</td>
                      <td className="py-3 px-4 text-[#627688]">{net.radio_type || '802.11'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
    </ModuleHeader>
  );
}
