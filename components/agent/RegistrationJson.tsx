"use client";

import { CopyButton } from "@/components/ui/CopyButton";
import type { AgentRegistration } from "@/lib/types";

export function RegistrationJson({ registration }: { registration: AgentRegistration }) {
  const json = JSON.stringify(registration, null, 2);

  return (
    <div>
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-ink">Registration JSON</h2>
          <p className="mt-1 text-sm text-graphite/70">ERC-8004-inspired and demo-compatible.</p>
        </div>
        <CopyButton value={json} label="Copy JSON" />
      </div>
      <pre className="max-h-[34rem] overflow-auto rounded-lg border border-ink/10 bg-ink p-4 text-xs leading-6 text-[#e8fff0]">
        {json}
      </pre>
    </div>
  );
}
