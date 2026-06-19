import { CheckCircle2, CircleDashed, TriangleAlert } from "lucide-react";
import type { AgentTraceItem } from "@/lib/types";
import { cn } from "@/lib/utils";

function IconForStatus({ status }: { status: AgentTraceItem["status"] }) {
  if (status === "warning") return <TriangleAlert className="h-4 w-4 text-[#b66b00]" aria-hidden="true" />;
  if (status === "skipped") return <CircleDashed className="h-4 w-4 text-graphite/60" aria-hidden="true" />;
  return <CheckCircle2 className="h-4 w-4 text-moss" aria-hidden="true" />;
}

export function AgentTrace({ trace }: { trace: AgentTraceItem[] }) {
  return (
    <ol className="relative space-y-4 before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-ink/15">
      {trace.map((item) => (
        <li key={`${item.step}-${item.timestamp}`} className="relative flex gap-4">
          <span
            className={cn(
              "z-10 grid h-10 w-10 shrink-0 place-items-center rounded-md border bg-linen",
              item.status === "warning" ? "border-[#d69b2d]/30" : "border-moss/20"
            )}
          >
            <IconForStatus status={item.status} />
          </span>
          <div className="min-w-0 rounded-lg border border-ink/10 bg-white/75 p-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="font-semibold text-ink">{item.step}</h3>
              <time className="text-xs font-semibold uppercase tracking-[0.08em] text-graphite/60">
                {item.timestamp.replace("T", " ").slice(0, 16)} UTC
              </time>
            </div>
            <p className="mt-2 text-sm leading-6 text-graphite/75">{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
