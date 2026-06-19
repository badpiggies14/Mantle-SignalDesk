import { Braces, ClipboardCheck, FileStack, Gauge, Radar, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";

const features = [
  {
    title: "Evidence cards",
    description: "Each claim is tied to a source, source type, confidence score, and risk note.",
    icon: FileStack
  },
  {
    title: "Confidence scoring",
    description: "Official and protocol sources score higher; demo interpretation is visibly downgraded.",
    icon: Gauge
  },
  {
    title: "Agent trace",
    description: "The workflow shows planning, retrieval, extraction, scoring, writing, and export steps.",
    icon: ClipboardCheck
  },
  {
    title: "Risk radar",
    description: "Weak assumptions, regulation, liquidity, data reliability, and adoption risk stay visible.",
    icon: Radar
  },
  {
    title: "Agent identity",
    description: "An ERC-8004-inspired passport exposes agent capabilities, trust model, and services.",
    icon: ShieldCheck
  },
  {
    title: "x402 unlock demo",
    description: "A simulated HTTP 402 flow demonstrates agent-paid research/data access.",
    icon: Braces
  }
];

export function FeatureGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <Card key={feature.title} className="p-5">
            <div className="grid h-10 w-10 place-items-center rounded-md bg-moss/10 text-moss">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-ink">{feature.title}</h3>
            <p className="mt-2 text-sm leading-6 text-graphite/75">{feature.description}</p>
          </Card>
        );
      })}
    </div>
  );
}
