import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * Showreel — a Remotion composition rendered live in the browser by
 * <Player>. Every motion is driven by useCurrentFrame(), so it is
 * deterministic and can also be rendered to MP4 later if needed.
 */

export type ShowreelProps = {
  portrait: string;
  web: string[];
  mobile: string[];
  social: string[];
  print: string[];
  brand: string[];
};

export const SHOWREEL_FPS = 30;
const SCENE = 75; // 2.5s per scene
const OVERLAP = 12;
export const SHOWREEL_SCENES = 6;
export const SHOWREEL_DURATION = SHOWREEL_SCENES * SCENE - (SHOWREEL_SCENES - 1) * OVERLAP;

const INK = "oklch(0.12 0 0)";
const GREEN = "oklch(0.55 0.18 150)";
const GREEN_LIGHT = "oklch(0.78 0.18 150)";
const FONT =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter Variable", "Inter", "Segoe UI", system-ui, sans-serif';
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Fade a whole scene in and out so scenes cross-dissolve. */
function SceneFade({ children, bg = "transparent" }: { children: React.ReactNode; bg?: string }) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        opacity: interpolate(frame, [0, OVERLAP, SCENE - OVERLAP, SCENE], [0, 1, 1, 0], clamp),
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

/** Soft light-grey gradient that keeps drifting behind every scene (never black). */
function LightBackdrop() {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const bx = 80 + Math.sin(t * 0.6) * 12;
  const by = 10 + Math.cos(t * 0.5) * 10;
  const px = 15 + Math.cos(t * 0.45) * 12;
  const py = 90 + Math.sin(t * 0.55) * 10;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(1100px 800px at ${bx}% ${by}%, rgba(77,163,255,0.28), transparent 70%), radial-gradient(1100px 800px at ${px}% ${py}%, rgba(255,184,212,0.32), transparent 70%), radial-gradient(900px 700px at 50% 50%, rgba(255,255,255,0.9), transparent 75%), linear-gradient(135deg, #eef0f3 0%, #e5e7eb 50%, #f3f4f6 100%)`,
      }}
    />
  );
}

function Label({ eyebrow, title, dark }: { eyebrow: string; title: string; dark?: boolean }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 4, fps, config: { damping: 200 } });
  return (
    <div
      style={{
        position: "absolute",
        left: 96,
        bottom: 88,
        fontFamily: FONT,
        opacity: s,
        translate: `0px ${interpolate(s, [0, 1], [30, 0])}px`,
      }}
    >
      <div style={{ fontSize: 30, fontWeight: 600, color: dark ? GREEN_LIGHT : GREEN }}>
        {eyebrow}
      </div>
      <div
        style={{
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: "-0.035em",
          lineHeight: 1.02,
          color: dark ? "#fff" : INK,
        }}
      >
        {title}
      </div>
    </div>
  );
}

/* 1 — Intro: name + roles */
function Intro({ portrait }: { portrait: string }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = ["UI/UX", "Graphic", "Motion"];
  return (
    <SceneFade>
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 140,
          width: 560,
          height: 700,
          borderRadius: 48,
          overflow: "hidden",
          scale: interpolate(frame, [0, SCENE], [1.08, 1], { ...clamp, easing: ease }),
          opacity: interpolate(frame, [4, 22], [0, 1], clamp),
        }}
      >
        <Img
          src={portrait}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
        />
      </div>
      <div style={{ position: "absolute", left: 110, top: 250, fontFamily: FONT, color: INK }}>
        <div
          style={{
            fontSize: 40,
            fontWeight: 600,
            color: "rgba(0,0,0,0.55)",
            opacity: interpolate(frame, [0, 14], [0, 1], clamp),
          }}
        >
          Arbaaz Khan
        </div>
        {words.map((w, i) => {
          const s = spring({ frame: frame - 6 - i * 7, fps, config: { damping: 18, mass: 0.7 } });
          return (
            <div
              key={w}
              style={{
                fontSize: 150,
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 1.02,
                color: i === 1 ? GREEN : INK,
                opacity: s,
                translate: `0px ${interpolate(s, [0, 1], [80, 0])}px`,
              }}
            >
              {w}
            </div>
          );
        })}
      </div>
    </SceneFade>
  );
}

/* 2 — Web / SaaS: big dashboard with slow push-in */
function WebScene({ web }: { web: string[] }) {
  const frame = useCurrentFrame();
  return (
    <SceneFade>
      <div
        style={{
          position: "absolute",
          left: 760,
          top: 90,
          width: 1080,
          height: 720,
          borderRadius: 36,
          overflow: "hidden",
          boxShadow: "0 40px 100px -40px rgba(0,0,0,0.45)",
          scale: interpolate(frame, [0, SCENE], [0.92, 1.04], { ...clamp, easing: ease }),
          translate: `${interpolate(frame, [0, 24], [120, 0], { ...clamp, easing: ease })}px 0px`,
        }}
      >
        <Img src={web[0]} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      {web[1] && (
        <div
          style={{
            position: "absolute",
            left: 96,
            top: 110,
            width: 600,
            height: 400,
            borderRadius: 28,
            overflow: "hidden",
            boxShadow: "0 30px 80px -30px rgba(0,0,0,0.4)",
            opacity: interpolate(frame, [10, 26], [0, 1], clamp),
            translate: `0px ${interpolate(frame, [10, 34], [60, 0], { ...clamp, easing: ease })}px`,
          }}
        >
          <Img src={web[1]} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      )}
      <Label eyebrow="UI/UX Design" title={"SaaS & CRM\nInterfaces"} />
    </SceneFade>
  );
}

/* 3 — Mobile: phones rise in a staggered row */
function MobileScene({ mobile }: { mobile: string[] }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <SceneFade>
      <div style={{ position: "absolute", right: 90, top: 70, display: "flex", gap: 34 }}>
        {mobile.slice(0, 4).map((src, i) => {
          const s = spring({ frame: frame - i * 5, fps, config: { damping: 20, mass: 0.8 } });
          return (
            <div
              key={src}
              style={{
                width: 250,
                height: 500,
                marginTop: i % 2 ? 90 : 0,
                borderRadius: 36,
                overflow: "hidden",
                background: "#eee",
                boxShadow: "0 30px 70px -30px rgba(0,0,0,0.45)",
                opacity: s,
                translate: `0px ${interpolate(s, [0, 1], [260, 0])}px`,
              }}
            >
              <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          );
        })}
      </div>
      <Label eyebrow="Mobile App UI" title={"iOS &\nAndroid"} />
    </SceneFade>
  );
}

/* 4 — Social: posts pop into a grid */
function SocialScene({ social }: { social: string[] }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <SceneFade>
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 60,
          display: "grid",
          gridTemplateColumns: "repeat(4, 248px)",
          gap: 20,
          rotate: "-4deg",
        }}
      >
        {social.slice(0, 8).map((src, i) => {
          const s = spring({ frame: frame - i * 3, fps, config: { damping: 14, mass: 0.6 } });
          return (
            <div
              key={src}
              style={{
                width: 248,
                height: 310,
                borderRadius: 22,
                overflow: "hidden",
                background: "#e5e7eb",
                scale: interpolate(s, [0, 1], [0.6, 1]),
                opacity: s,
                translate: `0px ${interpolate(frame, [0, SCENE], [0, i % 2 ? -50 : 30], clamp)}px`,
              }}
            >
              <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          );
        })}
      </div>
      <Label eyebrow="Graphic Design" title={"Social\nCampaigns"} />
    </SceneFade>
  );
}

/* 5 — Print: brochure pages fan out */
function PrintScene({ print, brand }: { print: string[]; brand: string[] }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <SceneFade>
      <div style={{ position: "absolute", right: 380, top: 110 }}>
        {print.slice(0, 5).map((src, i) => {
          const s = spring({ frame: frame - i * 4, fps, config: { damping: 22 } });
          const angle = (i - 2) * 9;
          return (
            <div
              key={src}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 440,
                height: 622,
                borderRadius: 18,
                overflow: "hidden",
                transformOrigin: "50% 120%",
                boxShadow: "0 30px 70px -30px rgba(0,0,0,0.4)",
                rotate: `${interpolate(s, [0, 1], [0, angle])}deg`,
                translate: `${interpolate(s, [0, 1], [0, (i - 2) * 150])}px 0px`,
                opacity: interpolate(frame, [i * 4, i * 4 + 10], [0, 1], clamp),
              }}
            >
              <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          );
        })}
      </div>
      {brand[0] && (
        <div
          style={{
            position: "absolute",
            left: 96,
            top: 120,
            width: 520,
            height: 298,
            borderRadius: 24,
            overflow: "hidden",
            background: "#fff",
            opacity: interpolate(frame, [18, 32], [0, 1], clamp),
          }}
        >
          <Img src={brand[0]} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        </div>
      )}
      <Label eyebrow="Print & Branding" title={"Brochures &\nIdentity"} />
    </SceneFade>
  );
}

/* 6 — Outro */
function Outro() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 } });
  return (
    <SceneFade>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          fontFamily: FONT,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 132,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.04,
            color: INK,
            opacity: s,
            scale: interpolate(s, [0, 1], [0.92, 1]),
          }}
        >
          Have a project in mind?
          <br />
          <span style={{ color: GREEN }}>Let's make it.</span>
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
}

export function ShowreelComposition(props: ShowreelProps) {
  const at = (i: number) => i * (SCENE - OVERLAP);
  return (
    <AbsoluteFill style={{ backgroundColor: "#eef0f3", whiteSpace: "pre-line" }}>
      <LightBackdrop />
      <Sequence from={at(0)} durationInFrames={SCENE}>
        <Intro portrait={props.portrait} />
      </Sequence>
      <Sequence from={at(1)} durationInFrames={SCENE}>
        <WebScene web={props.web} />
      </Sequence>
      <Sequence from={at(2)} durationInFrames={SCENE}>
        <MobileScene mobile={props.mobile} />
      </Sequence>
      <Sequence from={at(3)} durationInFrames={SCENE}>
        <SocialScene social={props.social} />
      </Sequence>
      <Sequence from={at(4)} durationInFrames={SCENE}>
        <PrintScene print={props.print} brand={props.brand} />
      </Sequence>
      <Sequence from={at(5)} durationInFrames={SCENE}>
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
}
