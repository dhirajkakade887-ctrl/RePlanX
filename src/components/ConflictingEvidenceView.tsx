import React from "react";
import { Scale, Calendar, AlertOctagon, CheckCircle, Percent, Info } from "lucide-react";
import { ConflictingSourceItem } from "../types";

interface ConflictingEvidenceViewProps {
  conflictingEvidence?: ConflictingSourceItem[];
}

export const ConflictingEvidenceView: React.FC<ConflictingEvidenceViewProps> = ({
  conflictingEvidence = [],
}) => {
  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 border border-purple-200 text-purple-700">
            <Scale className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Step 8: Conflicting-Evidence & Uncertainty Reconciler</h3>
            <p className="text-xs text-slate-500">
              Source disparity detection, date timeline alignment, and mathematical uncertainty representation
            </p>
          </div>
        </div>

        <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-800">
          {conflictingEvidence.length} Discrepanc{conflictingEvidence.length === 1 ? "y" : "ies"} Audited
        </span>
      </div>

      {conflictingEvidence.length > 0 ? (
        <div className="space-y-4">
          {conflictingEvidence.map((item, idx) => (
            <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3">
              {/* Claim Title */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <AlertOctagon className="h-4 w-4 text-purple-600" />
                  Contested Vector: {item.claim}
                </span>
                <span className="text-[11px] font-semibold text-purple-700 bg-purple-100/70 rounded px-2 py-0.5">
                  Uncertainty Range: {item.uncertaintyRange}
                </span>
              </div>

              {/* Source Comparison Columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Source A */}
                <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">{item.sourceA?.name || "Source A"}</span>
                    <span className="flex items-center gap-1 text-[11px] text-slate-500 font-mono">
                      <Calendar className="h-3 w-3" />
                      {item.sourceA?.date || "Q1 2024"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 font-medium">"{item.sourceA?.statement}"</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-100">
                    <span>Source Reliability Score</span>
                    <span className="font-bold text-slate-800">{item.sourceA?.reliabilityScore || 86}%</span>
                  </div>
                </div>

                {/* Source B */}
                <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">{item.sourceB?.name || "Source B"}</span>
                    <span className="flex items-center gap-1 text-[11px] text-slate-500 font-mono">
                      <Calendar className="h-3 w-3" />
                      {item.sourceB?.date || "Q4 2024"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 font-medium">"{item.sourceB?.statement}"</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-100">
                    <span>Source Reliability Score</span>
                    <span className="font-bold text-slate-800">{item.sourceB?.reliabilityScore || 94}%</span>
                  </div>
                </div>
              </div>

              {/* Reconciled Empirical Truth */}
              <div className="rounded-lg bg-purple-50/80 border border-purple-200 p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-purple-900 flex items-center gap-1">
                    <CheckCircle className="h-3.5 w-3.5 text-purple-700" />
                    Reconciled Consensus & Root-Cause Explanation
                  </span>
                  <span className="text-[10px] font-semibold text-purple-700">
                    Confidence: {item.confidenceLevel || 92}%
                  </span>
                </div>
                <p className="text-xs text-purple-950 leading-relaxed font-medium">
                  {item.reconciledTruth}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400">
          No conflicting evidence currently flagged. The Verification Agent audits all parallel datasets continuously.
        </div>
      )}
    </div>
  );
};
