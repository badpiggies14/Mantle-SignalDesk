import { useId } from "react";
import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg" | "xl";

export function SignalDeskLogo({
  size = "md",
  animated = true,
  className
}: {
  size?: LogoSize;
  animated?: boolean;
  className?: string;
}) {
  const dimensions = {
    sm: "h-9 w-9",
    md: "h-12 w-12",
    lg: "h-16 w-16",
    xl: "h-20 w-20"
  };
  const gradientId = useId().replace(/:/g, "");
  const shellGradientId = `signaldesk-shell-${gradientId}`;
  const mantleGradientId = `signaldesk-mantle-${gradientId}`;
  const glowGradientId = `signaldesk-glow-${gradientId}`;

  return (
    <span
      className={cn(
        "signaldesk-logo relative inline-grid shrink-0 place-items-center overflow-hidden rounded-xl bg-[#071712] text-mint shadow-line ring-1 ring-ink/15",
        dimensions[size],
        animated && "signaldesk-logo--animated",
        className
      )}
      aria-hidden="true"
    >
      <span className="signaldesk-logo__aura" />
      <svg className="relative z-10 h-[86%] w-[86%]" viewBox="0 0 96 96" fill="none" role="img">
        <defs>
          <linearGradient id={shellGradientId} x1="22" x2="78" y1="10" y2="84" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f7fff7" stopOpacity="0.2" />
            <stop offset="0.42" stopColor="#1f7a4d" stopOpacity="0.94" />
            <stop offset="1" stopColor="#071712" />
          </linearGradient>
          <linearGradient id={mantleGradientId} x1="29" x2="71" y1="26" y2="68" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9cf2bf" />
            <stop offset="0.56" stopColor="#50d5c8" />
            <stop offset="1" stopColor="#e2b953" />
          </linearGradient>
          <radialGradient id={glowGradientId} cx="0" cy="0" r="1" gradientTransform="matrix(34 38 -38 34 52 45)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9cf2bf" stopOpacity="0.5" />
            <stop offset="1" stopColor="#9cf2bf" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          className="signaldesk-logo__shield"
          d="M48 7 78 18.5v25.8c0 19.5-11.7 34.7-30 43.2-18.3-8.5-30-23.7-30-43.2V18.5L48 7Z"
          fill={`url(#${shellGradientId})`}
          stroke="#9cf2bf"
          strokeOpacity="0.48"
          strokeWidth="2"
        />
        <path
          className="signaldesk-logo__inner-glow"
          d="M25 23.8 48 15l23 8.8v20.3c0 15.2-8.6 26.8-23 34.2-14.4-7.4-23-19-23-34.2V23.8Z"
          fill={`url(#${glowGradientId})`}
        />
        <path
          className="signaldesk-logo__grid"
          d="M31 29h34M29 42h38M31 55h34M35 25v38M48 20v56M61 25v38"
          stroke="#9cf2bf"
          strokeOpacity="0.2"
          strokeWidth="1.5"
        />
        <path
          className="signaldesk-logo__scan"
          d="M29 23v47"
          stroke="#f7fff7"
          strokeOpacity="0.32"
          strokeWidth="2"
        />
        <path
          className="signaldesk-logo__mantle"
          d="M28.5 63.5V32.5L48 61l19.5-28.5v31"
          stroke={`url(#${mantleGradientId})`}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="6"
        />
        <path
          className="signaldesk-logo__rail"
          d="M34 67.5h28"
          stroke="#9cf2bf"
          strokeLinecap="round"
          strokeWidth="3"
          strokeOpacity="0.86"
        />
        <path
          className="signaldesk-logo__arc signaldesk-logo__arc--one"
          d="M57.5 31c8 3.4 13.4 9.8 15.3 18.2"
          stroke="#50d5c8"
          strokeLinecap="round"
          strokeWidth="3"
        />
        <path
          className="signaldesk-logo__arc signaldesk-logo__arc--two"
          d="M59 22.5c13 5.4 21.3 15.5 24.2 29"
          stroke="#9cf2bf"
          strokeLinecap="round"
          strokeOpacity="0.74"
          strokeWidth="2.5"
        />
        <g className="signaldesk-logo__orbit">
          <path
            d="M18.5 72.5c13.6 7 45 7 59-4.8"
            stroke="#e2b953"
            strokeLinecap="round"
            strokeOpacity="0.56"
            strokeWidth="2"
          />
          <circle cx="27" cy="75" r="2.4" fill="#e2b953" />
        </g>
        <circle className="signaldesk-logo__node signaldesk-logo__node--north" cx="48" cy="15" r="3.4" fill="#9cf2bf" />
        <circle className="signaldesk-logo__node signaldesk-logo__node--core" cx="48" cy="48" r="4.2" fill="#e2b953" />
        <circle className="signaldesk-logo__node signaldesk-logo__node--east" cx="73.5" cy="50.5" r="3.1" fill="#50d5c8" />
      </svg>
    </span>
  );
}

export function SignalDeskLogoLockup({
  animated = true,
  className
}: {
  animated?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex min-w-0 items-center gap-3", className)}>
      <SignalDeskLogo size="sm" animated={animated} />
      <span className="grid min-w-0 leading-none">
        <span className="text-[0.64rem] font-bold uppercase tracking-[0.16em] text-moss">Mantle</span>
        <span className="truncate text-base font-bold tracking-normal text-ink">SignalDesk</span>
      </span>
    </span>
  );
}
