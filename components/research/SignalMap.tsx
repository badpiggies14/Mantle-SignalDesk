import { ArrowRight, BadgeCheck, FileQuestion, Files, Gauge, ListChecks, ScrollText } from "lucide-react";

const steps = [
  { label: "Thesis", icon: ScrollText },
  { label: "Questions", icon: FileQuestion },
  { label: "Sources", icon: Files },
  { label: "Claims", icon: ListChecks },
  { label: "Confidence", icon: Gauge },
  { label: "Brief", icon: BadgeCheck }
];

export function SignalMap() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <div key={step.label} className="relative rounded-lg border border-ink/10 bg-white/75 p-4">
            <Icon className="h-5 w-5 text-moss" aria-hidden="true" />
            <p className="mt-3 text-sm font-bold uppercase tracking-[0.08em] text-ink">{step.label}</p>
            {index < steps.length - 1 ? (
              <ArrowRight className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-ink/30 lg:block" />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
