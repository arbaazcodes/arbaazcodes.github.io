import { useEffect, useRef, useState } from "react";
import type { Artwork, Campaign } from "@/data/studio-work";

const HOLD = 2600;

/** A campaign shown the way it was published: a carousel that swipes itself. */
export function CampaignCard({
  campaign,
  index,
  onOpen,
}: {
  campaign: Campaign;
  index: number;
  onOpen: (slides: Artwork[], at: number) => void;
}) {
  const card = useRef<HTMLButtonElement>(null);
  const [at, setAt] = useState(0);
  // Slides are mounted one ahead and then kept, so only what is needed downloads.
  const [reach, setReach] = useState(1);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);
  const total = campaign.slides.length;

  useEffect(() => {
    const el = card.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => setReach((r) => Math.max(r, at + 1)), [at]);

  useEffect(() => {
    if (!live || paused) return;
    // Neighbouring cards start apart so the row ripples instead of blinking together.
    const t = window.setTimeout(
      () => setAt((n) => (n + 1) % total),
      at === 0 ? HOLD + (index % 3) * 420 : HOLD,
    );
    return () => window.clearTimeout(t);
  }, [live, paused, at, index, total]);

  return (
    <button
      ref={card}
      type="button"
      onClick={() => onOpen(campaign.slides, at)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      aria-label={`Open ${campaign.name}, ${total} designs`}
      className="group block w-full text-left focus:outline-none"
    >
      <span className="relative block aspect-[4/5] overflow-hidden rounded-[24px] light-drift shadow-[0_24px_60px_-36px_rgba(0,0,0,0.5)] group-focus-visible:ring-2 group-focus-visible:ring-highlight">
        <span
          className="absolute inset-0 flex transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.2,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${at * 100}%)` }}
        >
          {campaign.slides.map((s, i) => (
            <span key={s.id} className="relative h-full w-full shrink-0">
              {i <= reach && (
                <img
                  src={s.src}
                  alt={s.label}
                  loading={i === 0 ? "lazy" : "eager"}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
            </span>
          ))}
        </span>
      </span>
      <span className="mt-3 flex items-center justify-between gap-3 px-1">
        <span className="min-w-0 truncate text-[15px] font-semibold text-foreground">
          {campaign.name}
          <span className="ml-2 font-normal text-muted-foreground">{campaign.note}</span>
        </span>
        <span className="flex shrink-0 gap-1" aria-hidden>
          {campaign.slides.map((s, i) => (
            <span
              key={s.id}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === at ? "w-4 bg-highlight" : "w-1.5 bg-foreground/20"
              }`}
            />
          ))}
        </span>
      </span>
    </button>
  );
}
