import React from "react";
import { 
  Compass, 
  Search, 
  LineChart, 
  ShieldCheck, 
  Sparkles, 
  Award,
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Loader2, 
  Layers, 
  ExternalLink,
  ChevronRight,
  ShieldAlert,
  Bot
} from "lucide-react";
import { AgentRole, AgentState } from "../types";

interface AgentCardProps {
  agent: AgentState;
  isActive: boolean;
  onSelect: () => void;
  index: number;
}

const roleIcons: Record<AgentRole, React.ElementType> = {
  planner: Compass,
  researcher: Search,
  analyst: LineChart,
  verification: ShieldCheck,
  summary: Sparkles,
  evaluator: Award,
};

const roleAccents: Record<AgentRole, { border: string; bg: string; badge: string; text: string; lightBg: string; activeBorder: string }> = {
  planner: {
    border: "border-blue-200",
    bg: "bg-blue-500",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    text: "text-blue-600",
    lightBg: "bg-blue-50/50",
    activeBorder: "border-blue-500 ring-2 ring-blue-100",
  },
  researcher: {
    border: "border-cyan-200",
    bg: "bg-cyan-500",
    badge: "bg-cyan-50 text-cyan-700 border-cyan-200",
    text: "text-cyan-600",
    lightBg: "bg-cyan-50/50",
    activeBorder: "border-cyan-500 ring-2 ring-cyan-100",
  },
  analyst: {
    border: "border-indigo-200",
    bg: "bg-indigo-500",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
    text: "text-indigo-600",
    lightBg: "bg-indigo-50/50",
    activeBorder: "border-indigo-500 ring-2 ring-indigo-100",
  },
  verification: {
    border: "border-emerald-200",
    bg: "bg-emerald-500",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    text: "text-emerald-600",
    lightBg: "bg-emerald-50/50",
    activeBorder: "border-emerald-500 ring-2 ring-emerald-100",
  },
  summary: {
    border: "border-amber-200",
    bg: "bg-amber-500",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    text: "text-amber-600",
    lightBg: "bg-amber-50/50",
    activeBorder: "border-amber-500 ring-2 ring-amber-100",
  },
  evaluator: {
    border: "border-pink-200",
    bg: "bg-pink-500",
    badge: "bg-pink-50 text-pink-700 border-pink-200",
    text: "text-pink-600",
    lightBg: "bg-pink-50/50",
    activeBorder: "border-pink-500 ring-2 ring-pink-100",
  },
};

export const AgentCard: React.FC<AgentCardProps> = ({ agent, isActive, onSelect, index }) => {
  const Icon = roleIcons[agent.role] || Bot;
  const colors = roleAccents[agent.role];

  return (
    <div
      id={`agent-card-${agent.role}`}
      onClick={onSelect}
      className={`relative cursor-pointer rounded-xl border bg-white p-4.5 transition-all duration-200 shadow-xs hover:shadow-md ${
        isActive ? colors.activeBorder : "border-slate-200 hover:border-slate-300"
      }`}
    >
      {/* Top Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${colors.bg} text-white shadow-xs`}>
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">0{index + 1}</span>
              <h3 className="text-sm font-bold text-slate-900">{agent.title}</h3>
            </div>
            <p className="text-xs text-slate-500 line-clamp-1">{agent.description}</p>
          </div>
        </div>

        {/* Status Badge */}
        <div>
          {agent.status === "running" && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 animate-pulse">
              <Loader2 className="h-3 w-3 animate-spin" />
              Active
            </span>
          )}
          {agent.status === "completed" && (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-3 w-3" />
              Ready
            </span>
          )}
          {agent.status === "idle" && (
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-500">
              Idle
            </span>
          )}
          {agent.status === "failed" && (
            <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
              <AlertTriangle className="h-3 w-3" />
              Error
            </span>
          )}
        </div>
      </div>

      {/* Parallel Workers Section (e.g. Researcher or Analyst subthreads) */}
      {agent.parallelThreads && agent.parallelThreads.length > 0 && (
        <div className="mt-3.5 space-y-1.5 rounded-lg border border-slate-100 bg-slate-50/80 p-2.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
            <span className="flex items-center gap-1">
              <Layers className="h-3 w-3 text-slate-400" />
              Parallel Sub-Workers ({agent.parallelThreads.length})
            </span>
            <span className="text-[10px] text-slate-400 font-mono">Simultaneous I/O</span>
          </div>

          <div className="space-y-1">
            {agent.parallelThreads.map((thread) => (
              <div
                key={thread.id}
                className="flex items-center justify-between gap-2 rounded bg-white px-2 py-1 text-[11px] border border-slate-100"
              >
                <div className="flex items-center gap-1.5 truncate">
                  {thread.status === "running" ? (
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-ping" />
                  ) : (
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  )}
                  <span className="truncate font-medium text-slate-700">{thread.name}</span>
                </div>
                <span className="text-[10px] text-slate-400 shrink-0 font-mono">
                  {thread.status === "running" ? "Fetching..." : "Done"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Real-time Thought / Snippet */}
      <div className="mt-3 min-h-[42px] rounded-lg bg-slate-50 p-2 text-xs text-slate-600 border border-slate-100/80">
        {agent.status === "running" ? (
          <div className="flex items-center gap-2 text-blue-600">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <p className="line-clamp-2 italic font-mono text-[11px]">{agent.liveOutput || "Executing agent directives..."}</p>
          </div>
        ) : agent.status === "completed" ? (
          <p className="line-clamp-2 text-slate-700">
            {agent.liveOutput || "Findings and artifacts ready for review."}
          </p>
        ) : (
          <p className="text-slate-400 italic text-[11px]">Awaiting pipeline orchestration trigger...</p>
        )}
      </div>

      {/* Bottom Footer Info */}
      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5">
          {agent.durationMs ? (
            <span className="inline-flex items-center gap-1 font-mono text-slate-600">
              <Clock className="h-3 w-3 text-slate-400" />
              {(agent.durationMs / 1000).toFixed(2)}s
            </span>
          ) : (
            <span className="text-slate-400 font-mono">Ready</span>
          )}

          {agent.role === "verification" && agent.structuredData?.auditScore !== undefined && (
            <span className="ml-1.5 inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-700 border border-emerald-200">
              <ShieldCheck className="h-3 w-3" />
              {agent.structuredData.auditScore}% Audit
            </span>
          )}

          {agent.role === "verification" && agent.structuredData?.conflictingEvidence?.length > 0 && (
            <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-1.5 py-0.5 font-medium text-amber-700 border border-amber-200">
              <ShieldAlert className="h-3 w-3" />
              {agent.structuredData.conflictingEvidence.length} Disputes
            </span>
          )}
        </div>

        <div className="flex items-center gap-0.5 font-medium text-blue-600 group-hover:text-blue-700">
          <span>Inspect</span>
          <ChevronRight className="h-3 w-3" />
        </div>
      </div>
    </div>
  );
};
