import React, { useState } from "react";
import { 
  Database, 
  Activity, 
  Lock, 
  Unlock, 
  Layers, 
  Plus, 
  Send, 
  Clock, 
  Check, 
  Copy, 
  Code2, 
  Terminal, 
  ShieldCheck, 
  Sparkles, 
  Search, 
  Compass, 
  LineChart, 
  Bot, 
  User, 
  ArrowRight,
  RefreshCw,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  FileJson
} from "lucide-react";
import { SharedState, StateMutation, AgentRole } from "../types";

interface SharedBlackboardProps {
  sharedState: SharedState;
  onInjectDirective: (directive: string) => Promise<void>;
  onInjectVariable: (key: string, value: any) => Promise<void>;
  isRunning: boolean;
}

const agentColorMap: Record<string, { bg: string; text: string; border: string }> = {
  planner: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  researcher: { bg: "bg-cyan-50", text: "text-cyan-700", border: "border-cyan-200" },
  analyst: { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200" },
  verification: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
  summary: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  user: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
  orchestrator: { bg: "bg-slate-100", text: "text-slate-700", border: "border-slate-300" },
};

const actionColorMap: Record<string, string> = {
  INITIALIZE: "bg-slate-100 text-slate-700",
  WRITE: "bg-blue-100 text-blue-800 font-bold",
  READ: "bg-cyan-50 text-cyan-700",
  AUDIT: "bg-emerald-100 text-emerald-800 font-bold",
  MUTATE: "bg-purple-100 text-purple-800 font-bold",
  LOCK: "bg-rose-100 text-rose-800",
  UNLOCK: "bg-slate-100 text-slate-600",
};

export const SharedBlackboardView: React.FC<SharedBlackboardProps> = ({
  sharedState,
  onInjectDirective,
  onInjectVariable,
  isRunning,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"keys" | "mutations" | "inject" | "raw">("keys");
  const [selectedKey, setSelectedKey] = useState<string>("strategicPlan");
  const [directiveInput, setDirectiveInput] = useState("");
  const [varKeyInput, setVarKeyInput] = useState("");
  const [varValueInput, setVarValueInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedMutation, setSelectedMutation] = useState<StateMutation | null>(null);

  const blackboard = sharedState.blackboard || {};

  const handleSendDirective = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!directiveInput.trim() || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await onInjectDirective(directiveInput.trim());
      setDirectiveInput("");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendVariable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!varKeyInput.trim() || !varValueInput.trim() || isSubmitting) return;
    setIsSubmitting(true);
    try {
      let parsedValue: any = varValueInput;
      try {
        parsedValue = JSON.parse(varValueInput);
      } catch {
        // keep as string
      }
      await onInjectVariable(varKeyInput.trim(), parsedValue);
      setVarKeyInput("");
      setVarValueInput("");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(sharedState, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Determine available blackboard keys
  const keysList = [
    { key: "strategicPlan", label: "strategicPlan", agent: "planner", icon: Compass, exists: Boolean(blackboard.strategicPlan) },
    { key: "knowledgeBase", label: "knowledgeBase", agent: "researcher", icon: Search, exists: Boolean(blackboard.knowledgeBase) },
    { key: "analyticalSyntheses", label: "analyticalSyntheses", agent: "analyst", icon: LineChart, exists: Boolean(blackboard.analyticalSyntheses) },
    { key: "verificationRegistry", label: "verificationRegistry", agent: "verification", icon: ShieldCheck, exists: Boolean(blackboard.verificationRegistry) },
    { key: "consensusConclusions", label: "consensusConclusions", agent: "summary", icon: Sparkles, exists: Boolean(blackboard.consensusConclusions) },
    { key: "sharedVariables", label: "sharedVariables", agent: "orchestrator", icon: Sliders, exists: Boolean(blackboard.sharedVariables && Object.keys(blackboard.sharedVariables).length > 0) },
    { key: "customUserDirectives", label: "customUserDirectives", agent: "user", icon: User, exists: Boolean(blackboard.customUserDirectives && blackboard.customUserDirectives.length > 0) },
  ];

  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-5">
      {/* Header telemetry banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white shadow-xs">
            <Database className="h-5 w-5 text-indigo-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">Shared State Blackboard</h2>
              <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 border border-indigo-200 px-2 py-0.5 text-xs font-mono font-bold text-indigo-700">
                v{sharedState.version}
              </span>
              {sharedState.activeLock ? (
                <span className="inline-flex items-center gap-1 rounded-md bg-rose-50 border border-rose-200 px-2 py-0.5 text-xs font-semibold text-rose-700">
                  <Lock className="h-3 w-3" />
                  Locked: {sharedState.activeLock}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                  <Unlock className="h-3 w-3" />
                  Lock Free
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">
              Synchronized global memory bus allowing 5 agents to read, write, audit, and reconcile shared knowledge
            </p>
          </div>
        </div>

        {/* Global stats pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700">
            <Activity className="h-3.5 w-3.5 text-blue-500" />
            <span className="font-mono">{sharedState.mutationHistory?.length || 0} Mutations</span>
          </div>

          <button
            id="copy-shared-state-btn"
            onClick={handleCopyJson}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 active:scale-95 transition-all shadow-2xs"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5 text-slate-500" />}
            {copied ? "Copied" : "Export State JSON"}
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
        <div className="flex items-center gap-1.5">
          <button
            id="subtab-blackboard-keys"
            onClick={() => setActiveSubTab("keys")}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              activeSubTab === "keys"
                ? "bg-slate-900 text-white shadow-xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Blackboard Memory Keys
          </button>
          <button
            id="subtab-mutation-log"
            onClick={() => setActiveSubTab("mutations")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              activeSubTab === "mutations"
                ? "bg-indigo-600 text-white shadow-xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            Mutation Audit Trail ({sharedState.mutationHistory?.length || 0})
          </button>
          <button
            id="subtab-human-inject"
            onClick={() => setActiveSubTab("inject")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              activeSubTab === "inject"
                ? "bg-purple-600 text-white shadow-xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            Human-in-the-Loop Directives
          </button>
          <button
            id="subtab-raw-json"
            onClick={() => setActiveSubTab("raw")}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              activeSubTab === "raw"
                ? "bg-slate-700 text-white shadow-xs"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Raw JSON
          </button>
        </div>

        {/* Active Writer / Reader badges */}
        <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-500">
          <span>Active Writers:</span>
          {sharedState.activeWriters?.length > 0 ? (
            <div className="flex gap-1">
              {sharedState.activeWriters.map((w) => (
                <span key={w} className="rounded bg-blue-50 text-blue-700 px-1.5 py-0.2 font-semibold">
                  {w}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-slate-400">None</span>
          )}
        </div>
      </div>

      {/* ================= VIEW 1: BLACKBOARD MEMORY KEYS ================= */}
      {activeSubTab === "keys" && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Key selector column */}
          <div className="md:col-span-4 space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block px-1">
              Shared State Variables
            </span>

            {keysList.map((item) => {
              const isSelected = selectedKey === item.key;
              const Icon = item.icon;
              const agentColors = agentColorMap[item.agent] || agentColorMap.orchestrator;

              return (
                <button
                  key={item.key}
                  onClick={() => setSelectedKey(item.key)}
                  className={`w-full flex items-center justify-between gap-2 rounded-xl p-2.5 text-left transition-all border ${
                    isSelected
                      ? "border-blue-500 bg-blue-50/50 shadow-2xs ring-1 ring-blue-200"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <div className={`flex h-7 w-7 items-center justify-center rounded-lg ${agentColors.bg} ${agentColors.text}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="truncate">
                      <span className="text-xs font-bold text-slate-800 block truncate font-mono">
                        {item.label}
                      </span>
                      <span className="text-[10px] text-slate-400 capitalize">
                        Written by: {item.agent}
                      </span>
                    </div>
                  </div>

                  <div>
                    {item.exists ? (
                      <span className="flex h-2 w-2 rounded-full bg-emerald-500" title="Populated" />
                    ) : (
                      <span className="flex h-2 w-2 rounded-full bg-slate-300" title="Empty" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Key contents inspector */}
          <div className="md:col-span-8 rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-slate-900">
                  blackboard.{selectedKey}
                </span>
                {blackboard[selectedKey as keyof typeof blackboard] ? (
                  <span className="rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5">
                    Live Synced
                  </span>
                ) : (
                  <span className="rounded bg-slate-200 text-slate-600 text-[10px] px-1.5 py-0.5">
                    Pending Agent Execution
                  </span>
                )}
              </div>
            </div>

            {blackboard[selectedKey as keyof typeof blackboard] ? (
              <div className="max-h-[380px] overflow-auto rounded-lg border border-slate-200 bg-white p-3.5">
                <pre className="text-xs font-mono text-slate-800 whitespace-pre-wrap">
                  {JSON.stringify(blackboard[selectedKey as keyof typeof blackboard], null, 2)}
                </pre>
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-slate-200 bg-white p-8 text-center text-slate-400">
                <p className="text-xs">
                  This key will be written dynamically when the corresponding agent executes.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= VIEW 2: MUTATION AUDIT TRAIL ================= */}
      {activeSubTab === "mutations" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Audit log of all atomic state handoffs & agent mutations</span>
            <span>Total: {sharedState.mutationHistory?.length || 0} events</span>
          </div>

          {sharedState.mutationHistory?.length > 0 ? (
            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white max-h-[440px] overflow-y-auto">
              {sharedState.mutationHistory.map((mut, idx) => {
                const agentColors = agentColorMap[mut.agent] || agentColorMap.orchestrator;
                const actionBadge = actionColorMap[mut.action] || "bg-slate-100 text-slate-700";

                return (
                  <div key={mut.id || idx} className="p-3 hover:bg-slate-50/70 transition-colors flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${actionBadge}`}>
                          {mut.action}
                        </span>
                        <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${agentColors.bg} ${agentColors.text}`}>
                          {mut.agent}
                        </span>
                        <span className="font-mono text-xs font-bold text-slate-800">
                          {mut.targetKey}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-slate-400">
                        {new Date(mut.timestamp).toLocaleTimeString()}
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 pl-1">{mut.summary}</p>

                    {mut.payloadSnapshot && (
                      <details className="mt-1">
                        <summary className="cursor-pointer text-[11px] font-mono text-blue-600 hover:text-blue-700">
                          View payload snapshot
                        </summary>
                        <pre className="mt-1 max-h-32 overflow-auto rounded bg-slate-50 p-2 text-[10px] font-mono text-slate-700 border border-slate-200">
                          {JSON.stringify(mut.payloadSnapshot, null, 2)}
                        </pre>
                      </details>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-slate-400">
              <p className="text-xs">No mutations recorded yet. Execute the swarm to begin live tracing.</p>
            </div>
          )}
        </div>
      )}

      {/* ================= VIEW 3: HUMAN IN THE LOOP DIRECTIVES ================= */}
      {activeSubTab === "inject" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Directive Injector Form */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-900 flex items-center gap-1.5">
              <User className="h-4 w-4 text-purple-600" />
              Inject Human Directive into Shared State
            </h3>
            <p className="text-xs text-slate-500">
              Directives written to <code className="font-mono bg-purple-50 text-purple-700 px-1 py-0.5 rounded">blackboard.customUserDirectives</code> will immediately be read by all running agents.
            </p>

            <form onSubmit={handleSendDirective} className="space-y-2.5">
              <textarea
                rows={3}
                value={directiveInput}
                onChange={(e) => setDirectiveInput(e.target.value)}
                placeholder="e.g. 'Prioritize supply-chain bottlenecks and flag any theoretical claim exceeding 2030'..."
                className="w-full rounded-lg border border-slate-300 p-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-200 resize-none"
              />
              <button
                type="submit"
                disabled={!directiveInput.trim() || isSubmitting}
                className="flex items-center justify-center gap-1.5 w-full rounded-lg bg-purple-600 py-2 text-xs font-bold text-white hover:bg-purple-700 active:scale-95 disabled:opacity-40 transition-all shadow-xs"
              >
                <Send className="h-3.5 w-3.5" />
                Commit Directive to Blackboard
              </button>
            </form>

            {/* List of active custom user directives */}
            {blackboard.customUserDirectives && blackboard.customUserDirectives.length > 0 && (
              <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
                <span className="text-[11px] font-bold text-slate-600 block">Active Directives in Memory:</span>
                {blackboard.customUserDirectives.map((d: string, i: number) => (
                  <div key={i} className="flex items-start gap-1.5 rounded bg-purple-50/70 p-2 text-xs text-purple-900 border border-purple-100">
                    <CheckCircle2 className="h-3.5 w-3.5 text-purple-600 shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Custom Variable Injector */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
              <Sliders className="h-4 w-4 text-blue-600" />
              Set Shared Memory Variable
            </h3>
            <p className="text-xs text-slate-500">
              Set arbitrary key-value parameters inside <code className="font-mono bg-slate-100 text-slate-700 px-1 py-0.5 rounded">blackboard.sharedVariables</code>.
            </p>

            <form onSubmit={handleSendVariable} className="space-y-2.5">
              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1">Variable Key</label>
                <input
                  type="text"
                  value={varKeyInput}
                  onChange={(e) => setVarKeyInput(e.target.value)}
                  placeholder="e.g. riskTolerance or maxLatencyMs"
                  className="w-full rounded-lg border border-slate-300 p-2 text-xs text-slate-900 font-mono focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-600 block mb-1">Value (String, Number, or JSON)</label>
                <input
                  type="text"
                  value={varValueInput}
                  onChange={(e) => setVarValueInput(e.target.value)}
                  placeholder='e.g. "strict" or 250 or true'
                  className="w-full rounded-lg border border-slate-300 p-2 text-xs text-slate-900 font-mono focus:border-blue-500 focus:ring-1 focus:ring-blue-200"
                />
              </div>

              <button
                type="submit"
                disabled={!varKeyInput.trim() || !varValueInput.trim() || isSubmitting}
                className="flex items-center justify-center gap-1.5 w-full rounded-lg bg-blue-600 py-2 text-xs font-bold text-white hover:bg-blue-700 active:scale-95 disabled:opacity-40 transition-all shadow-xs"
              >
                <Plus className="h-3.5 w-3.5" />
                Store Variable in Shared Memory
              </button>
            </form>

            {/* List of active variables */}
            {blackboard.sharedVariables && Object.keys(blackboard.sharedVariables).length > 0 && (
              <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
                <span className="text-[11px] font-bold text-slate-600 block">Current Variables:</span>
                <div className="space-y-1 max-h-36 overflow-auto">
                  {Object.entries(blackboard.sharedVariables).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between rounded bg-slate-50 px-2 py-1 text-xs border border-slate-200 font-mono">
                      <span className="text-blue-700 font-bold">{k}:</span>
                      <span className="text-slate-700 truncate max-w-[200px]">{JSON.stringify(v)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= VIEW 4: RAW JSON ================= */}
      {activeSubTab === "raw" && (
        <div className="rounded-xl border border-slate-200 bg-slate-900 p-4 max-h-[440px] overflow-auto">
          <pre className="text-xs font-mono text-emerald-400 whitespace-pre-wrap">
            {JSON.stringify(sharedState, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};
