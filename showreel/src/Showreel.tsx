import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  interpolateColors,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";
import type { CSSProperties, ReactNode } from "react";
import { LETTER_I, LETTERS } from "./letters";

/**
 * Hero film — 30 seconds, 128 BPM, 64 beats.
 *
 *  0  PORTFOLIO fills in, the portrait builds itself out of blocks
 *  6  who he is and what he does
 * 16  UI/UX: seven screens, then one of them taken apart in 3D
 * 24  graphic design: posters slam onto a pile, then become a wall
 * 36  reels and teasers, playing
 * 48  MOTION: a film seen through the letters, then every motion piece at once
 * 56  let's make it
 *
 * Every time in this file is in beats and soundtrack.py uses the same numbers.
 * The last frame matches the first one, so the loop is seamless.
 */

export type ShowreelProps = {
  portrait: string;
  glow: string;
  phones: string[];
  /** 36 posters: the first 12 land on the pile, all of them form the wall. */
  posters: string[];
  /** Eight posters that open behind the portrait. */
  fan: string[];
  /** Seven 9:16 films. */
  reels: string[];
  /** One 16:9 film. */
  film: string;
  /** Seven 4:5 motion posters. */
  motion: string[];
};

export const SHOWREEL_FPS = 60;
const BEAT = 60 / 128;
const BEATS = 64;
export const SHOWREEL_DURATION = Math.round(BEATS * BEAT * SHOWREEL_FPS);
/** Draft renders raise this to sample every nth frame. */
const STEP = 1;

const W = 1920;
const H = 1080;
const INK = "#0b0b0b";
const GREEN = "#12a150";
const PALE = "#f1f3f6";
const FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter Variable", "Inter", "Segoe UI", system-ui, sans-serif';

const out = Easing.bezier(0.16, 1, 0.3, 1);
const inOut = Easing.bezier(0.76, 0, 0.18, 1);
const soft = Easing.bezier(0.45, 0, 0.2, 1);
const into = Easing.bezier(0.6, 0, 0.9, 0.35);

const useBeat = () => (useCurrentFrame() * STEP) / SHOWREEL_FPS / BEAT;

/** 0→1 between two beats. */
const ramp = (t: number, from: number, to: number, easing: (n: number) => number = out) =>
  interpolate(t, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const pop = (t: number, at: number, damping = 14, stiffness = 170) =>
  spring({
    frame: (t - at) * BEAT * 60,
    fps: 60,
    config: { damping, mass: 0.7, stiffness },
  });
/** Quick decay after a hit: 1 at the hit, 0 soon after. */
const hit = (t: number, at: number, speed = 3) => (t < at ? 0 : Math.exp(-(t - at) * speed));
/** Stable pseudo-random number, -1..1. */
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};

const cover: CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

/* ------------------------------------------------------------------ */
/* Backdrop                                                            */
/* ------------------------------------------------------------------ */

const glowFill = (rgb: string, a: number) =>
  `radial-gradient(closest-side, rgba(${rgb},${a}), rgba(${rgb},${a * 0.74}) 25%, rgba(${rgb},${a * 0.36}) 50%, rgba(${rgb},${a * 0.1}) 75%, rgba(${rgb},0))`;

function Backdrop() {
  const t = useBeat();
  const a = (t / BEATS) * Math.PI * 4;
  const blob = (rgb: string, alpha: number, x: number, y: number, size = 1700) => (
    <div
      style={{
        position: "absolute",
        width: size,
        height: size * 0.88,
        left: x - size / 2,
        top: y - size * 0.44,
        background: glowFill(rgb, alpha),
      }}
    />
  );
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg,#f6f7f9,#eceef1 50%,#f7f8fa)" }}>
      {blob("77,163,255", 0.42, 1560 + Math.cos(a) * 240, 120 + Math.sin(a) * 160)}
      {blob("255,184,212", 0.55, 300 + Math.sin(a) * 240, 960 + Math.cos(a) * 140)}
      {blob("18,161,80", 0.13 + 0.12 * hit(t % 4, 0, 1.4), 960, 560, 1500)}
      <div
        style={{
          position: "absolute",
          inset: -60,
          opacity: 0.5,
          backgroundImage: "radial-gradient(circle, rgba(11,11,11,0.24) 2px, transparent 2.6px)",
          backgroundSize: "60px 60px",
          translate: `${Math.cos(a) * 30}px ${Math.sin(a) * 30}px`,
        }}
      />
    </AbsoluteFill>
  );
}

/** Expanding ring on the big hits. */
function Shock({ at, x = W / 2, y = H / 2 }: { at: number; x?: number; y?: number }) {
  const t = useBeat();
  if (t < at || t > at + 2) return null;
  const p = ramp(t, at, at + 2);
  const size = mix(120, 2300, p);
  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        border: `${mix(46, 0, p)}px solid ${GREEN}`,
        opacity: 1 - p,
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Type                                                                */
/* ------------------------------------------------------------------ */

/** Letters snap up out of a mask, then leave together. */
function Rise({
  text,
  at,
  exit = 999,
  size,
  color = INK,
  step = 0.07,
  weight = 750,
}: {
  text: string;
  at: number;
  exit?: number;
  size: number;
  color?: string;
  step?: number;
  weight?: number;
}) {
  const t = useBeat();
  if (t < at - 0.05 || t > exit + 1) return null;
  return (
    <div
      style={{
        overflow: "hidden",
        padding: "0.05em 0.07em 0.2em",
        margin: "-0.05em -0.07em -0.2em",
        fontFamily: FONT,
        fontSize: size,
        fontWeight: weight,
        letterSpacing: "-0.05em",
        lineHeight: 1,
        whiteSpace: "pre",
        color,
      }}
    >
      {text.split("").map((ch, i) => {
        const inn = ramp(t, at + i * step, at + i * step + 1.3);
        const leave = ramp(t, exit + i * 0.02, exit + 0.7 + i * 0.02, into);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              translate: `0 ${(1 - inn) * 120 - leave * 130}%`,
              rotate: `${(1 - inn) * 10}deg`,
              transformOrigin: "0 100%",
            }}
          >
            {ch === " " ? "\u00a0" : ch}
          </span>
        );
      })}
    </div>
  );
}

const Place = ({
  x,
  y,
  children,
  z,
}: {
  x: number;
  y: number;
  z?: number;
  children: ReactNode;
}) => <div style={{ position: "absolute", left: x, top: y, zIndex: z }}>{children}</div>;

/** A line revealed by a marker stroke, as if someone highlighted it. */
function Marked({
  text,
  at,
  exit,
  size,
}: {
  text: string;
  at: number;
  exit: number;
  size: number;
}) {
  const t = useBeat();
  if (t < at || t > exit + 1) return null;
  const bar = ramp(t, at, at + 0.7, inOut);
  const leave = ramp(t, exit, exit + 0.6, into);
  return (
    <div
      style={{
        position: "relative",
        width: "fit-content",
        padding: "0.12em 0.34em 0.18em",
        fontFamily: FONT,
        fontSize: size,
        fontWeight: 700,
        letterSpacing: "-0.04em",
        lineHeight: 1.05,
        whiteSpace: "nowrap",
        color: "#fff",
        clipPath: `inset(0 ${(1 - bar) * 100}% 0 ${leave * 100}% round 18px)`,
        background: GREEN,
      }}
    >
      <span style={{ display: "inline-block", translate: `${(1 - bar) * -60}px 0` }}>{text}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 0–6  PORTFOLIO                                                      */
/* ------------------------------------------------------------------ */

const WORD = "PORTFOLIO";
const wordStyle: CSSProperties = {
  fontFamily: FONT,
  fontSize: 334,
  fontWeight: 800,
  letterSpacing: "-0.045em",
  lineHeight: 1,
  whiteSpace: "pre",
  // Stroke first, fill on top: gives a clean outer outline.
  paintOrder: "stroke fill",
  WebkitTextStroke: `7px ${INK}`,
};

function Word() {
  const time = useBeat();
  // The outline draws itself in the last beats, so the film opens on it.
  const intro = time > 32;
  const t = intro ? time - BEATS : time;
  if (intro ? t < -2.2 : t > 8.2) return null;

  const row = (dir: 1 | -1, y: number) => {
    const p = ramp(t, 2 + (dir > 0 ? 0 : 0.12), 3.6);
    if (t < 2 || p === 0) return null;
    const leave = ramp(t, 6.1, 7.2, into);
    return (
      <div
        style={{
          ...wordStyle,
          position: "absolute",
          top: y,
          left: W / 2,
          color: PALE,
          opacity: 0.85,
          translate: `calc(-50% + ${dir * ((1 - p) * 2100 - 90 - t * 34 + leave * -2600)}px) 0`,
        }}
      >
        {`${WORD} ${WORD} ${WORD}`}
      </div>
    );
  };

  const leave = ramp(t, 6.1, 7.1, into);
  return (
    <AbsoluteFill>
      {row(1, 40)}
      {row(-1, 706)}
      <div
        style={{
          ...wordStyle,
          position: "absolute",
          top: 373,
          left: 0,
          width: W,
          textAlign: "center",
          scale: `${1 + 0.05 * hit(t, 2, 2.4) + leave * 0.5}`,
          opacity: 1 - leave,
        }}
      >
        {WORD.split("").map((ch, i) => {
          const draw = intro ? ramp(t, -2 + i * 0.12, -0.9 + i * 0.12) : 1;
          const at = 0.12 + i * 0.17;
          const full = ramp(t, at, at + 0.34, soft);
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                color: interpolateColors(full, [0, 0.5, 1], [PALE, GREEN, INK]),
                WebkitTextStrokeColor: interpolateColors(full, [0, 0.5, 1], [INK, GREEN, INK]),
                transformOrigin: "50% 86%",
                scale: `1 ${1 + 0.2 * Math.sin(full * Math.PI)}`,
                translate: `0 ${(1 - draw) * 130}%`,
                clipPath: draw < 1 ? `inset(-10% -10% ${(1 - draw) * 130}% -10%)` : undefined,
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------------ */
/* 3–16  Portrait                                                      */
/* ------------------------------------------------------------------ */

/** From here on the green wipe has covered the whole first act. */
const WIPED = 16.4;
const FACE = { w: 906, h: 1178, x: (W - 906) / 2, y: 62 };
const CELL = 906 / 14;
const COLS = 14;
const ROWS = 16;
const PAD = 90 * 1.15;
const faceFade = "linear-gradient(#000 78%, transparent 90%)";

function Portrait({ src, glow }: { src: string; glow: string }) {
  const t = useBeat();
  if (t < 2.7 || t > WIPED) return null;
  const solid = t > 5.6;
  const lit = pop(t, 6, 12, 200);
  const breathe = 1 + 0.012 * Math.sin(t * 0.8);
  // Leaves by shrinking into the green circle that opens the next scene.
  const away = ramp(t, 14.2, 15.6, inOut);
  return (
    <div
      style={{
        position: "absolute",
        left: FACE.x,
        top: FACE.y,
        width: FACE.w,
        height: FACE.h,
        transformOrigin: "50% 42%",
        scale: `${(1 + 0.05 * hit(t, 6, 2)) * breathe}`,
        translate: `0 ${away * 60}px`,
      }}
    >
      {solid && (
        <Img
          src={glow}
          style={{
            position: "absolute",
            left: -PAD,
            top: -PAD,
            width: FACE.w + PAD * 2,
            height: FACE.h + PAD,
            opacity: lit * (0.82 + 0.18 * Math.cos(t * Math.PI * 2)),
            scale: `${mix(0.94, 1, lit)}`,
            maskImage: faceFade,
          }}
        />
      )}
      {solid ? (
        <Img src={src} style={{ ...cover, maskImage: faceFade }} />
      ) : (
        Array.from({ length: COLS * ROWS }, (_, i) => {
          const c = i % COLS;
          const r = Math.floor(i / COLS);
          const at = 2.8 + (Math.abs(c - 6.5) * 0.05 + (ROWS - r) * 0.045) + (rnd(i) + 1) * 0.42;
          const p = ramp(t, at, at + 1.25, inOut);
          if (p === 0) return null;
          const fade = 1 - ramp(r, 11.6, 14.6, (n) => n);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: c * CELL,
                top: r * CELL,
                width: CELL + 0.6,
                height: CELL + 0.6,
                backgroundImage: `url(${src})`,
                backgroundSize: `${FACE.w}px ${FACE.h}px`,
                backgroundPosition: `${-c * CELL}px ${-r * CELL}px`,
                opacity: Math.min(1, p * 3) * fade,
                translate: `${(1 - p) * rnd(i + 9) * 1100}px ${(1 - p) * rnd(i + 77) * 760}px`,
                scale: `${mix(2.1, 1, p)}`,
                rotate: `${(1 - p) * rnd(i + 5) * 200}deg`,
              }}
            />
          );
        })
      )}
    </div>
  );
}

/** Posters opening behind the portrait like a hand of cards. */
function Fan({ items }: { items: string[] }) {
  const t = useBeat();
  if (t < 11.4 || t > WIPED) return null;
  return (
    <AbsoluteFill style={{ isolation: "isolate" }}>
      {items.map((src, i) => {
        const side = i % 2 ? 1 : -1;
        const depth = Math.floor(i / 2);
        const p = pop(t, 12 + depth * 0.12, 13, 120);
        const swing = Math.sin(t * 0.9 + depth) * 1.6;
        const angle = side * mix(4, 24 + depth * 17, p) + side * swing;
        return (
          <div
            key={src}
            style={{
              position: "absolute",
              left: W / 2 - 190,
              top: 250,
              width: 380,
              height: 475,
              borderRadius: 26,
              overflow: "hidden",
              boxShadow: "0 40px 70px -34px rgba(11,11,11,0.5)",
              transformOrigin: "50% 190%",
              zIndex: 10 - depth,
              opacity: Math.min(1, p * 4),
              transform: `rotate(${angle}deg) translateY(${mix(300, -70 + depth * 46, p)}px) scale(${mix(0.5, 1, p)})`,
            }}
          >
            <Img src={src} style={cover} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

function Intro() {
  const t = useBeat();
  if (t < 6 || t > 13) return null;
  const chip = (text: string, at: number, x: number, y: number) => {
    const s = pop(t, at);
    const leave = ramp(t, 11.2, 11.8, into);
    if (t < at) return null;
    return (
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "16px 30px 18px 24px",
          borderRadius: 99,
          background: "#fff",
          boxShadow: "0 22px 44px -22px rgba(11,11,11,0.4)",
          fontFamily: FONT,
          fontSize: 36,
          fontWeight: 600,
          letterSpacing: "-0.02em",
          whiteSpace: "nowrap",
          color: INK,
          scale: `${s * (1 - leave)}`,
        }}
      >
        <span style={{ width: 16, height: 16, borderRadius: 99, background: GREEN }} />
        {text}
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Place x={92} y={330}>
        <Rise text="Arbaaz" at={6.5} exit={11.1} size={172} />
        <Rise text="Khan" at={7} exit={11.2} size={172} color={GREEN} />
      </Place>
      {chip("4+ years", 7.5, 100, 720)}
      {chip("Gurugram, India", 7.75, 100, 806)}
      <Place x={1372} y={372}>
        <Marked text="UI/UX Design" at={8} exit={11.1} size={64} />
      </Place>
      <Place x={1372} y={480}>
        <Marked text="Graphic Design" at={9} exit={11.2} size={64} />
      </Place>
      <Place x={1372} y={588}>
        <Marked text="AI & Motion" at={10} exit={11.3} size={64} />
      </Place>
    </AbsoluteFill>
  );
}

/** Green circle opens from the portrait, the next scene opens inside it. */
function CircleWipe({ children }: { children: ReactNode }) {
  const t = useBeat();
  if (t < 14.6) return null;
  const green = ramp(t, 14.6, 15.8, inOut) * 1240;
  const scene = ramp(t, 15.2, 16.3, inOut) * 1240;
  const open = t > WIPED;
  return (
    <>
      {!open && (
        <AbsoluteFill
          style={{ background: GREEN, clipPath: `circle(${green}px at ${W / 2}px 470px)` }}
        />
      )}
      <AbsoluteFill
        style={{
          isolation: "isolate",
          clipPath: open ? undefined : `circle(${scene}px at ${W / 2}px 470px)`,
        }}
      >
        {!open && <Backdrop />}
        {children}
      </AbsoluteFill>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 16–24  UI/UX                                                        */
/* ------------------------------------------------------------------ */

const PHONE = { w: 330, h: 654 };
/** Blocks of the dashboard screen that lift off, as fractions of its height. */
const LAYERS = [
  { top: 0.095, bottom: 0.158, z: 90 },
  { top: 0.166, bottom: 0.292, z: 230 },
  { top: 0.304, bottom: 0.622, z: 150 },
  { top: 0.632, bottom: 0.846, z: 80 },
  { top: 0.852, bottom: 0.915, z: 190 },
];

function Interfaces({ phones }: { phones: string[] }) {
  const t = useBeat();
  if (t < 15.2 || t > 24.9) return null;
  const leave = ramp(t, 23.4, 24.4, into);
  const apart = ramp(t, 19.6, 20.7, inOut);
  const lift = pop(t, 20.5, 12, 90) * (1 - ramp(t, 22.7, 23.5, inOut));
  return (
    <AbsoluteFill style={{ perspective: 1700 }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          width: W,
          top: 60,
          display: "grid",
          placeItems: "center",
        }}
      >
        <Rise text="UI/UX" at={15.35} exit={19.5} size={560} step={0.07} weight={800} />
      </div>
      <div style={{ position: "absolute", left: 120, top: 330 }}>
        <Rise text="UI/UX" at={20.2} exit={23.2} size={190} />
        <Rise text="Design" at={20.5} exit={23.3} size={190} color={GREEN} />
      </div>
      <div style={{ position: "absolute", left: 122, top: 752, display: "flex", gap: 16 }}>
        {["Web", "Mobile", "SaaS / CRM"].map((label, i) => {
          const s = pop(t, 21 + i * 0.5) * (1 - ramp(t, 23.2, 23.7, into));
          return (
            <span
              key={label}
              style={{
                padding: "14px 30px 17px",
                borderRadius: 99,
                background: "#fff",
                boxShadow: "0 20px 40px -20px rgba(11,11,11,0.35)",
                fontFamily: FONT,
                fontSize: 36,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: INK,
                scale: `${t < 21 + i * 0.5 ? 0 : s}`,
              }}
            >
              {label}
            </span>
          );
        })}
      </div>
      {phones.map((src, i) => {
        const o = i - 3;
        const lead = o === 0;
        const p = pop(t, 16.1 + Math.abs(o) * 0.22, 14, 95);
        // The row sways while the beat runs, then parts for the lead screen.
        const sway = Math.sin((t - 17) * 0.75) * 7;
        const x = o * 292 + (lead ? apart * 420 : Math.sign(o) * apart * 1500);
        const y = mix(1000, Math.abs(o) * -14, p) - (lead ? leave * 1300 : 0);
        const scale = lead ? mix(1.08, 1.3, apart) : 1;
        return (
          <div
            key={src}
            style={{
              position: "absolute",
              left: W / 2 - PHONE.w / 2,
              top: mix(360, 213, lead ? apart : 0),
              width: PHONE.w,
              height: PHONE.h,
              zIndex: 10 - Math.abs(o),
              transformStyle: "preserve-3d",
              transform: `translate3d(${x}px, ${y}px, ${-Math.abs(o) * 130}px) rotateX(${lead ? apart * lift * 50 : 0}deg) rotateY(${o * -13 * p + sway * (1 - apart)}deg) rotateZ(${lead ? lift * -32 : 0}deg) scale(${scale})`,
              filter:
                lead && apart > 0 ? undefined : "drop-shadow(0 40px 40px rgba(11,11,11,0.22))",
            }}
          >
            <Img
              src={src}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
            {lead &&
              lift > 0.01 &&
              LAYERS.map((l) => (
                <div
                  key={l.top}
                  style={{
                    position: "absolute",
                    left: "9.4%",
                    width: "84%",
                    top: `${l.top * 100}%`,
                    height: `${(l.bottom - l.top) * 100}%`,
                    overflow: "hidden",
                    borderRadius: 12,
                    background: "#fff",
                    transform: `translateZ(${l.z * lift}px)`,
                    boxShadow: `0 ${50 * lift}px ${60 * lift}px -18px rgba(11,11,11,${0.34 * lift})`,
                  }}
                >
                  <Img
                    src={src}
                    style={{
                      position: "absolute",
                      width: PHONE.w,
                      height: PHONE.h,
                      left: -PHONE.w * 0.094,
                      top: -l.top * PHONE.h,
                    }}
                  />
                </div>
              ))}
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------------ */
/* 24–36  Posters                                                      */
/* ------------------------------------------------------------------ */

const PILE = 12;
const landing = (i: number) => 23.7 + i * 0.48;

function Posters({ items }: { items: string[] }) {
  const t = useBeat();
  if (t < 23.6 || t > 37) return null;
  const burst = ramp(t, 30, 31.5, inOut);
  const spin = ramp(t, 30.6, 37.5, (n) => n) * 62;
  const whip = ramp(t, 35.2, 36.3, into);
  const shake = Array.from({ length: PILE }, (_, i) => hit(t, landing(i) + 0.32, 9)).reduce(
    (a, b) => Math.max(a, b),
    0,
  );
  return (
    <AbsoluteFill style={{ translate: `${-whip * 2300}px 0` }}>
      <Place x={120} y={330}>
        <Rise text="Graphic" at={23.8} exit={29.6} size={190} />
        <Rise text="Design" at={24.1} exit={29.7} size={190} color={GREEN} />
      </Place>
      <AbsoluteFill
        style={{
          perspective: 1400,
          translate: `0 ${shake * 12}px`,
          scale: `${1 + shake * 0.008}`,
        }}
      >
        <div style={{ ...cover, transformStyle: "preserve-3d" }}>
          {items.map((src, i) => {
            const piled = i < PILE;
            const at = landing(i);
            if (piled ? t < at : t < 30) return null;
            // On the pile.
            const p = piled ? ramp(t, at, at + 0.62, into) : 1;
            const settle = piled ? hit(t, at + 0.6, 6) : 0;
            const from = i % 4;
            const px = 430 + rnd(i * 3) * 46 + (1 - p) * [1500, 300, -300, 1400][from];
            const py = rnd(i * 5) * 26 + (1 - p) * [-500, -1200, 1200, 600][from];
            const pr = rnd(i * 7) * 11 + (1 - p) * rnd(i) * 120;
            const pz = 250 + i * 3 + settle * 30 + (1 - p) * 420;
            // On the wall: 12 columns by 3 rows on the inside of a cylinder.
            const col = Math.floor(i / 3);
            const row = i % 3;
            const theta = ((col - 2.2) * 15.6 - spin + 18) * (Math.PI / 180);
            const wx = Math.sin(theta) * 1700;
            const wz = 1700 * (1 - Math.cos(theta)) - 900;
            const wy = (row - 1) * 566 + (col % 2 ? 60 : -60) * Math.sin(t * 0.35);
            const late = piled ? burst : ramp(t, 30 + (i % 7) * 0.05, 31.6 + (i % 7) * 0.05, inOut);
            const x = mix(piled ? px : 430, wx, late);
            const y = mix(piled ? py : 0, wy, late);
            const z = mix(piled ? pz : 100, wz, late);
            if (Math.abs(theta) > 1.35 && late === 1) return null;
            return (
              <div
                key={src}
                style={{
                  position: "absolute",
                  left: W / 2 - 210,
                  top: H / 2 - 262,
                  width: 420,
                  height: 525,
                  borderRadius: 22,
                  overflow: "hidden",
                  backfaceVisibility: "hidden",
                  opacity: piled ? 1 : Math.min(1, late * 5),
                  boxShadow: "0 34px 60px -30px rgba(11,11,11,0.55)",
                  transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${late * -theta * (180 / Math.PI)}deg) rotateZ(${mix(piled ? pr : 0, 0, late) + Math.sin(late * Math.PI) * rnd(i + 3) * 40}deg)`,
                }}
              >
                <Img src={src} style={cover} />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------------ */
/* 36–48  Reels                                                        */
/* ------------------------------------------------------------------ */

const CLIP_FPS = 30;

/** A film that starts at a given beat, played from numbered frames in public/. */
function Clip({ src, start, frames }: { src: string; start: number; frames: number }) {
  const n = Math.floor((useBeat() - start) * BEAT * CLIP_FPS);
  const file = String(Math.max(0, Math.min(frames - 1, n))).padStart(4, "0");
  return <Img src={staticFile(`${src}/${file}.jpg`)} style={cover} />;
}

const REEL = { w: 372, h: 661 };
/** The row moves on at these beats: calm first, then on every beat. */
const STEPS = [38.6, 40.6, 42.6, 43.6, 44.6, 45.6];

function Reels({ items }: { items: ShowreelProps["reels"] }) {
  const t = useBeat();
  if (t < 35.3 || t > 48.9) return null;
  const index = STEPS.reduce((sum, at) => sum + ramp(t, at, at + 0.9, inOut), 0);
  const whip = ramp(t, 46.9, 48.1, into);
  return (
    <AbsoluteFill style={{ perspective: 1800, translate: `${-whip * 2400}px 0` }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          width: W,
          top: 44,
          display: "flex",
          justifyContent: "center",
          gap: 30,
        }}
      >
        <Rise text="Reels" at={36.2} exit={46.8} size={132} />
        <Rise text="& Teasers" at={36.6} exit={46.9} size={132} color={GREEN} />
      </div>
      {items.map((src, i) => {
        // The row wraps around, so both sides stay filled.
        const n = items.length;
        const o = ((((i - index + n / 2) % n) + n) % n) - n / 2;
        const near = Math.max(0, 1 - Math.abs(o));
        const at = 35.9 + (i > 3 ? i - 7 : i) * 0.12 + 0.36;
        const p = pop(t, at, 15, 110);
        const x = o * 404 + (1 - p) * 2700;
        const scale = mix(0.86, 1.18, near);
        if (t < at || Math.abs(o) > 3.1) return null;
        return (
          <div
            key={src}
            style={{
              position: "absolute",
              left: W / 2 - REEL.w / 2,
              top: 268,
              width: REEL.w,
              height: REEL.h,
              zIndex: Math.round(near * 10),
              borderRadius: 40,
              overflow: "hidden",
              background: PALE,
              boxShadow: `0 60px 90px -44px rgba(11,11,11,0.55), 0 0 0 ${near * 9}px #fff, 0 0 0 ${near * 14}px ${GREEN}`,
              transform: `translateX(${x}px) rotateY(${Math.max(-1.6, Math.min(1.6, o)) * -15}deg) scale(${scale})`,
            }}
          >
            <Clip src={src} start={35.3} frames={191} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------------ */
/* 48–56  Motion                                                       */
/* ------------------------------------------------------------------ */

/** Film in the middle, posters filling the rest of the screen edge to edge. */
const GAP = 24;
const SIDE = { w: 390, h: 488 };
const FILM = { left: 454, top: 40, width: 1012, height: 569 };
const SPOTS = [
  { left: 40, top: 40, ...SIDE },
  { left: 40, top: 40 + SIDE.h + GAP, ...SIDE },
  { left: W - 40 - SIDE.w, top: 40, ...SIDE },
  { left: W - 40 - SIDE.w, top: 40 + SIDE.h + GAP, ...SIDE },
  ...[0, 1, 2].map((i) => ({ left: 454 + i * (321 + GAP), top: 633, w: 322, h: 407 })),
];

function Motion({ film, items }: { film: ShowreelProps["film"]; items: ShowreelProps["motion"] }) {
  const t = useBeat();
  if (t < 47.4 || t > 57) return null;
  const enter = ramp(t, 47.6, 48.9);
  // Slow push, then straight through the letter I.
  const push = 1 + 0.08 * ramp(t, 48, 51, (n) => n);
  const through = ramp(t, 50.4, 51.9, Easing.bezier(0.7, 0, 0.75, 0.35));
  const zoom = push * Math.exp(through * 4.8);
  const grid = ramp(t, 52, 53.1, inOut);
  const implode = ramp(t, 55.2, 56.1, into);
  return (
    <AbsoluteFill
      style={{
        scale: `${(1 + 0.05 * (1 - ramp(t, 52.4, 55.6))) * (1 - implode * 0.94)}`,
        rotate: `${implode * 18}deg`,
        opacity: 1 - ramp(t, 55.8, 56.1, (n) => n),
      }}
    >
      {grid > 0 &&
        items.map((src, i) => {
          const { left, top, w, h } = SPOTS[i];
          const p = pop(t, 52.3 + (i % 4) * 0.13, 14, 130);
          const dx = i > 3 ? 0 : i < 2 ? -900 : 900;
          return (
            <div
              key={src}
              style={{
                position: "absolute",
                left,
                top,
                width: w,
                height: h,
                borderRadius: 28,
                overflow: "hidden",
                background: PALE,
                boxShadow: "0 40px 70px -36px rgba(11,11,11,0.55)",
                translate: `${(1 - p) * dx}px ${(1 - p) * (i > 3 ? 800 : 0)}px`,
              }}
            >
              <Clip src={src} start={52} frames={77} />
            </div>
          );
        })}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <clipPath id="letters">
          <path
            d={LETTERS}
            transform={`translate(${LETTER_I} 540) scale(${zoom}) translate(${-LETTER_I} -540)`}
          />
        </clipPath>
      </svg>
      <div
        style={{
          position: "absolute",
          left: mix(0, FILM.left, grid),
          top: mix(0, FILM.top, grid),
          width: mix(W, FILM.width, grid),
          height: mix(H, FILM.height, grid),
          borderRadius: grid * 28,
          overflow: "hidden",
          translate: `${(1 - enter) * 2100}px 0`,
          clipPath: through < 1 ? "url(#letters)" : undefined,
          boxShadow: grid ? `0 60px 100px -44px rgba(11,11,11,${0.6 * grid})` : undefined,
        }}
      >
        <Clip src={film} start={47.4} frames={132} />
      </div>
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------------ */
/* 56–64  Call to action                                               */
/* ------------------------------------------------------------------ */

function Finale({ posters }: { posters: string[] }) {
  const t = useBeat();
  if (t < 55.7) return null;
  const leave = ramp(t, 61.6, 62.6, into);
  const press = Math.max(0, 1 - Math.abs(t - 60) * 5);
  const cursor = ramp(t, 58.4, 59.8, inOut);
  const pill = pop(t, 58, 13, 150);
  // Work drifts in the corners while the line lands.
  const spots = [
    [70, 90, -12],
    [250, 700, 9],
    [1480, 60, 10],
    [1660, 640, -9],
    [-110, 440, 14],
    [1300, 860, 12],
  ];
  return (
    <AbsoluteFill>
      <Shock at={56} />
      {spots.map(([x, y, r], i) => {
        const p = pop(t, 55.8 + i * 0.07, 14, 100);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 240,
              height: 300,
              borderRadius: 22,
              overflow: "hidden",
              boxShadow: "0 40px 70px -36px rgba(11,11,11,0.5)",
              translate: `${(1 - p + leave) * (W / 2 - x - 120)}px ${(1 - p + leave) * (H / 2 - y - 150) + Math.sin(t * 0.6 + i) * 14}px`,
              rotate: `${r + (1 - p) * 90}deg`,
              scale: `${p * (1 - leave)}`,
            }}
          >
            <Img src={posters[i]} style={cover} />
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 0,
          width: W,
          top: 270,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Rise text="Let’s" at={56} exit={61.4} size={250} weight={800} />
        <Rise text="make it." at={56.6} exit={61.5} size={250} weight={800} color={GREEN} />
        <div
          style={{
            marginTop: 54,
            padding: "26px 56px 30px",
            borderRadius: 99,
            background: INK,
            color: "#fff",
            fontFamily: FONT,
            fontSize: 44,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            scale: `${t < 58 ? 0 : pill * (1 - press * 0.08) * (1 - leave)}`,
          }}
        >
          arbaazcodes.github.io
        </div>
      </div>
      <Shock at={60} x={1140} y={866} />
      <div
        style={{
          position: "absolute",
          left: mix(1980, 1150, cursor),
          top: mix(1120, 862, cursor),
          scale: `${(1 - press * 0.16) * (1 - leave)}`,
          transformOrigin: "0 0",
        }}
      >
        <svg width="58" height="58" viewBox="0 0 24 24" style={{ display: "block" }}>
          <path
            d="M3 2.5 L20.5 10.2 L12.7 12.9 L9.6 20.6 Z"
            fill={GREEN}
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
        <span
          style={{
            position: "absolute",
            left: 44,
            top: 50,
            padding: "9px 20px 11px",
            borderRadius: 14,
            background: GREEN,
            color: "#fff",
            fontFamily: FONT,
            fontSize: 30,
            fontWeight: 600,
          }}
        >
          You
        </span>
      </div>
    </AbsoluteFill>
  );
}

/* ------------------------------------------------------------------ */

/** The whole stage takes a small kick on every beat once the drums are in. */
function Pulse({ children }: { children: ReactNode }) {
  const t = useBeat();
  const live = t >= 16 && t < 56 ? 1 : 0;
  const kick = live * hit(t % 1, 0, 6) * 0.007;
  const slam = [2, 6, 12, 30, 52.4, 56].reduce((a, at) => a + hit(t, at, 3.4) * 0.03, 0);
  return <AbsoluteFill style={{ scale: `${1 + kick + slam}` }}>{children}</AbsoluteFill>;
}

export function ShowreelComposition(p: ShowreelProps) {
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: PALE }}>
      <Backdrop />
      <Pulse>
        <Word />
        <Fan items={p.fan} />
        <Shock at={6} y={470} />
        <Portrait src={p.portrait} glow={p.glow} />
        <Intro />
        <Shock at={12} y={470} />
        <CircleWipe>
          <Interfaces phones={p.phones} />
          <Posters items={p.posters} />
          <Shock at={30} x={W / 2 + 430} />
          <Reels items={p.reels} />
          <Motion film={p.film} items={p.motion} />
          <Finale posters={p.fan} />
          {/* The outline for the loop point is drawn above the last scene. */}
          <LoopWord />
        </CircleWipe>
      </Pulse>
    </AbsoluteFill>
  );
}

function LoopWord() {
  return useBeat() > 32 ? <Word /> : null;
}
