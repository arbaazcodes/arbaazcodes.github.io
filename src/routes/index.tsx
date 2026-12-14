import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
  type ComponentType,
} from "react";
import {
  Sparkles,
  PenTool,
  Share2,
  Printer,
  Layout,
  Smartphone,
  Film,
  Briefcase,
  Layers,
  Clapperboard,
  Wrench,
  Building2,
  MapPin,
  Download,
  MessageCircle,
  X,
  Play,
  Plus,
  ArrowUpRight,
  Mail,
  Linkedin,
  Instagram,
  Sun,
  Moon,
  ArrowRight,
  FileText,
  Menu,
  ChevronLeft,
  ChevronRight,
  Hexagon,
  MessageSquare,
  Network,
  Coffee,
  Atom,
  Heart,
  Send,
  Bookmark,
  Maximize2,
  ExternalLink,
  Youtube,
  Compass,
  Palette,
  Video,
  Cpu,
  Bot,
  Wand2,
  MousePointer,
  Workflow,
  Monitor,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Phone,
  Check,
} from "lucide-react";
import { Reveal } from "@/components/reactbits/Reveal";
import { CountUp } from "@/components/reactbits/CountUp";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arbaaz Khan | UI/UX Designer & Graphic Designer" },
      {
        name: "description",
        content:
          "Portfolio of Arbaaz Khan — UI/UX Designer and Graphic Designer with 4+ years designing digital products, interfaces and visual experiences across SaaS, mobile, branding and campaigns.",
      },
      {
        property: "og:title",
        content: "Arbaaz Khan | UI/UX Designer & Graphic Designer",
      },
      {
        property: "og:description",
        content:
          "Portfolio of Arbaaz Khan — UI/UX Designer and Graphic Designer with 4+ years designing digital products, interfaces and visual experiences across SaaS, mobile, branding and campaigns.",
      },
    ],
  }),
  component: Portfolio,
});

const NAV = [
  { id: "intro", label: "Index" },
  { id: "ai-videos", label: "AI Videos" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Portfolio" },
  { id: "videos", label: "Client Reels" },
  { id: "contact", label: "Contact" },
];

const TOP_LINKS: { id: string; label: string; route?: boolean }[] = [
  { id: "work", label: "Work" },
  { id: "all-designs", label: "All Designs", route: true },
  { id: "ai-videos", label: "AI Videos" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "videos", label: "Client Reels" },
  { id: "contact", label: "Contact" },
];

/* ==========================================================================
   CONTACT FORM, TELEGRAM & WHATSAPP CONFIGURATION
   ========================================================================== */
export const FORM_ACCESS_KEY = "ec588a71-4563-47b7-ab5e-514614d5a440";
export const TELEGRAM_BOT_TOKEN = "8627626560:AAF8jPech1c2YXhtugoqX7Emt-0QjgnubuY";
export const TELEGRAM_CHAT_ID = "6515017255";
export const TELEGRAM_USERNAME = "Arru00098";
export const TELEGRAM_DIRECT_URL = "https://t.me/Arru00098";
export const WHATSAPP_PHONE = "918527766839";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arbaaz-designer" },
  { label: "Portfolio", href: "https://arbaazcodes.github.io" },
  { label: "Email", href: "mailto:arbaazsince2002@gmail.com" },
  { label: "Phone", href: "tel:+918527766839" },
];

import arbaazHero from "@/assets/arbaaz-hero.webp";

// Real brochure PDFs → rasterized page images
const brochurePages = import.meta.glob<string>("../assets/brochures/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

const brochurePageUrl = (file: string): string => {
  const entry = Object.entries(brochurePages).find(([k]) => k.endsWith(`/${file}`));
  if (!entry) {
    if (typeof window !== "undefined")
      console.warn("[brochure] miss", file, Object.keys(brochurePages).length);
    return "";
  }
  return entry[1];
};
type Brochure = { id: string; name: string; tagline: string; cover: string; pages: string[] };
const BROCHURES: Brochure[] = [
  {
    id: "metro",
    name: "Metropolia",
    tagline: "Study in Finland · University Brochure",
    cover: brochurePageUrl("drive_metropolia_1.webp"),
    pages: [brochurePageUrl("drive_metropolia_2.webp")],
  },

  {
    id: "tutku",
    name: "Turku",
    tagline: "Tampere University · PG Diploma Brochure",
    cover: brochurePageUrl("drive_turku_1.webp"),
    pages: [brochurePageUrl("drive_turku_2.webp")],
  },

  {
    id: "edufinn",
    name: "Edu Finn",
    tagline: "Study in Finland · Program Brochure",
    cover: brochurePageUrl("drive_edufinn_1.webp"),
    pages: [2, 3, 4].map((n) => brochurePageUrl(`drive_edufinn_${n}.webp`)),
  },

  {
    id: "swiftams",
    name: "Swift AMS",
    tagline: "Product & CRM · Brochure",
    cover: brochurePageUrl("drive_swiftams_1.webp"),
    pages: [2, 3, 4, 5, 6, 7, 8].map((n) => brochurePageUrl(`drive_swiftams_${n}.webp`)),
  },
];

type CreativeService = {
  no: string;
  title: string;
  subtitle: string;
  desc: string;
  offerings: string[];
  tags: string[];
  Icon: ComponentType<{ className?: string; size?: number }>;
};

const SERVICES: CreativeService[] = [
  {
    no: "01",
    title: "UI/UX Design",
    subtitle: "Product Interfaces · Web & Mobile",
    desc: "Designing clear, structured digital product experiences for web apps, mobile apps and SaaS platforms.",
    offerings: [
      "User Flows & Information Architecture",
      "Wireframes & Prototypes",
      "Mobile App UI",
      "SaaS / CRM Interfaces",
      "Responsive Web Design",
    ],
    tags: ["Figma", "UI/UX", "SaaS / CRM", "Mobile UI", "Prototyping"],
    Icon: Layout,
  },
  {
    no: "02",
    title: "Graphic Design",
    subtitle: "Branding · Campaigns · Print",
    desc: "Building visual systems, brand identities, social campaigns and editorial collateral across digital and print.",
    offerings: [
      "Branding & Visual Identity",
      "Social Media Campaigns",
      "Marketing Creatives",
      "Editorial & Brochures",
      "Print Collateral",
    ],
    tags: ["Photoshop", "Illustrator", "Branding", "Campaigns", "Print"],
    Icon: PenTool,
  },
  {
    no: "03",
    title: "AI Video & Motion",
    subtitle: "Video · Motion · AI Production",
    desc: "AI-assisted video, motion graphics and creative production for brands, products and campaigns.",
    offerings: [
      "Video Editing",
      "Motion Graphics",
      "AI-Assisted Video",
      "Short-Form Content (Reels / Shorts)",
      "Commercial & Brand Films",
    ],
    tags: ["Premiere Pro", "After Effects", "AI Video", "Motion", "Reels"],
    Icon: Film,
  },
];

type GalleryItem = {
  id: string;
  label: string;
  category: string;
  ratio: string;
  variant: 1 | 2 | 3;
  src?: string;
};

const portfolioAssets = import.meta.glob<string>("../assets/portfolio/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

const videoThumbnails = import.meta.glob<string>(
  "../assets/video-thumbnails/*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" },
);

const portfolioAsset = (file: string): string => {
  const entry = Object.entries(portfolioAssets).find(([k]) => k.endsWith(`/${file}`));
  if (!entry) {
    if (typeof window !== "undefined")
      console.warn("[portfolio] miss", file, Object.keys(portfolioAssets).length);
    return "";
  }
  return entry[1];
};

const videoThumbnail = (id: string): string => {
  const entry = Object.entries(videoThumbnails).find(([k]) => k.endsWith(`/${id}.jpg`));
  if (!entry) return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  return entry[1];
};

const GALLERY: GalleryItem[] = [
  // Brand & Logos — real client identities from the old portfolio

  {
    id: "b2",
    label: "SwiftAMS · Identity",
    category: "Brand",
    ratio: "aspect-[16/9]",
    variant: 2,
    src: portfolioAsset("89f4f8_ca3694966e014708a64fce392f994256~mv2.webp"),
  },
  {
    id: "b3",
    label: "Wavox WMS · Logo",
    category: "Brand",
    ratio: "aspect-[16/9]",
    variant: 3,
    src: portfolioAsset("89f4f8_dc2e8c7415af480dbf0ff1b288782e41~mv2.webp"),
  },
  {
    id: "b4",
    label: "Swift AI · Mark",
    category: "Brand",
    ratio: "aspect-[4/5]",
    variant: 1,
    src: portfolioAsset("89f4f8_067511567620442384156a15b1a92717~mv2.webp"),
  },
  {
    id: "b5",
    label: "Iksha Lab · Identity",
    category: "Brand",
    ratio: "aspect-[16/9]",
    variant: 2,
    src: portfolioAsset("89f4f8_c955de43569c4ea2a391790fae2dbc48~mv2.webp"),
  },

  // Social Media — posters & campaign creatives (numbered, S-series, E-series)
  {
    id: "s1",
    label: "Social Poster · 01",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 1,
    src: portfolioAsset("89f4f8_e74f93e691cc4b638f128272313101f0~mv2.webp"),
  },
  {
    id: "s2",
    label: "Social Poster · 02",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 2,
    src: portfolioAsset("89f4f8_14e3bfee31d448f8a43affc2b3786518~mv2.webp"),
  },
  {
    id: "s4",
    label: "Social Poster · 04",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 3,
    src: portfolioAsset("89f4f8_db1fdbbed02e49b484c2c40123b27f17~mv2.webp"),
  },
  {
    id: "s5",
    label: "Social Poster · 05",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 1,
    src: portfolioAsset("89f4f8_00ff2189148e488ebc998521e3dfe317~mv2.webp"),
  },
  {
    id: "s6",
    label: "Social Poster · 06",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 2,
    src: portfolioAsset("89f4f8_edceec8f9b084ae1af021b97dd94da59~mv2.webp"),
  },
  {
    id: "ss1",
    label: "Campaign · S1",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 3,
    src: portfolioAsset("89f4f8_49ab8aa5cf754e40bab22a91e10124ca~mv2.webp"),
  },
  {
    id: "ss2",
    label: "Campaign · S2",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 1,
    src: portfolioAsset("89f4f8_c2b6db8b191d4944a9edf3e2845ef76a~mv2.webp"),
  },
  {
    id: "ss3",
    label: "Campaign · S3",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 2,
    src: portfolioAsset("89f4f8_6c619e9ba1264f8080325cc5eeb2bd19~mv2.webp"),
  },
  {
    id: "ss4",
    label: "Campaign · S4",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 3,
    src: portfolioAsset("89f4f8_2f9473d012c34279a0e5a6e51b2037d5~mv2.webp"),
  },
  {
    id: "ss5",
    label: "Campaign · S5",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 1,
    src: portfolioAsset("89f4f8_24c8d158f87c476ba2bde790f4a960e4~mv2.webp"),
  },
  {
    id: "se1",
    label: "Edu Finn · E1",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 2,
    src: portfolioAsset("89f4f8_a4af0589cfd549f6a7ce2a3497d6149d~mv2.webp"),
  },
  {
    id: "se2",
    label: "Edu Finn · E2",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 3,
    src: portfolioAsset("89f4f8_4e58e1505f6744aa9e1f6d4a5df21430~mv2.webp"),
  },
  {
    id: "se3",
    label: "Edu Finn · E3",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 1,
    src: portfolioAsset("89f4f8_aa62a2ab35f84cb9951acde0109d01f4~mv2.webp"),
  },
  {
    id: "se4",
    label: "Edu Finn · E4",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 2,
    src: portfolioAsset("89f4f8_b629170411da4f8fba0ab07aa3be3463~mv2.webp"),
  },
  {
    id: "se5",
    label: "Edu Finn · E5",
    category: "Social",
    ratio: "aspect-[4/5]",
    variant: 3,
    src: portfolioAsset("89f4f8_73ada136934540669bb36f4242bba3fb~mv2.webp"),
  },

  // Print Media — brochures, covers & standees (print materials)
  {
    id: "p1",
    label: "Brochure · Spread 01",
    category: "Print",
    ratio: "aspect-[3/2]",
    variant: 1,
    src: portfolioAsset("89f4f8_58e960961a8c491cb7dcb544035fb8db~mv2.webp"),
  },
  {
    id: "p2",
    label: "Brochure · Spread 03",
    category: "Print",
    ratio: "aspect-[3/2]",
    variant: 2,
    src: portfolioAsset("89f4f8_2479f252d6af47cfbc89002595ae0de6~mv2.webp"),
  },
  {
    id: "p3",
    label: "Brochure · Spread 05",
    category: "Print",
    ratio: "aspect-[3/2]",
    variant: 3,
    src: portfolioAsset("89f4f8_147d767cfa9c4b4cab1f36c307483ef7~mv2.webp"),
  },
  {
    id: "p4",
    label: "Brochure · Cover",
    category: "Print",
    ratio: "aspect-[3/2]",
    variant: 1,
    src: portfolioAsset("89f4f8_a12da84b6521462c82d14b55cf229c6b~mv2.webp"),
  },
  {
    id: "p5",
    label: "Brochure · Mini",
    category: "Print",
    ratio: "aspect-[3/2]",
    variant: 2,
    src: portfolioAsset("89f4f8_6ceabb91279d41d991e2f6da03a793fa~mv2.webp"),
  },
  {
    id: "p6",
    label: "Standee · 01",
    category: "Print",
    ratio: "aspect-[3/4]",
    variant: 3,
    src: portfolioAsset("89f4f8_753de6d611bf45dc8c4a90a34b4aa456~mv2.webp"),
  },
  {
    id: "p7",
    label: "Standee · 02",
    category: "Print",
    ratio: "aspect-[3/4]",
    variant: 1,
    src: portfolioAsset("89f4f8_a9cdaad81e9c4ad9a0f505eb3829646b~mv2.webp"),
  },
  {
    id: "p8",
    label: "Standee · 03",
    category: "Print",
    ratio: "aspect-[3/4]",
    variant: 2,
    src: portfolioAsset("89f4f8_fa830e7a072c432d92f66b2f0ef004a4~mv2.webp"),
  },

  // UI / UX — web platforms & dashboards
  {
    id: "u1",
    label: "Marketing Landing",
    category: "UI/UX",
    ratio: "aspect-[16/10]",
    variant: 1,
    src: portfolioAsset("89f4f8_6a0b4184fb1e475fb76eeffc8953ce23~mv2.webp"),
  },
  {
    id: "u2",
    label: "MacBook · Showcase",
    category: "UI/UX",
    ratio: "aspect-[16/10]",
    variant: 2,
    src: portfolioAsset("89f4f8_ee57029d078240ca8c3c9e1ed40e7604~mv2.webp"),
  },

  // Mobile App — full app screens
  {
    id: "m1",
    label: "Mobile App · Hero",
    category: "Mobile",
    ratio: "aspect-[9/16]",
    variant: 1,
    src: portfolioAsset("89f4f8_e88c580aba884863b5b0a88aac1da855~mv2.webp"),
  },
  {
    id: "m2",
    label: "Mobile · Screen 02",
    category: "Mobile",
    ratio: "aspect-[9/16]",
    variant: 2,
    src: portfolioAsset("89f4f8_96b6d7c6da044e5e8020b3851cb9ed32~mv2.webp"),
  },
  {
    id: "m3",
    label: "Mobile · Screen 03",
    category: "Mobile",
    ratio: "aspect-[9/16]",
    variant: 3,
    src: portfolioAsset("89f4f8_e97d8c214ec346d799428ddb6e0a8ba8~mv2.webp"),
  },
  {
    id: "m4",
    label: "Mobile · Screen 04",
    category: "Mobile",
    ratio: "aspect-[9/16]",
    variant: 1,
    src: portfolioAsset("89f4f8_c067b70bc9d54813ba0f1483bd495c89~mv2.webp"),
  },
  {
    id: "m5",
    label: "Mobile · Screen 05",
    category: "Mobile",
    ratio: "aspect-[9/16]",
    variant: 2,
    src: portfolioAsset("89f4f8_85f6f09987fa469ab6e7728662f9eb41~mv2.webp"),
  },
  {
    id: "m6",
    label: "Mobile · Screen 06",
    category: "Mobile",
    ratio: "aspect-[9/16]",
    variant: 3,
    src: portfolioAsset("89f4f8_62c70309b2084d79b43f1bde5e0e7c34~mv2.webp"),
  },
  {
    id: "m7",
    label: "Mobile · Screen 07",
    category: "Mobile",
    ratio: "aspect-[9/16]",
    variant: 1,
    src: portfolioAsset("89f4f8_29cd3ceb2de540099ec98ff8669acbd3~mv2.webp"),
  },
  {
    id: "m8",
    label: "Mobile · Screen 08",
    category: "Mobile",
    ratio: "aspect-[9/16]",
    variant: 2,
    src: portfolioAsset("89f4f8_2a2a933d6cb146748289c3c7cfd0496c~mv2.webp"),
  },
];

export type VideoItem = {
  id: string;
  title: string;
  client: string;
  len: string;
  category: "ai" | "corporate";
  tag?: string;
  aspect?: "horizontal" | "vertical";
};

const AI_VIDEOS: VideoItem[] = [
  {
    id: "1876yL-KZn0",
    title: "You Said “I’ll Do It Tomorrow” 💀 | Serious Mode: OFF @Advanture_Clips",
    client: "AI Film",
    len: "01:33",
    category: "ai",
    tag: "AI Film · Story",
    aspect: "horizontal",
  },
  {
    id: "LrMCGWSneo4",
    title: "BAAZ Energy Drink — Cinematic Product Ad ⚡",
    client: "Baaz Energy",
    len: "00:20",
    category: "ai",
    tag: "Cinematic Spec · 3D",
    aspect: "horizontal",
  },
  {
    id: "qfGP0Z3y-Jk",
    title: "Why AI Won’t Replace Creators | A Director's Perspective",
    client: "AI Director",
    len: "01:13",
    category: "ai",
    tag: "AI Film · Perspective",
    aspect: "horizontal",
  },
  {
    id: "T1iAlRKG9XY",
    title: 'Baaz Energy Drink Spec Ad — "Fuel Your Flow"',
    client: "Baaz Energy",
    len: "00:40",
    category: "ai",
    tag: "Spec Commercial · 3D",
    aspect: "horizontal",
  },
  {
    id: "DrzgzKZU05A",
    title: "Baaz Citrus 3D Product Reel | Visual Showcase",
    client: "Baaz Energy",
    len: "00:29",
    category: "ai",
    tag: "Product Reel · Visual FX",
    aspect: "horizontal",
  },
  {
    id: "QG5pQqOiwF4",
    title: "Baaz Mango Energy Drink — 3D Commercial Showcase",
    client: "Baaz Energy",
    len: "00:30",
    category: "ai",
    tag: "Commercial · 3D Design",
    aspect: "horizontal",
  },
  {
    id: "7piN3PMeKvM",
    title: "Bisleri Spec Ad — 50°C in the Sahara Desert",
    client: "Bisleri Spec",
    len: "01:22",
    category: "ai",
    tag: "Cinematic Spec · Story",
    aspect: "horizontal",
  },
  {
    id: "InYll8W0doQ",
    title: "Kawasaki Ninja H2 Cinematic — Breaking Realities",
    client: "Kawasaki Spec",
    len: "00:42",
    category: "ai",
    tag: "Automotive · Hyper-Real",
    aspect: "horizontal",
  },
  {
    id: "ednqs-KqGHQ",
    title: "Every Ride Has A Reason | Kawasaki Ninja H2 Night Run",
    client: "Kawasaki Spec",
    len: "00:24",
    category: "ai",
    tag: "Automotive · Speed Reel",
    aspect: "horizontal",
  },
  {
    id: "ZgwUmBFYUCg",
    title: "Sparco 07 Mustang GT — Night Circuit Battle",
    client: "Sparco Spec",
    len: "00:49",
    category: "ai",
    tag: "Circuit Battle · VFX",
    aspect: "horizontal",
  },
  {
    id: "Qbw0E0ksRH8",
    title: "Nexora — The Future of Creative Production & Marketing",
    client: "Nexora",
    len: "01:33",
    category: "ai",
    tag: "Brand Vision · GenAI",
    aspect: "horizontal",
  },
  {
    id: "G5B-9PgWWO4",
    title: 'Nexora Brand Film — "Building What Moves Business"',
    client: "Nexora",
    len: "00:54",
    category: "ai",
    tag: "Brand Film · Production",
    aspect: "horizontal",
  },
  {
    id: "pt1-OdMbbu0",
    title: "How ChatGPT Actually Thinks | Tokenization & AI Explained (Hindi)",
    client: "Tech Explainer",
    len: "01:10",
    category: "ai",
    tag: "AI Explainer · Hindi",
    aspect: "horizontal",
  },
  {
    id: "zn0mtYPp5vM",
    title: "Are Paper Notes Getting Banned in India? The Truth About Polymer Currency",
    client: "FinTech Explainer",
    len: "01:09",
    category: "ai",
    tag: "Explainer · Motion",
    aspect: "horizontal",
  },
  {
    id: "KpeI_mdP-iU",
    title: "What Happens Inside an LED TV in 1 Second? (3D Animation)",
    client: "3D Animation",
    len: "01:09",
    category: "ai",
    tag: "3D Visuals · Tech",
    aspect: "horizontal",
  },
];

const CORPORATE_REELS: VideoItem[] = [
  // Edu Finn Vertical Reels (Official Channel: https://www.youtube.com/@EduFinn)
  {
    id: "DfVjmdD8Oo0",
    title: "PG Diploma to Master’s Degree — Student Success",
    client: "Edu Finn",
    len: "00:54",
    category: "corporate",
    tag: "Edu Finn Reel",
    aspect: "vertical",
  },
  {
    id: "TZAoX5OAuX8",
    title: "Study in Dubai — Pathway to France / USA Review",
    client: "Edu Finn",
    len: "00:46",
    category: "corporate",
    tag: "Edu Finn Reel",
    aspect: "vertical",
  },
  {
    id: "LZLGyPVfCqk",
    title: "Unfiltered Feedback from a Happy Student in Finland",
    client: "Edu Finn",
    len: "00:59",
    category: "corporate",
    tag: "Edu Finn Reel",
    aspect: "vertical",
  },
  {
    id: "1PXkS0YIn4g",
    title: "Finland Spouse Visa Success Story at Edu Finn",
    client: "Edu Finn",
    len: "00:38",
    category: "corporate",
    tag: "Edu Finn Reel",
    aspect: "vertical",
  },
  {
    id: "Tx5YEJAMjyM",
    title: "Congratulations to Ramanpreet Kaur for Finland Spouse Visa",
    client: "Edu Finn",
    len: "00:43",
    category: "corporate",
    tag: "Edu Finn Reel",
    aspect: "vertical",
  },
  {
    id: "QpoX4eBGDx4",
    title: "Left No Stone Unturned — Finland Spouse Visa Success",
    client: "Edu Finn",
    len: "00:48",
    category: "corporate",
    tag: "Edu Finn Reel",
    aspect: "vertical",
  },

  // Swift AMS Vertical Reels (Official Channel: https://www.youtube.com/@SwiftAMS)
  {
    id: "_-IVA13JMLA",
    title: "Master Your Notifications: Tailored Alerts Your Way",
    client: "Swift AMS",
    len: "00:41",
    category: "corporate",
    tag: "Swift AMS Reel",
    aspect: "vertical",
  },
  {
    id: "QI_LnzCfEKA",
    title: "Collaborate Seamlessly: Multiple Sub-Agent Logins Now Live",
    client: "Swift AMS",
    len: "00:35",
    category: "corporate",
    tag: "Swift AMS Reel",
    aspect: "vertical",
  },
  {
    id: "phqR0kyMaSE",
    title: "Customize Your Notifications with SwiftAMS CRM",
    client: "Swift AMS",
    len: "00:33",
    category: "corporate",
    tag: "Swift AMS Reel",
    aspect: "vertical",
  },
  {
    id: "4K-9YQNYxqk",
    title: "Track Every Login Session Securely in Real-Time",
    client: "Swift AMS",
    len: "00:38",
    category: "corporate",
    tag: "Swift AMS Reel",
    aspect: "vertical",
  },
  {
    id: "2fcoBEoggls",
    title: "Lead Migrations Across Branches with SwiftAMS",
    client: "Swift AMS",
    len: "00:30",
    category: "corporate",
    tag: "Swift AMS Reel",
    aspect: "vertical",
  },
  {
    id: "4C_FVNRcFFo",
    title: "Team Announcements: Direct, Timely & Effective",
    client: "Swift AMS",
    len: "00:32",
    category: "corporate",
    tag: "Swift AMS Reel",
    aspect: "vertical",
  },
];

const CORPORATE_FILMS: VideoItem[] = [
  {
    id: "qsdorOJX_KQ",
    title: "Pathway to France — Neeraj Marwaha",
    client: "Edu Finn",
    len: "08:23",
    category: "corporate",
    tag: "Corporate · Interview",
    aspect: "horizontal",
  },
  {
    id: "E_2gBwOA_LI",
    title: "Finland Spouse Visa — Ramanpreet Kaur",
    client: "Edu Finn",
    len: "05:15",
    category: "corporate",
    tag: "Client Story",
    aspect: "horizontal",
  },
  {
    id: "CMWVLkfhDV8",
    title: "Finland Spouse Success Stories 2024",
    client: "Edu Finn",
    len: "01:40",
    category: "corporate",
    tag: "Success Stories",
    aspect: "horizontal",
  },
  {
    id: "h7jDP07g5Wg",
    title: "From Studio Sets to Finnish Classrooms",
    client: "Edu Finn",
    len: "05:51",
    category: "corporate",
    tag: "Documentary",
    aspect: "horizontal",
  },
  {
    id: "eMOspLnw3C8",
    title: "Student Feedback — Study in Finland",
    client: "Edu Finn",
    len: "08:12",
    category: "corporate",
    tag: "Testimonial",
    aspect: "horizontal",
  },
  {
    id: "ZtpR21zK6FM",
    title: "Lead Migration Across Branches",
    client: "Swift AMS",
    len: "00:44",
    category: "corporate",
    tag: "Product Demo",
    aspect: "horizontal",
  },
  {
    id: "UNKwLmpR6vk",
    title: "Infopedia Documents Storage",
    client: "Swift AMS",
    len: "01:01",
    category: "corporate",
    tag: "Feature Reveal",
    aspect: "horizontal",
  },
  {
    id: "iglrTBTykjE",
    title: "Swift AMS — Partner of ICEF 2025",
    client: "Swift AMS",
    len: "00:28",
    category: "corporate",
    tag: "Event Promo",
    aspect: "horizontal",
  },
  {
    id: "B4_u3bJF1jo",
    title: "Upgrade to Swift AMS",
    client: "Swift AMS",
    len: "00:50",
    category: "corporate",
    tag: "Feature Promo",
    aspect: "horizontal",
  },
  {
    id: "y3Y0jligfkg",
    title: "Integrated Payment System Launch",
    client: "Swift AMS",
    len: "00:40",
    category: "corporate",
    tag: "Product Launch",
    aspect: "horizontal",
  },
  {
    id: "aCC87nVbR8E",
    title: "Unveiling Swift AMS",
    client: "Swift AMS",
    len: "00:29",
    category: "corporate",
    tag: "Brand Teaser",
    aspect: "horizontal",
  },
  {
    id: "raFlTw1bRhM",
    title: "Razorpay Integration Reveal",
    client: "Swift AMS",
    len: "01:12",
    category: "corporate",
    tag: "Fintech Integration",
    aspect: "horizontal",
  },
  {
    id: "Q5BDjeACCQ0",
    title: "Customizable QR Forms",
    client: "Swift AMS",
    len: "00:47",
    category: "corporate",
    tag: "Product Demo",
    aspect: "horizontal",
  },
];

const CORPORATE_VIDEOS: VideoItem[] = [...CORPORATE_REELS, ...CORPORATE_FILMS];

const VIDEOS: VideoItem[] = [...AI_VIDEOS, ...CORPORATE_VIDEOS];

type LightboxState =
  | { kind: "image"; item: GalleryItem; list?: GalleryItem[]; index?: number }
  | { kind: "video"; item: VideoItem; list?: VideoItem[]; index?: number }
  | null;

function Portfolio() {
  const [dark, setDark] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <div className="relative min-h-screen text-foreground overflow-x-hidden">
      <Nav dark={dark} setDark={setDark} />
      <main className="relative z-10 mx-auto max-w-[1120px] px-4 sm:px-6 pt-[52px]">
        <Hero />
        <ProofStrip />
        <Work
          onOpenImage={(item, list, index) => setLightbox({ kind: "image", item, list, index })}
          onOpenVideo={(item) => setLightbox({ kind: "video", item })}
        />
        <Services />
        <About />
        <Experience />
        <Skills />
        <AiVideosSection onOpen={(item) => setLightbox({ kind: "video", item })} />
        <Videos onOpen={(item) => setLightbox({ kind: "video", item })} />
        <Contact />

        <Footer />
      </main>

      <AnimatePresence>
        {lightbox && (
          <Lightbox
            key={lightbox.kind === "image" ? lightbox.item.id : lightbox.item.id}
            state={lightbox}
            onClose={() => setLightbox(null)}
            onNavigate={(dir) => {
              setLightbox((prev) => {
                if (!prev || prev.kind !== "image" || !prev.list || prev.index == null) return prev;
                const next = (prev.index + dir + prev.list.length) % prev.list.length;
                return { kind: "image", item: prev.list[next], list: prev.list, index: next };
              });
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Scroll progress + editorial marquee banner ---------- */

/* ---------- Studio Sticky Header & Accessible Drawer Nav ---------- */

function Nav({ dark, setDark }: { dark: boolean; setDark: (v: boolean) => void }) {
  const [active, setActive] = useState("intro");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ob = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) ob.observe(el);
    });
    return () => ob.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.body.style.overflow = "";
    setDrawerOpen(false);
    setActive(id);

    const el = document.getElementById(id);
    if (!el) return;

    const top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: "smooth" });

    if (window.history?.replaceState) {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const navGroups = [
    {
      label: "Work",
      items: [
        { id: "all-designs", label: "All Designs", tag: "Complete Archive", isRoute: true },
        { id: "work", label: "Selected Work", tag: "UI/UX & Design" },
        { id: "ai-videos", label: "AI Video & Motion", tag: "Films & Motion" },
        { id: "videos", label: "Client Reels", tag: "Motion & Social" },
      ],
    },
    {
      label: "Profile",
      items: [
        { id: "about", label: "About", tag: "Background" },
        { id: "services", label: "Services", tag: "What I Do" },
        { id: "skills", label: "Skills & Tools", tag: "UI/UX & Graphic" },
        { id: "experience", label: "Experience", tag: "2021 — Present" },
      ],
    },
    {
      label: "Contact & Links",
      items: [{ id: "contact", label: "Let's Work Together", tag: "Hire / Inquire" }],
    },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] h-[52px] apple-glass transition-[border-color] duration-300 border-b ${
          scrolled ? "border-border/70" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between px-4 sm:px-6">
          <a
            href="#intro"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("intro");
            }}
            className="flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-foreground text-[13px] font-bold text-background">
              A
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.01em] text-foreground">
              Arbaaz Khan
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 text-[13px]">
            {TOP_LINKS.map((l) =>
              l.route ? (
                <Link
                  key={l.id}
                  to="/all-designs"
                  className="text-foreground/75 transition-colors hover:text-foreground"
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(l.id);
                  }}
                  className={`transition-colors hover:text-foreground ${
                    active === l.id ? "font-semibold text-foreground" : "text-foreground/75"
                  }`}
                >
                  {l.label}
                </a>
              ),
            )}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              to="/resume"
              className="hidden sm:inline-flex min-h-[36px] items-center rounded-full px-3 text-[13px] font-medium text-foreground hover:bg-foreground/5"
            >
              Resume
            </Link>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contact");
              }}
              className="inline-flex min-h-[32px] items-center rounded-full bg-foreground px-3.5 text-[13px] font-medium text-background transition-colors hover:bg-foreground/85"
            >
              Let's Talk
            </a>
            <button
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Right Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-[120]" role="dialog" aria-modal="true">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-white/60 backdrop-blur-md"
            />

            {/* Slide-over panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 right-0 flex w-full max-w-md flex-col bg-popover border-l border-border/70 shadow-2xl overflow-y-auto"
            >
              {/* Drawer Top Header */}
              <div className="flex items-center justify-between border-b border-border/60 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground text-background font-display text-xs font-bold">
                    a
                  </span>
                  <div>
                    <span className="font-display font-bold text-base text-foreground">
                      Arbaaz K.
                    </span>
                    <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground">
                      UI/UX & Graphic Designer
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border/60 text-foreground hover:bg-foreground/10 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Navigation Links by Groups */}
              <div className="flex-1 px-6 py-6 space-y-6">
                {navGroups.map((group) => (
                  <div key={group.label} className="space-y-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-highlight font-semibold px-2 mb-2">
                      {group.label}
                    </p>
                    {group.items.map((item) =>
                      item.isRoute ? (
                        <Link
                          key={item.id}
                          to="/all-designs"
                          onClick={() => setDrawerOpen(false)}
                          className="group flex items-center justify-between rounded-xl px-3 py-2.5 transition-all text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
                        >
                          <span className="font-display text-lg flex items-center gap-2">
                            <Palette size={16} className="text-highlight" />
                            {item.label}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[9.5px] uppercase tracking-wider text-highlight group-hover:underline">
                              {item.tag}
                            </span>
                            <ArrowUpRight
                              size={14}
                              className="opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                            />
                          </div>
                        </Link>
                      ) : (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(item.id);
                          }}
                          className={`group flex items-center justify-between rounded-xl px-3 py-2.5 transition-all ${
                            active === item.id
                              ? "bg-foreground/10 text-foreground font-medium"
                              : "text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
                          }`}
                        >
                          <span className="font-display text-lg">{item.label}</span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[9.5px] uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors">
                              {item.tag}
                            </span>
                            <ArrowUpRight
                              size={14}
                              className="opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                            />
                          </div>
                        </a>
                      ),
                    )}
                  </div>
                ))}

                {/* Direct Links */}
                <div className="pt-2 border-t border-border/60 space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground font-semibold px-2 mb-2">
                    Direct Contact
                  </p>
                  <a
                    href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("Hi Arbaaz, I saw your portfolio and would like to connect.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
                  >
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      WhatsApp (+91 8527766839)
                    </span>
                    <ArrowUpRight size={13} className="opacity-40" />
                  </a>
                  <a
                    href="mailto:arbaazsince2002@gmail.com"
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
                  >
                    <span>arbaazsince2002@gmail.com</span>
                    <ArrowUpRight size={13} className="opacity-40" />
                  </a>
                  <a
                    href="tel:+918527766839"
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
                  >
                    <span>Call: +91 8527766839</span>
                    <ArrowUpRight size={13} className="opacity-40" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/arbaaz-designer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
                  >
                    <span>LinkedIn Profile</span>
                    <ArrowUpRight size={13} className="opacity-40" />
                  </a>
                </div>

                <div className="pt-2">
                  <Link
                    to="/resume"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-background transition-colors hover:bg-foreground/85"
                  >
                    <FileText size={14} /> Open Resume (PDF)
                  </Link>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="border-t border-border/60 px-6 py-4 text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                  Gurugram, Haryana · Available for UI/UX & Design roles
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function Placeholder({
  label,
  ratio = "aspect-video",
  variant = 1,
  badge,
  src,
  fit = "cover",
}: {
  label: string;
  ratio?: string;
  variant?: 1 | 2 | 3;
  badge?: string;
  src?: string;
  fit?: "cover" | "contain";
}) {
  const grad =
    variant === 1
      ? "placeholder-grad"
      : variant === 2
        ? "placeholder-grad-2"
        : "placeholder-grad-3";

  return (
    <div
      className={`group/ph relative ${ratio} w-full overflow-hidden rounded-2xl border border-border/60 ${src ? "bg-foreground/[0.04]" : grad}`}
    >
      {src ? (
        <img
          src={src}
          alt={label}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full ${fit === "contain" ? "object-contain p-4" : "object-cover"} transition-transform duration-500 group-hover/ph:scale-[1.03]`}
        />
      ) : (
        <>
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 50%, transparent 40%, oklch(1 0 0 / 0.05) 41%, transparent 42%), radial-gradient(circle at 50% 50%, transparent 60%, oklch(1 0 0 / 0.04) 61%, transparent 62%)",
            }}
          />
          <div className="absolute inset-0 animate-shine" />
        </>
      )}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3 text-[10px] font-mono uppercase tracking-[0.08em] text-white">
        <span className="rounded-full bg-black/55 px-2 py-1 backdrop-blur">{badge ?? "Work"}</span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 transition-opacity group-hover/ph:opacity-100">
        <p className="font-display text-sm text-white">{label}</p>
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */

const socialAssets = import.meta.glob<string>("../assets/social/*.webp", {
  eager: true,
  import: "default",
});

const ShowreelPlayer = lazy(() => import("@/components/showreel/ShowreelPlayer"));

const SHOWREEL_PROPS = {
  portrait: arbaazHero,
  web: [
    portfolioAsset("89f4f8_ee57029d078240ca8c3c9e1ed40e7604~mv2.webp"),
    portfolioAsset("89f4f8_6a0b4184fb1e475fb76eeffc8953ce23~mv2.webp"),
  ],
  mobile: [
    "96b6d7c6da044e5e8020b3851cb9ed32",
    "e97d8c214ec346d799428ddb6e0a8ba8",
    "c067b70bc9d54813ba0f1483bd495c89",
    "85f6f09987fa469ab6e7728662f9eb41",
  ].map((h) => portfolioAsset(`89f4f8_${h}~mv2.webp`)),
  social: [
    "swiftams_ig_01",
    "swiftams_ig_03",
    "swiftams_ig_04",
    "swiftams_ig_10",
    "swiftams_ig_06",
    "swiftams_ig_09",
    "swiftams_ig_02",
    "swiftams_ig_11",
  ].map((n) => socialAssets[`../assets/social/${n}.webp`]),
  print: [
    "drive_swiftams_1.webp",
    "drive_metropolia_1.webp",
    "drive_edufinn_1.webp",
    "drive_turku_1.webp",
    "drive_swiftams_3.webp",
  ].map(brochurePageUrl),
  brand: [portfolioAsset("89f4f8_ca3694966e014708a64fce392f994256~mv2.webp")],
};

function Showreel() {
  const ref = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Defer the Remotion chunk until the hero text has painted.
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setMount(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="profile-card relative mt-12 sm:mt-14 aspect-video w-full overflow-hidden rounded-[22px] sm:rounded-[32px] light-drift shadow-[0_40px_100px_-40px_rgba(0,0,0,0.45)]"
    >
      <img
        src={SHOWREEL_PROPS.web[0]}
        alt="Showreel of Arbaaz Khan's UI/UX, graphic design and motion work"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {mount && (
        <Suspense fallback={null}>
          <div className="absolute inset-0">
            <ShowreelPlayer inputProps={SHOWREEL_PROPS} />
          </div>
        </Suspense>
      )}
    </motion.div>
  );
}

const HERO_ROLES = ["UI/UX Design", "Graphic Design", "AI Video & Motion"];

function Hero() {
  return (
    <section id="intro" className="relative pt-14 pb-10 sm:pt-20 sm:pb-14 md:pt-24 text-center">
      <div className="hero-content flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3.5 py-1.5 text-[13px] sm:text-sm text-muted-foreground"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Available for full-time &amp; freelance
        </motion.span>

        <h1 className="mt-6 text-display text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.04] tracking-[-0.035em]">
          {["UI/UX Designer", "& Graphic Designer"].map((line, i) => (
            <motion.span
              key={line}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`block ${i ? "text-highlight" : "text-foreground"}`}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.ul
          initial="h"
          animate="s"
          variants={{ s: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } } }}
          className="mt-5 flex flex-wrap justify-center gap-2"
        >
          {HERO_ROLES.map((r) => (
            <motion.li
              key={r}
              variants={{ h: { opacity: 0, y: 10 }, s: { opacity: 1, y: 0 } }}
              className="rounded-full bg-muted px-3.5 py-1.5 text-sm font-medium text-foreground"
            >
              {r}
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-6"
        >
          <a
            href="#work"
            className="inline-flex min-h-[48px] items-center rounded-full bg-foreground px-7 text-[17px] font-medium text-background transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            View My Work
          </a>
          <a
            href="#ai-videos"
            className="inline-flex min-h-[44px] items-center gap-1 text-[17px] font-medium text-highlight hover:underline"
          >
            AI Videos <ChevronRight size={18} />
          </a>
        </motion.div>
      </div>

      <Showreel />
    </section>
  );
}

/* ---------- Proof strip: key numbers + clients ---------- */

const PROOF_STATS = [
  { n: 4, label: "Years of UI/UX in Figma" },
  { n: 200, label: "Posters, banners & print" },
  { n: 150, label: "SwiftAMS marketing creatives" },
  { n: 50, label: "Video edits & AI videos" },
];

function ProofStrip() {
  return (
    <section aria-label="Track record" className="pt-6 sm:pt-10">
      <div className="grid grid-cols-2 md:grid-cols-4 border-y border-border">
        {PROOF_STATS.map((s, i) => (
          <div
            key={s.label}
            className={`px-2 py-6 sm:py-7 text-center ${i % 2 === 1 ? "border-l border-border" : ""} ${
              i >= 2 ? "border-t md:border-t-0 border-border" : ""
            } ${i === 2 ? "md:border-l" : ""}`}
          >
            <p className="text-display text-4xl sm:text-[2.75rem] leading-none">
              <CountUp end={s.n} decimals={0} />
              <span className="text-highlight">+</span>
            </p>
            <p className="mt-2 text-[13px] sm:text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="pt-6 text-center text-sm sm:text-[15px] font-semibold text-muted-foreground">
        <span className="mr-2 font-normal opacity-80">Worked with</span>
        SwiftAMS · Edu Finn · Digital Cappuccino · Shiv Nadar School
      </p>
    </section>
  );
}

const ABOUT_CARDS = [
  { key: "UI/UX Design", val: "Web · Mobile · SaaS / CRM", Icon: Layout },
  { key: "Graphic Design", val: "Branding · Campaigns · Print", Icon: PenTool },
  { key: "AI Video & Motion", val: "Reels · Promos · AI Production", Icon: Film },
  { key: "Tools", val: "Figma · Photoshop · After Effects", Icon: Wrench },
  { key: "Experience", val: "4+ Years · Design Practice", Icon: Briefcase },
  { key: "Based In", val: "Gurugram, Haryana · India", Icon: MapPin },
];

function About() {
  return (
    <section id="about" className="pt-24 sm:pt-32">
      <p className="text-eyebrow">About</p>
      <div className="mt-8 sm:mt-10 grid gap-8 md:grid-cols-12 md:gap-14 items-center">
        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] bg-muted">
            <img
              src={arbaazHero}
              alt="Arbaaz Khan — UI/UX & Graphic Designer"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="md:col-span-7">
          <Reveal
            as="h2"
            className="text-display text-[2rem] sm:text-4xl lg:text-[2.75rem] leading-[1.12]"
          >
            I'm Arbaaz, a multidisciplinary designer focused on{" "}
            <span className="text-highlight">UI/UX and graphic design</span>.
          </Reveal>
          <p className="mt-5 text-base sm:text-[1.1875rem] leading-relaxed text-muted-foreground">
            My primary focus is UI/UX design, where I work on complex digital experiences and
            product interfaces — CRM dashboards, user flows, wireframes and prototypes across web
            and mobile for SwiftAMS and other digital products.
          </p>

          <dl className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-px overflow-hidden rounded-[20px] border border-border bg-border">
            {ABOUT_CARDS.map((c) => (
              <div key={c.key} className="bg-background p-4">
                <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
                  <c.Icon size={12} />
                  {c.key}
                </dt>
                <dd className="mt-1 text-sm sm:text-[15px] font-semibold text-foreground">
                  {c.val}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services / What I Do ---------- */

const SERVICE_VISUALS = [
  portfolioAsset("89f4f8_ee57029d078240ca8c3c9e1ed40e7604~mv2.webp"),
  socialAssets["../assets/social/swiftams_ig_06.webp"],
  videoThumbnail("LrMCGWSneo4"),
];

function Services() {
  return (
    <section id="services" className="pt-24 sm:pt-32">
      <Reveal className="max-w-3xl">
        <p className="text-eyebrow">What I Do</p>
        <h2 className="mt-2 text-display text-[2.375rem] sm:text-5xl lg:text-[3.5rem]">
          Specialized services across <span className="text-highlight">design &amp; motion</span>.
        </h2>
      </Reveal>

      <div className="mt-10 sm:mt-12 grid gap-4 md:grid-cols-3">
        {SERVICES.map((s, i) => (
          <motion.article
            key={s.no}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col overflow-hidden rounded-[28px] border border-border bg-surface"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-muted">
              <img
                src={SERVICE_VISUALS[i]}
                alt={s.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-highlight backdrop-blur">
                <s.Icon size={20} />
              </span>
            </div>
            <div className="p-6 sm:p-7">
              <h3 className="text-2xl font-bold tracking-[-0.02em] text-foreground">{s.title}</h3>
              <p className="mt-1 text-sm font-semibold text-highlight">{s.subtitle}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {s.offerings.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1 rounded-full bg-foreground/[0.05] px-2.5 py-1 text-[13px] text-foreground"
                  >
                    <Check size={12} className="text-highlight" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Skills & Tools ---------- */

import figmaLogo from "@/assets/tools/figma.png";
import photoshopLogo from "@/assets/tools/photoshop.png";
import illustratorLogo from "@/assets/tools/illustrator.png";
import indesignLogo from "@/assets/tools/indesign.png";
import xdLogo from "@/assets/tools/xd.png";
import premiereproLogo from "@/assets/tools/premierepro.png";
import aftereffectsLogo from "@/assets/tools/aftereffects.png";
import canvaLogo from "@/assets/tools/canva.jpg";
import chatgptLogo from "@/assets/tools/chatgpt.png";
import claudeLogo from "@/assets/tools/claude.png";
import geminiLogo from "@/assets/tools/gemini.jpg";
import cursorLogo from "@/assets/tools/cursor.png";
import lovableLogo from "@/assets/tools/lovable.jpg";
import midjourneyLogo from "@/assets/tools/midjourney.png";

interface SkillItem {
  name: string;
  logo?: string;
  icon?: ComponentType<{ className?: string; size?: number }>;
  link?: string;
}

interface SkillTrackData {
  id: string;
  label: string;
  caption?: string;
  items: SkillItem[];
}

const SKILL_TRACKS: SkillTrackData[] = [
  {
    id: "design-tools",
    label: "Design & Motion Tools",
    items: [
      { name: "Figma", logo: figmaLogo, link: "https://www.figma.com/" },
      {
        name: "Adobe Photoshop",
        logo: photoshopLogo,
        link: "https://www.adobe.com/products/photoshop.html",
      },
      {
        name: "Adobe Illustrator",
        logo: illustratorLogo,
        link: "https://www.adobe.com/products/illustrator.html",
      },
      {
        name: "Adobe InDesign",
        logo: indesignLogo,
        link: "https://www.adobe.com/products/indesign.html",
      },
      { name: "Adobe XD", logo: xdLogo, link: "https://www.adobe.com/products/xd.html" },
      {
        name: "Adobe Premiere Pro",
        logo: premiereproLogo,
        link: "https://www.adobe.com/products/premiere.html",
      },
      {
        name: "Adobe After Effects",
        logo: aftereffectsLogo,
        link: "https://www.adobe.com/products/aftereffects.html",
      },
      { name: "Canva", logo: canvaLogo, link: "https://www.canva.com/" },
      { name: "CapCut", icon: Film, link: "https://www.capcut.com/" },
    ],
  },
  {
    id: "ai-tools",
    label: "AI Generation & Creation Tools",
    items: [
      { name: "ChatGPT", logo: chatgptLogo, link: "https://chatgpt.com/" },
      { name: "Claude", logo: claudeLogo, link: "https://claude.ai/" },
      { name: "Gemini", logo: geminiLogo, link: "https://gemini.google.com/" },
      {
        name: "Adobe Firefly",
        logo: photoshopLogo,
        link: "https://www.adobe.com/products/firefly.html",
      },
      { name: "Figma AI", logo: figmaLogo, link: "https://www.figma.com/ai/" },
      { name: "Canva AI", logo: canvaLogo, link: "https://www.canva.com/ai/" },
      { name: "Cursor", logo: cursorLogo, link: "https://cursor.com/" },
      { name: "Lovable", logo: lovableLogo, link: "https://lovable.dev/" },
      { name: "Midjourney", logo: midjourneyLogo, link: "https://www.midjourney.com/" },
      { name: "Runway", icon: Sparkles, link: "https://runwayml.com/" },
      { name: "Kling", icon: Sparkles, link: "https://klingai.com/" },
      { name: "Luma Dream Machine", icon: Sparkles, link: "https://lumalabs.ai/dream-machine" },
      { name: "ElevenLabs", icon: Sparkles, link: "https://elevenlabs.io/" },
    ],
  },
  {
    id: "core-ux",
    label: "Core UI/UX & Design Skills",
    items: [
      { name: "Product Design", icon: Layout },
      { name: "UI Design", icon: Smartphone },
      { name: "UX Design", icon: Layers },
      { name: "Design Thinking", icon: Compass },
      { name: "User Flows", icon: Workflow },
      { name: "Wireframing", icon: PenTool },
      { name: "Interactive Prototyping", icon: MousePointer },
      { name: "Design Systems", icon: Atom },
      { name: "Information Architecture", icon: Network },
      { name: "SaaS/CRM Design", icon: Building2 },
      { name: "Landing Pages", icon: Monitor },
    ],
  },
  {
    id: "ai-workflow",
    label: "AI Workflows & Motion",
    items: [
      { name: "AI-assisted UI Design", icon: Wand2 },
      { name: "AI-assisted Wireframing", icon: Cpu },
      { name: "Prompt Engineering", icon: Bot },
      { name: "AI Image Generation", icon: Palette },
      { name: "AI Video Creation", icon: Clapperboard },
      { name: "Motion Graphics", icon: Video },
      { name: "Brand Identity", icon: Heart },
    ],
  },
];

function SkillTrack({
  label,
  index,
  caption,
  items,
}: {
  label: string;
  index: string;
  caption?: string;
  items: SkillItem[];
}) {
  return (
    <div className="py-4 border-b border-border/40 last:border-b-0 space-y-2.5">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-highlight font-semibold">
            {index}
          </span>
          <span className="text-[15px] font-semibold text-foreground">{label}</span>
        </div>
        {caption && <p className="font-mono text-[10px] text-muted-foreground italic">{caption}</p>}
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {items.map((item, i) => {
          const pillContent = (
            <>
              {item.logo ? (
                <img
                  src={item.logo}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  className="h-4 w-4 shrink-0 rounded-sm object-contain"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              ) : item.icon ? (
                <item.icon size={14} className="shrink-0 text-foreground/70" />
              ) : (
                <Sparkles size={13} className="shrink-0 text-highlight" />
              )}
              <span className="text-foreground">{item.name}</span>
            </>
          );

          const pillClasses =
            "inline-flex min-h-[34px] items-center gap-2 px-3 rounded-full border border-border bg-background text-[13px] font-medium transition-colors duration-200 hover:border-foreground/40";

          return item.link ? (
            <a
              key={`${item.name}-${i}`}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className={pillClasses}
            >
              {pillContent}
            </a>
          ) : (
            <span key={`${item.name}-${i}`} className={pillClasses}>
              {pillContent}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="pt-24 sm:pt-32">
      <div className="mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="text-eyebrow mb-2 sm:mb-3">Skills & Tools</p>
          <h2 className="mt-2 text-display text-[2.375rem] sm:text-5xl lg:text-[3.5rem]">
            Product craft, <em className="text-highlight not-italic">design tools</em> &amp; AI
            workflows.
          </h2>
        </div>
      </div>

      <div className="rounded-[28px] border border-border bg-surface p-5 sm:p-7 md:p-8 space-y-1">
        {SKILL_TRACKS.map((track, i) => (
          <SkillTrack
            key={track.id}
            label={track.label}
            index={String(i + 1).padStart(2, "0")}
            caption={track.caption}
            items={track.items}
          />
        ))}
      </div>
    </section>
  );
}

/* ---------- Experience ---------- */

type JobLink = { label: string; href: string };
type Job = {
  company: string;
  role: string;
  period: string;
  chip?: string;
  subtitle?: string;
  summary: string;
  Icon: ComponentType<{ className?: string; size?: number }>;
  links?: JobLink[];
};

const EXPERIENCE: Job[] = [
  {
    company: "SwiftAMS (Study Abroad CRM)",
    role: "Visual & Graphic Designer",
    period: "2023 – Present",
    chip: "UI/UX · Product Design · Graphic Design",
    summary:
      "Primary UI/UX designer on a SaaS study-abroad CRM platform — designing CRM interfaces, dashboards, user flows, wireframes and interactive Figma prototypes for web and mobile (iOS & Android). Also designed brand identity, 150+ marketing creatives, promotional posters, event banners and product video content.",
    Icon: Briefcase,
    links: [
      { label: "Website", href: "https://www.swiftams.com/" },
      { label: "CRM", href: "https://app.swiftams.com/login" },
      { label: "Instagram", href: "https://www.instagram.com/swiftams/" },
      {
        label: "Agency App · Android",
        href: "https://play.google.com/store/apps/details?id=com.codexplabs.swiftcounsellorapp&pli=1",
      },
      {
        label: "Agency App · iOS",
        href: "https://apps.apple.com/in/app/swiftams-business/id6451433255",
      },
      {
        label: "Student App · Android",
        href: "https://play.google.com/store/apps/details?id=com.swiftams.swiftmobileapp",
      },
      { label: "Student App · iOS", href: "https://apps.apple.com/in/app/swiftams/id6469041818" },
      {
        label: "B2B Hub · Android",
        href: "https://play.google.com/store/apps/details?id=com.swiftams.swifthubapp",
      },
      { label: "B2B Hub · iOS", href: "https://apps.apple.com/us/app/swiftams-hub/id6474495227" },
    ],
  },
  {
    company: "Edu Finn",
    role: "Contract Graphic Designer",
    period: "2025 – Present",
    chip: "Freelancing",
    summary:
      "Designed multi-page brochures, event standees, promotional posters, and social media ad creatives. Produced, edited, and sound-designed high-retention vertical reels, student testimonial films, and marketing video campaigns for European university programs.",
    Icon: Layers,
    links: [
      { label: "Instagram", href: "https://www.instagram.com/edu_finn/" },
      { label: "YouTube", href: "https://www.youtube.com/@EduFinn" },
    ],
  },
  {
    company: "Digital Cappuccino",
    role: "Creative Designer",
    period: "Jul 2024 – Dec 2024",
    chip: "Freelancing · 6 months",
    summary:
      "Designed high-converting ad banners, social media campaigns, promotional graphics, and brand assets. Managed creative direction and content calendars across multi-channel client accounts.",
    Icon: Coffee,
    links: [{ label: "Website", href: "https://www.digitalcappuccino.com/" }],
  },
  {
    company: "Shiv Nadar School, Gurgaon",
    role: "Administrative Coordinator",
    subtitle: "Administration & Management Office",
    period: "2021 – Jun 2023",
    chip: "2.5 yrs",
    summary:
      "K-12 campus office administration and student/parent lifecycle support. Managed confidential student records, documentation, and compliance files. Coordinated inter-departmental schedules, meetings, and major school events. Handled vendor follow-ups, inventory, and administrative logistics with daily cross-functional communication between leadership, faculty, and families.",
    Icon: Building2,
  },
  {
    company: "Independent Projects",
    role: "UI/UX Designer & Graphic Artist",
    period: "2021",
    summary:
      "Designed web and mobile app interfaces, wireframes, and interactive prototypes. Produced promotional video edits, motion graphics, and distinctive brand identities for startups and creators.",
    Icon: Layers,
  },
];

function Experience() {
  return (
    <section id="experience" className="pt-24 sm:pt-32">
      <div className="max-w-3xl">
        <p className="text-eyebrow">Experience</p>
        <h2 className="mt-2 text-display text-[2.375rem] sm:text-5xl lg:text-[3.5rem]">
          Experience across{" "}
          <span className="text-highlight">product design &amp; visual communication</span>.
        </h2>
      </div>

      <ol className="mt-10 sm:mt-12 border-t border-border">
        {EXPERIENCE.map((job) => (
          <motion.li
            key={job.company}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-2 border-b border-border py-7 sm:py-8 md:grid-cols-[180px_1fr_auto] md:gap-8"
          >
            <p className="text-[15px] font-medium text-muted-foreground">{job.period}</p>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-foreground">
                {job.company}
              </h3>
              <p className="mt-0.5 text-base sm:text-[17px] font-semibold text-highlight">
                {job.role}
                {job.subtitle && (
                  <span className="font-normal text-muted-foreground"> · {job.subtitle}</span>
                )}
              </p>
              <details className="group/d mt-3 max-w-2xl">
                <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground [&::-webkit-details-marker]:hidden">
                  Details
                  <ChevronRight size={14} className="transition-transform group-open/d:rotate-90" />
                </summary>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  {job.summary}
                </p>
              </details>
              {job.links && job.links.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-full bg-muted px-3 text-xs font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
                    >
                      {l.label}
                      <ArrowUpRight size={12} />
                    </a>
                  ))}
                </div>
              )}
            </div>
            {job.chip && (
              <span className="h-fit w-fit rounded-full border border-border px-3 py-1.5 text-[13px] font-semibold text-foreground md:justify-self-end">
                {job.chip}
              </span>
            )}
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Gallery (grouped by category, aligned & always-visible) ---------- */

const CATEGORY_ORDER = ["Brand", "Social", "Print", "UI/UX"] as const;

// Per-category visual settings — uniform ratio + grid so every tile aligns
// and `object-contain` guarantees the full artwork stays visible.
const CATEGORY_CONFIG: Record<
  string,
  {
    ratio: string;
    grid: string;
    fit: "cover" | "contain";
    eyebrow: string;
    title: string;
    blurb: string;
    postsLabel: string;
  }
> = {
  Brand: {
    ratio: "aspect-[4/3]",
    grid: "grid-cols-2 md:grid-cols-3",
    fit: "contain",
    eyebrow: "Identity & Brand Systems",
    title: "Brand & Logos",
    blurb:
      "Crafting distinctive brand identities that build recognition and trust. Each mark balances strategy, typography and form — designed to scale across every touchpoint a brand lives on.",
    postsLabel: "Brand Marks",
  },
  Social: {
    ratio: "aspect-[4/5]",
    grid: "grid-cols-2 md:grid-cols-4 lg:grid-cols-5",
    fit: "contain",
    eyebrow: "Strategic Digital Engagement",
    title: "Social Media",
    blurb:
      "In the contemporary digital landscape, visual impact is paramount. I curate sophisticated social media assets that harmonize with strict brand guidelines while driving user engagement — high-conversion creatives for LinkedIn, Instagram and corporate digital channels.",
    postsLabel: "Social Media Posts",
  },
  Print: {
    ratio: "aspect-[3/4]",
    grid: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
    fit: "contain",
    eyebrow: "Tactile Brand Storytelling",
    title: "Print Media",
    blurb:
      "Print is where craft meets permanence. Brochures, covers, standees and collateral — each piece engineered with hierarchy, grid and material in mind so the story holds up in the hand.",
    postsLabel: "Print Collateral",
  },
  "UI/UX": {
    ratio: "aspect-[16/10]",
    grid: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    fit: "contain",
    eyebrow: "Interfaces with Intent",
    title: "UI / UX Design",
    blurb:
      "Designing digital products where usability and aesthetics co-exist. Marketing landings, dashboards and product surfaces built around clarity, rhythm and conversion.",
    postsLabel: "Web & Product",
  },
  Mobile: {
    ratio: "aspect-[9/16]",
    grid: "grid-cols-2 md:grid-cols-4 lg:grid-cols-5",
    fit: "contain",
    eyebrow: "Mobile-First Experiences",
    title: "Mobile App",
    blurb:
      "End-to-end app screens designed for thumb-zone ergonomics and quick comprehension. From onboarding to dense data views, every screen earns its place.",
    postsLabel: "App Screens",
  },
};

/* ---------- Work: category-wise, uniform, fully visible ---------- */

const socialList = (brand: "swiftams" | "edufinn") =>
  Object.entries(socialAssets)
    .filter(([k]) => k.includes(`/${brand}_ig_`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, url], i) => ({
      id: `${brand}-ig-${i + 1}`,
      label: `${brand === "swiftams" ? "SwiftAMS" : "Edu Finn"} · Post ${String(i + 1).padStart(2, "0")}`,
      category: "Social",
      ratio: "aspect-[4/5]",
      variant: 1 as const,
      src: url,
    }));

const brochureItems = (): GalleryItem[] =>
  BROCHURES.flatMap((b) =>
    [b.cover, ...b.pages].map((src, i) => ({
      id: `${b.id}-${i}`,
      label: `${b.name} · ${i === 0 ? "Cover" : `Page ${i + 1}`}`,
      category: "Print",
      ratio: "aspect-[1/1.414]",
      variant: 1 as const,
      src,
    })),
  );

type WorkGroup = {
  title: string;
  items: GalleryItem[];
  /** Tile shape — matches the artwork so nothing is cut off. */
  ratio: string;
  fit: "cover" | "contain";
  cols: string;
  /** How many to show in the "All" overview (full rows only). */
  preview: number;
};
type WorkCat = { key: string; label: string; groups: WorkGroup[] };

const byCat = (c: string) => GALLERY.filter((g) => g.category === c);

const WORK_CATS: WorkCat[] = [
  {
    key: "uiux",
    label: "UI/UX",
    groups: [
      {
        title: "Web & SaaS",
        items: [...byCat("UI/UX"), ...byCat("Mobile").filter((m) => m.id === "m1")],
        ratio: "aspect-[16/10]",
        fit: "contain",
        cols: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        preview: 3,
      },
      {
        title: "Mobile App",
        items: byCat("Mobile").filter((m) => m.id !== "m1"),
        ratio: "aspect-[1026/2032]",
        fit: "cover",
        cols: "grid-cols-2 sm:grid-cols-4 lg:grid-cols-7",
        preview: 7,
      },
    ],
  },
  {
    key: "social",
    label: "Social Media",
    groups: [
      {
        title: "SwiftAMS",
        items: [...socialList("swiftams"), ...GALLERY.filter((g) => /^s\d|^ss/.test(g.id))],
        ratio: "aspect-[4/5]",
        fit: "contain",
        cols: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
        preview: 10,
      },
      {
        title: "Edu Finn",
        items: [...socialList("edufinn"), ...GALLERY.filter((g) => g.id.startsWith("se"))],
        ratio: "aspect-[4/5]",
        fit: "contain",
        cols: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
        preview: 10,
      },
    ],
  },
  {
    key: "print",
    label: "Print",
    groups: [
      {
        title: "Brochures",
        items: brochureItems(),
        ratio: "aspect-[1/1.414]",
        fit: "cover",
        cols: "grid-cols-2 sm:grid-cols-4 lg:grid-cols-6",
        preview: 12,
      },
      {
        title: "Spreads & Standees",
        items: byCat("Print"),
        ratio: "aspect-[16/10]",
        fit: "contain",
        cols: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
        preview: 4,
      },
    ],
  },
  {
    key: "brand",
    label: "Branding",
    groups: [
      {
        title: "Logos & Identity",
        items: byCat("Brand"),
        ratio: "aspect-[1294/742]",
        fit: "cover",
        cols: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
        preview: 4,
      },
    ],
  },
];

function WorkTile({
  item,
  ratio,
  fit,
  onOpen,
  i,
}: {
  item: GalleryItem;
  ratio: string;
  fit: "cover" | "contain";
  onOpen: () => void;
  i: number;
}) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative block w-full overflow-hidden rounded-[20px] bg-muted ${ratio} focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight`}
      aria-label={`Open ${item.label}`}
    >
      <img
        src={item.src}
        alt={item.label}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${
          fit === "contain" ? "object-contain" : "object-cover object-top"
        }`}
      />
      <span className="pointer-events-none absolute inset-x-2 bottom-2 translate-y-2 rounded-full bg-white/90 px-3 py-1 text-left text-[11px] font-semibold text-neutral-900 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 truncate">
        {item.label}
      </span>
    </motion.button>
  );
}

function Work({
  onOpenImage,
}: {
  onOpenImage: (item: GalleryItem, list?: GalleryItem[], index?: number) => void;
  onOpenVideo?: (item: VideoItem) => void;
}) {
  const [active, setActive] = useState<string>("all");
  const cats = active === "all" ? WORK_CATS : WORK_CATS.filter((c) => c.key === active);

  return (
    <section id="work" className="relative pt-24 sm:pt-32">
      <div id="gallery" className="absolute -top-24 left-0" aria-hidden />
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <p className="text-eyebrow">Portfolio</p>
          <h2 className="mt-2 text-display text-[2.375rem] sm:text-5xl lg:text-[3.5rem]">
            Selected <span className="text-highlight">Work</span>.
          </h2>
        </Reveal>
        <Link
          to="/all-designs"
          className="inline-flex items-center gap-0.5 text-[17px] font-medium text-highlight hover:underline"
        >
          All Designs <ChevronRight size={18} />
        </Link>
      </div>

      <div className="sticky top-[60px] z-30 mt-8 -mx-1 px-1">
        <div
          role="tablist"
          aria-label="Filter work"
          className="inline-flex max-w-full gap-0.5 overflow-x-auto rounded-full bg-muted/90 p-1 backdrop-blur-xl"
        >
          {[{ key: "all", label: "All" }, ...WORK_CATS].map((c) => {
            const on = active === c.key;
            return (
              <button
                key={c.key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(c.key)}
                className={`relative min-h-[36px] whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors duration-200 ${
                  on ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="work-tab-pill"
                    className="absolute inset-0 rounded-full bg-background shadow-[0_1px_4px_rgba(0,0,0,0.12)]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 space-y-16"
        >
          {cats.map((cat) => (
            <div key={cat.key} className="space-y-10">
              {active === "all" && (
                <div className="flex items-baseline justify-between border-b border-border pb-3">
                  <h3 className="text-2xl sm:text-[1.75rem] font-bold tracking-[-0.02em]">
                    {cat.label}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActive(cat.key)}
                    className="inline-flex items-center text-[15px] font-medium text-highlight hover:underline"
                  >
                    See all <ChevronRight size={16} />
                  </button>
                </div>
              )}
              {cat.groups.map((g) => {
                const shown = active === "all" ? g.items.slice(0, g.preview) : g.items;
                return (
                  <div key={g.title}>
                    <p className="mb-4 flex items-center gap-2 text-[15px] font-semibold text-muted-foreground">
                      {g.title}
                      <span className="rounded-full bg-muted px-2 py-0.5 text-xs">
                        {g.items.length}
                      </span>
                    </p>
                    <div className={`grid gap-3 sm:gap-4 ${g.cols}`}>
                      {shown.map((item, i) => (
                        <WorkTile
                          key={item.id}
                          item={item}
                          ratio={g.ratio}
                          fit={g.fit}
                          i={i}
                          onOpen={() => onOpenImage(item, g.items, g.items.indexOf(item))}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

function AiVideosSection({ onOpen }: { onOpen: (v: VideoItem) => void }) {
  const [inlinePlayingId, setInlinePlayingId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleVideos = showAll ? AI_VIDEOS : AI_VIDEOS.slice(0, 6);

  return (
    <section id="ai-videos" className="pt-24 sm:pt-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-12 max-w-3xl text-center"
      >
        <p className="text-eyebrow mb-2">Generative AI & Motion Direction</p>
        <h2 className="text-display text-[2.375rem] sm:text-5xl lg:text-[3.5rem] text-foreground">
          AI Video <span className="text-highlight">Lab</span>
        </h2>
        <p className="mt-3 text-[15px] font-medium text-foreground/80">
          15 Speculative Commercials · 3D Product Reels · Automotive Cinematics
        </p>
      </motion.div>

      <div className="mb-10 flex items-center justify-center gap-4">
        <span className="h-px w-10 bg-border" />
        <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          Curated <span className="text-highlight">AI Films</span>
        </h3>
        <span className="h-px w-10 bg-border" />
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
          {String(AI_VIDEOS.length).padStart(2, "0")} videos
        </span>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleVideos.map((v, i) => {
          const isPlayingInline = inlinePlayingId === v.id;

          return (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:border-border hover:shadow-[0_20px_60px_-24px_rgba(0,0,0,0.35)]"
            >
              {/* Media container */}
              <div className="relative aspect-video w-full overflow-hidden light-drift">
                {isPlayingInline ? (
                  <div className="relative h-full w-full">
                    <iframe
                      src={`https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0`}
                      title={v.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                    />
                    <button
                      type="button"
                      onClick={() => setInlinePlayingId(null)}
                      className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-mono text-white backdrop-blur hover:bg-black"
                      title="Stop inline playback"
                    >
                      <X size={12} />
                      <span>Stop</span>
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => setInlinePlayingId(v.id)}
                    className="group/thumb relative h-full w-full cursor-pointer"
                  >
                    <img
                      src={videoThumbnail(v.id)}
                      alt={v.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover grayscale-[15%] transition-all duration-700 group-hover/thumb:scale-105 group-hover/thumb:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                    {/* Centered Play Pill */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="relative inline-flex h-13 w-13 items-center justify-center rounded-full bg-white/95 text-black shadow-lg transition-transform duration-300 group-hover/thumb:scale-110">
                        <Play size={20} className="translate-x-0.5 fill-black" />
                        <span className="pulse-ring absolute inset-0 rounded-full" />
                      </span>
                    </div>

                    {/* Overlay Badges */}
                    <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3.5 text-white">
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur">
                        <Sparkles size={10} className="text-highlight" />
                        <span>{v.client}</span>
                      </span>
                      <span className="rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] tabular-nums backdrop-blur">
                        {v.len}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Meta & Action Bar */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="rounded-md border border-border bg-foreground/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-highlight">
                      AI Film
                    </span>
                    {v.tag && (
                      <span className="truncate font-mono text-[10px] text-muted-foreground">
                        {v.tag}
                      </span>
                    )}
                  </div>
                  <h4 className="font-display text-[15px] font-semibold leading-snug text-foreground line-clamp-2">
                    {v.title}
                  </h4>
                </div>

                {/* Card Action Controls: Play Inline, Full View, Download / HD */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    {isPlayingInline ? (
                      <button
                        type="button"
                        onClick={() => setInlinePlayingId(null)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-foreground/5"
                      >
                        <X size={12} />
                        <span>Stop</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setInlinePlayingId(v.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-foreground/5"
                        title="Play directly on page"
                      >
                        <Play size={11} className="fill-current" />
                        <span>Play</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpen(v)}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-foreground/5"
                      title="Open full cinema view"
                    >
                      <Maximize2 size={11} />
                      <span>Full View</span>
                    </button>
                  </div>

                  <a
                    href={`https://www.youtube.com/watch?v=${v.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition hover:text-foreground"
                    title="Download / Watch HD on YouTube"
                  >
                    <Download size={11} />
                    <span>Download / HD</span>
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {AI_VIDEOS.length > 6 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border/80 bg-card px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground transition-all hover:bg-foreground/10 hover:border-foreground/40 shadow-sm"
          >
            {showAll ? "Show fewer AI films" : `Show all ${AI_VIDEOS.length} AI films`}
          </button>
        </div>
      )}
    </section>
  );
}

/* ---------- Corporate & Client Reels ---------- */

/* ---------- Corporate & Client Reels & Shorts ---------- */

function Videos({ onOpen }: { onOpen: (v: VideoItem) => void }) {
  const [activeFilter, setActiveFilter] = useState<
    "all" | "reels" | "films" | "edufinn" | "swiftams"
  >("all");
  const [inlinePlayingId, setInlinePlayingId] = useState<string | null>(null);
  const [showAllReels, setShowAllReels] = useState(false);

  const displayedReels =
    activeFilter === "swiftams"
      ? CORPORATE_REELS.filter((r) => r.client === "Swift AMS")
      : activeFilter === "edufinn"
        ? CORPORATE_REELS.filter((r) => r.client === "Edu Finn")
        : activeFilter === "films"
          ? []
          : CORPORATE_REELS;

  const visibleReels = showAllReels ? displayedReels : displayedReels.slice(0, 6);

  const displayedFilms =
    activeFilter === "swiftams"
      ? CORPORATE_FILMS.filter((f) => f.client === "Swift AMS")
      : activeFilter === "edufinn"
        ? CORPORATE_FILMS.filter((f) => f.client === "Edu Finn")
        : activeFilter === "reels"
          ? []
          : CORPORATE_FILMS;

  const totalCount = displayedReels.length + displayedFilms.length;

  return (
    <section id="videos" className="pt-24 sm:pt-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-12 max-w-3xl text-center"
      >
        <p className="text-eyebrow mb-2">Motion Direction & Production</p>
        <h2 className="text-display text-[2.375rem] sm:text-5xl lg:text-[3.5rem] text-foreground">
          Corporate <span className="text-highlight">Reels</span>
        </h2>
        <p className="mt-3 text-[15px] font-medium text-foreground/80">
          Vertical Reels (9:16) · Founder Stories · Product Video Promos
        </p>

        {/* Official Channel Links */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://www.youtube.com/@EduFinn"
            target="_blank"
            rel="noopener noreferrer"
            className="card-white inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-xs font-medium text-foreground transition-all hover:bg-foreground/5 hover:border-foreground/40"
          >
            <Youtube size={15} className="text-red-600" />
            <span>@EduFinn on YouTube</span>
            <ExternalLink size={12} className="text-muted-foreground" />
          </a>
          <a
            href="https://www.youtube.com/@SwiftAMS"
            target="_blank"
            rel="noopener noreferrer"
            className="card-white inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-xs font-medium text-foreground transition-all hover:bg-foreground/5 hover:border-foreground/40"
          >
            <Youtube size={15} className="text-red-600" />
            <span>@SwiftAMS on YouTube</span>
            <ExternalLink size={12} className="text-muted-foreground" />
          </a>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveFilter("all");
              setInlinePlayingId(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              activeFilter === "all"
                ? "bg-foreground text-background shadow-md"
                : "border border-border/70 bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
            }`}
          >
            <span>All Work ({CORPORATE_VIDEOS.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveFilter("reels");
              setInlinePlayingId(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              activeFilter === "reels"
                ? "bg-foreground text-background shadow-md"
                : "border border-border/70 bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
            }`}
          >
            <Smartphone size={13} />
            <span>Vertical Reels · 9:16 ({CORPORATE_REELS.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveFilter("films");
              setInlinePlayingId(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              activeFilter === "films"
                ? "bg-foreground text-background shadow-md"
                : "border border-border/70 bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
            }`}
          >
            <Film size={13} />
            <span>Landscape Films · 16:9 ({CORPORATE_FILMS.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveFilter("edufinn");
              setInlinePlayingId(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              activeFilter === "edufinn"
                ? "bg-foreground text-background shadow-md"
                : "border border-border/70 bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
            }`}
          >
            <span>Edu Finn</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveFilter("swiftams");
              setInlinePlayingId(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              activeFilter === "swiftams"
                ? "bg-foreground text-background shadow-md"
                : "border border-border/70 bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
            }`}
          >
            <span>Swift AMS</span>
          </button>
        </div>
      </motion.div>

      {/* Part 1: Vertical Reels & Shorts (9:16) */}
      {displayedReels.length > 0 && (
        <div className="mb-16">
          <div className="mb-8 flex items-center justify-between border-b border-border/50 pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground/5 text-foreground">
                <Smartphone size={14} />
              </span>
              <div>
                <h4 className="font-display text-lg font-bold text-foreground sm:text-xl">
                  Vertical Reels & Shorts
                </h4>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Format 9:16 · Mobile Social Content
                </p>
              </div>
            </div>
            <span className="rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
              {displayedReels.length} Reels
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {visibleReels.map((v, i) => {
              const isPlayingInline = inlinePlayingId === v.id;

              return (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: (i % 6) * 0.04 }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:border-border hover:shadow-xl"
                >
                  {/* Vertical 9:16 Media Viewport */}
                  <div className="relative aspect-[9/16] w-full overflow-hidden light-drift">
                    {isPlayingInline ? (
                      <div className="relative h-full w-full">
                        <iframe
                          src={`https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0`}
                          title={v.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="absolute inset-0 h-full w-full border-0"
                        />
                        <button
                          type="button"
                          onClick={() => setInlinePlayingId(null)}
                          className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-black/80 px-2 py-0.5 text-[9px] font-mono text-white backdrop-blur hover:bg-black"
                          title="Stop inline playback"
                        >
                          <X size={11} />
                          <span>Stop</span>
                        </button>
                      </div>
                    ) : (
                      <div
                        onClick={() => setInlinePlayingId(v.id)}
                        className="group/thumb relative h-full w-full cursor-pointer"
                      >
                        <img
                          src={videoThumbnail(v.id)}
                          alt={v.title}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover grayscale-[10%] transition-transform duration-500 group-hover/thumb:scale-105 group-hover/thumb:grayscale-0"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/40" />

                        {/* Centered Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-black shadow-lg transition-transform duration-300 group-hover/thumb:scale-110">
                            <Play size={16} className="translate-x-0.5 fill-black" />
                          </span>
                        </div>

                        {/* Top Badges */}
                        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-2.5 text-white">
                          <span className="rounded bg-black/70 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider backdrop-blur">
                            {v.client}
                          </span>
                          <span className="rounded bg-black/70 px-1.5 py-0.5 font-mono text-[9px] tabular-nums backdrop-blur">
                            {v.len}
                          </span>
                        </div>

                        {/* Bottom Info inside the Reel viewport */}
                        <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                          <span className="mb-1 inline-block rounded bg-foreground/20 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-zinc-300 backdrop-blur">
                            Short / Reel
                          </span>
                          <p className="font-display text-xs font-semibold leading-snug line-clamp-2 drop-shadow">
                            {v.title}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Reel Action Buttons */}
                  <div className="flex items-center justify-between gap-1 border-t border-border/50 p-2.5 text-xs bg-surface/50">
                    <button
                      type="button"
                      onClick={() => onOpen(v)}
                      className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-[10px] font-medium text-foreground hover:bg-foreground/5"
                      title="Open full theater view"
                    >
                      <Maximize2 size={10} />
                      <span>Full</span>
                    </button>

                    <a
                      href={`https://www.youtube.com/shorts/${v.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground transition hover:text-foreground"
                      title="Watch Short on YouTube"
                    >
                      <span>Short</span>
                      <ExternalLink size={10} />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {displayedReels.length > 6 && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllReels(!showAllReels)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-border/80 bg-card px-5 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-foreground transition-all hover:bg-foreground/10 hover:border-foreground/40 shadow-sm"
              >
                {showAllReels ? "Show fewer reels" : `Show all ${displayedReels.length} reels`}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Part 2: Horizontal Films & Demos (16:9) */}
      {displayedFilms.length > 0 && (
        <div>
          <div className="mb-8 flex items-center justify-between border-b border-border/50 pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground/5 text-foreground">
                <Film size={14} />
              </span>
              <div>
                <h4 className="font-display text-lg font-bold text-foreground sm:text-xl">
                  Documentaries & Product Spotlights
                </h4>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Format 16:9 · Client Stories & Feature Promos
                </p>
              </div>
            </div>
            <span className="rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
              {displayedFilms.length} Films
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayedFilms.map((v, i) => {
              const isPlayingInline = inlinePlayingId === v.id;

              return (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:border-border hover:shadow-[0_20px_60px_-24px_rgba(0,0,0,0.35)]"
                >
                  {/* 16:9 Media container */}
                  <div className="relative aspect-video w-full overflow-hidden light-drift">
                    {isPlayingInline ? (
                      <div className="relative h-full w-full">
                        <iframe
                          src={`https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0`}
                          title={v.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="absolute inset-0 h-full w-full border-0"
                        />
                        <button
                          type="button"
                          onClick={() => setInlinePlayingId(null)}
                          className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-mono text-white backdrop-blur hover:bg-black"
                          title="Stop inline playback"
                        >
                          <X size={12} />
                          <span>Stop</span>
                        </button>
                      </div>
                    ) : (
                      <div
                        onClick={() => setInlinePlayingId(v.id)}
                        className="group/thumb relative h-full w-full cursor-pointer"
                      >
                        <img
                          src={videoThumbnail(v.id)}
                          alt={v.title}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover grayscale-[15%] transition-all duration-700 group-hover/thumb:scale-105 group-hover/thumb:grayscale-0"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                        {/* Centered Play Pill */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="relative inline-flex h-13 w-13 items-center justify-center rounded-full bg-white/95 text-black shadow-lg transition-transform duration-300 group-hover/thumb:scale-110">
                            <Play size={20} className="translate-x-0.5 fill-black" />
                            <span className="pulse-ring absolute inset-0 rounded-full" />
                          </span>
                        </div>

                        {/* Overlay Badges */}
                        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3.5 text-white">
                          <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur">
                            <span>{v.client}</span>
                          </span>
                          <span className="rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] tabular-nums backdrop-blur">
                            {v.len}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Meta & Action Bar */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <span className="rounded-md border border-border bg-foreground/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                          Client Film
                        </span>
                        {v.tag && (
                          <span className="truncate font-mono text-[10px] text-muted-foreground">
                            {v.tag}
                          </span>
                        )}
                      </div>
                      <h4 className="font-display text-[15px] font-semibold leading-snug text-foreground line-clamp-2">
                        {v.title}
                      </h4>
                    </div>

                    {/* Card Action Controls */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-3 text-xs">
                      <div className="flex items-center gap-1.5">
                        {isPlayingInline ? (
                          <button
                            type="button"
                            onClick={() => setInlinePlayingId(null)}
                            className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-foreground/5"
                          >
                            <X size={12} />
                            <span>Stop</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setInlinePlayingId(v.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-foreground/5"
                            title="Play directly on page"
                          >
                            <Play size={11} className="fill-current" />
                            <span>Play</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onOpen(v)}
                          className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-foreground/5"
                          title="Open full cinema view"
                        >
                          <Maximize2 size={11} />
                          <span>Full View</span>
                        </button>
                      </div>

                      <a
                        href={`https://www.youtube.com/watch?v=${v.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition hover:text-foreground"
                        title="Download / Watch HD on YouTube"
                      >
                        <Download size={11} />
                        <span>Download / HD</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------- Lightbox: image (download + comment) OR video (inline) ---------- */

function Lightbox({
  state,
  onClose,
  onNavigate,
}: {
  state: NonNullable<LightboxState>;
  onClose: () => void;
  onNavigate?: (dir: -1 | 1) => void;
}) {
  const [comments, setComments] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const touchStartX = useRef<number | null>(null);

  const activeItemId = state.kind === "image" ? state.item.id : state.item.id;
  // reset comments when item changes
  useEffect(() => {
    setComments([]);
    setDraft("");
  }, [activeItemId]);

  // Keyboard arrows for prev/next
  useEffect(() => {
    if (!onNavigate || state.kind !== "image" || !state.list) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onNavigate(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNavigate(1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onNavigate, state]);

  // Preload adjacent images
  useEffect(() => {
    if (state.kind !== "image" || !state.list || state.index == null) return;
    const preload = (i: number) => {
      const it = state.list?.[i];
      if (it?.src) {
        const img = new Image();
        img.src = it.src;
      }
    };
    preload(state.index + 1);
    preload(state.index - 1);
  }, [state]);

  const hasNav = state.kind === "image" && !!state.list && state.list.length > 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current == null || !hasNav || !onNavigate) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 50) onNavigate(dx < 0 ? 1 : -1);
      }}
    >
      <div className="absolute inset-0 bg-background/85 backdrop-blur-xl" />

      {hasNav && (
        <>
          <button
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate?.(-1);
            }}
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/80 backdrop-blur hover:bg-foreground hover:text-background md:left-6"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate?.(1);
            }}
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/80 backdrop-blur hover:bg-foreground hover:text-background md:right-6"
          >
            <ChevronRight size={18} />
          </button>
        </>
      )}

      <motion.div
        initial={{ scale: 0.92, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 10 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 flex max-h-[92vh] w-auto max-w-[95vw] flex-col overflow-hidden rounded-3xl border border-border/70 glass shadow-2xl md:flex-row md:items-stretch"
      >
        {/* Media side — sized to image's natural dimensions, capped to viewport */}
        <div className="relative flex items-center justify-center bg-muted">
          {state.kind === "image" ? (
            <div className="relative flex max-h-[92vh] items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={state.item.id}
                  src={state.item.src}
                  alt={state.item.label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block h-auto w-auto max-h-[92vh] max-w-[min(75vw,1200px)] object-contain"
                />
              </AnimatePresence>
              {hasNav && state.index != null && state.list && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur">
                  {String(state.index + 1).padStart(2, "0")} /{" "}
                  {String(state.list.length).padStart(2, "0")}
                </div>
              )}
            </div>
          ) : (
            <div
              className={
                state.item.aspect === "vertical"
                  ? "relative aspect-[9/16] h-[min(82vh,680px)] w-auto max-w-[90vw] overflow-hidden light-drift"
                  : "relative aspect-video w-[min(80vw,1000px)] light-drift"
              }
            >
              <iframe
                src={`https://www.youtube.com/embed/${state.item.id}?autoplay=1&rel=0`}
                title={state.item.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          )}
        </div>

        {/* Detail side */}
        <div className="flex w-full shrink-0 flex-col gap-5 overflow-y-auto p-6 md:w-[340px] md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-eyebrow mb-2 flex items-center gap-2">
                <span>{state.kind === "image" ? state.item.category : state.item.client}</span>
                {state.kind === "video" && state.item.category === "ai" && (
                  <span className="rounded-md border border-border bg-foreground/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-highlight">
                    AI Film
                  </span>
                )}
                {state.kind === "video" && state.item.aspect === "vertical" && (
                  <span className="rounded-md border border-border bg-foreground/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-highlight">
                    Reel (9:16)
                  </span>
                )}
                {state.kind === "video" && (
                  <span className="rounded-md border border-border bg-foreground/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                    {state.item.len}
                  </span>
                )}
              </p>
              <h3 className="text-display text-2xl leading-tight md:text-3xl">
                {state.kind === "image" ? state.item.label : state.item.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="card-white inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5"
            >
              <X size={15} />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {state.kind === "image" ? (
              <>
                <a
                  href={state.item.src || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={`${state.item.id}-${state.item.label.replace(/\s+/g, "-")}.png`}
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background hover:bg-foreground/85"
                >
                  <Download size={13} /> Download
                </a>
                <button
                  onClick={() => navigator.clipboard?.writeText(state.item.label)}
                  className="card-white inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] hover:bg-foreground/5"
                >
                  <MessageCircle size={12} /> Copy title
                </button>
              </>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={
                    state.item.aspect === "vertical"
                      ? `https://www.youtube.com/shorts/${state.item.id}`
                      : `https://www.youtube.com/watch?v=${state.item.id}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background shadow-md transition-all hover:bg-foreground/85"
                >
                  <Download size={13} />{" "}
                  {state.item.aspect === "vertical"
                    ? "Watch Reel on YouTube ↗"
                    : "Download / Watch HD ↗"}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    navigator.clipboard?.writeText(
                      state.item.aspect === "vertical"
                        ? `https://www.youtube.com/shorts/${state.item.id}`
                        : `https://www.youtube.com/watch?v=${state.item.id}`,
                    )
                  }
                  className="card-white inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] hover:bg-foreground/5"
                >
                  <Share2 size={12} /> Share Link
                </button>
              </div>
            )}
          </div>

          {/* Comments */}
          <div className="mt-2 flex min-h-0 flex-1 flex-col gap-3">
            <p className="text-eyebrow">Comments · {comments.length}</p>
            <div className="flex-1 space-y-2 overflow-y-auto pr-1 text-sm">
              {comments.length === 0 && (
                <p className="text-muted-foreground">
                  No comments yet. Be the first to leave a note.
                </p>
              )}
              {comments.map((c, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border/60 bg-foreground/[0.04] px-3 py-2"
                >
                  {c}
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const v = draft.trim();
                if (!v) return;
                setComments((cs) => [...cs, v]);
                setDraft("");
              }}
              className="flex items-center gap-2"
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Write a comment…"
                className="flex-1 rounded-full border border-border/70 bg-background/50 px-4 py-2 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground/60"
              />
              <button
                type="submit"
                className="rounded-full bg-foreground px-4 py-2 text-xs text-background hover:bg-foreground/85"
              >
                Post
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Contact + Footer ---------- */

const SERVICE_OPTIONS = ["UI/UX Design", "Graphic & Banner Design", "Video Editing", "AI Video"];

const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Arbaaz, I saw your portfolio and wanted to discuss a project/query.";

interface ContactCardProps {
  isModal?: boolean;
  onSuccessClose?: () => void;
}

function ContactCard({ isModal = false, onSuccessClose }: ContactCardProps) {
  const [tab, setTab] = useState<"project" | "query">("project");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>(["UI/UX Design"]);
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv],
    );
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) {
      errs.name = "Please enter your full name";
    } else if (name.trim().length > 100) {
      errs.name = "Name must be under 100 characters";
    }

    if (!email.trim()) {
      errs.email = "Please enter your email address";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid email address";
    } else if (email.trim().length > 255) {
      errs.email = "Email must be under 255 characters";
    }

    if (!details.trim()) {
      errs.details =
        tab === "project" ? "Please provide project details" : "Please enter your question";
    } else if (details.trim().length < 5) {
      errs.details = "Message must be at least 5 characters";
    } else if (details.trim().length > 3000) {
      errs.details = "Message must be under 3000 characters";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");

    const isProjectTab = tab === "project";
    const formName = name.trim();
    const formEmail = email.trim();
    const formPhone = phone.trim();
    const formCompany = company.trim();
    const formService = isProjectTab
      ? selectedServices.join(", ") || "General Inquiry"
      : "General Inquiry";
    const formMessage = details.trim();

    // A. Telegram Push Notification
    const sendTelegram = async () => {
      const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
      const telegramMessage = `🔔 New Portfolio Inquiry!\n\nType: ${isProjectTab ? "Project Inquiry" : "Quick Query"}\nName: ${formName}\nEmail: ${formEmail}\nPhone: ${formPhone || "Not provided"}\nCompany/URL: ${formCompany || "Not provided"}\nService: ${formService}\n\nMessage:\n${formMessage}`;

      const res = await fetch(telegramUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: telegramMessage,
        }),
      });

      return await res.json();
    };

    // B. Web3Forms Email Backup
    const sendWeb3Forms = async () => {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: FORM_ACCESS_KEY,
          name: formName,
          email: formEmail,
          phone: formPhone || "Not provided",
          company: formCompany || "Not provided",
          subject: `New Inquiry from ${formName} - Portfolio`,
          service: formService,
          message: isProjectTab
            ? `Intent: Start a Project\nName: ${formName}\nEmail: ${formEmail}\nPhone: ${formPhone || "Not provided"}\nCompany/URL: ${formCompany || "Not provided"}\nServices: ${formService}\n\nProject Details:\n${formMessage}`
            : `Intent: Ask a Question\nName: ${formName}\nEmail: ${formEmail}\n\nQuestion / Topic:\n${formMessage}`,
          from_name: formName,
          botcheck: "",
        }),
      });
      return await res.json();
    };

    try {
      const [telegramResult, web3Result] = await Promise.allSettled([
        sendTelegram(),
        sendWeb3Forms(),
      ]);

      const isTelegramSuccess =
        telegramResult.status === "fulfilled" && Boolean(telegramResult.value?.ok);

      const isWeb3FormsSuccess =
        web3Result.status === "fulfilled" &&
        Boolean(web3Result.value?.success || web3Result.value?.ok);

      if (isTelegramSuccess || isWeb3FormsSuccess) {
        setStatus("success");
        setName("");
        setEmail("");
        setPhone("");
        setCompany("");
        setSelectedServices(["UI/UX Design"]);
        setDetails("");
        setErrors({});
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setErrors({});
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`;
  const mailtoFallbackUrl = `mailto:arbaazsince2002@gmail.com?subject=${encodeURIComponent(
    tab === "project"
      ? `Project Inquiry from ${name.trim() || "Client"}`
      : `Question from ${name.trim() || "Client"}`,
  )}&body=${encodeURIComponent(
    tab === "project"
      ? `Name: ${name.trim()}\nEmail: ${email.trim()}\nPhone: ${phone.trim() || "Not provided"}\nCompany/URL: ${company.trim() || "Not provided"}\nServices: ${selectedServices.join(", ")}\n\nProject Details:\n${details.trim()}`
      : `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nQuestion:\n${details.trim()}`,
  )}`;

  return (
    <div
      className={`rounded-3xl border border-border/70 card-white p-6 sm:p-8 md:p-10 shadow-xl ${isModal ? "" : "backdrop-blur-md"}`}
    >
      {/* Dual-Mode Segmented Tab Switcher */}
      <div
        role="tablist"
        aria-label="Contact intent mode"
        className="flex rounded-2xl bg-foreground/[0.05] p-1.5 border border-border/60 mb-8"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "project"}
          onClick={() => {
            setTab("project");
            setStatus("idle");
          }}
          className={`relative flex-1 rounded-xl py-2.5 px-3 sm:px-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.08em] font-medium transition-all ${
            tab === "project"
              ? "bg-foreground text-background shadow-md"
              : "text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04]"
          }`}
        >
          🚀 Start a Project
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "query"}
          onClick={() => {
            setTab("query");
            setStatus("idle");
          }}
          className={`relative flex-1 rounded-xl py-2.5 px-3 sm:px-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.08em] font-medium transition-all ${
            tab === "query"
              ? "bg-foreground text-background shadow-md"
              : "text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04]"
          }`}
        >
          💬 Ask a Question
        </button>
      </div>

      {status === "success" ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-center text-center py-10 px-4 rounded-2xl bg-foreground/[0.02] border border-border/70"
        >
          <div className="h-14 w-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-4">
            <CheckCircle2 size={30} />
          </div>
          <h4 className="font-display text-2xl font-bold text-foreground">Message Delivered!</h4>
          <p className="mt-2 max-w-md text-sm text-muted-foreground leading-relaxed">
            Thank you! Your message has been sent. I will respond to your email within 24 hours.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetForm}
              className="rounded-full bg-foreground px-6 py-2.5 min-h-[44px] text-xs font-mono uppercase tracking-[0.2em] text-background transition-all hover:bg-foreground/85 hover:shadow-md hover:-translate-y-0.5"
            >
              Send Another Message
            </button>
            {isModal && onSuccessClose && (
              <button
                type="button"
                onClick={onSuccessClose}
                className="rounded-full border border-border px-5 py-2.5 min-h-[44px] text-xs font-mono uppercase tracking-[0.08em] text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
              >
                Close
              </button>
            )}
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-left text-sm"
            >
              <div className="flex items-start gap-3">
                <AlertCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
                <div className="flex-1 space-y-2">
                  <p className="font-medium text-red-500">
                    Oops! Something went wrong. Please try again or reach out via WhatsApp/email
                    directly.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Don't worry — your inquiry can be sent straight to my phone or email below:
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.15em] text-white hover:bg-emerald-500 transition-colors shadow-sm"
                    >
                      💬 Open WhatsApp
                    </a>
                    <a
                      href={mailtoFallbackUrl}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.15em] text-foreground hover:bg-foreground/5 transition-colors"
                    >
                      <Mail size={12} /> Send via Email
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Name & Email */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`contact-name-${isModal ? "modal" : "section"}`}
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-medium"
              >
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id={`contact-name-${isModal ? "modal" : "section"}`}
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                }}
                maxLength={100}
                placeholder="Alex Morgan"
                className={`w-full rounded-xl border bg-background/80 px-3.5 py-3 min-h-[46px] text-sm text-foreground outline-none transition-colors ${
                  errors.name
                    ? "border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500/20"
                    : "border-border/80 focus:border-foreground focus:ring-1 focus:ring-foreground/20"
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500 font-mono flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`contact-email-${isModal ? "modal" : "section"}`}
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-medium"
              >
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id={`contact-email-${isModal ? "modal" : "section"}`}
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                }}
                maxLength={255}
                placeholder="alex@company.com"
                className={`w-full rounded-xl border bg-background/80 px-3.5 py-3 min-h-[46px] text-sm text-foreground outline-none transition-colors ${
                  errors.email
                    ? "border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500/20"
                    : "border-border/80 focus:border-foreground focus:ring-1 focus:ring-foreground/20"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500 font-mono flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.email}
                </p>
              )}
            </div>
          </div>

          {/* Tab 1 Extra Fields: Phone, Company & Services Needed Chips */}
          {tab === "project" && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* Phone & Company / Website (Optional) */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={`contact-phone-${isModal ? "modal" : "section"}`}
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-medium"
                  >
                    Phone Number{" "}
                    <span className="text-muted-foreground/60 text-[10px]">(Optional)</span>
                  </label>
                  <input
                    id={`contact-phone-${isModal ? "modal" : "section"}`}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    maxLength={30}
                    placeholder="+1 (555) 000-0000 or +91..."
                    className="w-full rounded-xl border border-border/80 bg-background/80 px-3.5 py-3 min-h-[46px] text-sm text-foreground outline-none transition-colors focus:border-foreground focus:ring-1 focus:ring-foreground/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`contact-company-${isModal ? "modal" : "section"}`}
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-medium"
                  >
                    Company / Website{" "}
                    <span className="text-muted-foreground/60 text-[10px]">(Optional)</span>
                  </label>
                  <input
                    id={`contact-company-${isModal ? "modal" : "section"}`}
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    maxLength={100}
                    placeholder="Company name or https://..."
                    className="w-full rounded-xl border border-border/80 bg-background/80 px-3.5 py-3 min-h-[46px] text-sm text-foreground outline-none transition-colors focus:border-foreground focus:ring-1 focus:ring-foreground/20"
                  />
                </div>
              </div>

              {/* Service Needed */}
              <div>
                <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                  Service Needed
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((srv) => {
                    const isSelected = selectedServices.includes(srv);
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => toggleService(srv)}
                        className={`rounded-full px-3.5 py-1.5 min-h-[36px] text-xs font-mono tracking-wide transition-all border ${
                          isSelected
                            ? "bg-foreground text-background border-foreground font-medium shadow-sm"
                            : "bg-background/60 text-muted-foreground border-border/80 hover:border-foreground/40 hover:text-foreground"
                        }`}
                      >
                        {isSelected ? "✓ " : "+ "}
                        {srv}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* Details / Question Textarea */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor={`contact-details-${isModal ? "modal" : "section"}`}
                className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-medium"
              >
                {tab === "project" ? "Project Details" : "Your Question / Topic"}{" "}
                <span className="text-red-500">*</span>
              </label>
              <span className="font-mono text-[10px] text-muted-foreground">
                {details.length}/3000
              </span>
            </div>
            <textarea
              id={`contact-details-${isModal ? "modal" : "section"}`}
              name="details"
              value={details}
              onChange={(e) => {
                setDetails(e.target.value);
                if (errors.details) setErrors((prev) => ({ ...prev, details: "" }));
              }}
              rows={tab === "project" ? 5 : 4}
              maxLength={3000}
              placeholder={
                tab === "project"
                  ? "Describe your product goals, audience, deliverables, or inspiration..."
                  : "Ask about availability, design toolstack, workflow, or anything you'd like to discuss..."
              }
              className={`w-full resize-none rounded-xl border bg-background/80 px-3.5 py-3 text-sm text-foreground outline-none transition-colors ${
                errors.details
                  ? "border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500/20"
                  : "border-border/80 focus:border-foreground focus:ring-1 focus:ring-foreground/20"
              }`}
            />
            {errors.details && (
              <p className="mt-1 text-xs text-red-500 font-mono flex items-center gap-1">
                <AlertCircle size={12} /> {errors.details}
              </p>
            )}
          </div>

          {/* CTA Submit Button */}
          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 min-h-[48px] text-xs font-medium uppercase tracking-[0.2em] text-background transition-all hover:bg-foreground/85 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "sending" ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending...
              </>
            ) : tab === "project" ? (
              <>
                Send Project Brief{" "}
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </>
            ) : (
              <>
                Submit Query{" "}
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

function Contact() {
  const ref = useRef<HTMLElement>(null);
  const words = ["Have", "a", "project", "in", "mind?"];
  const [open, setOpen] = useState(false);
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`;

  return (
    <section
      ref={ref}
      id="contact"
      className="relative mt-24 sm:mt-32 mb-16 overflow-hidden rounded-[36px] border border-border light-drift p-6 text-foreground sm:p-10 md:p-14 lg:p-16"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(600px 360px at 90% 0%, rgba(77,163,255,0.22), transparent 70%), radial-gradient(600px 360px at 5% 100%, rgba(255,184,212,0.16), transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Direct Info & WhatsApp Action Card */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="text-eyebrow mb-3">Say hello</p>
            <h2 className="text-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.05]">
              {words.map((w, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: i * 0.05, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                  className="mr-[0.2em] inline-block"
                >
                  {w}
                </motion.span>
              ))}
              <br />
              <span className="text-highlight">Let's make it.</span>
            </h2>
            <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
              Looking for a UI/UX Designer or Graphic Designer? I'm open to full-time roles,
              contract work and freelance projects. Let's connect.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-foreground/80">
                Available · UI/UX & Design roles
              </span>
            </div>
          </div>

          {/* Direct WhatsApp Action Card */}
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.05] p-5 sm:p-6 backdrop-blur-sm shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-emerald-500 font-semibold flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Direct WhatsApp
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">Instant Reply</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Prefer direct messaging? Connect with me directly on WhatsApp for real-time project
              discussions, quick scopes, or questions.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 px-5 py-3 min-h-[44px] text-xs font-mono uppercase tracking-[0.08em] text-white shadow-md transition-all hover:-translate-y-0.5"
            >
              💬 Chat Directly on WhatsApp
            </a>
          </div>

          {/* Contact Details */}
          <div className="grid gap-6 sm:grid-cols-2 pt-2">
            <div>
              <p className="text-eyebrow mb-1.5">Email</p>
              <a
                href="mailto:arbaazsince2002@gmail.com"
                className="text-base link-underline break-all"
              >
                arbaazsince2002@gmail.com
              </a>
              <p className="text-eyebrow mb-1.5 mt-5">Phone</p>
              <a href="tel:+918527766839" className="text-base link-underline">
                +91 85277 66839
              </a>
            </div>
            <div>
              <p className="text-eyebrow mb-1.5">Location</p>
              <p className="text-base text-foreground/85">Gurugram, Haryana · India</p>
              <p className="text-eyebrow mb-1.5 mt-5">Elsewhere</p>
              <div className="flex flex-wrap gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="link-underline text-xs"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: The Dual-Mode Form Card */}
        <div className="lg:col-span-7">
          <ContactCard />
        </div>
      </div>

      <ContactFormDialog open={open} onOpenChange={setOpen} />
    </section>
  );
}

function ContactFormDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-4 backdrop-blur-md overflow-y-auto"
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-8 w-full max-w-xl rounded-3xl border border-border/80 card-white p-6 sm:p-8 shadow-2xl"
          >
            <button
              onClick={() => onOpenChange(false)}
              className="absolute right-5 top-5 rounded-full p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>
            <div className="mb-6 pr-8">
              <p className="text-eyebrow mb-1">Get in touch</p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Let's start a <span className="text-highlight not-italic">conversation</span>
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                Choose an inquiry type below or connect via WhatsApp for an immediate response.
              </p>
            </div>
            <ContactCard isModal onSuccessClose={() => onOpenChange(false)} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Footer() {
  return (
    <footer className="flex flex-col gap-2 border-t border-border py-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
      <p>© 2026 Arbaaz Khan — UI/UX Designer · Graphic Designer · AI Video & Motion</p>
      <p>Gurugram, India · Available worldwide</p>
    </footer>
  );
}
