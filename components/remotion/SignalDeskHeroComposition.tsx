"use client";

import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const phrases = ["Evidence first", "Signals ranked", "Risks surfaced", "Brief locked"];

function clampFrame(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function SignalDeskHeroComposition() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cycle = 4.8 * fps;
  const cycleFrame = frame % cycle;
  const phraseSlot = cycle / phrases.length;
  const phraseIndex = Math.floor(cycleFrame / phraseSlot) % phrases.length;
  const phraseFrame = cycleFrame - phraseIndex * phraseSlot;
  const phrase = phrases[phraseIndex];

  const enter = interpolate(frame, [0, 0.9 * fps], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const typedLength = Math.floor(
    interpolate(phraseFrame, [0, 0.62 * fps], [0, phrase.length], {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    })
  );
  const scanX = interpolate(cycleFrame, [0.25 * fps, 4.4 * fps], [-12, 112], {
    easing: Easing.bezier(0.45, 0, 0.55, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const railProgress = interpolate(cycleFrame, [0.15 * fps, 1.2 * fps], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const pulse = 0.5 + Math.sin((frame / fps) * Math.PI * 2) * 0.5;

  const typedPhrase = phrase.slice(0, clampFrame(typedLength, 0, phrase.length));
  const barValues = [0.82, 0.62, 0.74, 0.54, 0.9];

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        borderRadius: 18,
        background:
          "linear-gradient(135deg, #071712 0%, #0e2b22 48%, #081b17 100%)",
        fontFamily: "var(--font-display), Sora, Manrope, sans-serif",
        color: "#f7fff7"
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(156, 242, 191, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(156, 242, 191, 0.1) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          opacity: 0.5
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 1,
          borderRadius: 17,
          border: "1px solid rgba(156, 242, 191, 0.22)"
        }}
      />
      <div
        style={{
          position: "absolute",
          left: `${scanX}%`,
          top: "-12%",
          width: 86,
          height: "124%",
          background:
            "linear-gradient(90deg, transparent, rgba(156, 242, 191, 0.32), rgba(80, 213, 200, 0.22), transparent)",
          transform: "skewX(-16deg)",
          opacity: 0.75
        }}
      />

      <svg
        viewBox="0 0 1180 320"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroRail" x1="140" x2="770" y1="182" y2="182" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9cf2bf" />
            <stop offset="0.62" stopColor="#50d5c8" />
            <stop offset="1" stopColor="#e2b953" />
          </linearGradient>
          <radialGradient id="heroGlow" cx="0" cy="0" r="1" gradientTransform="matrix(290 170 -170 290 850 145)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9cf2bf" stopOpacity="0.26" />
            <stop offset="1" stopColor="#9cf2bf" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="1180" height="320" fill="url(#heroGlow)" />
        <path
          d="M74 230C210 128 332 242 468 153C591 72 711 138 802 92"
          fill="none"
          stroke="url(#heroRail)"
          strokeLinecap="round"
          strokeWidth="8"
          strokeDasharray="820"
          strokeDashoffset={820 - 820 * railProgress}
          opacity="0.92"
        />
        <path
          d="M880 74c66 30 110 82 126 154"
          fill="none"
          stroke="#50d5c8"
          strokeLinecap="round"
          strokeWidth="8"
          strokeDasharray="230"
          strokeDashoffset={230 - 230 * railProgress}
          opacity="0.76"
        />
        <path
          d="M912 42c91 39 150 111 170 206"
          fill="none"
          stroke="#9cf2bf"
          strokeLinecap="round"
          strokeWidth="5"
          strokeDasharray="300"
          strokeDashoffset={300 - 300 * railProgress}
          opacity="0.54"
        />
        {[74, 248, 468, 802, 1006].map((x, index) => {
          const y = [230, 168, 153, 92, 228][index];
          const localPulse = 0.78 + Math.sin(frame / 9 + index * 0.8) * 0.22;

          return (
            <g key={x} opacity={0.78 + pulse * 0.22}>
              <circle cx={x} cy={y} r={22 + pulse * 10} fill="#9cf2bf" opacity={0.05 + index * 0.01} />
              <circle cx={x} cy={y} r={9 * localPulse} fill={index === 3 ? "#e2b953" : "#9cf2bf"} />
            </g>
          );
        })}
      </svg>

      <div
        style={{
          position: "absolute",
          left: 44,
          top: 34,
          right: 38,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 24,
          opacity: Math.max(0.72, enter),
          transform: `translateY(${interpolate(enter, [0, 1], [8, 0])}px)`
        }}
      >
        <div
          style={{
            color: "#9cf2bf",
            fontFamily: "var(--font-sans), Manrope, sans-serif",
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 0,
            textTransform: "uppercase"
          }}
        >
          SignalDesk type engine
        </div>
        <div
          style={{
            minWidth: 132,
            borderRadius: 999,
            border: "1px solid rgba(156, 242, 191, 0.28)",
            padding: "10px 15px",
            color: "#f7fff7",
            fontFamily: "var(--font-sans), Manrope, sans-serif",
            fontSize: 18,
            fontWeight: 800,
            textAlign: "center"
          }}
        >
          {Math.round(76 + pulse * 9)}% ready
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 44,
          top: 88,
          width: 700,
          opacity: Math.max(0.82, enter),
          transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px)`
        }}
      >
        <div
          style={{
            fontSize: 70,
            lineHeight: 0.96,
            fontWeight: 800,
            letterSpacing: 0,
            textShadow: "0 18px 40px rgba(0, 0, 0, 0.22)"
          }}
        >
          {typedPhrase}
          <span style={{ color: "#e2b953" }}>{typedPhrase.length < phrase.length ? "_" : "."}</span>
        </div>
        <div
          style={{
            marginTop: 24,
            width: 470,
            height: 8,
            overflow: "hidden",
            borderRadius: 999,
            background: "rgba(247, 255, 247, 0.12)"
          }}
        >
          <div
            style={{
              width: `${interpolate(phraseFrame, [0, phraseSlot - 8], [12, 100], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp"
              })}%`,
              height: "100%",
              borderRadius: 999,
              background: "linear-gradient(90deg, #9cf2bf, #50d5c8, #e2b953)"
            }}
          />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 46,
          bottom: 34,
          width: 274,
          borderRadius: 18,
          border: "1px solid rgba(156, 242, 191, 0.24)",
          background: "rgba(7, 23, 18, 0.72)",
          padding: 22,
          boxShadow: "0 22px 52px rgba(0, 0, 0, 0.22)",
          opacity: Math.max(0.78, enter),
          transform: `translateY(${interpolate(enter, [0, 1], [10, 0])}px)`
        }}
      >
        <div
          style={{
            color: "#9cf2bf",
            fontFamily: "var(--font-sans), Manrope, sans-serif",
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: 0,
            marginBottom: 18
          }}
        >
          source confidence
        </div>
        {barValues.map((value, index) => {
          const width = interpolate(cycleFrame, [index * 5, index * 5 + 26], [8, value * 100], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          });

          return (
            <div key={value} style={{ display: "flex", alignItems: "center", gap: 12, marginTop: index === 0 ? 0 : 12 }}>
              <div
                style={{
                  width: 30,
                  color: "rgba(247, 255, 247, 0.64)",
                  fontFamily: "var(--font-sans), Manrope, sans-serif",
                  fontSize: 14,
                  fontWeight: 800
                }}
              >
                0{index + 1}
              </div>
              <div style={{ flex: 1, height: 10, borderRadius: 999, background: "rgba(247, 255, 247, 0.12)" }}>
                <div
                  style={{
                    width: `${width}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: index === 4 ? "#e2b953" : "#9cf2bf"
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
