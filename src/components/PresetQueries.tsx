import React from "react";
import { Sparkles, Cpu, Atom, Shield, Scale, Activity } from "lucide-react";

interface PresetQueriesProps {
  onSelectQuery: (query: string) => void;
  disabled: boolean;
}

const presets = [
  {
    title: "Commercial Nuclear Fusion by 2035",
    query: "Is commercial grid-scale nuclear fusion power economically and technically viable by 2035? Analyze engineering bottlenecks, high-temperature superconductors, laser confinement milestones, and conflicting timeline claims.",
    icon: Atom,
    badge: "Deep Tech",
  },
  {
    title: "Rust vs Go for Microservices",
    query: "Compare Rust vs Go for high-throughput distributed microservices handling 500k req/sec. Evaluate memory safety, developer velocity, garbage collection tail latency, and concurrency models.",
    icon: Cpu,
    badge: "Architecture",
  },
  {
    title: "Quantum Post-Cryptographic Shift",
    query: "Evaluate the urgency and timeline of transitioning enterprise encryption to NIST Post-Quantum Cryptography standards before Shor's algorithm scales. Check conflicting threat estimates.",
    icon: Shield,
    badge: "Security",
  },
  {
    title: "GLP-1 Impact on Global Markets",
    query: "Analyze the multi-industry economic impact of GLP-1 weight loss drugs on consumer packaged goods, cardiovascular healthcare expenditures, and fast food revenues.",
    icon: Activity,
    badge: "Economics",
  },
];

export const PresetQueries: React.FC<PresetQueriesProps> = ({ onSelectQuery, disabled }) => {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          Example Benchmark Scenarios
        </span>
        <span className="text-[11px] text-slate-400">Click to load into 5-agent pipeline</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
        {presets.map((preset, i) => {
          const Icon = preset.icon;
          return (
            <button
              key={i}
              id={`preset-btn-${i}`}
              disabled={disabled}
              onClick={() => onSelectQuery(preset.query)}
              className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-3 text-left shadow-2xs hover:border-blue-400 hover:bg-blue-50/20 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              <div className="flex w-full items-center justify-between gap-1 mb-1.5">
                <div className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 text-slate-700">
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                  {preset.badge}
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{preset.title}</h4>
              <p className="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-snug">{preset.query}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
