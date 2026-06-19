"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export function Tabs({ items, defaultValue }: { items: TabItem[]; defaultValue?: string }) {
  const [active, setActive] = useState(defaultValue ?? items[0]?.id);
  const current = items.find((item) => item.id === active) ?? items[0];

  return (
    <div className="space-y-5">
      <div
        className="flex gap-2 overflow-x-auto rounded-lg border border-ink/10 bg-white/70 p-1"
        role="tablist"
        aria-label="Research output tabs"
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active === item.id}
            className={cn(
              "min-h-10 shrink-0 rounded-md px-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss",
              active === item.id ? "bg-ink text-white shadow-line" : "text-ink/70 hover:bg-ink/5 hover:text-ink"
            )}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" aria-label={current?.label}>
        {current?.content}
      </div>
    </div>
  );
}
