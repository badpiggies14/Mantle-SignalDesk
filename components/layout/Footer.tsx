import Link from "next/link";
import { SignalDeskLogoLockup } from "@/components/brand/SignalDeskLogo";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-linen/70 py-10">
      <Container className="flex flex-col gap-4 text-sm text-ink/70 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SignalDeskLogoLockup animated={false} />
          <p>Mantle SignalDesk. Demo-ready research agent for onchain finance.</p>
        </div>
        <div className="flex flex-wrap gap-4 font-semibold text-ink/75">
          <Link href="/api/health">Health</Link>
          <Link href="/api/agent-registration">Agent JSON</Link>
          <Link href="/walkthrough">Submission</Link>
        </div>
      </Container>
    </footer>
  );
}
