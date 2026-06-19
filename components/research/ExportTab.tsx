"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CopyButton } from "@/components/ui/CopyButton";
import { downloadMarkdown, toSubmissionSummary, toXThread } from "@/lib/exporters";
import type { ResearchOutput } from "@/lib/types";

export function ExportTab({ brief }: { brief: ResearchOutput }) {
  const markdown = brief.exportMarkdown;
  const xThread = toXThread(brief);
  const submissionSummary = toSubmissionSummary(brief);

  return (
    <Card className="p-5">
      <h3 className="text-lg font-semibold text-ink">Export outputs</h3>
      <p className="mt-2 text-sm leading-6 text-graphite/75">
        Copy the brief, create a thread draft, or download Markdown for a repo, submission, or analyst workspace.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <CopyButton value={markdown} label="Copy brief" />
        <Button variant="secondary" onClick={() => downloadMarkdown(brief)}>
          <Download className="h-4 w-4" aria-hidden="true" />
          Download Markdown
        </Button>
        <CopyButton value={xThread} label="Copy X thread" />
        <CopyButton value={submissionSummary} label="Copy summary" />
      </div>
      <pre className="mt-5 max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-ink/10 bg-ink p-4 text-xs leading-6 text-[#e8fff0]">
        {markdown}
      </pre>
    </Card>
  );
}
