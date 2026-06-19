"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SignalDeskLogoLockup } from "@/components/brand/SignalDeskLogo";
import { buttonClassName } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/research", label: "Research" },
  { href: "/example", label: "Example" },
  { href: "/agent", label: "Agent" },
  { href: "/x402-demo", label: "x402" },
  { href: "/walkthrough", label: "Walkthrough" }
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="min-w-0 font-semibold" aria-label="Mantle SignalDesk home">
          <SignalDeskLogoLockup />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-semibold transition hover:bg-ink/5",
                pathname === item.href ? "bg-ink/10 text-ink" : "text-ink/70"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="/example" className={buttonClassName({ variant: "primary", size: "sm" })}>
            Live Demo
          </Link>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md border border-ink/15 bg-linen md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-ink/10 bg-paper px-4 py-3 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-3 text-sm font-semibold",
                  pathname === item.href ? "bg-ink text-white" : "bg-linen text-ink"
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
