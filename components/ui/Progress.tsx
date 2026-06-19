import { cn } from "@/lib/utils";

export function Progress({
  value,
  tone = "green",
  className
}: {
  value: number;
  tone?: "green" | "amber" | "red";
  className?: string;
}) {
  const colors = {
    green: "bg-moss",
    amber: "bg-[#d89b2d]",
    red: "bg-[#b64b3b]"
  };

  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-md bg-ink/10", className)} aria-hidden="true">
      <div className={cn("h-full rounded-md transition-all", colors[tone])} style={{ width: `${value}%` }} />
    </div>
  );
}
