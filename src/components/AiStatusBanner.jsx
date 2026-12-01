import React from 'react';
import { AlertTriangle, KeyRound, RefreshCw } from 'lucide-react';

export default function AiStatusBanner({ error, onRetry }) {
  if (!error) return null;

  const isKeyMissing = error.code === 'MISSING_API_KEY' || error.code === 'INVALID_API_KEY';

  return (
    <div
      role="alert"
      className="hc-card rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950 shadow-sm animate-fade-in"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-xl bg-amber-100 p-2 text-amber-700">
            {isKeyMissing ? <KeyRound className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5" />}
          </div>
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-amber-900">
              {isKeyMissing ? 'Gemini API Key Setup Needed' : 'AI Service Temporarily Unavailable'}
            </p>
            <p className="text-amber-800">{error.message}</p>
            {error.setupHint && (
              <p className="rounded-lg bg-white/80 px-3 py-2 font-mono text-xs text-slate-700 border border-amber-200">
                {error.setupHint}
              </p>
            )}
          </div>
        </div>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-amber-600 px-3 py-2 text-xs font-semibold text-white hover:bg-amber-700 transition"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
