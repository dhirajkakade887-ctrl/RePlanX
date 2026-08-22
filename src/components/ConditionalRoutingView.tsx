import React from "react";
import { 
  GitBranch, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCw, 
  ArrowRight, 
  HelpCircle, 
  ShieldAlert,
  Sparkles,
  Search,
  ShieldCheck,
  Award
} from "lucide-react";
import { DecisionRoute, DeadlockMetrics } from "../types";

interface ConditionalRoutingViewProps {
  decisionRoutes: DecisionRoute[];
  deadlockGuard: DeadlockMetrics;
  replanCount: number;
}

const stageDetails: Record<string, { title: string; icon: React.ElementType; color: string }> = {
  RESEARCH_EVAL: { title: "Research Adequacy Gate", icon: Search, color: "blue" },
  VERIFICATION_EVAL: { title: "Verification Reliability Gate", icon: ShieldCheck, color: "emerald" },
  SELF_EVAL_GATE: { title: "Self-Evaluation Quality Gate", icon: Award, color: "amber" },
};

export const ConditionalRoutingView: React.FC<ConditionalRoutingViewProps> = ({
  decisionRoutes,
  deadlockGuard,
  replanCount,
}) => {
  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700">
            <GitBranch className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Step 5 & 12: Conditional Routing & Deadlock Guard</h3>
            <p className="text-xs text-slate-500">
              Autonomous branching logic: evaluating adequacy, reliability, and enforcing loop limits
            </p>
          </div>
        </div>

        {/* Deadlock Guard Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <div className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
            deadlockGuard.loopDetected 
              ? "bg-rose-50 border-rose-200 text-rose-700" 
              : "bg-emerald-50 border-emerald-200 text-emerald-700"
          }`}>
            {deadlockGuard.loopDetected ? (
              <>
                <ShieldAlert className="h-3.5 w-3.5" />
                Deadlock Breaker Tripped ({replanCount}/{deadlockGuard.maxReplanningCount} Replans)
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Deadlock Guard Active (Max {deadlockGuard.maxReplanningCount} Replans)
              </>
            )}
          </div>
        </div>
      </div>

      {/* Decision Tree Diagram */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Gate 1: Research Coverage */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">Gate 1: Research</span>
            <Search className="h-4 w-4 text-blue-600" />
          </div>
          <p className="text-xs font-semibold text-slate-800">Enough Empirical Info?</p>
          <div className="space-y-1 text-[11px] text-slate-600 font-mono">
            <div className="flex items-center gap-1 text-emerald-700">
              <span className="font-bold">├── YES</span> → Proceed to Analysis
            </div>
            <div className="flex items-center gap-1 text-amber-700">
              <span className="font-bold">└── NO</span> → Loop Research (Max 3)
            </div>
          </div>
        </div>

        {/* Gate 2: Verification Reliability */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">Gate 2: Verification</span>
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="text-xs font-semibold text-slate-800">Information Reliable (Score ≥70%)?</p>
          <div className="space-y-1 text-[11px] text-slate-600 font-mono">
            <div className="flex items-center gap-1 text-emerald-700">
              <span className="font-bold">├── YES</span> → Proceed to Summary
            </div>
            <div className="flex items-center gap-1 text-rose-700">
              <span className="font-bold">└── NO</span> → Autonomous Replanning
            </div>
          </div>
        </div>

        {/* Gate 3: Self-Evaluation Quality */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider">Gate 3: Self-Evaluator</span>
            <Award className="h-4 w-4 text-amber-600" />
          </div>
          <p className="text-xs font-semibold text-slate-800">Summary Passed Rubric (≥75)?</p>
          <div className="space-y-1 text-[11px] text-slate-600 font-mono">
            <div className="flex items-center gap-1 text-emerald-700">
              <span className="font-bold">├── YES</span> → Deliver Final Answer
            </div>
            <div className="flex items-center gap-1 text-rose-700">
              <span className="font-bold">└── NO</span> → Replan or Deadlock Exit
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Decision Event Log */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
          Evaluated Routing Decisions ({decisionRoutes.length})
        </span>

        {decisionRoutes.length > 0 ? (
          <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white overflow-hidden">
            {decisionRoutes.map((route, i) => {
              const meta = stageDetails[route.stage] || { title: route.stage, icon: HelpCircle, color: "slate" };
              const Icon = meta.icon;
              const isProceed = route.decision === "PROCEED";
              const isLoop = route.decision === "LOOP_RESEARCH";
              const isReplan = route.decision === "AUTONOMOUS_REPLAN";
              const isForced = route.decision === "FORCE_UNCERTAIN_EXIT";

              return (
                <div key={route.id || i} className="p-3.5 hover:bg-slate-50/60 transition-colors flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded bg-slate-100 text-slate-700">
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-xs font-bold text-slate-900">{meta.title}</span>
                      <span className="font-mono text-[11px] text-slate-400">
                        [{route.evaluatedCondition}]
                      </span>
                    </div>

                    <div>
                      {isProceed && (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5">
                          <CheckCircle2 className="h-3 w-3" /> PROCEED
                        </span>
                      )}
                      {isLoop && (
                        <span className="inline-flex items-center gap-1 rounded bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5">
                          <RotateCw className="h-3 w-3" /> LOOP RESEARCH
                        </span>
                      )}
                      {isReplan && (
                        <span className="inline-flex items-center gap-1 rounded bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5">
                          <AlertTriangle className="h-3 w-3" /> AUTONOMOUS REPLAN
                        </span>
                      )}
                      {isForced && (
                        <span className="inline-flex items-center gap-1 rounded bg-rose-100 text-rose-800 text-[10px] font-bold px-2 py-0.5">
                          <ShieldAlert className="h-3 w-3" /> DEADLOCK FORCED EXIT
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 font-medium pl-8">{route.rationale}</p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400">
            No routing decisions recorded yet. Run the swarm to observe live decision gates.
          </div>
        )}
      </div>
    </div>
  );
};
