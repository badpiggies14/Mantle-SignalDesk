export function cn(...inputs: Array<string | false | null | undefined>) {
  return inputs.filter(Boolean).join(" ");
}

export function clamp(value: number, min = 0, max = 100) {
  return Math.min(max, Math.max(min, Math.round(value)));
}

export function formatPercent(value: number) {
  return `${clamp(value)}%`;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 72);
}

export function sourceTypeLabel(type: string) {
  return type.replace(/_/g, " ");
}

export function deterministicTimestamp(index: number) {
  const base = new Date("2026-06-19T09:00:00.000Z");
  base.setMinutes(base.getMinutes() + index * 3);
  return base.toISOString();
}
