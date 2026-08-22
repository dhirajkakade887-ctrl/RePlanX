import React, { useState } from "react";
import { Bookmark, Clock, Eye, CheckCircle2, ChevronRight, Database, Download } from "lucide-react";
import { CheckpointSnapshot } from "../types";

interface CheckpointsViewProps {
  checkpoints: CheckpointSnapshot[];
}

export const CheckpointsView: React.FC<CheckpointsViewProps> = ({ checkpoints = [] }) => {
  const [selectedCheckpoint, setSelectedCheckpoint] = useState<CheckpointSnapshot | null>(null);

  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-50 border border-cyan-200 text-cyan-700">
            <Bookmark className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Step 11: State Checkpointing & Crash Resumption</h3>
            <p className="text-xs text-slate-500">
              Immutable state snapshots saved at every major pipeline boundary
            </p>
          </div>
        </div>

        <span className="rounded-full bg-cyan-100 px-2.5 py-0.5 text-xs font-bold text-cyan-800">
          {checkpoints.length} Checkpoint{checkpoints.length === 1 ? "" : "s"} Stored
        </span>
      </div>

      {/* Checkpoints Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
        {[
          { step: 1, name: "Checkpoint 1", stage: "Planning" },
          { step: 2, name: "Checkpoint 2", stage: "Research" },
          { step: 3, name: "Checkpoint 3", stage: "Analysis" },
          { step: 4, name: "Checkpoint 4", stage: "Verification" },
          { step: 5, name: "Checkpoint 5", stage: "Evaluation" },
        ].map((item) => {
          const cp = checkpoints.find((c) => c.stepNumber === item.step);
          const isSaved = Boolean(cp);
          const isSelected = selectedCheckpoint?.stepNumber === item.step;

          return (
            <button
              key={item.step}
              onClick={() => cp && setSelectedCheckpoint(cp)}
              disabled={!isSaved}
              className={`text-left rounded-xl border p-3 transition-all flex flex-col justify-between gap-2 ${
                isSelected
                  ? "border-cyan-500 bg-cyan-50/70 ring-2 ring-cyan-200 shadow-xs"
                  : isSaved
                  ? "border-slate-200 bg-slate-50/70 hover:bg-slate-100/70 cursor-pointer"
                  : "border-slate-100 bg-slate-50/30 opacity-50 cursor-not-allowed"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {item.name}
                </span>
                {isSaved ? (
                  <CheckCircle2 className="h-4 w-4 text-cyan-600" />
                ) : (
                  <Clock className="h-3.5 w-3.5 text-slate-300" />
                )}
              </div>

              <div>
                <p className="text-xs font-bold text-slate-800">{item.stage}</p>
                {isSaved && (
                  <p className="text-[10px] text-slate-500 truncate mt-0.5">
                    {cp?.stateSummary}
                  </p>
                )}
              </div>

              {isSaved && (
                <div className="flex items-center justify-between text-[10px] text-cyan-700 font-semibold pt-1 border-t border-slate-200/60">
                  <span>View Snapshot</span>
                  <ChevronRight className="h-3 w-3" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Checkpoint Modal / Inspector */}
      {selectedCheckpoint && (
        <div className="rounded-xl border border-cyan-200 bg-cyan-50/30 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Database className="h-4 w-4 text-cyan-600" />
              Snapshot Details: {selectedCheckpoint.stageName}
            </span>
            <span className="text-[11px] font-mono text-slate-500">
              {new Date(selectedCheckpoint.timestamp).toLocaleTimeString()}
            </span>
          </div>

          <p className="text-xs text-slate-700 font-medium">
            {selectedCheckpoint.stateSummary}
          </p>

          <pre className="max-h-52 overflow-auto rounded-lg bg-slate-900 p-3 text-[11px] font-mono text-cyan-300 leading-relaxed">
            {JSON.stringify(selectedCheckpoint.blackboardSnapshot, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};
