import { blurPlaceholders } from "./blur";

export interface ModelSpec {
  id: string;
  label: string;
  value: string;
}

export interface Model {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  blurDataURL: string;
  specs: ModelSpec[];
  tone: "dark" | "light";
}

export const models: Model[] = [
  {
    id: "gt",
    index: "01",
    name: "Apex GT",
    tagline: "The long way home",
    description:
      "A front-engined grand tourer built for distance. Composure at three hundred, silence at thirty.",
    image: "/images/model-gt.webp",
    imageAlt: "Apex GT coupe lit from above in a concrete hall",
    blurDataURL: blurPlaceholders["model-gt"],
    specs: [
      { id: "power", label: "Output", value: "612 hp" },
      { id: "weight", label: "Dry mass", value: "1 540 kg" },
      { id: "layout", label: "Layout", value: "Front mid / RWD" },
    ],
    tone: "dark",
  },
  {
    id: "rs",
    index: "02",
    name: "Apex RS",
    tagline: "Circuit intent",
    description:
      "Homologated aerodynamics, magnesium structure, no concession to comfort. Built to be driven at the limit.",
    image: "/images/model-rs.webp",
    imageAlt: "Apex RS rear flank showing carbon intake and aerodynamic body",
    blurDataURL: blurPlaceholders["model-rs"],
    specs: [
      { id: "power", label: "Output", value: "735 hp" },
      { id: "downforce", label: "Downforce", value: "410 kg" },
      { id: "run", label: "Series", value: "88 units" },
    ],
    tone: "light",
  },
  {
    id: "touring",
    index: "03",
    name: "Apex Touring",
    tagline: "Quiet authority",
    description:
      "Four seats, one intention. A long-wheelbase saloon finished by hand over eleven weeks.",
    image: "/images/model-touring.webp",
    imageAlt: "Apex Touring saloon parked along a lit colonnade at night",
    blurDataURL: blurPlaceholders["model-touring"],
    specs: [
      { id: "power", label: "Output", value: "560 hp" },
      { id: "range", label: "Range", value: "780 km" },
      { id: "cabin", label: "Cabin", value: "38 dB" },
    ],
    tone: "dark",
  },
];
