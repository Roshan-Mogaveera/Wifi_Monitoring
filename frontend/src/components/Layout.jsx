import React, { useState } from 'react';
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Wifi,
  LayoutGrid,
  Radio,
  MapPin,
  Flame,
  Layers,
  ShieldAlert,
  Activity,
  Cpu,
  FileText,
  Sliders,
  Settings as SettingsIcon,
  Menu,
  X,
  Radio,
  Server,
  Layers,
  Share2,
} from 'lucide-react';

const NAV_ITEMS = [
  { path: '/', label: 'Overview', icon: LayoutDashboard },
  { path: '/wifi-monitoring', label: 'Wi-Fi Monitoring', icon: Wifi },
  { path: '/', label: 'Overview', icon: LayoutGrid },
  { path: '/wifi-monitoring', label: 'Wi-Fi Monitoring', icon: Radio },
  { path: '/locations', label: 'Location Measurements', icon: MapPin },
  { path: '/heatmap', label: 'Coverage Heatmap', icon: Flame },
  { path: '/heatmap', label: 'Coverage Heatmap', icon: Layers },
  { path: '/dead-zones', label: 'Dead Zone Detection', icon: ShieldAlert },
  { path: '/performance', label: 'Network Performance', icon: Activity },
  { path: '/ai-assistant', label: 'AI Network Assistant', icon: Cpu },
  { path: '/reports', label: 'Reports', icon: FileText },
  { path: '/settings', label: 'Settings', icon: Sliders },
  { path: '/settings', label: 'Settings', icon: SettingsIcon },
];

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const [currentTime, setCurrentTime] = useState('08:42:15 UTC');

  const currentNavItem = NAV_ITEMS.find((item) => item.path === location.pathname) || {
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const h = String(now.getUTCHours()).padStart(2, '0');
      const m = String(now.getUTCMinutes()).padStart(2, '0');
      const s = String(now.getUTCSeconds()).padStart(2, '0');
      setCurrentTime(`${h}:${m}:${s} UTC`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const currentItem = NAV_ITEMS.find((item) => item.path === location.pathname) || {
    label: 'Overview',
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Mobile sidebar backdrop */}
    <div className="flex h-screen bg-[#070a0e] text-[#f1f5f9] overflow-hidden font-sans">
      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden"
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800/80 flex flex-col transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#080d12] border-r border-[#15222d] flex flex-col justify-between transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-md shadow-blue-500/20 border border-blue-400/30">
              <Radio className="h-5 w-5 text-white" />
        <div className="flex flex-col">
          {/* NEXUS Brand Header */}
          <div className="p-5 border-b border-[#15222d] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {/* Futuristic geometric hexagon icon */}
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0e2730] to-[#0a1820] border border-[#16404d] flex items-center justify-center text-[#2dd4bf] shadow-[0_0_15px_rgba(45,212,191,0.2)]">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-sm tracking-wider text-white">NEXUS</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                </div>
                <div className="text-[10px] text-[#627688] font-mono tracking-tight">
                  Coverage Intelligence
                </div>
              </div>
            </div>
            <div>
              <h1 className="font-bold text-sm tracking-wide text-white flex items-center gap-1.5">
                WiFiSense <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">AI</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-mono tracking-tight">OPERATIONS ENGINE</p>

            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] font-mono font-bold text-[#627688] tracking-widest">
                01 / 03
              </span>
              <span className="text-[9px] font-mono text-[#405261] uppercase tracking-wider">
                WORKSPACE
              </span>
            </div>

            <button
              type="button"
              className="lg:hidden text-[#627688] hover:text-white"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <button
            type="button"
            className="lg:hidden p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>

          {/* Nav Items */}
          <nav className="p-3 space-y-1">
            <div className="px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-[#415362] font-mono">
              Workspace
            </div>

            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#0e1c24] text-white border-l-2 border-[#10b981] shadow-sm'
                      : 'text-[#8899a8] hover:text-white hover:bg-[#0c141b]'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? 'text-[#2dd4bf]' : 'text-[#627688]'
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>

                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981]" />
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-300">
            Navigation Menu
        {/* Sidebar Footer Cards */}
        <div className="p-3 border-t border-[#15222d] space-y-2 bg-[#06090d]">
          {/* System nominal card */}
          <div className="p-3 rounded-lg bg-[#0a1218] border border-[#14232f] flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981] animate-pulse" />
                <span className="text-xs font-semibold text-white">All systems nominal</span>
              </div>
              <div className="text-[10px] text-[#627688] font-mono mt-0.5">
                Last sync: {currentTime}
              </div>
            </div>
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer info */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-900/60">
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
            <span className="font-mono">ARCH: Windows 10/11</span>
            <span className="px-1.5 py-0.2 bg-emerald-500/15 text-emerald-400 rounded text-[10px] font-mono border border-emerald-500/20">Phase 1</span>
          {/* Operator Profile */}
          <div className="p-2.5 rounded-lg bg-[#0a1218]/60 border border-[#14232f]/80 flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-[#112d38] border border-[#1b4b5e] flex items-center justify-center text-xs font-bold font-mono text-[#2dd4bf]">
              OR
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-white truncate">Operator R-04</div>
              <div className="text-[10px] text-[#627688] font-mono truncate">
                Network operations
              </div>
            </div>
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            Binding: 127.0.0.1 (Loopback)
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-slate-900/80 border-b border-slate-800/80 backdrop-blur flex items-center justify-between px-6 shrink-0">
      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#070a0e]">
        {/* Top Header Bar on Subpages */}
        <header className="h-14 bg-[#080d12]/90 border-b border-[#15222d] backdrop-blur flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center space-x-3">
            <button
              type="button"
              className="lg:hidden p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              className="lg:hidden p-1.5 rounded-md text-[#627688] hover:text-white"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                {currentNavItem.label}
              </h2>
            <div className="flex items-center space-x-2 text-xs font-mono text-[#627688]">
              <span className="text-white font-bold tracking-wider">NEXUS</span>
              <span>/</span>
              <span className="text-[#2dd4bf] font-medium">{currentItem.label}</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-xs font-mono text-slate-400 bg-slate-800/70 px-3 py-1.5 rounded-md border border-slate-700/60">
              <Server className="h-3.5 w-3.5 text-blue-400" />
              <span>127.0.0.1 Network Mesh</span>
          <div className="flex items-center space-x-3 text-xs font-mono">
            <div className="flex items-center space-x-2 bg-[#0c141b] border border-[#15222d] px-3 py-1 rounded-full text-[#8da2b5]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
              <span className="text-[11px]">SYNCED 28S AGO</span>
            </div>
            <div className="w-7 h-7 rounded-full bg-[#112d38] border border-[#1b4b5e] flex items-center justify-center text-[11px] font-bold text-[#2dd4bf]">
              OR
            </div>
          </div>
        </header>

        {/* Page Content Scrollable Body */}
        <main className="flex-1 overflow-y-auto p-6 bg-slate-950">
        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto bg-[#070a0e] p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
