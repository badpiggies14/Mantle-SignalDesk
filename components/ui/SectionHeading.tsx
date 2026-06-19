import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  children,
  align = "left",
  className
}: {
  title: string;
  children?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <h2 className="font-display text-3xl font-semibold leading-tight text-ink md:text-4xl">{title}</h2>
      {children ? <p className="mt-3 text-base leading-7 text-graphite/75 md:text-lg">{children}</p> : null}
    </div>
  );
}
