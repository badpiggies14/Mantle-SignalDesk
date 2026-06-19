import { Braces, CheckCircle2, Route, ShieldCheck } from "lucide-react";
import { SignalDeskLogo } from "@/components/brand/SignalDeskLogo";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { RegistrationJson } from "./RegistrationJson";
import type { AgentRegistration } from "@/lib/types";

export function AgentPassport({ registration }: { registration: AgentRegistration }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <Card className="p-6">
        <Badge tone="amber">Inspired/demo-compatible</Badge>
        <div className="mt-5 flex items-start gap-4">
          <SignalDeskLogo size="lg" />
          <div>
            <h1 className="font-display text-4xl font-semibold leading-tight text-ink">{registration.name}</h1>
            <p className="mt-3 text-base leading-7 text-graphite/75">{registration.description}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {registration.supportedTrust.map((trust) => (
            <div key={trust} className="rounded-lg border border-moss/20 bg-moss/5 p-4">
              <ShieldCheck className="h-5 w-5 text-moss" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold capitalize text-ink">{trust}</p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-semibold text-ink">Capabilities</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {registration.capabilities.map((capability) => (
              <div key={capability} className="flex items-center gap-2 rounded-md border border-ink/10 bg-white/70 p-3">
                <CheckCircle2 className="h-4 w-4 text-moss" aria-hidden="true" />
                <span className="text-sm font-semibold text-ink">{capability}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-lg border border-[#c6922d]/20 bg-[#fff8df] p-4">
          <p className="text-sm font-semibold text-[#765300]">
            This is not a real deployed onchain ERC-8004 registration. It is a demo-compatible identity passport that
            shows how the agent would declare identity, services, capabilities, reputation, and validation metadata.
          </p>
        </div>
      </Card>

      <div className="space-y-5">
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Route className="h-5 w-5 text-moss" aria-hidden="true" />
            <h2 className="text-xl font-semibold text-ink">Services</h2>
          </div>
          <div className="space-y-3">
            {registration.services.map((service) => (
              <div key={service.name} className="rounded-lg border border-ink/10 bg-white/70 p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-semibold text-ink">{service.name}</p>
                  <Badge tone={service.type === "demo" ? "amber" : "green"}>{service.type}</Badge>
                </div>
                <p className="mt-2 break-all text-sm font-semibold text-moss">{service.endpoint}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-2 rounded-md border border-moss/20 bg-moss/5 p-3 text-sm font-semibold text-ink">
            <Braces className="h-4 w-4 text-moss" aria-hidden="true" />
            x402 support flag: {registration.x402Support ? "true" : "false"}
          </div>
        </Card>

        <Card className="p-6">
          <RegistrationJson registration={registration} />
        </Card>
      </div>
    </div>
  );
}
