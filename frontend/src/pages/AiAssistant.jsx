import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Cpu,
  Send,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Radio,
  Wifi,
  Activity,
  ShieldAlert,
  HelpCircle,
  ArrowRight,
  Zap,
} from 'lucide-react';
import ModuleHeader from '../components/ModuleHeader';
import { api } from '../api/client';

export default function AiAssistant() {
  const [telemetry, setTelemetry] = useState(null);
  const [loadingTelemetry, setLoadingTelemetry] = useState(true);

  // Diagnosis State
  const [diagnosing, setDiagnosing] = useState(false);
  const [diagnosis, setDiagnosis] = useState(null);
  const [diagnosisError, setDiagnosisError] = useState(null);

  // Chat State
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "Hello! I'm your **WiFiSense AI Network Engineer** powered by Groq. I can diagnose dead zones, analyze latency spikes, and give you step-by-step wireless troubleshooting steps. Click **'Run AI Diagnosis'** or ask me anything below!",
        "Hello! I am your **NEXUS AI Wireless Operations Assistant** powered by Groq. I can analyze signal propagation, identify dead zones, and offer immediate remediation steps. Click **'Run AI Diagnosis'** or ask any network question below.",
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [sendingChat, setSendingChat] = useState(false);
  const chatBottomRef = useRef(null);

  // Fetch initial telemetry
  const loadTelemetry = async () => {
    setLoadingTelemetry(true);
    const res = await api.getCurrentWifi();
    if (res.ok && res.data) {
      setTelemetry(res.data);
    }
    setLoadingTelemetry(false);
  };

  useEffect(() => {
    loadTelemetry();
    api.getCurrentWifi().then((res) => {
      if (res.ok && res.data) setTelemetry(res.data);
    });
  }, []);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Run full AI Diagnosis
  const handleRunDiagnosis = async () => {
    setDiagnosing(true);
    setDiagnosisError(null);

    // Run ping in background alongside telemetry
    const [pingRes, wifiRes] = await Promise.all([
      api.runPing('8.8.8.8', 4),
      api.getCurrentWifi(),
    ]);

    const activeWifi = (wifiRes.ok && wifiRes.data) ? wifiRes.data : telemetry;
    const activePing = (pingRes.ok && pingRes.data) ? pingRes.data : null;

    if (wifiRes.ok && wifiRes.data) {
      setTelemetry(wifiRes.data);
    }
    if (wifiRes.ok && wifiRes.data) setTelemetry(wifiRes.data);

    const res = await api.runAiDiagnosis(activeWifi, activePing);
    if (res.ok && res.data) {
      setDiagnosis(res.data);
    } else {
      setDiagnosisError(res.error || 'Failed to complete AI diagnosis');
    }
    setDiagnosing(false);
  };

  // Send message to AI Chat
  const handleSendMessage = async (customText = null) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim() || sendingChat) return;

    const newMessages = [...messages, { role: 'user', content: textToSend }];
    setMessages(newMessages);
    if (!customText) setInputMessage('');
    setSendingChat(true);

    const res = await api.sendAiChat(newMessages, telemetry);
    if (res.ok && res.data?.reply) {
      setMessages([...newMessages, { role: 'assistant', content: res.data.reply }]);
    } else {
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content: `Troubleshooting response failed: ${res.error || 'Groq API request error'}`,
        },
      ]);
    }
    setSendingChat(false);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (score >= 60) return 'text-blue-400 border-blue-500/30 bg-blue-500/10';
    if (score >= 40) return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Cpu className="h-6 w-6 text-blue-400" />
            AI Network Assistant &amp; Troubleshooter
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time RF anomaly detection, dead zone diagnosis, and guided resolution powered by Groq LPUs
          </p>
        </div>
    <ModuleHeader
      title="AI Network Assistant"
      currentView="Intelligence layer"
      primarySignal="3 recommendations"
      systemStatus="Ready to help"
    >
      <div className="space-y-6">
        {/* Action bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0c141b] border border-[#15222d] p-4 rounded-xl">
          <div className="flex items-center space-x-3 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            <span className="text-white font-bold">Groq AI Engine Active</span>
            <span className="text-[#55697a]">·</span>
            <span className="text-[#2dd4bf]">qwen/qwen3.8-27b</span>
          </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={loadTelemetry}
            disabled={loadingTelemetry}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loadingTelemetry ? 'animate-spin' : ''}`} />
            <span>Poll Live Stats</span>
          </button>
          <button
            type="button"
            onClick={handleRunDiagnosis}
            disabled={diagnosing}
            className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white text-xs font-semibold shadow-md shadow-blue-500/20"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#0e2730] to-[#0a1820] hover:from-[#133744] hover:to-[#0f2430] text-white border border-[#16404d] text-xs font-semibold shadow-md transition-all"
          >
            <Sparkles className={`h-3.5 w-3.5 ${diagnosing ? 'animate-spin' : ''}`} />
            <span>{diagnosing ? 'Analyzing Network...' : 'Run AI Network Diagnosis'}</span>
            <Sparkles className={`w-3.5 h-3.5 text-[#2dd4bf] ${diagnosing ? 'animate-spin' : ''}`} />
            <span>{diagnosing ? 'Analyzing RF Spectrum...' : 'Run AI Network Diagnosis'}</span>
          </button>
        </div>
      </div>

      {/* Live Telemetry Snapshot Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
          <div className="text-[11px] text-slate-400 font-mono">Connected SSID</div>
          <div className="text-xs font-bold text-slate-100 truncate mt-1">
            {telemetry?.ssid || (loadingTelemetry ? 'Detecting...' : 'Disconnected')}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
          <div className="text-[11px] text-slate-400 font-mono">Signal Strength</div>
          <div className="text-xs font-bold text-emerald-400 mt-1">
            {telemetry?.signal_percent !== undefined ? `${telemetry.signal_percent}%` : '--'}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
          <div className="text-[11px] text-slate-400 font-mono">RSSI (Signal Power)</div>
          <div className="text-xs font-bold text-blue-400 mt-1 font-mono">
            {telemetry?.rssi_dbm ? `${telemetry.rssi_dbm} dBm` : '--'}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
          <div className="text-[11px] text-slate-400 font-mono">Frequency Band</div>
          <div className="text-xs font-bold text-slate-200 mt-1">
            {telemetry?.band || '--'}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
          <div className="text-[11px] text-slate-400 font-mono">Wi-Fi Channel</div>
          <div className="text-xs font-bold text-indigo-400 mt-1 font-mono">
            {telemetry?.channel ? `Ch ${telemetry.channel}` : '--'}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
          <div className="text-[11px] text-slate-400 font-mono">Link Speed</div>
          <div className="text-xs font-bold text-slate-200 mt-1 font-mono">
            {telemetry?.link_speed_mbps ? `${telemetry.link_speed_mbps} Mbps` : '--'}
          </div>
        </div>
      </div>

      {/* AI Diagnosis Output Card (if generated) */}
      {diagnosis && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  Groq LPU Diagnostic Report
        {/* Diagnosis Report (when generated) */}
        {diagnosis && (
          <div className="bg-[#0c141b] border border-[#15222d] rounded-xl p-6 shadow-2xl space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#15222d]">
              <div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#122824] text-[#34d399] border border-[#15463f]">
                  Groq Diagnostic Assessment
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Dead Zone: <strong className="text-slate-200">{diagnosis.dead_zone_status || 'None'}</strong>
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  Overall Health: {diagnosis.rating || 'Excellent'}
                </h3>
              </div>
              <h3 className="text-lg font-bold text-slate-100 mt-1">
                Network Health Assessment: {diagnosis.rating}
              </h3>
            </div>

            <div className={`flex items-center gap-3 px-4 py-2 rounded-xl border ${getScoreColor(diagnosis.health_score || 80)}`}>
              <div className="text-2xl font-black font-mono">{diagnosis.health_score ?? 80}</div>
              <div className="text-[10px] uppercase font-bold leading-tight">
                <div>Health</div>
                <div>Score</div>
              <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-[#070b0e] border border-[#15463f] text-[#34d399]">
                <div className="text-3xl font-black font-mono">{diagnosis.health_score ?? 92}</div>
                <div className="text-[10px] uppercase font-bold font-mono leading-tight">
                  <div>Health</div>
                  <div>Score</div>
                </div>
              </div>
            </div>
          </div>

          {/* Root Cause Analysis */}
          {diagnosis.root_cause_analysis && (
            <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-lg">
              <div className="text-xs font-bold font-mono text-slate-400 uppercase mb-1 flex items-center gap-1.5">
                <AlertCircle className="h-4 w-4 text-amber-400" />
                Root Cause Analysis
            {diagnosis.root_cause_analysis && (
              <div className="bg-[#070b0e] border border-[#15222d] p-4 rounded-lg">
                <div className="text-xs font-bold font-mono text-[#2dd4bf] uppercase mb-1 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" />
                  Root Cause Analysis
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-sans">
                  {diagnosis.root_cause_analysis}
                </p>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {diagnosis.root_cause_analysis}
              </p>
            </div>
          )}
            )}

          {/* Issues List */}
          {diagnosis.issues?.length > 0 && (
            <div>
              <h4 className="text-xs font-bold font-mono text-slate-400 uppercase mb-2">
                Identified RF &amp; Connectivity Issues ({diagnosis.issues.length})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {diagnosis.issues.map((issue, idx) => (
                  <div key={idx} className="bg-slate-950/50 border border-slate-800/80 p-3.5 rounded-lg flex items-start gap-3">
                    <AlertTriangle className={`h-4 w-4 shrink-0 mt-0.5 ${
                      issue.severity === 'critical' ? 'text-rose-400' : 'text-amber-400'
                    }`} />
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-100">{issue.category}</span>
                        <span className={`text-[10px] uppercase px-1.5 py-0.2 rounded font-mono ${
                          issue.severity === 'critical' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'
                        }`}>
                          {issue.severity}
                        </span>
                      </div>
                      <p className="text-slate-300">{issue.summary}</p>
                      {issue.impact && (
                        <p className="text-[11px] text-slate-400 font-mono">Impact: {issue.impact}</p>
                      )}
                    </div>
                  </div>
                ))}
            {diagnosis.recommendations?.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold font-mono text-[#55697a] uppercase tracking-wider">
                  Actionable Steps
                </h4>
                <ul className="space-y-2 text-xs text-slate-300 font-sans">
                  {diagnosis.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-[#070b0e] p-3 rounded border border-[#15222d]">
                      <span className="font-mono text-[#2dd4bf] font-bold">{idx + 1}.</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
            )}
          </div>
        )}

          {/* Recommendations */}
          {diagnosis.recommendations?.length > 0 && (
            <div className="bg-blue-950/20 border border-blue-900/40 p-4 rounded-lg space-y-2">
              <h4 className="text-xs font-bold font-mono text-blue-400 uppercase flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Actionable Troubleshooting Plan
              </h4>
              <ul className="space-y-2 text-xs text-slate-200">
                {diagnosis.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-blue-400 font-bold">{idx + 1}.</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
        {/* Interactive Chat Console */}
        <div className="bg-[#0c141b] border border-[#15222d] rounded-xl overflow-hidden flex flex-col h-[460px]">
          <div className="p-4 bg-[#0a1016] border-b border-[#15222d] flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Live Operations Assistant
              </span>
            </div>
          )}
        </div>
      )}

      {/* Interactive AI Troubleshooter Chat */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-[520px]">
        <div className="px-5 py-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
              Live Network Operations Advisor (Groq)
            </h3>
            <span className="text-[10px] font-mono text-[#55697a]">Full Live Context Synced</span>
          </div>
          <span className="text-[11px] font-mono text-slate-400">Model: qwen/qwen3.8-27b</span>
        </div>

        {/* Chat Messages Log */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 font-sans text-xs">
          {messages.map((m, index) => {
            const isUser = m.role === 'user';
            return (
              <div
                key={index}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="h-7 w-7 rounded-lg bg-blue-600/30 border border-blue-500/40 flex items-center justify-center shrink-0 text-blue-400">
                    <Cpu className="h-4 w-4" />
                  </div>
                )}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs font-sans">
            {messages.map((m, index) => {
              const isUser = m.role === 'user';
              return (
                <div
                  className={`max-w-2xl px-4 py-3 rounded-xl leading-relaxed whitespace-pre-wrap ${
                    isUser
                      ? 'bg-blue-600 text-white rounded-br-none shadow-sm'
                      : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none shadow-inner'
                  }`}
                  key={index}
                  className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {m.content}
                  <div
                    className={`max-w-2xl px-4 py-3 rounded-xl leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#0e2730] text-white border border-[#16404d] rounded-br-none'
                        : 'bg-[#070b0e] border border-[#15222d] text-slate-200 rounded-bl-none shadow-inner'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              );
            })}
            {sendingChat && (
              <div className="flex gap-2 items-center text-xs text-[#2dd4bf] font-mono">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Generating technical recommendations...</span>
              </div>
            );
          })}
          {sendingChat && (
            <div className="flex gap-3 justify-start items-center text-xs text-slate-400">
              <div className="h-7 w-7 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center shrink-0">
                <RefreshCw className="h-3.5 w-3.5 text-blue-400 animate-spin" />
              </div>
              <span className="font-mono">Analyzing network RF telemetry...</span>
            </div>
          )}
          <div ref={chatBottomRef} />
        </div>
            )}
            <div ref={chatBottomRef} />
          </div>

        {/* Quick Question Buttons */}
        <div className="px-5 py-2.5 bg-slate-950/60 border-t border-slate-800/80 flex flex-wrap gap-2 text-[11px]">
          <button
            type="button"
            onClick={() => handleSendMessage('Why is my Wi-Fi lagging right now?')}
            className="px-2.5 py-1 rounded bg-slate-800/90 hover:bg-slate-700 text-slate-300 font-mono transition-colors"
          {/* Quick Prompts */}
          <div className="p-3 bg-[#070b0e] border-t border-[#15222d] flex flex-wrap gap-2 text-[11px] font-mono">
            <button
              type="button"
              onClick={() => handleSendMessage('Is my Wi-Fi experiencing any dead zones right now?')}
              className="px-2.5 py-1 rounded bg-[#0c141b] hover:bg-[#121f29] text-[#2dd4bf] border border-[#15222d]"
            >
              Check for dead zones
            </button>
            <button
              type="button"
              onClick={() => handleSendMessage('What is the optimal channel for my 5 GHz connection?')}
              className="px-2.5 py-1 rounded bg-[#0c141b] hover:bg-[#121f29] text-[#2dd4bf] border border-[#15222d]"
            >
              Optimize channel
            </button>
            <button
              type="button"
              onClick={() => handleSendMessage('How do I reduce interference from adjacent APs?')}
              className="px-2.5 py-1 rounded bg-[#0c141b] hover:bg-[#121f29] text-[#2dd4bf] border border-[#15222d]"
            >
              Reduce interference
            </button>
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-4 bg-[#0a1016] border-t border-[#15222d] flex items-center gap-3"
          >
            Why is my Wi-Fi lagging?
          </button>
          <button
            type="button"
            onClick={() => handleSendMessage('Am I currently in a Wi-Fi dead zone?')}
            className="px-2.5 py-1 rounded bg-slate-800/90 hover:bg-slate-700 text-slate-300 font-mono transition-colors"
          >
            Am I in a dead zone?
          </button>
          <button
            type="button"
            onClick={() => handleSendMessage('Should I switch to 5 GHz or 6 GHz band?')}
            className="px-2.5 py-1 rounded bg-slate-800/90 hover:bg-slate-700 text-slate-300 font-mono transition-colors"
          >
            Should I switch to 5 GHz?
          </button>
          <button
            type="button"
            onClick={() => handleSendMessage('How can I optimize my Wi-Fi channel against interference?')}
            className="px-2.5 py-1 rounded bg-slate-800/90 hover:bg-slate-700 text-slate-300 font-mono transition-colors"
          >
            Optimize Wi-Fi channel
          </button>
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask about your signal, latency, channel interference, or mesh placement..."
              className="flex-1 bg-[#070b0e] border border-[#15222d] rounded-lg px-4 py-2.5 text-xs text-white placeholder-[#455766] focus:outline-none focus:border-[#2dd4bf]"
            />
            <button
              type="submit"
              disabled={sendingChat || !inputMessage.trim()}
              className="px-4 py-2.5 rounded-lg bg-[#0e2730] hover:bg-[#123340] border border-[#16404d] text-white text-xs font-semibold flex items-center gap-1.5 shadow"
            >
              <Send className="w-3.5 h-3.5 text-[#2dd4bf]" />
              <span>Send</span>
            </button>
          </form>
        </div>

        {/* Chat Input Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-4 bg-slate-900 border-t border-slate-800 flex items-center gap-3"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Ask about your signal, dead zones, interference, or network lag..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            disabled={sendingChat || !inputMessage.trim()}
            className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-md"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
    </ModuleHeader>
  );
}
