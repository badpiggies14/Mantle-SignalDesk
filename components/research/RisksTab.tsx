import { ReadinessScore } from "./ReadinessScore";
import { RiskRadar } from "./RiskRadar";
import type { ResearchOutput } from "@/lib/types";

export function RisksTab({ brief }: { brief: ResearchOutput }) {
  return (
    <div className="space-y-5">
      <ReadinessScore score={brief.distributionReadiness} />
      <RiskRadar risks={brief.risks} />
    </div>
  );
}
