"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

/* ═══════════════════════════════════════════════
   SVG Flower Components
   Inspired by the bouquet: blue carnations,
   orange/red strawflowers, pink buds, yellow accent
   ═══════════════════════════════════════════════ */

function BlueCarnation({ size = 100 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Outer petals — soft blue with white edge effect */}
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={`o-${i}`}
          cx="50"
          cy="18"
          rx="14"
          ry="25"
          fill="#b8cee8"
          fillOpacity="0.8"
          transform={`rotate(${i * 30} 50 50)`}
        />
      ))}
      {/* White edge highlights */}
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={`e-${i}`}
          cx="50"
          cy="16"
          rx="12"
          ry="8"
          fill="white"
          fillOpacity="0.2"
          transform={`rotate(${i * 30} 50 50)`}
        />
      ))}
      {/* Middle petals — lighter blue */}
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={`m-${i}`}
          cx="50"
          cy="25"
          rx="12"
          ry="20"
          fill="#cee0f4"
          fillOpacity="0.85"
          transform={`rotate(${i * 30 + 15} 50 50)`}
        />
      ))}
      {/* Inner petals — near white */}
      {Array.from({ length: 10 }, (_, i) => (
        <ellipse
          key={`i-${i}`}
          cx="50"
          cy="32"
          rx="9"
          ry="14"
          fill="#e4eef8"
          fillOpacity="0.9"
          transform={`rotate(${i * 36 + 8} 50 50)`}
        />
      ))}
      {/* Center */}
      <circle cx="50" cy="50" r="7" fill="#f0e8d0" />
      <circle cx="50" cy="50" r="4" fill="#e8d8b8" />
    </svg>
  );
}

function OrangeStrawflower({
  size = 80,
  variant = "orange",
}: {
  size?: number;
  variant?: "orange" | "red" | "yellow";
}) {
  const colors = {
    orange: {
      outer: "#e89020",
      inner: "#f0a838",
      center: "#7a5810",
      centerInner: "#9a7218",
    },
    red: {
      outer: "#c84040",
      inner: "#d85858",
      center: "#5a1818",
      centerInner: "#7a2828",
    },
    yellow: {
      outer: "#e8c020",
      inner: "#f0d448",
      center: "#7a6410",
      centerInner: "#9a8018",
    },
  };
  const c = colors[variant];

  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Outer petals — narrow & pointed */}
      {Array.from({ length: 20 }, (_, i) => (
        <ellipse
          key={`o-${i}`}
          cx="50"
          cy="10"
          rx="5"
          ry="28"
          fill={c.outer}
          fillOpacity="0.9"
          transform={`rotate(${i * 18} 50 50)`}
        />
      ))}
      {/* Inner petals — shorter */}
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse
          key={`i-${i}`}
          cx="50"
          cy="20"
          rx="4.5"
          ry="20"
          fill={c.inner}
          fillOpacity="0.95"
          transform={`rotate(${i * 22.5 + 9} 50 50)`}
        />
      ))}
      {/* Center disk layers */}
      <circle cx="50" cy="50" r="13" fill={c.center} />
      <circle cx="50" cy="50" r="9" fill={c.centerInner} />
      <circle cx="50" cy="50" r="5" fill={c.center} opacity="0.6" />
    </svg>
  );
}

function PinkBud({ size = 60 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Outer petals */}
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse
          key={`o-${i}`}
          cx="50"
          cy="20"
          rx="13"
          ry="26"
          fill="#d4789c"
          fillOpacity="0.75"
          transform={`rotate(${i * 45} 50 50)`}
        />
      ))}
      {/* Inner petals */}
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse
          key={`i-${i}`}
          cx="50"
          cy="28"
          rx="11"
          ry="18"
          fill="#e498b4"
          fillOpacity="0.85"
          transform={`rotate(${i * 60 + 30} 50 50)`}
        />
      ))}
      {/* Tight center */}
      <circle cx="50" cy="50" r="8" fill="#c06080" />
      <circle cx="50" cy="50" r="5" fill="#a84868" />
    </svg>
  );
}

function GlassVase() {
  return (
    <svg
      width={140}
      height={200}
      viewBox="0 0 140 200"
    >
      {/* Vase body — transparent glass */}
      <path
        d="M38 55 C30 55, 16 95, 20 160 C22 178, 118 178, 120 160 C124 95, 110 55, 102 55 Z"
        fill="rgba(180, 200, 220, 0.07)"
        stroke="rgba(200, 220, 240, 0.18)"
        strokeWidth="1.5"
      />
      {/* Vase neck */}
      <path
        d="M46 12 C46 12, 38 50, 38 55 L102 55 C102 50, 94 12, 94 12"
        fill="rgba(180, 200, 220, 0.05)"
        stroke="rgba(200, 220, 240, 0.18)"
        strokeWidth="1.5"
      />
      {/* Rim */}
      <ellipse
        cx="70"
        cy="12"
        rx="24"
        ry="4"
        fill="rgba(180, 200, 220, 0.04)"
        stroke="rgba(220, 230, 240, 0.22)"
        strokeWidth="1"
      />
      {/* Water tint */}
      <path
        d="M28 110 C26 110, 20 160, 22 175 C24 182, 116 182, 118 175 C120 160, 114 110, 112 110 Z"
        fill="rgba(80, 120, 80, 0.06)"
      />
      {/* Stems visible through glass */}
      <line x1="58" y1="55" x2="50" y2="170" stroke="#2d5a2d" strokeWidth="2" opacity="0.25" />
      <line x1="66" y1="55" x2="72" y2="170" stroke="#2d5a2d" strokeWidth="2" opacity="0.25" />
      <line x1="74" y1="55" x2="78" y2="170" stroke="#2d5a2d" strokeWidth="2" opacity="0.25" />
      <line x1="82" y1="55" x2="90" y2="170" stroke="#2d5a2d" strokeWidth="2" opacity="0.25" />
      <line x1="50" y1="55" x2="42" y2="170" stroke="#2d5a2d" strokeWidth="2" opacity="0.2" />
      {/* Glass shine highlights */}
      <line
        x1="44"
        y1="65"
        x2="38"
        y2="145"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="48"
        y1="70"
        x2="44"
        y2="135"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Bottom reflection */}
      <ellipse cx="70" cy="176" rx="44" ry="5" fill="rgba(255,255,255,0.02)" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════
   Flower Layout Data — matches the bouquet photo
   ═══════════════════════════════════════════════ */

interface FlowerData {
  id: number;
  type: "carnation" | "strawflower" | "pinkbud";
  variant?: "orange" | "red" | "yellow";
  x: number;
  y: number;
  size: number;
  delay: number;
}

const FLOWERS: FlowerData[] = [
  // ── Blue-white Carnations (dominant center) ──
  { id: 1, type: "carnation", x: 105, y: 15, size: 108, delay: 4.5 },
  { id: 2, type: "carnation", x: 185, y: -5, size: 120, delay: 5.0 },
  { id: 3, type: "carnation", x: 265, y: 10, size: 102, delay: 4.7 },

  // ── Orange Strawflowers ──
  { id: 4, type: "strawflower", variant: "orange", x: 30, y: 50, size: 88, delay: 5.2 },
  { id: 5, type: "strawflower", variant: "orange", x: 185, y: 135, size: 92, delay: 5.6 },

  // ── Red/Crimson Small Flowers ──
  { id: 6, type: "strawflower", variant: "red", x: 85, y: 115, size: 48, delay: 5.9 },
  { id: 7, type: "strawflower", variant: "red", x: 140, y: 160, size: 42, delay: 6.2 },
  { id: 8, type: "strawflower", variant: "red", x: 280, y: 150, size: 38, delay: 6.4 },

  // ── Pink Protea Buds ──
  { id: 9, type: "pinkbud", x: 320, y: 40, size: 68, delay: 5.3 },
  { id: 10, type: "pinkbud", x: 310, y: 115, size: 52, delay: 5.8 },

  // ── Yellow Accent ──
  { id: 11, type: "strawflower", variant: "yellow", x: 15, y: -5, size: 48, delay: 5.4 },
];

/* ═══════════════════════════════════════════════
   Leaf Data
   ═══════════════════════════════════════════════ */

const LEAVES = [
  { cx: 65, cy: 195, rx: 8, ry: 24, angle: -35, delay: 5.5 },
  { cx: 345, cy: 185, rx: 7, ry: 22, angle: 30, delay: 5.7 },
  { cx: 140, cy: 220, rx: 6, ry: 20, angle: -15, delay: 5.9 },
  { cx: 275, cy: 215, rx: 7, ry: 21, angle: 40, delay: 6.1 },
  { cx: 95, cy: 175, rx: 6, ry: 18, angle: -50, delay: 6.0 },
  { cx: 310, cy: 175, rx: 6, ry: 19, angle: 50, delay: 6.3 },
];

/* ═══════════════════════════════════════════════
   Sparkle positions
   ═══════════════════════════════════════════════ */

const SPARKLES = [
  { x: 160, y: 30, delay: 7 },
  { x: 270, y: 50, delay: 8.5 },
  { x: 100, y: 70, delay: 9 },
  { x: 330, y: 80, delay: 7.8 },
  { x: 210, y: 120, delay: 10 },
  { x: 50, y: 40, delay: 8 },
];

/* ═══════════════════════════════════════════════
   Main Page
   ═══════════════════════════════════════════════ */

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [entered, setEntered] = useState(false);
  const [visitCount, setVisitCount] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleEnter = useCallback(() => {
    setEntered(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {});
    }
    // Increment and fetch visit count
    fetch("/api/count")
      .then((res) => res.json())
      .then((data) => setVisitCount(data.count))
      .catch(() => {});
  }, []);

  const headline = "Happy Hearts Day";
  const name = "Kyla";

  /* Deterministic heart positions (only render after mount to avoid hydration mismatch) */
  const hearts = useMemo(() => {
    if (!mounted) return [];
    const positions = [4, 12, 22, 33, 44, 55, 63, 72, 80, 91, 8, 28, 50, 68, 85];
    return positions.map((left, i) => ({
      left: `${left}%`,
      bottom: "-30px",
      animationDelay: `${i * 1.2}s`,
      animationDuration: `${10 + (i % 5) * 3}s`,
      fontSize: `${14 + (i % 4) * 6}px`,
      "--heart-opacity": `${0.06 + (i % 3) * 0.05}`,
    }));
  }, [mounted]);

  const BOUQUET_W = 420;
  const BOUQUET_H = 460;
  const VASE_TOP_Y = 280;

  /* Dynamic bouquet scale based on viewport */
  const [bouquetScale, setBouquetScale] = useState(1);
  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scaleByWidth = Math.min(1, (vw - 32) / BOUQUET_W);
      const scaleByHeight = Math.min(1, (vh * 0.55) / BOUQUET_H);
      setBouquetScale(Math.min(scaleByWidth, scaleByHeight));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <main
      className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center px-4 pt-4 pb-2"
      style={{
        background: `
          radial-gradient(ellipse at 50% 65%, rgba(60, 20, 40, 0.35) 0%, transparent 50%),
          radial-gradient(ellipse at 50% 40%, #1a0a1e 0%, #0d0510 40%, #050208 100%)
        `,
      }}
    >
      {/* ─── Background Music ─── */}
      <audio ref={audioRef} src="/music.mp3" loop preload="auto" />

      {/* ─── Intro Overlay ─── */}
      {!entered && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer"
          style={{
            background: "radial-gradient(ellipse at 50% 50%, #1a0a1e 0%, #050208 100%)",
          }}
          onClick={handleEnter}
        >
          <div className="text-center intro-pulse">
            <p
              className="text-lg sm:text-xl tracking-[0.3em] text-[#c4a080] uppercase"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Tap to Open
            </p>
          </div>
        </div>
      )}

      {/* ─── Floating Hearts ─── */}
      {hearts.map((style, i) => (
        <div
          key={i}
          className="floating-heart"
          style={style as React.CSSProperties}
        >
          ♥
        </div>
      ))}

      {/* ─── Headline ─── */}
      <div className="relative z-10 text-center mb-2 sm:mb-4 md:mb-8">
        <h1 style={{ perspective: "800px" }}>
          {/* "Happy Hearts Day" */}
          <span
            className="block text-glow"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            <span className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-semibold tracking-wide text-[#f0d4a8]">
              {headline.split("").map((ch, i) => (
                <span
                  key={i}
                  className="headline-letter"
                  style={{ animationDelay: `${0.8 + i * 0.07}s` }}
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </span>
          </span>

          {/* "Kyla" — large script */}
          <span
            className="block name-glow mt-0 sm:mt-1 md:mt-3 text-5xl sm:text-6xl md:text-8xl lg:text-9xl text-[#f0d4a8]"
            style={{ fontFamily: "var(--font-great-vibes), cursive" }}
          >
            {name.split("").map((ch, i) => (
              <span
                key={i}
                className="headline-letter"
                style={{ animationDelay: `${2.2 + i * 0.14}s` }}
              >
                {ch}
              </span>
            ))}
          </span>
        </h1>

      </div>

      {/* ─── Bouquet ─── */}
      <div
        className="relative z-10 flex justify-center"
        style={{
          width: BOUQUET_W * bouquetScale,
          height: BOUQUET_H * bouquetScale,
        }}
      >
        <div
          className="bouquet-sway absolute"
          style={{
            width: BOUQUET_W,
            height: BOUQUET_H,
            transform: `scale(${bouquetScale})`,
            transformOrigin: "top center",
          }}
        >

        {/* Soft glow behind the bouquet */}
        <div
          className="absolute rounded-full"
          style={{
            left: "50%",
            top: "35%",
            width: 320,
            height: 320,
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(200,180,140,0.06) 0%, transparent 70%)",
          }}
        />

        {/* ─── Stems SVG ─── */}
        <svg
          className="absolute top-0 left-0"
          width={BOUQUET_W}
          height={BOUQUET_H}
          viewBox={`0 0 ${BOUQUET_W} ${BOUQUET_H}`}
        >
          {/* Stems: draw from vase top UP to each flower center */}
          {FLOWERS.map((f) => {
            const fCenterX = f.x + f.size / 2;
            const fCenterY = f.y + f.size / 2 + 15;
            const vaseX = BOUQUET_W / 2 + (fCenterX - BOUQUET_W / 2) * 0.15;
            return (
              <line
                key={`stem-${f.id}`}
                className="stem-line"
                x1={vaseX}
                y1={VASE_TOP_Y}
                x2={fCenterX}
                y2={fCenterY}
                stroke="#3a6b3a"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ animationDelay: `${f.delay - 0.8}s` }}
              />
            );
          })}

          {/* Leaves */}
          {LEAVES.map((leaf, i) => (
            <ellipse
              key={`leaf-${i}`}
              className="leaf-appear"
              cx={leaf.cx}
              cy={leaf.cy}
              rx={leaf.rx}
              ry={leaf.ry}
              fill="#3d7a3d"
              transform={`rotate(${leaf.angle} ${leaf.cx} ${leaf.cy})`}
              style={{ animationDelay: `${leaf.delay}s` }}
            />
          ))}
        </svg>

        {/* ─── Flowers ─── */}
        {FLOWERS.map((f) => (
          <div
            key={`flower-${f.id}`}
            className="flower-bloom absolute"
            style={{
              left: f.x,
              top: f.y,
              animationDelay: `${f.delay}s`,
            }}
          >
            {f.type === "carnation" && <BlueCarnation size={f.size} />}
            {f.type === "strawflower" && (
              <OrangeStrawflower size={f.size} variant={f.variant || "orange"} />
            )}
            {f.type === "pinkbud" && <PinkBud size={f.size} />}
          </div>
        ))}

        {/* ─── Sparkles ─── */}
        {SPARKLES.map((s, i) => (
          <div
            key={`sparkle-${i}`}
            className="sparkle"
            style={{
              left: s.x,
              top: s.y,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}

        {/* ─── Glass Vase ─── */}
        <div
          className="vase-appear absolute"
          style={{
            left: "50%",
            top: VASE_TOP_Y - 12,
            transform: "translateX(-50%)",
            animationDelay: "3.5s",
          }}
        >
          <GlassVase />
        </div>
        </div>
      </div>

      {/* ─── Visitor Counter ─── */}
      {entered && visitCount !== null && (
        <span
          className="fixed bottom-4 left-4 z-10 text-sm subtitle-reveal"
          style={{
            animationDelay: "3s",
            color: "rgba(255, 255, 255, 0.85)",
            fontFamily: "var(--font-playfair), serif",
            letterSpacing: "0.05em",
          }}
        >
          visits: {visitCount}
        </span>
      )}
    </main>
  );
}
