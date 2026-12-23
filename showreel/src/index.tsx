import "@fontsource-variable/inter/wght.css";
import { Composition, registerRoot, staticFile } from "remotion";
import {
  ShowreelComposition,
  SHOWREEL_DURATION,
  SHOWREEL_FPS,
  type ShowreelProps,
} from "./Showreel";

const list = (prefix: string, names: string) =>
  names.split(" ").map((n) => staticFile(`${prefix}_${n}.webp`));

const words = list(
  "word",
  "pinnacle synergy densification biophilia resilience retrofitting feasibility typology " +
    "zeitgeist accretion conurbation efflorescence enduring adaptive-reuse placemaking absorption " +
    "prudent brutalism hinterland obsolescence",
);
const campaigns = list(
  "campaign",
  "dlf_p1 lnt_c1 lodha_c1 godrej_c1 max_p2 living_c1 dlf_c1 lnt_c4 lodha_p1 godrej_c2 max_c1 living_c2 " +
    "dlf_c3 lnt_c2 lodha_p2 godrej_c3",
);

const props: ShowreelProps = {
  portrait: staticFile("portrait.webp"),
  glow: staticFile("portrait_glow.webp"),
  phones: [0, 1, 2, 3, 4, 5, 6].map((n) => staticFile(`phone_${n}.webp`)),
  // Alternate word posters and campaigns; the extra words close the wall.
  posters: words.flatMap((w, i) => (campaigns[i] ? [w, campaigns[i]] : [w])),
  fan: list(
    "social",
    "swiftams_ig_02 edufinn_ig_01 edufinn_ig_08 swiftams_ig_07 swiftams_ig_03 edufinn_ig_04 edufinn_ig_12 swiftams_ig_04",
  ),
  reels: [
    "reel-1",
    "teaser-godrej",
    "reel-3",
    "teaser-lnt",
    "reel-2",
    "teaser-dlf",
    "teaser-lodha",
  ],
  film: "film",
  motion: [
    "ny-dial",
    "xmas-kinetic",
    "ny-motion",
    "xmas-card",
    "ny-clock",
    "xmas-neon",
    "xmas-santa",
  ],
};

registerRoot(() => (
  <Composition
    id="reel"
    component={ShowreelComposition}
    defaultProps={props}
    width={1920}
    height={1080}
    fps={SHOWREEL_FPS}
    durationInFrames={SHOWREEL_DURATION}
  />
));
