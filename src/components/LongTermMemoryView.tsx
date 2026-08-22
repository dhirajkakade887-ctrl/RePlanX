import React, { useState } from "react";
import { Brain, Search, Tag, Trash2, ShieldAlert, Sparkles, BookOpen } from "lucide-react";
import { MemoryEntry } from "../types";

interface LongTermMemoryViewProps {
  memories: MemoryEntry[];
  onClearMemory?: () => void;
}

export const LongTermMemoryView: React.FC<LongTermMemoryViewProps> = ({
  memories = [],
  onClearMemory,
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMemories = memories.filter(
    (m) =>
      m.query.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.coreFinding.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.tags?.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-50 border border-pink-200 text-pink-700">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Step 13: Persistent Long-Term Memory Bus</h3>
            <p className="text-xs text-slate-500">
              Cross-session learnings: empirical knowledge, failure lessons, and past dispute resolutions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-pink-100 px-2.5 py-0.5 text-xs font-bold text-pink-800">
            {memories.length} Records Persisted
          </span>
          {onClearMemory && memories.length > 0 && (
            <button
              onClick={onClearMemory}
              className="text-xs text-slate-500 hover:text-rose-600 flex items-center gap-1 p-1 rounded hover:bg-slate-100 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Search Memory Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search memory bus by keyword, tag, or past query..."
          className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500"
        />
      </div>

      {/* Memory Cards Grid */}
      {filteredMemories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredMemories.map((entry) => (
            <div
              key={entry.id}
              className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900 line-clamp-1">{entry.query}</span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {new Date(entry.timestamp).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-xs text-slate-700 font-medium line-clamp-3">
                  {entry.coreFinding}
                </p>
              </div>

              {/* Tool Failure Lessons & Disputes */}
              <div className="space-y-1.5 pt-2 border-t border-slate-200/60 text-[11px]">
                {entry.toolFailureLessons?.length > 0 && (
                  <div className="text-amber-700 flex items-start gap-1">
                    <ShieldAlert className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{entry.toolFailureLessons[0]}</span>
                  </div>
                )}

                {/* Tags */}
                {entry.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {entry.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-medium text-slate-700"
                      >
                        <Tag className="h-2.5 w-2.5" /> {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400">
          No matching long-term memories found.
        </div>
      )}
    </div>
  );
};
