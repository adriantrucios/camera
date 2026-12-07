import type { ExampleAsset } from "./examples";

export type CardUseCase = {
  title: string;
  range: string;
  note: string;
};

export type CardScale = {
  label: string;
  leftLabel: string;
  rightLabel: string;
  values: string[];
};

export type DialStep = {
  label: string;
  value: string;
};

export type PhotoCard = {
  slug: string;
  order: number;
  title: string;
  short: string;
  summary: string;
  setThis: DialStep[];
  scale: CardScale;
  extraScale?: CardScale;
  scaleNote?: string;
  useCases: CardUseCase[];
  r50: string[];
  callout?: {
    title: string;
    body: string[];
  };
  relatedScenes: string[];
  example: ExampleAsset;
};

export const cards: PhotoCard[] = [
  {
    slug: "aperture",
    order: 1,
    title: "Aperture",
    short: "f-stop",
    summary: "Opening size: light in + how much stays sharp.",
    setThis: [
      { label: "Portraits", value: "f/1.8–f/4" },
      { label: "Landscapes", value: "f/8–f/11" },
      { label: "Day long-exp", value: "f/16–f/22 + ND" },
      { label: "Bokeh lights", value: "widest" },
    ],
    scale: {
      label: "f-number → light",
      leftLabel: "More light",
      rightLabel: "Less light",
      values: ["f/1.8", "f/2.8", "f/4", "f/5.6", "f/8", "f/11", "f/16", "f/22"],
    },
    extraScale: {
      label: "f-number → sharpness depth",
      leftLabel: "Background melts",
      rightLabel: "Near-to-far sharp",
      values: ["f/1.8", "f/2.8", "f/4", "f/5.6", "f/8", "f/11", "f/16", "f/22"],
    },
    scaleNote:
      "Lower f = wider hole. Each full stop (f/2.8→f/4→f/5.6) halves light. Kit 18–45: use the lowest f it allows for blur; zoom longer + stand closer helps.",
    useCases: [
      {
        title: "Portraits / people",
        range: "f/1.8–f/4",
        note: "Subject pops; busy walls disappear. Closest eye must be sharp.",
      },
      {
        title: "Bokeh / night lights",
        range: "f/1.8–f/2.8",
        note: "Lights become soft discs. Subject near, lights far.",
      },
      {
        title: "Landscapes / cityscapes",
        range: "f/8–f/11",
        note: "Railing-to-horizon sharpness. Best optical zone on most lenses.",
      },
      {
        title: "Long exposure (day)",
        range: "f/16–f/22",
        note: "Cuts light so shutter can go long — still usually needs ND outdoors.",
      },
    ],
    r50: [
      "Av: turn the dial — that’s aperture.",
      "M: press UP on the pad to switch the dial onto aperture, then turn.",
      "Screen shows F00 → lens not detected. Mount/extend the kit zoom.",
    ],
    relatedScenes: ["portrait", "baby-window", "dog-trail", "day-skyline", "bokeh-lights"],
    example: {
      id: "card-aperture",
      caption: "Wide open melts the background · stopped down keeps the scene sharp",
      alt: "Side-by-side comparison of shallow versus deep depth of field",
    },
  },
  {
    slug: "shutter",
    order: 2,
    title: "Shutter",
    short: "time",
    summary: "How long the sensor sees light — freeze or streak motion.",
    setThis: [
      { label: "Action", value: "1/500–1/2000" },
      { label: "People walking", value: "1/125–1/250" },
      { label: "Panning", value: "1/25–1/60" },
      { label: "Silky / night", value: '1"–30" + tripod' },
    ],
    scale: {
      label: "Shutter → motion",
      leftLabel: "Freezes",
      rightLabel: "Blurs (tripod)",
      values: ["1/2000", "1/500", "1/125", "1/30", "1/4", '1"', '10"', "BULB"],
    },
    scaleNote:
      'Handheld floor ≈ 1/focal length (18mm ≈ 1/30). " means seconds (5" = 5s). Stabilization helps still subjects, not running kids.',
    useCases: [
      {
        title: "Sports / kids / birds",
        range: "1/500–1/2000",
        note: "Tv mode. Raise ISO if the frame goes dark.",
      },
      {
        title: "Everyday people / street",
        range: "1/125–1/250",
        note: "Safe handheld. Freezes normal walking.",
      },
      {
        title: "Panning",
        range: "1/25–1/60",
        note: "Track with your body. Subject relatively sharp, background streaks.",
      },
      {
        title: "Silky water / trails",
        range: '1"–10"',
        note: "Tripod + 2s timer. Daylight needs ND or it blows white.",
      },
      {
        title: "Night balcony city",
        range: '2"–30"',
        note: "M, f/8–f/11, ISO 100. Adjust shutter until ± scale ≈ 0.",
      },
      {
        title: "Still object, moving crowd",
        range: '1"–5"',
        note: "Object sharp, people ghost. ND in daylight.",
      },
    ],
    r50: [
      "M / Tv: rear dial = shutter speed.",
      "Past 30s: keep turning left → BULB.",
      "Self-timer: RIGHT on the pad (use 2s on tripod).",
    ],
    relatedScenes: ["action", "baby-park", "dog-run", "street", "pan", "night-skyline"],
    example: {
      id: "card-shutter",
      caption: "Fast shutter freezes · slow shutter streaks motion",
      alt: "Side-by-side comparison of frozen action versus motion blur",
    },
  },
  {
    slug: "iso",
    order: 3,
    title: "ISO",
    short: "gain",
    summary: "Sensor sensitivity. Higher = brighter file + more noise.",
    setThis: [
      { label: "Day / tripod", value: "100" },
      { label: "Shade / window", value: "200–400" },
      { label: "Indoor handheld", value: "800–1600" },
      { label: "Dark handheld", value: "3200–6400" },
    ],
    scale: {
      label: "ISO → clean vs noisy",
      leftLabel: "Clean",
      rightLabel: "Noisy but usable",
      values: ["100", "200", "400", "800", "1600", "3200", "6400", "12800"],
    },
    scaleNote:
      "Home base: ISO 100. Only raise it to protect shutter or aperture. A sharp noisy frame beats a clean blurry one.",
    useCases: [
      {
        title: "Bright daylight / tripod",
        range: "ISO 100",
        note: "Cleanest files. Always for long exposures.",
      },
      {
        title: "Overcast / shade / bright indoors",
        range: "ISO 200–400",
        note: "Still clean. Portraits by a window.",
      },
      {
        title: "Indoor / dusk handheld",
        range: "ISO 800–1600",
        note: "Keeps shutter fast enough without a tripod.",
      },
      {
        title: "Dark handheld",
        range: "ISO 3200–6400",
        note: "Last resort. Prefer tripod + ISO 100 when you can.",
      },
    ],
    callout: {
      title: "Why the frame went white",
      body: [
        '5" · f/11 · ISO 1600 in a lit room ≈ 9 stops too bright.',
        '5" · f/11 · ISO 100 in daylight ≈ 10 stops too bright.',
        "Daylight baseline: ~1/125–1/250 · f/8–f/11 · ISO 100. Long daylight exposure needs ~10-stop ND.",
      ],
    },
    r50: [
      "Top ISO button → turn dial.",
      "Rule: stay at 100 until shutter or aperture forces you up.",
    ],
    relatedScenes: ["day-skyline", "indoor", "night-skyline"],
    example: {
      id: "card-iso",
      caption: "ISO 100 stays clean · high ISO buys shutter speed with noise",
      alt: "Side-by-side comparison of clean low ISO versus noisy high ISO",
    },
  },
  {
    slug: "exposure",
    order: 4,
    title: "Exposure",
    short: "balance",
    summary: "Keep the ± scale near 0, then check the histogram.",
    setThis: [
      { label: "Target", value: "scale ≈ 0" },
      { label: "Too bright (+)", value: "faster / higher f / lower ISO" },
      { label: "Too dark (−)", value: "slower / lower f / higher ISO" },
      { label: "Snow gray", value: "+1 to +2 comp" },
    ],
    scale: {
      label: "Exposure scale on screen",
      leftLabel: "Underexposed",
      rightLabel: "Overexposed",
      values: ["−3", "−2", "−1", "0", "+1", "+2", "+3"],
    },
    scaleNote:
      "Triangle: change one side, balance with another for the same brightness but a different look. Histogram: INFO in playback.",
    useCases: [
      {
        title: "Histogram clipped left",
        range: "Too dark",
        note: "Shadow detail gone. Slow shutter, open aperture, or raise ISO.",
      },
      {
        title: "Histogram centered",
        range: "Usable",
        note: "Mountain in the middle — good starting point.",
      },
      {
        title: "Histogram clipped right",
        range: "Too bright",
        note: "Highlights gone. Speed shutter, stop down, lower ISO, or ND.",
      },
    ],
    callout: {
      title: "Long exposure checklist",
      body: [
        "Tripod · 2s timer · RAW · ISO 100 · noise reduction Auto · focus then MF · scale ≈ 0.",
      ],
    },
    r50: [
      "± scale lives at the bottom of the live view in M / Av / Tv.",
      "Playback → INFO until the gray histogram graph shows.",
      "Av/Tv: use exposure compensation when snow, stage lights, or backlit faces fool the meter.",
    ],
    relatedScenes: ["day-skyline", "night-skyline", "ghost-crowd", "silky"],
    example: {
      id: "card-exposure",
      caption: "Aim for usable tones · blown whites lose detail forever in JPEG",
      alt: "Side-by-side comparison of correct exposure versus blown highlights",
    },
  },
];

export function getCards(): PhotoCard[] {
  return [...cards].sort((a, b) => a.order - b.order);
}

export function getCard(slug: string): PhotoCard | undefined {
  return cards.find((card) => card.slug === slug);
}

export function getAdjacentCards(slug: string): {
  previous?: PhotoCard;
  next?: PhotoCard;
} {
  const ordered = getCards();
  const index = ordered.findIndex((card) => card.slug === slug);
  if (index === -1) return {};
  return {
    previous: ordered[index - 1],
    next: ordered[index + 1],
  };
}
