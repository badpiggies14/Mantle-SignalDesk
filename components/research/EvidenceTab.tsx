import { EvidenceCard } from "./EvidenceCard";
import type { ResearchOutput } from "@/lib/types";

export function EvidenceTab({ brief }: { brief: ResearchOutput }) {
  return (
    <div className="space-y-4">
      {brief.evidenceCards.map((card) => (
        <EvidenceCard key={card.id} card={card} />
      ))}
    </div>
  );
}
