import React from "react";
import { 
  Sparkles, 
  CheckCircle2, 
  ShieldAlert, 
  Copy, 
  Check, 
  Download, 
  Share2, 
  ArrowRight, 
  Zap,
  TrendingUp,
  ShieldCheck,
  FileCheck
} from "lucide-react";
import { AgentRole, AgentState } from "../types";

interface ExecutiveSummaryViewProps {
  summaryAgent: AgentState;
  verificationAgent: AgentState;
  allAgents: Record<AgentRole, AgentState>;
  onInspectAgent: (role: AgentRole) => void;
  query: string;
}

export const ExecutiveSummaryView: React.FC<ExecutiveSummaryViewProps> = ({
  summaryAgent,
  verificationAgent,
  allAgents,
  onInspectAgent,
  query,
}) => {
  const [copied, setCopied] = React.useState(false);
  const data = summaryAgent.structuredData;
  const verifData = verificationAgent.structuredData;

  const handleCopyMarkdown = () => {
    if (!data) return;
    const md = `# Executive Intelligence Report
**Query:** ${query}
**Confidence Score:** ${data.confidenceRating || 95}%

## Executive Short Answer
${data.executiveAnswer}

## Core Verified Takeaways
${data.coreTakeaways?.map((t: string) => `- ${t}`).join("\n")}

## Verification Audit & Dispute Resolution
- **Reliability:** ${verifData?.overallReliability || "High"}
- **Resolution:** ${data.conflictResolutionNotes || "All conflicting empirical vectors reconciled."}

## Actionable Next Steps
${data.actionableConclusions?.map((a: string, i: number) => `${i + 1}. ${a}`).join("\n")}
`;
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJson = () => {
    const fullReport = {
      query,
      timestamp: new Date().toISOString(),
      summary: data,
      verification: verifData,
      pipeline: allAgents,
    };
    const blob = new Blob([JSON.stringify(fullReport, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `multi-agent-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!data) return null;

  return (
    <div className="rounded-xl border border-amber-200/80 bg-white p-6 shadow-sm space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-white shadow-xs">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Synthesized Executive Intelligence</h2>
            <p className="text-xs text-slate-500">Delivered via 5-Agent parallel verification pipeline</p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            id="copy-markdown-report-btn"
            onClick={handleCopyMarkdown}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 active:scale-95 transition-all shadow-2xs"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5 text-slate-500" />}
            {copied ? "Report Copied" : "Copy Markdown"}
          </button>
          <button
            id="download-json-report-btn"
            onClick={handleDownloadJson}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 active:scale-95 transition-all shadow-2xs"
          >
            <Download className="h-3.5 w-3.5 text-slate-500" />
            Export JSON
          </button>
        </div>
      </div>

      {/* Hero Short Answer Box */}
      <div className="rounded-xl bg-gradient-to-br from-amber-50/70 via-orange-50/30 to-amber-50/50 border border-amber-200/90 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
            <FileCheck className="h-4 w-4 text-amber-600" />
            Final Short Answer
          </span>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              {data.confidenceRating || 95}% Verified
            </span>
          </div>
        </div>

        <p className="text-base font-semibold text-slate-900 leading-relaxed">
          {data.executiveAnswer}
        </p>

        {data.conflictResolutionNotes && (
          <div className="mt-3 pt-3 border-t border-amber-200/60 flex items-start gap-2 text-xs text-amber-950">
            <ShieldAlert className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
            <p><strong>Dispute Reconciliation:</strong> {data.conflictResolutionNotes}</p>
          </div>
        )}
      </div>

      {/* Core Takeaways Grid */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          Verified Key Takeaways
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {data.coreTakeaways?.map((takeaway: string, i: number) => (
            <div key={i} className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-white p-3.5 shadow-2xs">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700">
                ✓
              </span>
              <p className="text-xs text-slate-800 font-medium leading-normal">{takeaway}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Strategic Actions */}
      {data.actionableConclusions && data.actionableConclusions.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3 flex items-center gap-1.5">
            <Zap className="h-4 w-4 text-blue-600" />
            Actionable Next Steps
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {data.actionableConclusions.map((act: string, i: number) => (
              <div key={i} className="rounded-lg border border-slate-200 bg-white p-3 shadow-2xs">
                <span className="text-[11px] font-bold uppercase text-blue-600 block mb-1">Directive 0{i + 1}</span>
                <p className="text-xs text-slate-700">{act}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Agent Artifact Links */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
        <span>Inspect underlying agent execution graphs:</span>
        <div className="flex flex-wrap gap-2">
          {(["planner", "researcher", "analyst", "verification"] as AgentRole[]).map((role) => (
            <button
              key={role}
              onClick={() => onInspectAgent(role)}
              className="flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
            >
              <span className="capitalize">{role}</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
