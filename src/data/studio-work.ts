/**
 * Campaigns, posters and motion work.
 * Every file here is the logo-free version, and nothing repeats between groups.
 */

const glob = {
  campaigns: import.meta.glob<string>("../assets/campaigns/*.webp", {
    eager: true,
    import: "default",
  }),
  words: import.meta.glob<string>("../assets/words/*.webp", { eager: true, import: "default" }),
  social: import.meta.glob<string>("../assets/social/*.webp", { eager: true, import: "default" }),
  portfolio: import.meta.glob<string>("../assets/portfolio/*.webp", {
    eager: true,
    import: "default",
  }),
  thumbs: import.meta.glob<string>("../assets/thumbs/*.webp", { eager: true, import: "default" }),
  video: import.meta.glob<string>("../assets/motion/*.mp4", { eager: true, import: "default" }),
  posters: import.meta.glob<string>("../assets/motion/*.webp", { eager: true, import: "default" }),
};

const fileOf = (path: string) => path.slice(path.lastIndexOf("/") + 1);

/** Full image URL -> its 520px grid version, so grids never download full-size art. */
const thumbs = new Map<string, string>();
for (const group of [glob.campaigns, glob.words, glob.social, glob.portfolio]) {
  for (const [path, url] of Object.entries(group)) {
    const thumb = glob.thumbs[`../assets/thumbs/${fileOf(path)}`];
    if (thumb) thumbs.set(url, thumb);
  }
}
export const gridSrc = (src = "") => thumbs.get(src) ?? src;

export type Artwork = { id: string; label: string; src: string };

export type Campaign = { id: string; name: string; note: string; slides: Artwork[] };

const campaign = (id: string, name: string, note: string, files: string[]): Campaign => ({
  id,
  name,
  note,
  slides: files.map((f, i) => ({
    id: `campaign-${f}`,
    label: `${name} · ${String(i + 1).padStart(2, "0")}`,
    src: glob.campaigns[`../assets/campaigns/${f}.webp`] ?? "",
  })),
});

export const CAMPAIGNS: Campaign[] = [
  campaign("dlf", "The Magnolias 2", "Luxury residences", [
    "dlf_c1",
    "dlf_c2",
    "dlf_c3",
    "dlf_c4",
    "dlf_c5",
    "dlf_p1",
    "dlf_p2",
  ]),
  campaign("lodha", "Lodha Pantheon", "Premium offices", [
    "lodha_c1",
    "lodha_c2",
    "lodha_c3",
    "lodha_c4",
    "lodha_c5",
    "lodha_p1",
    "lodha_p2",
  ]),
  campaign("max", "Bungalows in the Sky", "Max Estates", [
    "max_c1",
    "max_c2",
    "max_c3",
    "max_c4",
    "max_c5",
    "max_p2",
    "max_p3",
  ]),
  campaign("godrej", "Godrej Verano", "Beach-style living", [
    "godrej_c1",
    "godrej_c2",
    "godrej_c3",
    "godrej_c4",
  ]),
  campaign("lnt", "L&T Realty", "Resort living", ["lnt_c1", "lnt_c2", "lnt_c3", "lnt_c4"]),
  campaign("living", "A Better Way to Live", "Residential story", [
    "living_c1",
    "living_c2",
    "living_c3",
    "living_c4",
    "living_c5",
  ]),
];

/** Ordered so light and dark posters alternate across a five-column row. */
const WORD_ORDER = [
  "pinnacle",
  "biophilia",
  "densification",
  "synergy",
  "resilience",
  "accretion",
  "feasibility",
  "efflorescence",
  "zeitgeist",
  "placemaking",
  "enduring",
  "hinterland",
  "adaptive-reuse",
  "obsolescence",
  "prudent",
  "typology",
  "absorption",
  "retrofitting",
  "conurbation",
  "brutalism",
];

export const WORDS: Artwork[] = WORD_ORDER.map((w) => ({
  id: `word-${w}`,
  label: `Word of the Day · ${w.replace(/(^|-)(\w)/g, (_, dash, c) => (dash ? " " : "") + c.toUpperCase())}`,
  src: glob.words[`../assets/words/${w}.webp`] ?? "",
}));

export type SocialBrand = "swiftams" | "edufinn";

/** Square posts sit after the 4:5 posts so each row lines up. */
const SQUARE_POSTS = new Set([
  "swiftams_ig_05",
  "swiftams_ig_08",
  "swiftams_ig_09",
  "swiftams_ig_10",
  "edufinn_ig_13",
  "edufinn_ig_14",
  "edufinn_ig_15",
  "edufinn_ig_16",
  "edufinn_ig_18",
]);

export const socialPosts = (brand: SocialBrand, shape: "portrait" | "square"): Artwork[] =>
  Object.entries(glob.social)
    .map(([path, src]) => ({ name: fileOf(path).replace(".webp", ""), src }))
    .filter(
      (p) => p.name.startsWith(`${brand}_ig_`) && SQUARE_POSTS.has(p.name) === (shape === "square"),
    )
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((p) => ({
      id: p.name.replaceAll("_", "-"),
      label: `${brand === "swiftams" ? "SwiftAMS" : "Edu Finn"} · Post ${p.name.slice(-2)}`,
      src: p.src,
    }));

export type MotionPiece = {
  id: string;
  title: string;
  client: string;
  len: string;
  category: "motion";
  tag: string;
  aspect: "horizontal" | "vertical" | "portrait";
  /** Full film with sound, loaded only when opened. */
  src: string;
  /** Short silent loop for the grid. */
  loop: string;
  poster: string;
};

const piece = (
  id: string,
  title: string,
  tag: string,
  len: string,
  aspect: MotionPiece["aspect"],
): MotionPiece => ({
  id,
  title,
  client: tag,
  len,
  category: "motion",
  tag,
  aspect,
  src: glob.video[`../assets/motion/${id}.mp4`] ?? "",
  loop: glob.video[`../assets/motion/${id}-loop.mp4`] ?? "",
  poster: glob.posters[`../assets/motion/${id}.webp`] ?? "",
});

export const FEATURE_FILM = piece(
  "film-greece",
  "Europe, Reimagined",
  "Film · Greece Golden Visa",
  "01:36",
  "horizontal",
);

export const REELS: MotionPiece[] = [
  piece("teaser-godrej", "Godrej Verano", "Teaser", "00:46", "vertical"),
  piece("reel-3", "Luxury Living", "Reel", "00:35", "vertical"),
  piece("teaser-lnt", "L&T Aravista", "Teaser", "00:44", "vertical"),
  piece("reel-1", "Luxury Residences", "Reel", "00:36", "vertical"),
  piece("teaser-dlf", "Gurugram", "Teaser", "00:45", "vertical"),
  piece("reel-2", "Something Exceptional", "Reel", "00:55", "vertical"),
  piece("teaser-lodha", "Lodha Pantheon", "Teaser", "00:48", "vertical"),
];

export const MOTION_POSTERS: MotionPiece[] = [
  piece("xmas-neon", "Christmas in Neon", "Motion poster", "00:08", "portrait"),
  piece("ny-dial", "The Year Dial", "Motion poster", "00:09", "portrait"),
  piece("xmas-kinetic", "Merry Christmas", "Motion poster", "00:08", "portrait"),
  piece("ny-motion", "Happy New Year 2027", "Motion poster", "00:15", "portrait"),
  piece("ny-clock", "Midnight Fireworks", "Motion poster", "00:08", "portrait"),
  piece("xmas-card", "The Red Bow", "Motion poster", "00:08", "portrait"),
  piece("xmas-santa", "Santa's Sleigh", "Motion poster", "00:15", "portrait"),
  piece("xmas-gold", "The Gold Tree", "Motion poster", "00:07", "portrait"),
];
