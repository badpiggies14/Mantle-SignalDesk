import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { ResearchRisk } from "@/lib/types";

function toneFor(severity: ResearchRisk["severity"]) {
  if (severity === "high") return "red";
  if (severity === "medium") return "amber";
  return "green";
}

export function RiskRadar({ risks }: { risks: ResearchRisk[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {risks.map((risk) => (
        <Card key={risk.title} className="p-5">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[#fff4dd] text-[#a06600]">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <Badge tone={toneFor(risk.severity)}>{risk.severity} risk</Badge>
              <h3 className="mt-3 text-lg font-semibold text-ink">{risk.title}</h3>
              <p className="mt-2 text-sm leading-6 text-graphite/75">{risk.description}</p>
              <div className="mt-4 flex gap-2 rounded-md border border-moss/15 bg-moss/5 p-3 text-sm leading-6 text-graphite/75">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                <span>{risk.mitigation}</span>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
