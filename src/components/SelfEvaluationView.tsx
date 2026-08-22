import React from "react";
import { Award, CheckCircle2, AlertTriangle, ShieldX, Sparkles, BarChart2 } from "lucide-react";
import { SelfEvaluationResult } from "../types";

interface SelfEvaluationViewProps {
  selfEvaluation?: SelfEvaluationResult;
}

export const SelfEvaluationView: React.FC<SelfEvaluationViewProps> = ({ selfEvaluation }) => {
  if (!selfEvaluation) {
    return (
      <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Step 9: Self-Evaluation & Rubric Evaluator</h3>
            <p className="text-xs text-slate-500">Autonomous quality gate grading the final synthesis before release</p>
          </div>
        </div>
        <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400">
          Awaiting final summary generation to execute self-critique rubric audit.
        </div>
      </div>
    );
  }

  const isApproved = selfEvaluation.verdict === "APPROVED";
  const isRejected = selfEvaluation.verdict === "REJECTED_NEEDS_REPLAN";
  const isWarned = selfEvaluation.verdict === "APPROVED_WITH_UNCERTAINTY_WARNING";

  const rubric = selfEvaluation.rubric || {
    factualAccuracy: 24,
    clarityAndPrecision: 24,
    uncertaintyHandling: 23,
    completeness: 23,
  };

  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Step 9: Self-Evaluation & Rubric Evaluator</h3>
            <p className="text-xs text-slate-500">Autonomous quality gate grading the final synthesis before release</p>
          </div>
        </div>

        {/* Verdict Badge */}
        <div className="flex items-center gap-2">
          {isApproved && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" /> APPROVED ({selfEvaluation.evaluationScore}/100)
            </span>
          )}
          {isRejected && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-800">
              <ShieldX className="h-4 w-4" /> REJECTED / REPLAN NEEDED ({selfEvaluation.evaluationScore}/100)
            </span>
          )}
          {isWarned && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
              <AlertTriangle className="h-4 w-4" /> APPROVED WITH WARNING ({selfEvaluation.evaluationScore}/100)
            </span>
          )}
        </div>
      </div>

      {/* 4-Dimension Rubric Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Dim 1: Factual Accuracy */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-slate-700">Factual Accuracy</span>
            <span className="font-bold text-slate-900">{rubric.factualAccuracy}/25</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${(rubric.factualAccuracy / 25) * 100}%` }}
            />
          </div>
        </div>

        {/* Dim 2: Clarity & Precision */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-slate-700">Clarity & Precision</span>
            <span className="font-bold text-slate-900">{rubric.clarityAndPrecision}/25</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full"
              style={{ width: `${(rubric.clarityAndPrecision / 25) * 100}%` }}
            />
          </div>
        </div>

        {/* Dim 3: Uncertainty Handling */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-slate-700">Uncertainty Bounds</span>
            <span className="font-bold text-slate-900">{rubric.uncertaintyHandling}/25</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-purple-500 rounded-full"
              style={{ width: `${(rubric.uncertaintyHandling / 25) * 100}%` }}
            />
          </div>
        </div>

        {/* Dim 4: Completeness */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-slate-700">Completeness</span>
            <span className="font-bold text-slate-900">{rubric.completeness}/25</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full"
              style={{ width: `${(rubric.completeness / 25) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="rounded-lg bg-emerald-50/60 border border-emerald-200 p-3 space-y-1">
          <span className="font-bold text-emerald-900 flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
            Validated Strengths
          </span>
          <ul className="list-disc list-inside text-emerald-950 space-y-0.5 pl-1">
            {(selfEvaluation.strengths || []).map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg bg-amber-50/60 border border-amber-200 p-3 space-y-1">
          <span className="font-bold text-amber-900 flex items-center gap-1">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-700" />
            Audit Critique & Caveats
          </span>
          <p className="text-amber-950 font-medium">{selfEvaluation.critiqueNotes}</p>
        </div>
      </div>
    </div>
  );
};
