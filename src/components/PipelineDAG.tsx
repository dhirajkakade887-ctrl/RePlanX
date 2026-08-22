import React from "react";
import { 
  Compass, 
  Search, 
  LineChart, 
  ShieldCheck, 
  Sparkles, 
  Award,
  ArrowRight, 
  Check, 
  Loader2, 
  Layers,
  Database
} from "lucide-react";
import { AgentRole, AgentState } from "../types";

interface PipelineDAGProps {
  agents: Record<AgentRole, AgentState>;
  activeRole: AgentRole;
  onSelectRole: (role: AgentRole) => void;
  isRunning: boolean;
}

const nodeDetails: { 
  role: AgentRole; 
  label: string; 
  icon: React.ElementType; 
  color: string; 
  desc: string;
  blackboardIO: string;
}[] = [
  { 
    role: "planner", 
    label: "Planner", 
    icon: Compass, 
    color: "blue", 
    desc: "Scope & Task Decomposition",
    blackboardIO: "Writes strategicPlan",
  },
  { 
    role: "researcher", 
    label: "Researcher", 
    icon: Search, 
    color: "cyan", 
    desc: "Parallel Fact Gathering",
    blackboardIO: "Writes knowledgeBase",
  },
  { 
    role: "analyst", 
    label: "Analyst", 
    icon: LineChart, 
    color: "indigo", 
    desc: "Synthesis & Tradeoffs",
    blackboardIO: "Writes analyticalSyntheses",
  },
  { 
    role: "verification", 
    label: "Verification", 
    icon: ShieldCheck, 
    color: "emerald", 
    desc: "Accuracy & Conflict Audit",
    blackboardIO: "Writes verificationRegistry",
  },
  { 
    role: "summary", 
    label: "Summary", 
    icon: Sparkles, 
    color: "amber", 
    desc: "Final Crisp Short Answer",
    blackboardIO: "Writes consensusConclusions",
  },
  { 
    role: "evaluator", 
    label: "Evaluator", 
    icon: Award, 
    color: "pink", 
    desc: "Rubric Quality Gate",
    blackboardIO: "Audits selfEvaluation",
  },
];

export const PipelineDAG: React.FC<PipelineDAGProps> = ({ agents, activeRole, onSelectRole, isRunning }) => {
  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-4.5 shadow-xs">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Database className="h-3.5 w-3.5 text-indigo-500" />
            Parallel Execution Swarm Architecture & Shared Memory Bus
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            5 specialized autonomous agents reading from and writing to a synchronized Shared Blackboard
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5 font-medium text-slate-600">
            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            Parallel Sub-threads
          </span>
          <span className="flex items-center gap-1.5 font-medium text-slate-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Shared State Synced
          </span>
        </div>
      </div>

      {/* Visual Pipeline Flow */}
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-3 md:gap-2">
        {nodeDetails.map((node, index) => {
          const agent = agents[node.role];
          const Icon = node.icon;
          const isSelected = activeRole === node.role;
          const isCurrentRunning = agent.status === "running";
          const isCompleted = agent.status === "completed";

          return (
            <React.Fragment key={node.role}>
              {/* Agent Node */}
              <button
                id={`dag-node-${node.role}`}
                onClick={() => onSelectRole(node.role)}
                className={`group relative flex flex-1 w-full md:w-auto flex-col items-start rounded-xl border p-3 text-left transition-all duration-150 ${
                  isSelected
                    ? "border-blue-500 bg-blue-50/40 shadow-xs ring-2 ring-blue-100"
                    : isCurrentRunning
                    ? "border-blue-400 bg-blue-50/20 shadow-xs"
                    : isCompleted
                    ? "border-slate-200 bg-white hover:border-slate-300"
                    : "border-slate-200/80 bg-slate-50/50 hover:bg-white"
                }`}
              >
                {/* Status Indicator Pill */}
                <div className="flex w-full items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                        isSelected || isCurrentRunning
                          ? "bg-blue-600 text-white"
                          : isCompleted
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-800">{node.label}</span>
                  </div>

                  {isCurrentRunning && (
                    <span className="flex items-center gap-1 rounded-full bg-blue-100 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                      <Loader2 className="h-2.5 w-2.5 animate-spin" />
                      Active
                    </span>
                  )}
                  {isCompleted && (
                    <span className="flex items-center gap-0.5 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                      <Check className="h-2.5 w-2.5" />
                      Done
                    </span>
                  )}
                </div>

                <p className="text-[11px] text-slate-500 line-clamp-1">{node.desc}</p>

                {/* Shared Memory IO Tag */}
                <div className="mt-2 flex items-center gap-1 text-[10px] font-mono text-indigo-700 bg-indigo-50/80 px-1.5 py-0.5 rounded border border-indigo-100 w-full truncate">
                  <Database className="h-2.5 w-2.5 text-indigo-500 shrink-0" />
                  <span className="truncate">{node.blackboardIO}</span>
                </div>
              </button>

              {/* Connector Arrow */}
              {index < nodeDetails.length - 1 && (
                <div className="hidden md:flex shrink-0 items-center justify-center text-slate-300">
                  <ArrowRight
                    className={`h-4 w-4 transition-colors ${
                      isCompleted ? "text-emerald-500" : isCurrentRunning ? "text-blue-500 animate-pulse" : "text-slate-300"
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
