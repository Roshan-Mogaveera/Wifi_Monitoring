import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Loader2 } from 'lucide-react';

export default function StatusCard({
  title,
  subtitle,
  icon: Icon,
  status, // 'loading' | 'success' | 'error' | 'warning'
  statusText,
  attributes = [],
  rawDetail = null,
}) {
  const getBadgeStyle = () => {
    switch (status) {
      case 'success':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case 'error':
        return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
      case 'warning':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      default:
        return 'bg-slate-500/15 text-slate-400 border-slate-500/30';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="h-4 w-4 text-emerald-400" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-rose-400" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-amber-400" />;
      default:
        return <Loader2 className="h-4 w-4 text-slate-400 animate-spin" />;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col justify-between">
      <div>
        {/* Card Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            {Icon && (
              <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700/80 text-blue-400">
                <Icon className="h-5 w-5" />
              </div>
            )}
            <div>
              <h3 className="font-semibold text-slate-100 text-sm">{title}</h3>
              {subtitle && <p className="text-xs text-slate-400 font-mono mt-0.5">{subtitle}</p>}
            </div>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getBadgeStyle()}`}
          >
            {getStatusIcon()}
            <span>{statusText || (status === 'loading' ? 'Checking...' : status)}</span>
          </div>
        </div>

        {/* Card Attributes / Key-Value List */}
        <div className="space-y-2 mt-4 pt-3 border-t border-slate-800/80 font-mono text-xs">
          {attributes.map((attr, idx) => (
            <div key={idx} className="flex justify-between items-center py-0.5">
              <span className="text-slate-400">{attr.label}</span>
              <span className={`font-medium ${attr.color || 'text-slate-200'}`}>
                {attr.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Raw Payload or Error Detail */}
      {rawDetail && (
        <div className="mt-4 pt-3 border-t border-slate-800/60">
          <div className="text-[11px] font-medium text-slate-400 mb-1">Details:</div>
          <div className="bg-slate-950/80 rounded-md p-2.5 text-[11px] font-mono text-slate-300 border border-slate-800/80 break-words max-h-28 overflow-y-auto">
            {typeof rawDetail === 'object' ? JSON.stringify(rawDetail, null, 2) : String(rawDetail)}
          </div>
        </div>
      )}
    </div>
  );
}
