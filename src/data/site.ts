import { blurPlaceholders } from "./blur";

export const brand = {
  name: "APEX",
  series: "Series One",
  origin: "Modena — Est. 1998",
} as const;

export const hero = {
  headline: ["Built", "Without", "Compromise."],
  support:
    "Nine hundred hours of hand assembly. One uncompromising idea, repeated until it is inevitable.",
  cta: { label: "Discover the range", href: "#models" },
  image: {
    src: "/images/hero.webp",
    alt: "Apex GT in profile, lit against a black studio wall",
    blurDataURL: blurPlaceholders.hero,
  },
} as const;

export const philosophy = {
  label: "01 — Philosophy",
  statements: [["We don't", "follow", "the road."], ["We define it."]],
  aside:
    "Every Apex begins as a refusal — of the expected line, the accepted weight, the agreed limit.",
} as const;

export interface MachineStage {
  id: string;
  index: string;
  title: string;
  copy: string;
}

export const machine = {
  label: "02 — The Machine",
  headline: ["Pure", "Mechanical", "Intent."],
  image: {
    src: "/images/machine.webp",
    alt: "Rear quarter of an Apex chassis in a dark assembly hall",
    blurDataURL: blurPlaceholders.machine,
  },
  stages: [
    {
      id: "structure",
      index: "01",
      title: "Structure",
      copy: "A bonded aluminium tub. 1 540 kg, distributed 47:53.",
    },
    {
      id: "aero",
      index: "02",
      title: "Aerodynamics",
      copy: "Air is routed, never fought. 410 kg of downforce at velocity.",
    },
    {
      id: "drive",
      index: "03",
      title: "Drivetrain",
      copy: "Flat plane V8. Eight thousand five hundred revolutions.",
    },
  ] satisfies MachineStage[],
} as const;

export const modelsSection = {
  label: "03 — The Range",
  headline: "Three answers to the same question.",
} as const;

export const performance = {
  label: "04 — Performance",
  word: "Performance",
  headline: "Numbers are the residue of intent.",
} as const;

export interface DesignFrame {
  id: string;
  src: string;
  alt: string;
  blurDataURL: string;
  index: string;
  title: string;
  copy: string;
}

export const design = {
  label: "05 — Design",
  headline: ["Designed", "To Move", "Even When", "Standing Still."],
  frames: [
    {
      id: "light",
      src: "/images/design-01.webp",
      alt: "Close view of an Apex headlight signature",
      blurDataURL: blurPlaceholders["design-01"],
      index: "01",
      title: "Signature",
      copy: "A single unbroken line of light. Recognised before the silhouette.",
    },
    {
      id: "wheel",
      src: "/images/design-02.webp",
      alt: "Forged Apex wheel spokes in low light",
      blurDataURL: blurPlaceholders["design-02"],
      index: "02",
      title: "Forged",
      copy: "Twenty spokes machined from a single billet. Four kilograms saved.",
    },
    {
      id: "material",
      src: "/images/design-03.webp",
      alt: "Dry carbon weave across an interior surface",
      blurDataURL: blurPlaceholders["design-03"],
      index: "03",
      title: "Material",
      copy: "Dry carbon, laid by hand, left honest. Nothing is applied.",
    },
  ] satisfies DesignFrame[],
} as const;

export const statement = {
  words: ["The", "Road", "Is", "Yours."],
  image: {
    src: "/images/final.webp",
    alt: "An Apex waiting under low light",
    blurDataURL: blurPlaceholders.final,
  },
} as const;

export const contact = {
  label: "06 — Contact",
  headline: ["Start", "Something", "Extraordinary."],
  copy: "Commissions open twice a year. Our atelier will respond within two working days.",
  cta: { label: "Start a conversation", href: "mailto:atelier@apex.example" },
  details: [
    { id: "atelier", label: "Atelier", value: "Via Emilia 44, Modena" },
    { id: "line", label: "Direct", value: "+39 059 000 118" },
    { id: "mail", label: "Mail", value: "atelier@apex.example" },
  ],
} as const;
