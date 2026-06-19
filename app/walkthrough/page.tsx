import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { buttonClassName } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const sections = [
  {
    title: "What I built",
    body: "Mantle SignalDesk is a research operating system for onchain finance. It converts a thesis into an evidence-backed brief with source cards, confidence scoring, risk flags, a distribution readiness score, and a transparent agent trace."
  },
  {
    title: "Why it is useful",
    body: "Most onchain finance research is scattered across posts, docs, dashboards, and opinions. SignalDesk makes claims traceable so analysts can reuse, challenge, and export the workflow."
  },
  {
    title: "How the agent works",
    body: "The deterministic demo pipeline normalizes input, plans research questions, retrieves curated sources, extracts claims, scores confidence, flags risk, writes a structured brief, and exports Markdown or social drafts."
  },
  {
    title: "Live example",
    body: "The judge-facing report evaluates the thesis that the next move in onchain finance is distribution, not issuance."
  },
  {
    title: "How Mantle inspired the design",
    body: "The app treats Mantle as relevant scalable EVM infrastructure in a broader distribution workflow for onchain finance, rather than claiming Mantle alone solves market distribution."
  },
  {
    title: "How ERC-8004 inspired the identity layer",
    body: "The Agent page presents an inspired/demo-compatible identity passport with capabilities, services, supported trust modes, and registration JSON."
  },
  {
    title: "How x402 inspired the payment/data unlock layer",
    body: "The x402 page simulates an HTTP 402 payment-required source unlock so judges can understand how agent-paid data access could work."
  },
  {
    title: "Limitations",
    body: "The current MVP uses deterministic demo data, is not financial advice, does not execute real x402 payments, and does not deploy a real ERC-8004 registration."
  },
  {
    title: "Future improvements",
    body: "Real source ingestion, wallet login, real x402 payments, real agent registry integration, live onchain analytics, and collaborative research spaces."
  },
  {
    title: "Submission links placeholders",
    body: "Live demo: [ADD LINK]. GitHub: [ADD LINK]. X post: [ADD LINK]."
  }
];

const script = [
  "Open landing page",
  "Open live example",
  "Review evidence cards",
  "Check agent trace",
  "Try research page",
  "View agent identity",
  "Try x402 demo"
];

export default function WalkthroughPage() {
  return (
    <section className="py-8 md:py-12">
      <Container className="space-y-10">
        <Card className="p-6 md:p-8">
          <Badge tone="green">Submission walkthrough</Badge>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
            Mantle SignalDesk judge guide
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-graphite/75">
            A concise walkthrough for Track 2: The Research Agent. The app is demo-ready without API keys and designed
            to show what the agent does, why it matters, how it works, and how others can build on it.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/example" className={buttonClassName({ variant: "primary", size: "lg" })}>
              Open live example
            </Link>
            <Link href="/research" className={buttonClassName({ variant: "secondary", size: "lg" })}>
              Try research agent
            </Link>
          </div>
        </Card>

        <section>
          <SectionHeading title="Judge Demo Script" />
          <div className="mt-6 grid gap-3 md:grid-cols-7">
            {script.map((item, index) => (
              <div key={item} className="rounded-lg border border-ink/10 bg-white/75 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-moss">Step {index + 1}</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-ink">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {sections.map((section) => (
            <Card key={section.title} className="p-5">
              <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-graphite/75">{section.body}</p>
            </Card>
          ))}
        </section>
      </Container>
    </section>
  );
}
