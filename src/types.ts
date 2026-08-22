export type AgentRole = 'planner' | 'researcher' | 'analyst' | 'verification' | 'summary' | 'evaluator';

export type AgentStatus = 'idle' | 'queued' | 'running' | 'completed' | 'failed' | 'retrying' | 'replanning';

export interface AgentMetric {
  durationMs: number;
  tokensProcessed?: number;
  confidenceScore?: number;
  claimsChecked?: number;
  conflictsFlagged?: number;
  toolsInvoked?: number;
  fallbacksTriggered?: number;
}

export interface ToolExecutionRecord {
  toolName: string;
  category: 'primary' | 'fallback_1' | 'fallback_2';
  status: 'success' | 'failed' | 'fallback_recovered';
  latencyMs: number;
  error?: string;
  recoveredBy?: string;
  dataCount?: number;
}

export interface ResearchItem {
  domain: string;
  finding: string;
  sourceContext?: string;
  sourceDate?: string;
  reliability: 'high' | 'medium' | 'low';
  collectedByTool?: string;
}

export interface ConflictingSourceItem {
  claim: string;
  sourceA: {
    name: string;
    date: string;
    statement: string;
    reliabilityScore: number;
  };
  sourceB: {
    name: string;
    date: string;
    statement: string;
    reliabilityScore: number;
  };
  uncertaintyRange: string;
  reconciledTruth: string;
  confidenceLevel: number;
}

export interface VerificationItem {
  claim: string;
  status: 'verified' | 'disputed' | 'unverified';
  evidence: string;
  conflictingDetails?: string;
  severity?: 'critical' | 'moderate' | 'minor';
}

export interface DecisionRoute {
  id: string;
  stage: 'RESEARCH_EVAL' | 'VERIFICATION_EVAL' | 'SELF_EVAL_GATE';
  question: string;
  evaluatedCondition: string;
  decision: 'PROCEED' | 'LOOP_RESEARCH' | 'AUTONOMOUS_REPLAN' | 'FORCE_UNCERTAIN_EXIT';
  rationale: string;
  timestamp: number;
}

export interface ReplanEvent {
  replanCount: number;
  triggeredAtStage: string;
  triggerReason: string;
  discardedAssumptions: string[];
  newStrategicHypothesis: string;
  revisedTracks: { id: string; title: string; focus: string }[];
  timestamp: number;
}

export interface SelfEvaluationResult {
  evaluationScore: number; // 0 - 100
  verdict: 'APPROVED' | 'REJECTED_NEEDS_REPLAN' | 'APPROVED_WITH_UNCERTAINTY_WARNING';
  rubric: {
    factualAccuracy: number; // 0 - 25
    clarityAndPrecision: number; // 0 - 25
    uncertaintyHandling: number; // 0 - 25
    completeness: number; // 0 - 25
  };
  strengths: string[];
  weaknesses: string[];
  critiqueNotes: string;
}

export interface CheckpointSnapshot {
  checkpointId: string;
  stepNumber: number;
  stageName: 'Checkpoint 1: Planning' | 'Checkpoint 2: Research' | 'Checkpoint 3: Analysis' | 'Checkpoint 4: Verification' | 'Checkpoint 5: Evaluation & Final Answer';
  timestamp: number;
  stateSummary: string;
  blackboardSnapshot: any;
  agentStatesSnapshot: any;
}

export interface DeadlockMetrics {
  researchAttempts: number;
  maxResearchAttempts: number;
  replanningCount: number;
  maxReplanningCount: number;
  loopDetected: boolean;
  forcedExit: boolean;
  loopBreakerLog?: string;
}

export interface MemoryEntry {
  id: string;
  timestamp: number;
  query: string;
  coreFinding: string;
  toolFailureLessons: string[];
  reconciledConflicts: string[];
  tags: string[];
}

export interface SharedBlackboard {
  strategicPlan?: {
    overview: string;
    objectives: string[];
    researchTracks: { id: string; title: string; focus: string }[];
    analyticalVectors: string[];
    verificationCheckpoints: string[];
    planVersion: number;
  };
  knowledgeBase?: {
    summary: string;
    subtrackFindings: { trackId: string; title: string; findings: string[]; sources: string[] }[];
    empiricalFacts: ResearchItem[];
    dataPoints: { metric: string; value: string; context: string }[];
    toolTraces: ToolExecutionRecord[];
    researchAttemptNumber: number;
  };
  analyticalSyntheses?: {
    synthesis: string;
    insights: { title: string; description: string; impact: 'high' | 'medium' | 'low' }[];
    tradeoffs: { aspect: string; advantage: string; limitation: string }[];
    deepDiveAnalysis: string;
  };
  verificationRegistry?: {
    auditScore: number;
    summary: string;
    verifiedClaims: VerificationItem[];
    conflictingEvidence: ConflictingSourceItem[];
    potentialBiases: string[];
    overallReliability: string;
    reliabilityPassed: boolean;
  };
  selfEvaluation?: SelfEvaluationResult;
  consensusConclusions?: {
    executiveAnswer: string;
    coreTakeaways: string[];
    confidenceRating: number;
    conflictResolutionNotes: string;
    actionableConclusions: string[];
    uncertaintyWarning?: string;
  };
  sharedVariables: Record<string, any>;
  customUserDirectives: string[];
}

export interface SharedState {
  version: number;
  sessionId: string;
  activeLock: AgentRole | null;
  lastUpdated: number;
  blackboard: SharedBlackboard;
  mutationHistory: StateMutation[];
  activeReaders: AgentRole[];
  activeWriters: AgentRole[];
  decisionRoutes: DecisionRoute[];
  replanHistory: ReplanEvent[];
  checkpoints: CheckpointSnapshot[];
  deadlockGuard: DeadlockMetrics;
  longTermMemory: MemoryEntry[];
}

export interface StateMutation {
  id: string;
  timestamp: number;
  agent: AgentRole | 'user' | 'orchestrator';
  action: 'INITIALIZE' | 'WRITE' | 'READ' | 'MUTATE' | 'AUDIT' | 'LOCK' | 'UNLOCK' | 'FALLBACK' | 'CHECKPOINT' | 'DECISION';
  targetKey: string;
  summary: string;
  payloadSnapshot?: any;
}

export interface AgentState {
  role: AgentRole;
  name: string;
  title: string;
  description: string;
  iconName: string;
  status: AgentStatus;
  progress: number;
  liveOutput: string;
  structuredData?: any;
  startTime?: number;
  endTime?: number;
  durationMs?: number;
  error?: string;
  parallelThreads?: { id: string; name: string; status: AgentStatus; log: string; toolUsed?: string }[];
}

export interface AdversarialFaultsConfig {
  failPrimaryResearchTool: boolean;
  injectConflictingSources: boolean;
  injectUnreliableDataForceReplan: boolean;
  forceSelfEvaluationReject: boolean;
  simulateInfiniteLoop: boolean;
}

export interface PipelineConfig {
  parallelResearchWorkers: number;
  temperature: number;
  strictVerification: boolean;
  model: string;
  maxResearchAttempts: number;
  maxReplanningCount: number;
  adversarialFaults: AdversarialFaultsConfig;
}

export interface ExecutionEvent {
  type: 
    | 'agent_start' 
    | 'agent_progress' 
    | 'agent_parallel_worker' 
    | 'agent_complete' 
    | 'agent_error' 
    | 'pipeline_complete' 
    | 'shared_state_sync' 
    | 'shared_state_mutation'
    | 'tool_fallback_event'
    | 'decision_route_event'
    | 'replan_event'
    | 'checkpoint_saved'
    | 'deadlock_warning'
    | 'evaluator_verdict';
  role?: AgentRole;
  timestamp: number;
  data?: any;
  textChunk?: string;
  parallelThread?: { id: string; name: string; status: AgentStatus; log: string; toolUsed?: string };
  metrics?: AgentMetric;
  sharedState?: SharedState;
  mutation?: StateMutation;
  checkpoint?: CheckpointSnapshot;
  route?: DecisionRoute;
  replan?: ReplanEvent;
  toolRecord?: ToolExecutionRecord;
}

export interface HistoryItem {
  id: string;
  query: string;
  timestamp: number;
  durationMs: number;
  agents: Record<AgentRole, AgentState>;
  summaryText: string;
  sharedState?: SharedState;
  checkpoints?: CheckpointSnapshot[];
  replanCount?: number;
  fallbacksTriggered?: number;
}
