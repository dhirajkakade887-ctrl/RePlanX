import React from "react";
import { 
  Compass, 
  Search, 
  LineChart, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  Clock, 
  Copy, 
  Check, 
  ExternalLink,
  ShieldAlert,
  ArrowUpRight,
  Database,
  GitBranch,
  Target
} from "lucide-react";
import { AgentRole, AgentState } from "../types";

interface AgentInspectorProps {
  agent: AgentState;
  onClose?: () => void;
}

export const AgentInspector: React.FC<AgentInspectorProps> = ({ agent }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(agent.structuredData || agent.liveOutput, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const data = agent.structuredData;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-5">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white font-bold">
            {agent.role === "planner" && <Compass className="h-5 w-5 text-blue-400" />}
            {agent.role === "researcher" && <Search className="h-5 w-5 text-cyan-400" />}
            {agent.role === "analyst" && <LineChart className="h-5 w-5 text-indigo-400" />}
            {agent.role === "verification" && <ShieldCheck className="h-5 w-5 text-emerald-400" />}
            {agent.role === "summary" && <Sparkles className="h-5 w-5 text-amber-400" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">{agent.title} Deep Dive</h2>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                Agent #{agent.role}
              </span>
            </div>
            <p className="text-xs text-slate-500">{agent.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {agent.durationMs && (
            <div className="flex items-center gap-1 rounded-md bg-slate-50 border border-slate-200 px-2.5 py-1 text-xs font-mono text-slate-600">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {(agent.durationMs / 1000).toFixed(2)}s execution
            </div>
          )}
          <button
            id="copy-agent-payload-btn"
            onClick={handleCopyJson}
            className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5 text-slate-500" />}
            {copied ? "Copied" : "Copy Raw JSON"}
          </button>
        </div>
      </div>

      {/* Content based on role */}
      {!data && (
        <div className="rounded-lg border border-dashed border-slate-200 p-8 text-center text-slate-500">
          <p className="text-sm">Agent has not executed yet or is currently computing...</p>
        </div>
      )}

      {/* ================= PLANNER VIEW ================= */}
      {agent.role === "planner" && data && (
        <div className="space-y-5">
          {/* Overview */}
          <div className="rounded-lg bg-blue-50/50 border border-blue-100 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900 mb-1.5 flex items-center gap-1.5">
              <Target className="h-4 w-4 text-blue-600" />
              Strategic Execution Roadmap
            </h4>
            <p className="text-sm text-slate-800 leading-relaxed">{data.overview}</p>
          </div>

          {/* Objectives */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Orchestrated Objectives ({data.objectives?.length || 0})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {data.objectives?.map((obj: string, i: number) => (
                <div key={i} className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white p-3 shadow-2xs">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                    {i + 1}
                  </span>
                  <span className="text-xs text-slate-700 font-medium">{obj}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Parallel Research Tracks */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
              <GitBranch className="h-4 w-4 text-blue-600" />
              Decomposed Parallel Research Tracks ({data.researchTracks?.length || 0})
            </h4>
            <div className="space-y-2">
              {data.researchTracks?.map((track: any, i: number) => (
                <div key={i} className="rounded-lg border border-slate-200 p-3.5 bg-slate-50/40">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-xs text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
                      Track 0{i + 1}: {track.title}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">ID: {track.id}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1"><strong className="text-slate-700">Focus:</strong> {track.focus}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Analytical Vectors & Verification Checkpoints */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-slate-200 p-3.5 bg-white">
              <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Analytical Vectors</h5>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {data.analyticalVectors?.map((v: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 p-3.5 bg-white">
              <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Verification Checkpoints</h5>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {data.verificationCheckpoints?.map((v: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ================= RESEARCHER VIEW ================= */}
      {agent.role === "researcher" && data && (
        <div className="space-y-5">
          {/* Summary */}
          <div className="rounded-lg bg-cyan-50/50 border border-cyan-100 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-900 mb-1 flex items-center gap-1.5">
              <Database className="h-4 w-4 text-cyan-600" />
              Parallel Empirical Context Harvest
            </h4>
            <p className="text-sm text-slate-800">{data.summary}</p>
          </div>

          {/* Key Data Points / Metrics */}
          {data.dataPoints && data.dataPoints.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Quantified Benchmarks & Metrics ({data.dataPoints.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {data.dataPoints.map((dp: any, i: number) => (
                  <div key={i} className="rounded-lg border border-slate-200 bg-white p-3 shadow-2xs">
                    <span className="text-[11px] text-slate-500 font-medium block">{dp.metric}</span>
                    <span className="text-lg font-bold text-cyan-700 block my-0.5">{dp.value}</span>
                    <span className="text-[11px] text-slate-600 leading-snug">{dp.context}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subtrack Findings */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Findings by Parallel Worker Stream
            </h4>
            <div className="space-y-3">
              {data.subtrackFindings?.map((sub: any, i: number) => (
                <div key={i} className="rounded-lg border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2.5">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded bg-cyan-100 text-cyan-800 text-[11px]">
                        W{i + 1}
                      </span>
                      {sub.title}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Stream #{sub.trackId || i + 1}</span>
                  </div>

                  <ul className="space-y-2 text-xs text-slate-700">
                    {sub.findings?.map((f: string, fi: number) => (
                      <li key={fi} className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 mt-1.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {sub.sources && sub.sources.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-slate-50 flex flex-wrap gap-1.5">
                      {sub.sources.map((s: string, si: number) => (
                        <span key={si} className="rounded bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">
                          Ref: {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= ANALYST VIEW ================= */}
      {agent.role === "analyst" && data && (
        <div className="space-y-5">
          {/* Synthesis */}
          <div className="rounded-lg bg-indigo-50/50 border border-indigo-100 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900 mb-1 flex items-center gap-1.5">
              <LineChart className="h-4 w-4 text-indigo-600" />
              Strategic Analytical Thesis
            </h4>
            <p className="text-sm text-slate-800 leading-relaxed">{data.synthesis}</p>
          </div>

          {/* Deep Insights */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Extracted Insights & Impact Matrix ({data.insights?.length || 0})
            </h4>
            <div className="space-y-2.5">
              {data.insights?.map((ins: any, i: number) => (
                <div key={i} className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h5 className="text-xs font-bold text-slate-900">{ins.title}</h5>
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                        ins.impact === "high"
                          ? "bg-rose-50 text-rose-700 border border-rose-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {ins.impact} impact
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{ins.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Structural Tradeoffs */}
          {data.tradeoffs && data.tradeoffs.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Core Architectural & Operational Tradeoffs
              </h4>
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                    <tr>
                      <th className="p-2.5 font-semibold">Aspect</th>
                      <th className="p-2.5 font-semibold text-emerald-700">Primary Advantage</th>
                      <th className="p-2.5 font-semibold text-amber-700">Limitation / Overhead</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.tradeoffs.map((to: any, i: number) => (
                      <tr key={i} className="bg-white">
                        <td className="p-2.5 font-medium text-slate-900">{to.aspect}</td>
                        <td className="p-2.5 text-slate-700">{to.advantage}</td>
                        <td className="p-2.5 text-slate-600">{to.limitation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Deep Dive Analysis narrative */}
          {data.deepDiveAnalysis && (
            <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-4">
              <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Deep Narrative Breakdown</h5>
              <p className="text-xs text-slate-700 leading-relaxed">{data.deepDiveAnalysis}</p>
            </div>
          )}
        </div>
      )}

      {/* ================= VERIFICATION VIEW ================= */}
      {agent.role === "verification" && data && (
        <div className="space-y-5">
          {/* Audit Score Hero Card */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4.5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-left">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <h4 className="text-sm font-bold text-emerald-950">Accuracy & Conflicting Evidence Audit</h4>
              </div>
              <p className="text-xs text-slate-700">{data.summary}</p>
              <div className="mt-1 flex items-center gap-2">
                <span className="rounded bg-emerald-100 border border-emerald-300 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                  {data.overallReliability || "High Confidence"}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl bg-white border border-emerald-200 p-3.5 shadow-2xs min-w-[120px]">
              <span className="text-2xl font-extrabold text-emerald-700">{data.auditScore}%</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Factual Audit Score</span>
            </div>
          </div>

          {/* Conflicting Evidence Callouts */}
          {data.conflictingEvidence && data.conflictingEvidence.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-2.5 flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 text-amber-600" />
                Conflicting Evidence & Dispute Resolution ({data.conflictingEvidence.length})
              </h4>
              <div className="space-y-3">
                {data.conflictingEvidence.map((conf: any, i: number) => (
                  <div key={i} className="rounded-lg border border-amber-200 bg-amber-50/30 p-4">
                    <span className="text-xs font-bold text-amber-950 block mb-2">{conf.claim}</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3 text-xs">
                      <div className="rounded bg-white p-2.5 border border-amber-100">
                        <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Perspective A / Finding</span>
                        <p className="text-slate-700">{conf.pointA}</p>
                      </div>
                      <div className="rounded bg-white p-2.5 border border-amber-100">
                        <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Counter-Finding / Perspective B</span>
                        <p className="text-slate-700">{conf.pointB}</p>
                      </div>
                    </div>
                    <div className="rounded bg-emerald-50 border border-emerald-200 p-2.5 text-xs text-emerald-900">
                      <strong>Reconciled Truth:</strong> {conf.resolution}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Verified Claims Matrix */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Audited Claims Matrix ({data.verifiedClaims?.length || 0})
            </h4>
            <div className="space-y-2">
              {data.verifiedClaims?.map((claim: any, i: number) => (
                <div key={i} className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                          claim.status === "verified"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {claim.status}
                      </span>
                      <span className="text-xs font-bold text-slate-900">{claim.claim}</span>
                    </div>
                    <p className="text-xs text-slate-600 pl-2 border-l-2 border-slate-200">{claim.evidence}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Potential Biases */}
          {data.potentialBiases && data.potentialBiases.length > 0 && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Detected Biases & Limitations</h5>
              <ul className="space-y-1 text-xs text-slate-600">
                {data.potentialBiases.map((b: string, i: number) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* ================= SUMMARY VIEW ================= */}
      {agent.role === "summary" && data && (
        <div className="space-y-5">
          {/* Executive Answer */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-5">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-amber-600" />
                Definitive Executive Short Answer
              </h4>
              <span className="rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2 py-0.5">
                {data.confidenceRating}% Confidence
              </span>
            </div>
            <p className="text-sm font-medium text-slate-900 leading-relaxed">{data.executiveAnswer}</p>
          </div>

          {/* Core Takeaways */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Core Verified Takeaways ({data.coreTakeaways?.length || 0})
            </h4>
            <div className="space-y-2">
              {data.coreTakeaways?.map((takeaway: string, i: number) => (
                <div key={i} className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-800 font-medium">{takeaway}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Conflict Resolution Notes */}
          {data.conflictResolutionNotes && (
            <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5">
              <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Conflict Resolution Synthesis
              </h5>
              <p className="text-xs text-slate-700">{data.conflictResolutionNotes}</p>
            </div>
          )}

          {/* Actionable Conclusions */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Strategic Action Items ({data.actionableConclusions?.length || 0})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {data.actionableConclusions?.map((action: string, i: number) => (
                <div key={i} className="rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700">
                  <span className="font-bold text-blue-600 block mb-1">Step {i + 1}</span>
                  {action}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
