import { motion, useReducedMotion } from "motion/react";

/* Three small looping illustrations that show each service instead of
   describing it. Drawn in SVG, so they stay sharp and weigh almost nothing. */

const INK = "#0b0b0b";
const GREEN = "#12a150";
const BLUE = "#4da3ff";
const PINK = "#ff8fbf";
const LINE = "#d9dde3";

const EASE = [0.65, 0, 0.2, 1] as const;

function Stage({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden light-drift">
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label={label}
        className="absolute inset-0 h-full w-full"
      >
        {children}
      </svg>
    </div>
  );
}

function useLoop(seconds: number) {
  const still = useReducedMotion();
  return (delay = 0) =>
    still
      ? { duration: 0 }
      : { duration: seconds, delay, repeat: Infinity, ease: EASE, times: [0, 0.18, 0.82, 1] };
}

/** Wireframe blocks fill in and become a finished product screen. */
export function InterfaceVisual() {
  const loop = useLoop(6);
  const fill = (to: string) => [LINE, to, to, LINE];
  const bars = [34, 52, 42, 70, 58, 84];
  return (
    <Stage label="A wireframe turning into a finished dashboard and mobile app">
      <rect x="38" y="52" width="268" height="190" rx="16" fill="#fff" />
      <rect x="38" y="52" width="58" height="190" rx="16" fill="#f4f5f7" />
      {[0, 1, 2, 3].map((i) => (
        <motion.rect
          key={i}
          x="52"
          y={78 + i * 24}
          width="30"
          height="9"
          rx="4.5"
          animate={{ fill: fill(i === 0 ? GREEN : "#b9c0ca") }}
          transition={loop(i * 0.08)}
        />
      ))}
      {[BLUE, PINK, GREEN].map((c, i) => (
        <motion.rect
          key={c}
          x={112 + i * 60}
          y="72"
          width="52"
          height="36"
          rx="9"
          initial={{ fill: LINE, y: 0 }}
          animate={{ fill: fill(c), y: [6, 0, 0, 6] }}
          transition={loop(0.2 + i * 0.1)}
        />
      ))}
      {bars.map((h, i) => (
        <motion.rect
          key={i}
          x={116 + i * 28}
          width="16"
          y={224 - h}
          height={h}
          rx="5"
          initial={{ scaleY: 0.15, fill: LINE }}
          animate={{
            scaleY: [0.15, 1, 1, 0.15],
            fill: fill(i === 5 ? GREEN : "#cfe6ff"),
          }}
          style={{ originY: 1 }}
          transition={loop(0.45 + i * 0.06)}
        />
      ))}
      <motion.g
        animate={{ y: [26, 0, 0, 26] }}
        transition={loop(0.35)}
        style={{ filter: "drop-shadow(0 14px 22px rgba(11,11,11,.18))" }}
      >
        <rect x="274" y="82" width="90" height="180" rx="18" fill={INK} />
        <rect x="279" y="87" width="80" height="170" rx="14" fill="#fff" />
        <rect x="306" y="92" width="26" height="7" rx="3.5" fill={INK} />
        <motion.rect
          x="288"
          y="110"
          width="62"
          height="46"
          rx="10"
          animate={{ fill: fill(GREEN) }}
          transition={loop(0.6)}
        />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <motion.circle
              cx="296"
              cy={174 + i * 24}
              r="7"
              animate={{ fill: fill([BLUE, PINK, GREEN][i]) }}
              transition={loop(0.75 + i * 0.08)}
            />
            <rect x="309" y={169 + i * 24} width="40" height="4" rx="2" fill="#c7ccd4" />
            <rect x="309" y={177 + i * 24} width="26" height="4" rx="2" fill="#e2e5ea" />
          </g>
        ))}
      </motion.g>
    </Stage>
  );
}

/** A letterform drawn with the pen tool, with live handles and swatches. */
export function GraphicVisual() {
  const loop = useLoop(7);
  const curve = "M70 214 C 96 92, 158 72, 186 150 S 262 236, 306 96";
  return (
    <Stage label="A pen tool drawing a letterform with colour swatches">
      {Array.from({ length: 9 }, (_, i) => (
        <line key={`v${i}`} x1={40 + i * 40} x2={40 + i * 40} y1="0" y2="300" stroke="#0b0b0b0d" />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <line key={`h${i}`} y1={30 + i * 40} y2={30 + i * 40} x1="0" x2="400" stroke="#0b0b0b0d" />
      ))}
      <motion.text
        x="200"
        y="214"
        textAnchor="middle"
        fontSize="188"
        fontWeight="700"
        letterSpacing="-10"
        stroke={INK}
        strokeWidth="1.4"
        style={{ fontFamily: "var(--font-display, inherit)" }}
        animate={{ fill: ["rgba(11,11,11,0)", INK, INK, "rgba(11,11,11,0)"] }}
        transition={loop(0.6)}
      >
        Aa
      </motion.text>
      <motion.path
        d={curve}
        fill="none"
        stroke={GREEN}
        strokeWidth="5"
        strokeLinecap="round"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={loop()}
      />
      {(
        [
          [70, 214, 96, 122],
          [186, 150, 222, 214],
          [306, 96, 276, 168],
        ] as const
      ).map(([x, y, hx, hy], i) => (
        <motion.g
          key={x}
          animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1, 1, 0.4] }}
          transition={loop(0.15 + i * 0.25)}
          style={{ transformOrigin: `${x}px ${y}px` }}
        >
          <line x1={x} y1={y} x2={hx} y2={hy} stroke={BLUE} strokeWidth="1.6" />
          <circle cx={hx} cy={hy} r="5" fill="#fff" stroke={BLUE} strokeWidth="2" />
          <rect
            x={x - 6}
            y={y - 6}
            width="12"
            height="12"
            rx="2"
            fill="#fff"
            stroke={BLUE}
            strokeWidth="2"
          />
        </motion.g>
      ))}
      {[INK, GREEN, BLUE, PINK].map((c, i) => (
        <motion.circle
          key={c}
          cx={146 + i * 36}
          cy="262"
          r="13"
          fill={c}
          stroke="#fff"
          strokeWidth="3"
          initial={{ y: 56 }}
          animate={{ y: [56, 0, 0, 56] }}
          transition={loop(0.4 + i * 0.09)}
        />
      ))}
    </Stage>
  );
}

/** An editing timeline: keyframes, clips, a waveform and a moving playhead. */
export function MotionVisual() {
  const still = useReducedMotion();
  const spin = (duration: number) =>
    still ? { duration: 0 } : { duration, repeat: Infinity, ease: "linear" as const };
  const clips = [
    { x: 40, w: 96, y: 196, c: GREEN },
    { x: 142, w: 128, y: 196, c: BLUE },
    { x: 276, w: 84, y: 196, c: PINK },
    { x: 78, w: 118, y: 222, c: "#cfd4db" },
    { x: 202, w: 96, y: 222, c: INK },
  ];
  return (
    <Stage label="A video timeline with keyframes, clips and a playhead">
      <rect x="92" y="26" width="216" height="130" rx="16" fill="#fff" />
      <motion.path
        d="M118 128 C 150 128, 158 56, 200 56 S 250 128, 282 128"
        fill="none"
        stroke="#0b0b0b2e"
        strokeWidth="2"
        strokeDasharray="4 6"
        animate={still ? undefined : { strokeDashoffset: [0, -40] }}
        transition={spin(2)}
      />
      {[
        [118, 128],
        [200, 56],
        [282, 128],
      ].map(([x, y]) => (
        <rect
          key={x}
          x={x - 5}
          y={y - 5}
          width="10"
          height="10"
          rx="2"
          fill="#fff"
          stroke={INK}
          strokeWidth="2"
          transform={`rotate(45 ${x} ${y})`}
        />
      ))}
      <motion.g
        animate={
          still
            ? { x: 200, y: 56 }
            : { x: [118, 158, 200, 242, 282, 118], y: [128, 86, 56, 86, 128, 128] }
        }
        transition={still ? { duration: 0 } : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle r="18" fill={GREEN} />
        <path d="M-5 -8 L9 0 L-5 8 Z" fill="#fff" />
      </motion.g>

      <rect x="28" y="176" width="344" height="102" rx="16" fill="#fff" />
      {clips.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width={c.w} height="18" rx="6" fill={c.c} />
      ))}
      {Array.from({ length: 53 }, (_, i) => {
        const h = 4 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 14;
        return (
          <rect
            key={i}
            x={42 + i * 6}
            y={258 - h / 2}
            width="3"
            height={h}
            rx="1.5"
            fill="#aeb6c1"
          />
        );
      })}
      <motion.g animate={still ? { x: 170 } : { x: [40, 356] }} transition={spin(4)}>
        <line y1="184" y2="272" stroke="#ff3b30" strokeWidth="2.4" />
        <path d="M-7 182 h14 v7 l-7 7 l-7 -7 Z" fill="#ff3b30" />
      </motion.g>
    </Stage>
  );
}
