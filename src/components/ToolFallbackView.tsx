import React from "react";
import { Wrench, CheckCircle2, XCircle, ArrowRight, ShieldCheck, AlertCircle, Clock } from "lucide-react";
import { ToolExecutionRecord } from "../types";

interface ToolFallbackViewProps {
  toolTraces?: ToolExecutionRecord[];
}

export const ToolFallbackView: React.FC<ToolFallbackViewProps> = ({ toolTraces = [] }) => {
  const failedCount = toolTraces.filter((t) => t.status === "failed").length;
  const recoveredCount = toolTraces.filter((t) => t.status === "fallback_recovered").length;

  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 border border-amber-200 text-amber-700">
            <Wrench className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Step 7: Tool Fallback & Fault Tolerance Matrix</h3>
            <p className="text-xs text-slate-500">
              Automatic failover: Primary Tool → Fallback Scraper → Emergency Knowledge Cache
            </p>
          </div>
        </div>

        {/* Status badges */}
        <div className="flex items-center gap-2">
          {recoveredCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              {recoveredCount} Failover{recoveredCount > 1 ? "s" : ""} Recovered
            </span>
          )}
          {failedCount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
              <AlertCircle className="h-3.5 w-3.5" />
              {failedCount} Intercepted Failure{failedCount > 1 ? "s" : ""}
            </span>
          )}
        </div>
      </div>

      {/* Fallback Flow Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-xs">
        <div className="flex items-center gap-1.5 font-medium text-slate-700">
          <span className="h-2 w-2 rounded-full bg-blue-500"></span>
          Tool 1: Primary Vector Index
        </div>
        <ArrowRight className="h-4 w-4 text-slate-400" />
        <div className="flex items-center gap-1.5 font-medium text-slate-700">
          <span className="h-2 w-2 rounded-full bg-amber-500"></span>
          Tool 2: Web & Archive Scraper
        </div>
        <ArrowRight className="h-4 w-4 text-slate-400" />
        <div className="flex items-center gap-1.5 font-medium text-slate-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
          Tool 3: Academic Knowledge Cache
        </div>
      </div>

      {/* Tool Execution List */}
      {toolTraces.length > 0 ? (
        <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white overflow-hidden">
          {toolTraces.map((trace, idx) => {
            const isFailed = trace.status === "failed";
            const isRecovered = trace.status === "fallback_recovered";
            const isSuccess = trace.status === "success";

            return (
              <div key={idx} className={`p-3.5 flex flex-col gap-1.5 ${isFailed ? "bg-rose-50/30" : isRecovered ? "bg-emerald-50/20" : ""}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {isFailed && <XCircle className="h-4 w-4 text-rose-500" />}
                    {isRecovered && <ShieldCheck className="h-4 w-4 text-emerald-600" />}
                    {isSuccess && <CheckCircle2 className="h-4 w-4 text-blue-600" />}
                    
                    <span className="text-xs font-bold text-slate-900">{trace.toolName}</span>
                    <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                      {trace.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-[11px] text-slate-500">
                      <Clock className="h-3 w-3" />
                      {trace.latencyMs}ms
                    </span>

                    {isFailed && (
                      <span className="rounded bg-rose-100 text-rose-800 text-[10px] font-bold px-2 py-0.5">
                        FAILED (Intercepted)
                      </span>
                    )}
                    {isRecovered && (
                      <span className="rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5">
                        FALLBACK RECOVERED
                      </span>
                    )}
                    {isSuccess && (
                      <span className="rounded bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5">
                        SUCCESS
                      </span>
                    )}
                  </div>
                </div>

                {isFailed && trace.error && (
                  <p className="text-xs font-mono text-rose-700 bg-rose-100/60 rounded p-1.5 pl-2">
                    Error Log: {trace.error}
                  </p>
                )}

                {isRecovered && (
                  <p className="text-xs text-emerald-700">
                    Recovered by secondary endpoint. Retrieved {trace.dataCount || 3} empirical data records seamlessly.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400">
          No tool traces yet. Run research tasks to view tool execution and fallback traces.
        </div>
      )}
    </div>
  );
};
