import { ArrowRight } from "lucide-react";

const steps = ["Plan", "Retrieve", "Extract", "Score", "Write", "Export"];

export function WorkflowPreview() {
  return (
    <div className="grid gap-3 md:grid-cols-6">
      {steps.map((step, index) => (
        <div key={step} className="relative rounded-lg border border-ink/10 bg-white/75 p-4">
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-moss">0{index + 1}</span>
          <p className="mt-2 text-base font-semibold text-ink">{step}</p>
          {index < steps.length - 1 ? (
            <ArrowRight className="absolute -right-4 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-ink/30 md:block" />
          ) : null}
        </div>
      ))}
    </div>
  );
}
