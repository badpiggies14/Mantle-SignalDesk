import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeatureGrid } from "@/components/marketing/FeatureGrid";
import { Hero } from "@/components/marketing/Hero";
import { WorkflowPreview } from "@/components/marketing/WorkflowPreview";
import { buttonClassName } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="py-12 md:py-18">
        <Container>
          <div className="grid gap-5 lg:grid-cols-3">
            <Card className="p-6">
              <h2 className="font-display text-2xl font-semibold text-ink">Problem</h2>
              <p className="mt-3 text-sm leading-7 text-graphite/75">
                Crypto research is scattered across posts, docs, dashboards, and opinions. The hard part is not writing
                more words. The hard part is proving claims.
              </p>
            </Card>
            <Card className="p-6">
              <h2 className="font-display text-2xl font-semibold text-ink">Solution</h2>
              <p className="mt-3 text-sm leading-7 text-graphite/75">
                SignalDesk breaks a thesis into research questions, checks curated sources, extracts claims, scores
                confidence, flags risks, and generates a reusable brief.
              </p>
            </Card>
            <Card className="p-6">
              <h2 className="font-display text-2xl font-semibold text-ink">Why Mantle</h2>
              <p className="mt-3 text-sm leading-7 text-graphite/75">
                Onchain finance needs scalable infrastructure, trusted agents, better data access, and distribution
                workflows. Mantle is relevant infrastructure in that broader stack.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <SectionHeading title="The Agent Workflow">
            A visible pipeline makes the agent useful to analysts, not just impressive in a demo.
          </SectionHeading>
          <div className="mt-8">
            <WorkflowPreview />
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <SectionHeading title="Feature Grid">
            The MVP focuses on source confidence, reusable outputs, and transparent agent behavior.
          </SectionHeading>
          <div className="mt-8">
            <FeatureGrid />
          </div>
        </Container>
      </section>

      <section className="pb-16 pt-10 md:pb-24">
        <Container>
          <div className="rounded-lg border border-ink/10 bg-ink p-6 text-white shadow-desk md:p-10">
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="font-display text-3xl font-semibold">Open the live research demo</h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">
                  Review the distribution-versus-issuance thesis, inspect evidence cards, then generate your own brief
                  from the research workbench.
                </p>
              </div>
              <Link href="/example" className={buttonClassName({ variant: "secondary", size: "lg", className: "bg-white" })}>
                Open live example
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
