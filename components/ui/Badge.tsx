import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const styles = {
  green: "border-moss/25 bg-moss/10 text-moss",
  amber: "border-[#c6922d]/25 bg-[#fff5d7] text-[#8a5b00]",
  red: "border-[#b64b3b]/25 bg-[#fff1ed] text-[#8d2d1f]",
  slate: "border-ink/15 bg-ink/5 text-ink/75"
};

export function Badge({
  tone = "green",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: keyof typeof styles }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold uppercase tracking-[0.08em]",
        styles[tone],
        className
      )}
      {...props}
    />
  );
}
