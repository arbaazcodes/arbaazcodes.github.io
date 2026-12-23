import { useState, type ComponentType } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";

export type TimelineJob = {
  company: string;
  role: string;
  period: string;
  chip?: string;
  subtitle?: string;
  summary: string;
  Icon: ComponentType<{ className?: string; size?: number }>;
  links?: { label: string; href: string }[];
  /** Years as decimals, e.g. Jul 2024 = 2024.5. */
  from: number;
  to: number;
};

const FIRST = 2021;
const LAST = 2027;
const YEARS = Array.from({ length: LAST - FIRST }, (_, i) => FIRST + i);
const pct = (year: number) => ((year - FIRST) / (LAST - FIRST)) * 100;

const FILLS = [
  "linear-gradient(90deg, #12a150, #4bd38a)",
  "linear-gradient(90deg, #ff7fb4, #ffb8d4)",
  "linear-gradient(90deg, #4da3ff, #9fceff)",
  "linear-gradient(90deg, #6b7280, #b3bac4)",
  "linear-gradient(90deg, #0b0b0b, #5b5f66)",
];

/** Career drawn on a year axis. Each bar opens to the full details. */
export function CareerTimeline({ jobs }: { jobs: TimelineJob[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="mt-10 sm:mt-12 rounded-[28px] border border-border bg-surface px-4 py-6 sm:px-8 sm:py-8">
      <div className="md:grid md:grid-cols-[280px_1fr] md:gap-8">
        <span className="hidden md:block" />
        <div className="grid grid-cols-6 text-[13px] font-medium tabular-nums text-muted-foreground">
          {YEARS.map((y) => (
            <span key={y}>{y}</span>
          ))}
        </div>
      </div>

      <ol className="mt-2">
        {jobs.map((job, i) => {
          const isOpen = open === job.company;
          return (
            <li key={job.company} className="border-t border-border">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : job.company)}
                aria-expanded={isOpen}
                className="group grid w-full gap-3 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight md:grid-cols-[280px_1fr] md:items-center md:gap-8"
              >
                <span className="flex items-center gap-3">
                  <span
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] text-white"
                    style={{ background: FILLS[i % FILLS.length] }}
                  >
                    <job.Icon size={19} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[17px] font-bold leading-snug tracking-[-0.01em] text-foreground">
                      {job.company}
                    </span>
                    <span className="block text-sm text-muted-foreground">{job.role}</span>
                  </span>
                  <Plus
                    size={18}
                    className={`shrink-0 text-muted-foreground transition-transform duration-300 md:hidden ${isOpen ? "rotate-45" : ""}`}
                  />
                </span>

                <span className="relative block h-11">
                  <span aria-hidden className="absolute inset-0 grid grid-cols-6">
                    {YEARS.map((y) => (
                      <span key={y} className="border-l border-border/70" />
                    ))}
                  </span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 1, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-y-1 origin-left rounded-full transition-[filter] duration-300 group-hover:brightness-110"
                    style={{
                      left: `${pct(job.from)}%`,
                      width: `${pct(job.to) - pct(job.from)}%`,
                      background: FILLS[i % FILLS.length],
                    }}
                  />
                  <span
                    className="absolute inset-y-0 flex items-center whitespace-nowrap px-3 text-[13px] font-semibold text-foreground"
                    style={
                      pct(job.to) < 60
                        ? { left: `${pct(job.to)}%` }
                        : { right: `${100 - pct(job.from)}%` }
                    }
                  >
                    {job.period}
                  </span>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 md:pl-14">
                      {(job.chip || job.subtitle) && (
                        <p className="text-sm font-semibold text-highlight">
                          {[job.chip, job.subtitle].filter(Boolean).join(" · ")}
                        </p>
                      )}
                      <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
                        {job.summary}
                      </p>
                      {job.links && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {job.links.map((l) => (
                            <a
                              key={l.href}
                              href={l.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-muted px-3.5 text-[13px] font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
                            >
                              {l.label}
                              <ArrowUpRight size={12} />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
