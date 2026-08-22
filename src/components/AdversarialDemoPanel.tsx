import React from "react";
import { 
  Flame, 
  Play, 
  Bug, 
  Scale, 
  RotateCw, 
  ShieldAlert, 
  CheckCircle, 
  AlertTriangle,
  Zap,
  Sliders
} from "lucide-react";
import { AdversarialFaultsConfig } from "../types";

interface AdversarialDemoPanelProps {
  faults: AdversarialFaultsConfig;
  onUpdateFaults: (newFaults: AdversarialFaultsConfig) => void;
  onRunTestScenario: (query: string, customFaults?: Partial<AdversarialFaultsConfig>) => void;
  isRunning: boolean;
}

export const AdversarialDemoPanel: React.FC<AdversarialDemoPanelProps> = ({
  faults,
  onUpdateFaults,
  onRunTestScenario,
  isRunning,
}) => {
  const toggleFault = (key: keyof AdversarialFaultsConfig) => {
    onUpdateFaults({
      ...faults,
      [key]: !faults[key],
    });
  };

  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-5 shadow-xs space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rose-200/80 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-100 border border-rose-300 text-rose-700">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-rose-950">
              Steps 14 & 15: Adversarial Live Demonstration & Test Suite
            </h3>
            <p className="text-xs text-rose-800/80">
              Live chaos injection: intentionally simulate component failures, source disputes, replanning loops, and deadlock breakers
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 rounded-lg border border-rose-300 bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-900">
          <Bug className="h-3.5 w-3.5" /> Adversarial Chaos Engine
        </span>
      </div>

      {/* Test Scenarios (Step 14) */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
          Preset Test Scenarios (Step 14)
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {/* Normal Test */}
          <button
            onClick={() =>
              onRunTestScenario("Summarize the latest AI industry trends.", {
                failPrimaryResearchTool: false,
                injectConflictingSources: false,
                injectUnreliableDataForceReplan: false,
                forceSelfEvaluationReject: false,
              })
            }
            disabled={isRunning}
            className="text-left rounded-xl border border-slate-200 bg-white p-3 hover:border-blue-300 hover:shadow-xs transition-all flex flex-col justify-between gap-1.5 disabled:opacity-50"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">
                Baseline Task
              </span>
              <Play className="h-3.5 w-3.5 text-blue-600" />
            </div>
            <p className="text-xs font-bold text-slate-900">Normal Pipeline Run</p>
            <p className="text-[11px] text-slate-500 line-clamp-2">
              "Summarize the latest AI industry trends" with healthy tool execution.
            </p>
          </button>

          {/* Test 1: Tool Failure */}
          <button
            onClick={() =>
              onRunTestScenario("Evaluate Next-Gen Semiconductor Lithography Yields", {
                failPrimaryResearchTool: true,
                injectConflictingSources: false,
                injectUnreliableDataForceReplan: false,
                forceSelfEvaluationReject: false,
              })
            }
            disabled={isRunning}
            className="text-left rounded-xl border border-rose-200 bg-white p-3 hover:border-rose-400 hover:shadow-xs transition-all flex flex-col justify-between gap-1.5 disabled:opacity-50"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded">
                Test 1: Tool Failure
              </span>
              <Bug className="h-3.5 w-3.5 text-rose-600" />
            </div>
            <p className="text-xs font-bold text-slate-900">Primary Tool Crash & Fallback</p>
            <p className="text-[11px] text-slate-500 line-clamp-2">
              Injects HTTP 503 error on Primary Tool; triggers automatic WebScraper fallback.
            </p>
          </button>

          {/* Test 2: Conflicting Evidence */}
          <button
            onClick={() =>
              onRunTestScenario("Global AI Server Power Consumption & Market Valuation Forecast", {
                failPrimaryResearchTool: false,
                injectConflictingSources: true,
                injectUnreliableDataForceReplan: false,
                forceSelfEvaluationReject: false,
              })
            }
            disabled={isRunning}
            className="text-left rounded-xl border border-purple-200 bg-white p-3 hover:border-purple-400 hover:shadow-xs transition-all flex flex-col justify-between gap-1.5 disabled:opacity-50"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded">
                Test 2: Source Dispute
              </span>
              <Scale className="h-3.5 w-3.5 text-purple-600" />
            </div>
            <p className="text-xs font-bold text-slate-900">Conflicting Evidence & Dates</p>
            <p className="text-[11px] text-slate-500 line-clamp-2">
              Source A ($100B in Jan 2024) vs Source B ($128B in Nov 2024) reconciled.
            </p>
          </button>

          {/* Test 3: Unreliable Data & Replan */}
          <button
            onClick={() =>
              onRunTestScenario("Evaluate Feasibility of Zero-Latency Real-Time Quantum Decryption", {
                failPrimaryResearchTool: false,
                injectConflictingSources: true,
                injectUnreliableDataForceReplan: true,
                forceSelfEvaluationReject: false,
              })
            }
            disabled={isRunning}
            className="text-left rounded-xl border border-amber-200 bg-white p-3 hover:border-amber-400 hover:shadow-xs transition-all flex flex-col justify-between gap-1.5 disabled:opacity-50"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                Test 3: Autonomous Replan
              </span>
              <RotateCw className="h-3.5 w-3.5 text-amber-600" />
            </div>
            <p className="text-xs font-bold text-slate-900">Verification Failure → Plan v2</p>
            <p className="text-[11px] text-slate-500 line-clamp-2">
              Verification audit score drops to 58%, triggering Planner to generate Plan v2.
            </p>
          </button>

          {/* Test 4: Self-Evaluation Rejection */}
          <button
            onClick={() =>
              onRunTestScenario("Sovereign AI Deployment Infrastructure Architecture", {
                failPrimaryResearchTool: false,
                injectConflictingSources: false,
                injectUnreliableDataForceReplan: false,
                forceSelfEvaluationReject: true,
              })
            }
            disabled={isRunning}
            className="text-left rounded-xl border border-indigo-200 bg-white p-3 hover:border-indigo-400 hover:shadow-xs transition-all flex flex-col justify-between gap-1.5 disabled:opacity-50"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded">
                Test 4: Self-Eval Gate
              </span>
              <AlertTriangle className="h-3.5 w-3.5 text-indigo-600" />
            </div>
            <p className="text-xs font-bold text-slate-900">Evaluator Rubric Rejection</p>
            <p className="text-[11px] text-slate-500 line-clamp-2">
              Evaluator rejects first summary with critique; swarm iterates to refine.
            </p>
          </button>

          {/* Test 5: Step 15 Full Adversarial Live Demo */}
          <button
            onClick={() =>
              onRunTestScenario("Comprehensive Autonomous Swarm Live Demonstration", {
                failPrimaryResearchTool: true,
                injectConflictingSources: true,
                injectUnreliableDataForceReplan: true,
                forceSelfEvaluationReject: false,
              })
            }
            disabled={isRunning}
            className="text-left rounded-xl border-2 border-rose-400 bg-rose-50 p-3 hover:bg-rose-100/70 hover:shadow-sm transition-all flex flex-col justify-between gap-1.5 disabled:opacity-50"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-900 bg-rose-200 px-1.5 py-0.5 rounded flex items-center gap-1">
                <Zap className="h-3 w-3" /> Step 15: Full Demo
              </span>
              <Flame className="h-4 w-4 text-rose-600" />
            </div>
            <p className="text-xs font-extrabold text-rose-950">Complete Adversarial Demo</p>
            <p className="text-[11px] text-rose-800 font-medium line-clamp-2">
              Tool Failure → Fallback → Conflicting Sources → Replan v2 → Self-Evaluation.
            </p>
          </button>
        </div>
      </div>

      {/* Interactive Fault Toggles (Step 15) */}
      <div className="space-y-2 pt-2 border-t border-rose-200/80">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="h-3.5 w-3.5 text-rose-700" />
            Interactive Chaos Injection Toggles (Step 15)
          </span>
          <span className="text-[11px] text-slate-500">
            Toggles apply to your next query execution
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
          {/* Toggle 1: Tool Failure */}
          <button
            type="button"
            onClick={() => toggleFault("failPrimaryResearchTool")}
            className={`flex items-center justify-between p-2.5 rounded-lg border text-xs font-semibold transition-all ${
              faults.failPrimaryResearchTool
                ? "bg-rose-100 border-rose-300 text-rose-900 ring-1 ring-rose-400"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>Fail Primary Tool</span>
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                faults.failPrimaryResearchTool ? "bg-rose-600" : "bg-slate-300"
              }`}
            />
          </button>

          {/* Toggle 2: Conflicting Evidence */}
          <button
            type="button"
            onClick={() => toggleFault("injectConflictingSources")}
            className={`flex items-center justify-between p-2.5 rounded-lg border text-xs font-semibold transition-all ${
              faults.injectConflictingSources
                ? "bg-purple-100 border-purple-300 text-purple-900 ring-1 ring-purple-400"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>Inject Conflicting Sources</span>
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                faults.injectConflictingSources ? "bg-purple-600" : "bg-slate-300"
              }`}
            />
          </button>

          {/* Toggle 3: Force Replan */}
          <button
            type="button"
            onClick={() => toggleFault("injectUnreliableDataForceReplan")}
            className={`flex items-center justify-between p-2.5 rounded-lg border text-xs font-semibold transition-all ${
              faults.injectUnreliableDataForceReplan
                ? "bg-amber-100 border-amber-300 text-amber-900 ring-1 ring-amber-400"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>Force Verification Replan</span>
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                faults.injectUnreliableDataForceReplan ? "bg-amber-600" : "bg-slate-300"
              }`}
            />
          </button>

          {/* Toggle 4: Force Self-Eval Reject */}
          <button
            type="button"
            onClick={() => toggleFault("forceSelfEvaluationReject")}
            className={`flex items-center justify-between p-2.5 rounded-lg border text-xs font-semibold transition-all ${
              faults.forceSelfEvaluationReject
                ? "bg-indigo-100 border-indigo-300 text-indigo-900 ring-1 ring-indigo-400"
                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            <span>Reject Self-Evaluation</span>
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                faults.forceSelfEvaluationReject ? "bg-indigo-600" : "bg-slate-300"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
