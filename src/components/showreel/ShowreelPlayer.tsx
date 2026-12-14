import { Player, type PlayerRef } from "@remotion/player";
import { useEffect, useRef } from "react";
import {
  SHOWREEL_DURATION,
  SHOWREEL_FPS,
  ShowreelComposition,
  type ShowreelProps,
} from "./ShowreelComposition";

/**
 * Lazily-loaded wrapper around Remotion's <Player>. Autoplays muted on loop,
 * pauses while off-screen to save battery, and stays still for
 * prefers-reduced-motion users.
 */
export default function ShowreelPlayer({ inputProps }: { inputProps: ShowreelProps }) {
  const ref = useRef<PlayerRef>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = wrap.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) ref.current?.play();
        else ref.current?.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Player
        ref={ref}
        component={ShowreelComposition}
        inputProps={inputProps}
        durationInFrames={SHOWREEL_DURATION}
        compositionWidth={1920}
        compositionHeight={1080}
        fps={SHOWREEL_FPS}
        loop
        initiallyMuted
        clickToPlay={false}
        doubleClickToFullscreen={false}
        spaceKeyToPlayOrPause={false}
        acknowledgeRemotionLicense
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
