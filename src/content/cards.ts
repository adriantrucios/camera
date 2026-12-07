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

export type Recipe = {
  title: string;
  settings: string;
};

export type PhotoCard = {
  slug: string;
  order: number;
  title: string;
  subtitle: string;
  summary: string;
  scale: CardScale;
  extraScale?: CardScale;
  scaleNote?: string;
  useCases: CardUseCase[];
  r50: string[];
  callout?: {
    title: string;
    body: string[];
  };
  recipes?: Recipe[];
  checklist?: string[];
};

export const cards: PhotoCard[] = [
  {
    slug: "aperture",
    order: 1,
    title: "Aperture (f-stop)",
    subtitle: "How much light · how much is sharp",
    summary:
      "Controls how much light reaches the sensor and how much of the scene stays in focus.",
    scale: {
      label: "Aperture scale",
      leftLabel: "Brighter · more light",
      rightLabel: "Darker · less light",
      values: ["f/1.8", "f/2.8", "f/4", "f/5.6", "f/8", "f/11", "f/16", "f/22"],
    },
    extraScale: {
      label: "Depth of field",
      leftLabel: "Shallow · blurred background",
      rightLabel: "Deep · everything sharp",
      values: ["f/1.8", "f/2.8", "f/4", "f/5.6", "f/8", "f/11", "f/16", "f/22"],
    },
    scaleNote:
      "Small f-number = wide opening = more light + blurrier background. Big f-number = narrow opening = less light + sharper scene. Each full stop (f/2.8 → f/4 → f/5.6) halves the light.",
    useCases: [
      {
        title: "Portraits / people",
        range: "f/1.8–f/4",
        note: "Blurs a busy background so the subject pops. Stand close, background far away.",
      },
      {
        title: "Bokeh / night lights",
        range: "f/1.8–f/2.8",
        note: "Turns city lights and fairy lights into soft glowing circles. Great in low light.",
      },
      {
        title: "Landscapes / cityscapes",
        range: "f/8–f/11",
        note: "Sharp from railing to horizon. Best lens sharpness — use on a 20th-floor view.",
      },
      {
        title: "Long exposure in bright light",
        range: "f/16–f/22",
        note: "Narrow opening lets you use slower shutter speeds in daylight (still needs ND filter).",
      },
    ],
    r50: [
      "Mode M: press the UP key to switch the dial to aperture, then turn the dial.",
      "Mode Av: just turn the dial.",
      "If the screen shows F00, no lens is detected — mount the lens (extend the kit zoom ring).",
    ],
  },
  {
    slug: "shutter",
    order: 2,
    title: "Shutter speed",
    subtitle: "Freeze motion · or blur it",
    summary: "Controls motion: freeze it or blur it.",
    scale: {
      label: "Shutter scale",
      leftLabel: "Freezes motion",
      rightLabel: "Blurs motion (needs tripod)",
      values: ["1/2000", "1/500", "1/125", "1/30", "1/4", '1"', '10"', "BULB"],
    },
    scaleNote:
      "Handheld rule: shutter at least 1 / focal length (18mm lens ≈ 1/30s or faster). Slower than that, use a tripod. The \" mark means seconds (5\" = 5 seconds).",
    useCases: [
      {
        title: "Sports / kids / birds",
        range: "1/500–1/2000",
        note: "Freezes fast action. Use Tv mode and raise ISO if the shot gets dark.",
      },
      {
        title: "Everyday people / street",
        range: "1/125–1/250",
        note: "Safe handheld speed. Freezes walking and normal movement.",
      },
      {
        title: "Panning a moving subject",
        range: "1/25–1/60",
        note: "Follow the subject smoothly. Subject stays sharp, background streaks.",
      },
      {
        title: "Silky water / light trails",
        range: '1"–10"',
        note: "Tripod + 2s self-timer. Smooths water, clouds, and car lights.",
      },
      {
        title: "Night city from balcony",
        range: '2"–30"',
        note: "Tripod, f/8–f/11, ISO 100. Adjust shutter until the exposure scale reads 0.",
      },
      {
        title: "Still object, moving background",
        range: '1"–5"',
        note: "Object stays sharp; crowds or traffic blur. Daytime: add a 6–10 stop ND filter.",
      },
    ],
    r50: [
      "Mode M: turn the dial behind the shutter button.",
      'Past 30s: keep turning left to BULB.',
      "Self-timer: RIGHT key on the pad.",
    ],
  },
  {
    slug: "iso",
    order: 3,
    title: "ISO",
    subtitle: "Sensitivity · and noise",
    summary: "How sensitive the sensor is to light — and how much noise you get.",
    scale: {
      label: "ISO scale",
      leftLabel: "Clean · needs lots of light",
      rightLabel: "Noisy · works in the dark",
      values: ["100", "200", "400", "800", "1600", "3200", "6400", "12800"],
    },
    scaleNote:
      "Stay at ISO 100 unless you cannot get the shutter or aperture you need. Noise is less ugly than a blurry face.",
    useCases: [
      {
        title: "Bright daylight / tripod",
        range: "ISO 100",
        note: "Cleanest image. Default for landscapes, cityscapes, and all long exposures.",
      },
      {
        title: "Overcast / shade / bright indoors",
        range: "ISO 200–400",
        note: "Still very clean. Good for portraits near a window.",
      },
      {
        title: "Indoor / dusk handheld",
        range: "ISO 800–1600",
        note: "Lets you keep a fast shutter without a tripod. Some noise appears.",
      },
      {
        title: "Dark scenes handheld",
        range: "ISO 3200–6400",
        note: "Night handheld only. Prefer a tripod + ISO 100 instead when you can.",
      },
    ],
    callout: {
      title: "Why your photo came out white",
      body: [
        '5" at f/11 and ISO 1600 in a lit room is about 9 stops too bright.',
        '5" at f/11 and ISO 100 in daylight is still about 10 stops too bright.',
        "Fix: daylight ≈ 1/125–1/250 at f/8–f/11, ISO 100. Long exposure in daylight needs a 10-stop ND.",
      ],
    },
    r50: [
      "Press the ISO button on top, then turn the dial.",
      "Rule: stay at ISO 100 unless shutter or aperture forces you higher.",
    ],
  },
  {
    slug: "exposure",
    order: 4,
    title: "Exposure check",
    subtitle: "Triangle · scale · histogram",
    summary: "Balance aperture, shutter, and ISO — then verify with the scale and histogram.",
    scale: {
      label: "Exposure scale (−3 … 0 … +3)",
      leftLabel: "Too dark (−)",
      rightLabel: "Too bright (+)",
      values: ["−3", "−2", "−1", "0", "+1", "+2", "+3"],
    },
    scaleNote:
      "Marker right (+): faster shutter, smaller aperture (higher f), lower ISO, or ND. Marker left (−): slower shutter, wider aperture (lower f), or higher ISO.",
    useCases: [
      {
        title: "Histogram — too dark",
        range: "Clipped left",
        note: "Shadow detail is gone. Slow the shutter, open aperture, or raise ISO.",
      },
      {
        title: "Histogram — good",
        range: "Mountain in the middle",
        note: "Tones are distributed without slamming either edge.",
      },
      {
        title: "Histogram — too bright",
        range: "Clipped right",
        note: "Highlights are blown. Speed up shutter, stop down, lower ISO, or add ND.",
      },
    ],
    recipes: [
      {
        title: "Daytime skyline",
        settings: "Av · f/8 · ISO 100 · exposure comp as needed",
      },
      {
        title: "Night skyline",
        settings: 'M · tripod · f/8–f/11 · ISO 100 · 2–30s · 2s timer · RAW',
      },
      {
        title: "Portrait",
        settings: "Av · f/1.8–f/4 · ISO 100–400",
      },
      {
        title: "Action",
        settings: "Tv · 1/500+ · ISO 400+",
      },
      {
        title: "Still object, moving crowd",
        settings: 'M · tripod · f/11 · ISO 100 · 1–5s (ND in daylight)',
      },
    ],
    checklist: [
      "Tripod",
      "2s self-timer",
      "RAW",
      "Long exp. noise reduction = Auto",
      "Focus, then switch to MF",
      "ISO 100",
    ],
    r50: [
      "Exposure scale sits at the bottom of your screen in M / Av / Tv.",
      "Histogram: press INFO in playback until the gray graph appears.",
      "Change one triangle side, balance with another — same brightness, different look.",
    ],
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
