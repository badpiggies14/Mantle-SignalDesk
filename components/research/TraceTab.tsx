import { Card } from "@/components/ui/Card";
import { AgentTrace } from "./AgentTrace";
import { SignalMap } from "./SignalMap";
import type { ResearchOutput } from "@/lib/types";

export function TraceTab({ brief }: { brief: ResearchOutput }) {
  return (
    <div className="space-y-5">
      <Card className="p-5">
        <h3 className="text-lg font-semibold text-ink">Signal Map</h3>
        <p className="mt-2 text-sm leading-6 text-graphite/75">
          The agent turns a thesis into questions, retrieves sources, extracts claims, scores confidence, and writes an
          exportable brief.
        </p>
        <div className="mt-5">
          <SignalMap />
        </div>
      </Card>
      <Card className="p-5">
        <h3 className="mb-5 text-lg font-semibold text-ink">Agent Trace Timeline</h3>
        <AgentTrace trace={brief.agentTrace} />
      </Card>
    </div>
  );
}
