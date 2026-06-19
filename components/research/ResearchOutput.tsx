import { Tabs } from "@/components/ui/Tabs";
import { Badge } from "@/components/ui/Badge";
import { BriefTab } from "./BriefTab";
import { EvidenceTab } from "./EvidenceTab";
import { ExportTab } from "./ExportTab";
import { RisksTab } from "./RisksTab";
import { TraceTab } from "./TraceTab";
import type { ResearchOutput as ResearchOutputType } from "@/lib/types";

export function ResearchOutput({ brief, mode }: { brief: ResearchOutputType; mode: "demo" | "provider" }) {
  return (
    <section className="space-y-4" aria-live="polite">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-moss">Research output</p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-ink">Traceable brief generated</h2>
        </div>
        <Badge tone={mode === "demo" ? "amber" : "green"}>{mode === "demo" ? "Demo mode active" : "Provider mode"}</Badge>
      </div>
      <Tabs
        items={[
          { id: "brief", label: "Brief", content: <BriefTab brief={brief} /> },
          { id: "evidence", label: "Evidence", content: <EvidenceTab brief={brief} /> },
          { id: "risks", label: "Risks", content: <RisksTab brief={brief} /> },
          { id: "trace", label: "Agent Trace", content: <TraceTab brief={brief} /> },
          { id: "export", label: "Export", content: <ExportTab brief={brief} /> }
        ]}
      />
    </section>
  );
}
