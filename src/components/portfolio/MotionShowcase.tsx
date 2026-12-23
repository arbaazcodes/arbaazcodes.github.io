import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Reveal } from "@/components/reactbits/Reveal";
import { FEATURE_FILM, MOTION_POSTERS, REELS, type MotionPiece } from "@/data/studio-work";
import { LoopVideo } from "./LoopVideo";

type Open = (item: MotionPiece, list: MotionPiece[]) => void;

function Tile({
  item,
  list,
  onOpen,
  className,
}: {
  item: MotionPiece;
  list: MotionPiece[];
  onOpen: Open;
  className: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(item, list)}
      aria-label={`Play ${item.title} with sound, ${item.tag}, ${item.len}`}
      className={`group block w-full text-left focus:outline-none ${className}`}
    >
      <span
        className={`relative isolate block overflow-hidden rounded-[22px] sm:rounded-[26px] shadow-[0_24px_60px_-36px_rgba(0,0,0,0.5)] group-focus-visible:ring-2 group-focus-visible:ring-highlight ${
          item.aspect === "horizontal"
            ? "aspect-video"
            : item.aspect === "vertical"
              ? "aspect-[9/16]"
              : "aspect-[4/5]"
        }`}
      >
        <LoopVideo
          src={item.loop}
          poster={item.poster}
          alt={`${item.title} — ${item.tag}`}
          className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-md transition-transform duration-300 group-hover:scale-110">
          <Play size={16} className="translate-x-px fill-current" />
        </span>
      </span>
      <span className="mt-3 flex items-baseline justify-between gap-3 px-1">
        <span className="truncate text-[15px] font-semibold text-foreground">{item.title}</span>
        <span className="shrink-0 text-[13px] tabular-nums text-muted-foreground">{item.len}</span>
      </span>
    </button>
  );
}

/** Edge-to-edge strip of 9:16 films: every frame stays whole, nothing is cropped. */
function ReelStrip({ onOpen }: { onOpen: Open }) {
  const strip = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const read = () =>
      setEdge({
        start: el.scrollLeft < 8,
        end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
      });
    read();
    el.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      el.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  const move = (dir: -1 | 1) =>
    strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <div>
      <div
        ref={strip}
        className="reel-strip flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden pb-14 -mb-12 sm:gap-5"
      >
        {REELS.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: Math.min(i, 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="w-[62vw] max-w-[260px] shrink-0 snap-start sm:w-[252px] sm:max-w-none"
          >
            <Tile item={item} list={REELS} onOpen={onOpen} className="" />
          </motion.div>
        ))}
      </div>
      <div className="mt-4 flex justify-end gap-2">
        {([-1, 1] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => move(dir)}
            disabled={dir < 0 ? edge.start : edge.end}
            aria-label={dir < 0 ? "Previous reels" : "More reels"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-35"
          >
            {dir < 0 ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MotionShowcase({ onOpen }: { onOpen: Open }) {
  return (
    <section id="motion" className="pt-24 sm:pt-32">
      <Reveal>
        <p className="text-eyebrow">Reels · Teasers · Motion posters</p>
        <h2 className="mt-2 text-display text-[2.375rem] sm:text-5xl lg:text-[3.5rem]">
          In <span className="text-highlight">motion</span>.
        </h2>
      </Reveal>

      <div className="mt-10 sm:mt-12">
        <ReelStrip onOpen={onOpen} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 48, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 sm:mt-16"
      >
        <Tile item={FEATURE_FILM} list={[FEATURE_FILM]} onOpen={onOpen} className="" />
      </motion.div>

      <div className="mt-12 sm:mt-16 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4">
        {MOTION_POSTERS.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            <Tile item={item} list={MOTION_POSTERS} onOpen={onOpen} className="" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
