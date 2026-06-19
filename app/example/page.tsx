import Link from "next/link";
import exampleBrief from "@/data/exampleBrief.json";
import { AgentTrace } from "@/components/research/AgentTrace";
import { EvidenceCard } from "@/components/research/EvidenceCard";
import { ReadinessScore } from "@/components/research/ReadinessScore";
import { RiskRadar } from "@/components/research/RiskRadar";
import { SignalMap } from "@/components/research/SignalMap";
import { Badge } from "@/components/ui/Badge";
import { buttonClassName } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ResearchOutput } from "@/lib/types";

const brief = exampleBrief as ResearchOutput;

export default function ExamplePage() {
  return (
    <section className="py-8 md:py-12">
      <Container className="space-y-10">
        <Card className="p-6 md:p-8">
          <Badge tone="green">Live example</Badge>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
            The next move in onchain finance is distribution, not issuance.
          </h1>
          <p className="mt-5 max-w-4xl text-base leading-8 text-graphite/75">{brief.executiveSummary}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/research" className={buttonClassName({ variant: "primary", size: "lg" })}>
              Generate your own brief
            </Link>
            <Link href="/walkthrough" className={buttonClassName({ variant: "secondary", size: "lg" })}>
              View judge walkthrough
            </Link>
          </div>
        </Card>

        <section>
          <SectionHeading title="Why This Matters Now">
            Tokenized asset issuance is becoming easier to discuss, but distribution still requires trusted discovery,
            reliable data access, agent-readable research, settlement rails, and user-facing workflows.
          </SectionHeading>
        </section>

        <section>
          <SectionHeading title="Signal Map" />
          <div className="mt-6">
            <SignalMap />
          </div>
        </section>

        <section>
          <SectionHeading title="Evidence Stack">
            Five-plus evidence cards show claim, source type, confidence, why it matters, and where the claim remains
            risky.
          </SectionHeading>
          <div className="mt-6 space-y-4">
            {brief.evidenceCards.map((card) => (
              <EvidenceCard key={card.id} card={card} />
            ))}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <ReadinessScore score={brief.distributionReadiness} />
          <Card className="p-5">
            <h2 className="text-xl font-semibold text-ink">Counterarguments</h2>
            <ul className="mt-4 space-y-3">
              {brief.counterarguments.map((item) => (
                <li key={item} className="rounded-md border border-ink/10 bg-white/70 p-3 text-sm leading-6 text-graphite/75">
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </section>

        <section>
          <SectionHeading title="Risk Radar" />
          <div className="mt-6">
            <RiskRadar risks={brief.risks} />
          </div>
        </section>

        <section>
          <SectionHeading title="Agent Trace Timeline">
            The demo is transparent about how the agent worked and where it downgraded confidence.
          </SectionHeading>
          <Card className="mt-6 p-5">
            <AgentTrace trace={brief.agentTrace} />
          </Card>
        </section>

        <Card className="p-6 md:p-8">
          <Badge tone="amber">Final conclusion</Badge>
          <p className="mt-4 text-lg leading-8 text-graphite/80">{brief.finalConclusion}</p>
        </Card>
      </Container>
    </section>
  );
}
