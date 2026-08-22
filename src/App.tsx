import React, { useState, useEffect, useRef } from "react";
import { 
  Bot, 
  Play, 
  RotateCcw, 
  Layers, 
  Sparkles, 
  Compass, 
  Search, 
  LineChart, 
  ShieldCheck, 
  Clock, 
  Sliders, 
  History, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Terminal,
  Activity,
  Database,
  Lock,
  Unlock,
  Radio,
  GitBranch,
  Wrench,
  Scale,
  Award,
  Bookmark,
  Brain,
  Flame,
  ShieldAlert
} from "lucide-react";
import { 
  AgentRole, 
  AgentState, 
  HistoryItem, 
  PipelineConfig, 
  SharedState, 
  StateMutation,
  AdversarialFaultsConfig,
  CheckpointSnapshot,
  DecisionRoute
} from "./types";
import { AgentCard } from "./components/AgentCard";
import { PipelineDAG } from "./components/PipelineDAG";
import { AgentInspector } from "./components/AgentInspector";
import { ExecutiveSummaryView } from "./components/ExecutiveSummaryView";
import { PresetQueries } from "./components/PresetQueries";
import { SharedBlackboardView } from "./components/SharedBlackboard";
import { ConditionalRoutingView } from "./components/ConditionalRoutingView";
import { ToolFallbackView } from "./components/ToolFallbackView";
import { ConflictingEvidenceView } from "./components/ConflictingEvidenceView";
import { SelfEvaluationView } from "./components/SelfEvaluationView";
import { CheckpointsView } from "./components/CheckpointsView";
import { LongTermMemoryView } from "./components/LongTermMemoryView";
import { AdversarialDemoPanel } from "./components/AdversarialDemoPanel";

const initialAgentsState: Record<AgentRole, AgentState> = {
  planner: {
    role: "planner",
    name: "Planner Agent",
    title: "1. Planner Agent",
    description: "Decides scope, decomposes problem into parallel execution tracks & replans on failure",
    iconName: "Compass",
    status: "idle",
    progress: 0,
    liveOutput: "",
  },
  researcher: {
    role: "researcher",
    name: "Researcher Agent",
    title: "2. Researcher Agent",
    description: "Collects empirical evidence across parallel sub-workers with Tool Fallback",
    iconName: "Search",
    status: "idle",
    progress: 0,
    liveOutput: "",
  },
  analyst: {
    role: "analyst",
    name: "Analyst Agent",
    title: "3. Analyst Agent",
    description: "Analyzes information, identifies tradeoffs, patterns & structural implications",
    iconName: "LineChart",
    status: "idle",
    progress: 0,
    liveOutput: "",
  },
  verification: {
    role: "verification",
    name: "Verification Agent",
    title: "4. Verification Agent",
    description: "Audits accuracy, checks dates & reconciles conflicting evidence with uncertainty ranges",
    iconName: "ShieldCheck",
    status: "idle",
    progress: 0,
    liveOutput: "",
  },
  summary: {
    role: "summary",
    name: "Summary Agent",
    title: "5. Summary Agent",
    description: "Synthesizes verified layers into a crisp, definitive short answer",
    iconName: "Sparkles",
    status: "idle",
    progress: 0,
    liveOutput: "",
  },
  evaluator: {
    role: "evaluator",
    name: "Self-Evaluator",
    title: "6. Self-Evaluator",
    description: "Grades final answers against 4-point rubric (Factuality, Clarity, Uncertainty, Completeness)",
    iconName: "Award",
    status: "idle",
    progress: 0,
    liveOutput: "",
  },
};

const initialSharedState: SharedState = {
  version: 0,
  sessionId: "idle",
  activeLock: null,
  lastUpdated: Date.now(),
  blackboard: {
    sharedVariables: {},
    customUserDirectives: [],
  },
  mutationHistory: [],
  activeReaders: [],
  activeWriters: [],
  decisionRoutes: [],
  replanHistory: [],
  checkpoints: [],
  deadlockGuard: {
    researchAttempts: 0,
    maxResearchAttempts: 3,
    replanningCount: 0,
    maxReplanningCount: 2,
    loopDetected: false,
    forcedExit: false,
  },
  longTermMemory: [],
};

export default function App() {
  const [query, setQuery] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [activeRole, setActiveRole] = useState<AgentRole>("summary");
  const [agents, setAgents] = useState<Record<AgentRole, AgentState>>(initialAgentsState);
  const [sharedState, setSharedState] = useState<SharedState>(initialSharedState);
  const [pipelineMetrics, setPipelineMetrics] = useState<{ totalDurationMs?: number; startTime?: number }>({});
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [currentStatusText, setCurrentStatusText] = useState("Ready to dispatch autonomous multi-agent swarm");
  
  // Tab Navigation: full multi-view navigation across steps 5-15
  const [activeTab, setActiveTab] = useState<
    "pipeline" | "blackboard" | "executive" | "routing" | "fallback" | "conflicts" | "evaluator" | "checkpoints" | "memory" | "adversarial" | "inspector"
  >("pipeline");

  const [config, setConfig] = useState<PipelineConfig>({
    parallelResearchWorkers: 3,
    temperature: 0.3,
    strictVerification: true,
    model: "gemini-3.7-flash",
    maxResearchAttempts: 3,
    maxReplanningCount: 2,
    adversarialFaults: {
      failPrimaryResearchTool: false,
      injectConflictingSources: false,
      injectUnreliableDataForceReplan: false,
      forceSelfEvaluationReject: false,
      simulateInfiniteLoop: false,
    },
  });

  const abortControllerRef = useRef<AbortController | null>(null);

  // Fetch initial shared state & memory
  useEffect(() => {
    fetch("/api/shared-state")
      .then((res) => res.json())
      .then((data) => {
        if (data.sharedState) {
          setSharedState(data.sharedState);
        }
      })
      .catch(() => {});
  }, []);

  const handleInjectDirective = async (directive: string) => {
    try {
      const res = await fetch("/api/shared-state/directive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ directive }),
      });
      const data = await res.json();
      if (data.sharedState) {
        setSharedState(data.sharedState);
      }
    } catch (e) {
      console.error("Failed to inject directive", e);
    }
  };

  const handleInjectVariable = async (key: string, value: any) => {
    try {
      const res = await fetch("/api/shared-state/directive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value }),
      });
      const data = await res.json();
      if (data.sharedState) {
        setSharedState(data.sharedState);
      }
    } catch (e) {
      console.error("Failed to inject variable", e);
    }
  };

  const handleClearMemory = async () => {
    try {
      await fetch("/api/memory/clear", { method: "POST" });
      setSharedState((prev) => ({
        ...prev,
        longTermMemory: [],
      }));
    } catch (e) {
      console.error("Failed to clear memory", e);
    }
  };

  const runPipeline = async (customQuery?: string, customFaults?: Partial<AdversarialFaultsConfig>) => {
    const promptToRun = customQuery || query;
    if (!promptToRun.trim() || isRunning) return;

    if (customQuery) {
      setQuery(customQuery);
    }

    const currentConfig = {
      ...config,
      adversarialFaults: {
        ...config.adversarialFaults,
        ...(customFaults || {}),
      },
    };
    setConfig(currentConfig);

    setIsRunning(true);
    setCurrentStatusText("Initializing multi-agent orchestrator & blackboard bus...");
    setActiveTab("pipeline");

    // Reset agents to idle
    const resetAgents = { ...initialAgentsState };
    setAgents(resetAgents);
    setPipelineMetrics({ startTime: Date.now() });

    try {
      abortControllerRef.current = new AbortController();

      const response = await fetch("/api/agents/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: promptToRun,
          config: currentConfig,
          userDirectives: sharedState.blackboard.customUserDirectives,
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error(`Server returned status: ${response.status}`);
      }

      if (!response.body) {
        throw new Error("No response stream available");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n\n");
        buffer = lines.pop() || "";

        for (const block of lines) {
          if (!block.trim()) continue;

          let eventType = "message";
          let dataStr = "";

          const blockLines = block.split("\n");
          for (const line of blockLines) {
            if (line.startsWith("event: ")) {
              eventType = line.substring(7).trim();
            } else if (line.startsWith("data: ")) {
              dataStr = line.substring(6).trim();
            }
          }

          if (!dataStr) continue;

          try {
            const data = JSON.parse(dataStr);

            if (eventType === "shared_state_sync") {
              if (data.sharedState) {
                setSharedState(data.sharedState);
              }
            } else if (eventType === "shared_state_mutation") {
              if (data.mutation) {
                setSharedState((prev) => ({
                  ...prev,
                  version: data.version || prev.version + 1,
                  lastUpdated: data.timestamp || Date.now(),
                  mutationHistory: [data.mutation, ...(prev.mutationHistory || [])],
                }));
              }
            } else if (eventType === "agent_start") {
              const role = data.role as AgentRole;
              setCurrentStatusText(`Agent [${role.toUpperCase()}] is actively working...`);
              setActiveRole(role);
              setAgents((prev) => ({
                ...prev,
                [role]: {
                  ...prev[role],
                  status: "running",
                  progress: 25,
                  liveOutput: data.message || "Processing directives...",
                  startTime: data.timestamp,
                },
              }));
            } else if (eventType === "agent_parallel_worker") {
              const role = data.role as AgentRole;
              const thread = data.parallelThread;
              if (thread) {
                setAgents((prev) => {
                  const existingThreads = prev[role].parallelThreads || [];
                  const existingIndex = existingThreads.findIndex((t) => t.id === thread.id);
                  let updatedThreads;
                  if (existingIndex >= 0) {
                    updatedThreads = [...existingThreads];
                    updatedThreads[existingIndex] = thread;
                  } else {
                    updatedThreads = [...existingThreads, thread];
                  }
                  return {
                    ...prev,
                    [role]: {
                      ...prev[role],
                      parallelThreads: updatedThreads,
                      liveOutput: thread.log || prev[role].liveOutput,
                    },
                  };
                });
              }
            } else if (eventType === "tool_fallback_event") {
              setCurrentStatusText(`⚠️ ${data.message}`);
            } else if (eventType === "decision_route_event") {
              if (data.route) {
                setSharedState((prev) => ({
                  ...prev,
                  decisionRoutes: [data.route, ...(prev.decisionRoutes || [])],
                }));
              }
            } else if (eventType === "replan_event") {
              setCurrentStatusText(`🔄 ${data.message}`);
              if (data.replan) {
                setSharedState((prev) => ({
                  ...prev,
                  replanHistory: [data.replan, ...(prev.replanHistory || [])],
                }));
              }
            } else if (eventType === "checkpoint_saved") {
              if (data.checkpoint) {
                setSharedState((prev) => ({
                  ...prev,
                  checkpoints: [...(prev.checkpoints || []), data.checkpoint],
                }));
              }
            } else if (eventType === "deadlock_warning") {
              setCurrentStatusText(`🛑 ${data.message}`);
            } else if (eventType === "agent_complete") {
              const role = data.role as AgentRole;
              setAgents((prev) => ({
                ...prev,
                [role]: {
                  ...prev[role],
                  status: "completed",
                  progress: 100,
                  structuredData: data.structuredData,
                  liveOutput: data.text || prev[role].liveOutput,
                  durationMs: data.metrics?.durationMs || 500,
                  endTime: data.timestamp,
                },
              }));
            } else if (eventType === "evaluator_verdict") {
              if (data.selfEvaluation) {
                setAgents((prev) => ({
                  ...prev,
                  evaluator: {
                    ...prev.evaluator,
                    status: "completed",
                    progress: 100,
                    structuredData: data.selfEvaluation,
                    liveOutput: `Scored ${data.selfEvaluation.evaluationScore}/100 → Verdict: ${data.selfEvaluation.verdict}`,
                  },
                }));
              }
            } else if (eventType === "pipeline_complete") {
              setCurrentStatusText("Pipeline complete. Verified answer written to Blackboard.");
              setPipelineMetrics((prev) => ({
                ...prev,
                totalDurationMs: data.totalDurationMs,
              }));
              if (data.sharedState) {
                setSharedState(data.sharedState);
              }
              setActiveRole("summary");
              setActiveTab("executive");

              // Save to history
              const newHistoryItem: HistoryItem = {
                id: `run_${Date.now()}`,
                query: promptToRun,
                timestamp: Date.now(),
                durationMs: data.totalDurationMs || 0,
                agents: { ...agents },
                summaryText: data.summary?.executiveAnswer || "Execution completed.",
                sharedState: data.sharedState,
                checkpoints: data.checkpoints,
                replanCount: data.replanCount,
              };
              setHistory((prev) => [newHistoryItem, ...prev.slice(0, 9)]);
            } else if (eventType === "agent_error") {
              setCurrentStatusText(`Pipeline error: ${data.error}`);
            }
          } catch (err) {
            console.error("SSE parse error", err);
          }
        }
      }
    } catch (err: any) {
      if (err.name !== "AbortError") {
        console.error("Agent swarm error", err);
        setCurrentStatusText(`Execution interrupted: ${err.message}`);
      }
    } finally {
      setIsRunning(false);
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsRunning(false);
      setCurrentStatusText("Execution halted by user.");
    }
  };

  const handleReset = () => {
    handleStop();
    setQuery("");
    setAgents(initialAgentsState);
    setCurrentStatusText("Ready to dispatch autonomous multi-agent swarm");
    setActiveRole("summary");
    setActiveTab("pipeline");
  };

  const completedCount = (Object.values(agents) as AgentState[]).filter((a) => a.status === "completed").length;

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-xs px-4 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white shadow-xs">
              <Bot className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold text-slate-900">5-Agent Parallel Swarm</h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                  Autonomous Swarm Steps 5–15
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Planning · Parallel Research · Analysis · Verification · Summary · Self-Evaluation
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Step 15 Demo Quick Button */}
            <button
              onClick={() => setActiveTab("adversarial")}
              className="flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-800 hover:bg-rose-100 transition-colors"
            >
              <Flame className="h-3.5 w-3.5 text-rose-600" />
              <span className="hidden md:inline">Adversarial Chaos Demo</span>
            </button>

            {/* Shared State Status Pill */}
            <button
              id="shared-state-pill-btn"
              onClick={() => setActiveTab("blackboard")}
              className="flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50/70 px-2.5 py-1 text-xs font-mono text-indigo-700 hover:bg-indigo-100 transition-colors"
              title="Click to inspect Shared State Blackboard"
            >
              <Database className="h-3.5 w-3.5 text-indigo-600" />
              <span className="font-bold">v{sharedState.version}</span>
              <span className="text-[11px] text-indigo-500 hidden sm:inline">
                ({sharedState.mutationHistory?.length || 0} muts)
              </span>
            </button>

            {/* Status indicator */}
            <div className="hidden lg:flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-600">
              <Activity className={`h-3.5 w-3.5 ${isRunning ? "text-blue-600 animate-spin" : "text-slate-400"}`} />
              <span className="font-mono text-[11px] truncate max-w-[220px]">{currentStatusText}</span>
            </div>

            {/* Reset Button */}
            <button
              id="reset-pipeline-btn"
              onClick={handleReset}
              disabled={isRunning}
              title="Reset Swarm"
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 active:scale-95 transition-all disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto w-full max-w-7xl flex-1 p-4 md:p-6 space-y-6">
        {/* Search & Prompt Control Center */}
        <section className="rounded-2xl border border-slate-200/90 bg-white p-4 md:p-5 shadow-xs space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="user-query-input" className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                Query Directive for Autonomous Swarm
              </label>
              <span className="text-[11px] text-slate-400">Press Enter or click Execute</span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
              <div className="relative flex-1">
                <textarea
                  id="user-query-input"
                  rows={2}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      runPipeline();
                    }
                  }}
                  placeholder="Ask any complex topic (e.g., 'Summarize the latest AI industry trends with market valuation and power constraints')..."
                  className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-hidden focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                />
              </div>

              <div className="flex sm:flex-col justify-end gap-2 shrink-0">
                {isRunning ? (
                  <button
                    id="stop-pipeline-btn"
                    onClick={handleStop}
                    className="flex h-full min-h-[44px] items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 text-xs font-bold text-white shadow-xs hover:bg-rose-700 active:scale-95 transition-all"
                  >
                    <RotateCcw className="h-4 w-4 animate-spin" />
                    Stop
                  </button>
                ) : (
                  <button
                    id="execute-pipeline-btn"
                    onClick={() => runPipeline()}
                    disabled={!query.trim()}
                    className="flex h-full min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-xs font-bold text-white shadow-xs hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-40 disabled:pointer-events-none"
                  >
                    <Play className="h-4 w-4 fill-white" />
                    Execute Swarm
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Preset Prompts */}
          <PresetQueries onSelectQuery={(q) => runPipeline(q)} disabled={isRunning} />
        </section>

        {/* Visual Pipeline DAG Flow */}
        <section>
          <PipelineDAG
            agents={agents}
            activeRole={activeRole}
            onSelectRole={(role) => {
              setActiveRole(role);
              setActiveTab("inspector");
            }}
            isRunning={isRunning}
          />
        </section>

        {/* Multi-Step View Switcher Tabs (Steps 5 - 15) */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setActiveTab("pipeline")}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === "pipeline"
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              5 Agent Cards
            </button>

            <button
              onClick={() => setActiveTab("blackboard")}
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === "blackboard"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-white text-indigo-700 border border-indigo-200 hover:bg-indigo-50"
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              Shared Blackboard
              <span className={`ml-1 rounded-full px-1.5 py-0.2 text-[10px] ${activeTab === "blackboard" ? "bg-indigo-800 text-white" : "bg-indigo-100 text-indigo-800"}`}>
                v{sharedState.version}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("routing")}
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === "routing"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-white text-blue-700 border border-blue-200 hover:bg-blue-50"
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" />
              Step 5 & 12: Routing & Loops
              {sharedState.decisionRoutes?.length > 0 && (
                <span className="ml-1 rounded-full bg-blue-100 px-1.5 py-0.2 text-[10px] text-blue-800">
                  {sharedState.decisionRoutes.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("fallback")}
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === "fallback"
                  ? "bg-amber-600 text-white shadow-xs"
                  : "bg-white text-amber-700 border border-amber-200 hover:bg-amber-50"
              }`}
            >
              <Wrench className="h-3.5 w-3.5" />
              Step 7: Tool Fallback
            </button>

            <button
              onClick={() => setActiveTab("conflicts")}
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === "conflicts"
                  ? "bg-purple-600 text-white shadow-xs"
                  : "bg-white text-purple-700 border border-purple-200 hover:bg-purple-50"
              }`}
            >
              <Scale className="h-3.5 w-3.5" />
              Step 8: Conflicting Evidence
            </button>

            <button
              onClick={() => setActiveTab("evaluator")}
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === "evaluator"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-50"
              }`}
            >
              <Award className="h-3.5 w-3.5" />
              Step 9: Self-Evaluation
            </button>

            <button
              onClick={() => setActiveTab("checkpoints")}
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === "checkpoints"
                  ? "bg-cyan-600 text-white shadow-xs"
                  : "bg-white text-cyan-700 border border-cyan-200 hover:bg-cyan-50"
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              Step 11: Checkpoints
            </button>

            <button
              onClick={() => setActiveTab("memory")}
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === "memory"
                  ? "bg-pink-600 text-white shadow-xs"
                  : "bg-white text-pink-700 border border-pink-200 hover:bg-pink-50"
              }`}
            >
              <Brain className="h-3.5 w-3.5" />
              Step 13: Memory Bus
            </button>

            <button
              onClick={() => setActiveTab("adversarial")}
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === "adversarial"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "bg-white text-rose-700 border border-rose-300 hover:bg-rose-50"
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              Steps 14 & 15: Chaos Demo
            </button>

            <button
              onClick={() => setActiveTab("executive")}
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                activeTab === "executive"
                  ? "bg-amber-600 text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Executive Answer
            </button>
          </div>

          <div className="text-xs font-medium text-slate-500">
            <span>{completedCount}/5 Agents Ready</span>
          </div>
        </div>

        {/* Tab 1: 5 Agent Cards */}
        {activeTab === "pipeline" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(["planner", "researcher", "analyst", "verification", "summary"] as AgentRole[]).map((role, idx) => (
                <AgentCard
                  key={role}
                  agent={agents[role]}
                  isActive={activeRole === role}
                  onSelect={() => {
                    setActiveRole(role);
                    setActiveTab("inspector");
                  }}
                  index={idx}
                />
              ))}
            </div>

            {agents.summary.structuredData && (
              <ExecutiveSummaryView
                summaryAgent={agents.summary}
                verificationAgent={agents.verification}
                allAgents={agents}
                onInspectAgent={(role) => {
                  setActiveRole(role);
                  setActiveTab("inspector");
                }}
                query={query}
              />
            )}
          </div>
        )}

        {/* Tab 2: Shared Blackboard */}
        {activeTab === "blackboard" && (
          <SharedBlackboardView
            sharedState={sharedState}
            onInjectDirective={handleInjectDirective}
            onInjectVariable={handleInjectVariable}
            isRunning={isRunning}
          />
        )}

        {/* Tab 3: Step 5 & 12 Conditional Routing & Deadlock Guard */}
        {activeTab === "routing" && (
          <ConditionalRoutingView
            decisionRoutes={sharedState.decisionRoutes || []}
            deadlockGuard={sharedState.deadlockGuard || {
              researchAttempts: 0,
              maxResearchAttempts: 3,
              replanningCount: 0,
              maxReplanningCount: 2,
              loopDetected: false,
              forcedExit: false,
            }}
            replanCount={sharedState.replanHistory?.length || 0}
          />
        )}

        {/* Tab 4: Step 7 Tool Fallback */}
        {activeTab === "fallback" && (
          <ToolFallbackView
            toolTraces={sharedState.blackboard.knowledgeBase?.toolTraces || []}
          />
        )}

        {/* Tab 5: Step 8 Conflicting Evidence */}
        {activeTab === "conflicts" && (
          <ConflictingEvidenceView
            conflictingEvidence={sharedState.blackboard.verificationRegistry?.conflictingEvidence || []}
          />
        )}

        {/* Tab 6: Step 9 Self-Evaluation */}
        {activeTab === "evaluator" && (
          <SelfEvaluationView
            selfEvaluation={sharedState.blackboard.selfEvaluation}
          />
        )}

        {/* Tab 7: Step 11 Checkpoints */}
        {activeTab === "checkpoints" && (
          <CheckpointsView
            checkpoints={sharedState.checkpoints || []}
          />
        )}

        {/* Tab 8: Step 13 Persistent Memory */}
        {activeTab === "memory" && (
          <LongTermMemoryView
            memories={sharedState.longTermMemory || []}
            onClearMemory={handleClearMemory}
          />
        )}

        {/* Tab 9: Steps 14 & 15 Adversarial Demo Panel */}
        {activeTab === "adversarial" && (
          <AdversarialDemoPanel
            faults={config.adversarialFaults}
            onUpdateFaults={(newFaults) =>
              setConfig((prev) => ({ ...prev, adversarialFaults: newFaults }))
            }
            onRunTestScenario={(scenarioQuery, customFaults) =>
              runPipeline(scenarioQuery, customFaults)
            }
            isRunning={isRunning}
          />
        )}

        {/* Tab 10: Executive Summary Short Answer */}
        {activeTab === "executive" && (
          <div>
            {agents.summary.structuredData ? (
              <ExecutiveSummaryView
                summaryAgent={agents.summary}
                verificationAgent={agents.verification}
                allAgents={agents}
                onInspectAgent={(role) => {
                  setActiveRole(role);
                  setActiveTab("inspector");
                }}
                query={query}
              />
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center text-slate-500">
                <Sparkles className="mx-auto h-8 w-8 text-slate-400 mb-2" />
                <h3 className="text-sm font-bold text-slate-700">Executive Short Answer Pending</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Run a query to watch the 5 agents execute in parallel, audit evidence, and synthesize the definitive short answer.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Tab 11: Agent Inspector */}
        {activeTab === "inspector" && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(["planner", "researcher", "analyst", "verification", "summary"] as AgentRole[]).map((role) => {
                const isSelected = activeRole === role;
                const isCompleted = agents[role].status === "completed";
                return (
                  <button
                    key={role}
                    onClick={() => setActiveRole(role)}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-blue-600 text-white shadow-xs"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <span className="capitalize">{role} Agent</span>
                    {isCompleted && (
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 text-[10px]">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <AgentInspector agent={agents[activeRole]} />
          </div>
        )}
      </main>
    </div>
  );
}
