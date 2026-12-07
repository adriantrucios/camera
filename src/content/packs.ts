import type { ExampleAsset } from "./examples";

export type PackRecipe = {
  scene: string;
  mode: string;
  aperture: string;
  shutter: string;
  iso: string;
  focus: string;
  notes: string;
};

export type SeasonPack = {
  id: string;
  title: string;
  summary: string;
  tips: string[];
  example: ExampleAsset;
  recipes: PackRecipe[];
};

export type EventCheat = {
  id: string;
  title: string;
  summary: string;
  example: ExampleAsset;
  settings: {
    mode: string;
    aperture: string;
    shutter: string;
    iso: string;
    focus: string;
  };
  quickSteps: string[];
};

export type WrongRightPair = {
  id: string;
  title: string;
  wrong: string;
  right: string;
  fix: string;
  example: ExampleAsset;
};

export const seasonPacks: SeasonPack[] = [
  {
    id: "york-winter",
    title: "York winter",
    summary: "Snow, cloudy skies, and short daylight need exposure compensation and warmer timing.",
    tips: [
      "Start at +1 exposure comp in snow and check histogram.",
      "Faces go blue in open winter shade; shoot RAW for WB fixes.",
      "Boot prints and plowed lines make strong leading lines in parks.",
    ],
    example: {
      id: "york-park",
      caption: "Winter baseline: +1 comp and skin-tone check",
      alt: "Family walk in an Ontario park with winter light and muted tones",
    },
    recipes: [
      {
        scene: "Snowy park portrait",
        mode: "Av",
        aperture: "f/2.8–f/4",
        shutter: ">= 1/250",
        iso: "200–800",
        focus: "Eye AF / AF-S",
        notes: "Dial +1 comp so snow stays white, not gray.",
      },
      {
        scene: "Kids sledding",
        mode: "Tv",
        aperture: "camera sets",
        shutter: "1/1000",
        iso: "400–1600",
        focus: "AF-C",
        notes: "Freeze snow spray; raise ISO before dropping shutter.",
      },
    ],
  },
  {
    id: "york-golden-hour",
    title: "York golden hour",
    summary: "Best family and dog light in parks: warm side light, lower contrast, cleaner skin tones.",
    tips: [
      "Put sun 30-60 degrees off-axis for shape on faces.",
      "Expose faces first; sky can run a little bright.",
      "Use tree lines in Boyd / Kortright edges for layered backgrounds.",
    ],
    example: {
      id: "dog-trail",
      caption: "Golden hour: side light + soft trail background",
      alt: "Dog portrait on a wooded trail during warm sunset light",
    },
    recipes: [
      {
        scene: "Family walk portraits",
        mode: "Av",
        aperture: "f/2.8–f/4",
        shutter: ">= 1/320",
        iso: "100–400",
        focus: "AF-S eyes",
        notes: "If sky clips, tap -0.3 comp and recheck.",
      },
      {
        scene: "Dog fetch in low sun",
        mode: "Tv",
        aperture: "camera sets",
        shutter: "1/1250",
        iso: "400–1600",
        focus: "AF-C",
        notes: "Backlight fur glow looks great; keep speed high.",
      },
    ],
  },
  {
    id: "indoor-winter-light",
    title: "Indoor winter light",
    summary: "When it is dark and cold outside, windows become your best softbox.",
    tips: [
      "Turn off mixed overhead lights when possible.",
      "Place subject 45 degrees to window, not flat facing it.",
      "Use curtains as diffusion for noon hotspots.",
    ],
    example: {
      id: "baby-window",
      caption: "Window setup: widest f + safe shutter",
      alt: "Baby near a bright indoor window with soft light",
    },
    recipes: [
      {
        scene: "Baby playmat by window",
        mode: "Av",
        aperture: "widest",
        shutter: ">= 1/250",
        iso: "800–2000",
        focus: "Eye AF / AF-S",
        notes: "Raise ISO first to keep motion crisp.",
      },
      {
        scene: "Indoor pet portrait",
        mode: "Av",
        aperture: "f/2.8–f/4",
        shutter: ">= 1/320",
        iso: "800–2500",
        focus: "AF-C for moving pets",
        notes: "Shoot bursts; pets blink and move quickly.",
      },
    ],
  },
];

export const eventCheats: EventCheat[] = [
  {
    id: "birthday-candles",
    title: "Birthday candles",
    summary: "Keep candle glow without nuking highlights or blurring faces.",
    example: {
      id: "indoor",
      caption: "Candles: expose faces, protect flame highlights",
      alt: "Indoor birthday setup in low light",
    },
    settings: {
      mode: "M",
      aperture: "f/2.8–f/4",
      shutter: "1/125",
      iso: "1600–3200",
      focus: "AF-S on nearest eye",
    },
    quickSteps: [
      "Turn off bright room lights near cake.",
      "Take one test, check highlights, then nudge shutter faster if flames clip.",
      "Shoot short bursts right before the blow-out moment.",
    ],
  },
  {
    id: "playground-sprint",
    title: "Playground sprint",
    summary: "Kids accelerate instantly; set speed first then let aperture float.",
    example: {
      id: "action",
      caption: "Sprint baseline: Tv 1/1000 and AF-C",
      alt: "Child running fast in a park playground",
    },
    settings: {
      mode: "Tv",
      aperture: "camera sets",
      shutter: "1/1000",
      iso: "400–1600",
      focus: "AF-C + burst",
    },
    quickSteps: [
      "Track before they start moving to lock direction.",
      "Keep framing slightly wide for unpredictable movement.",
      "Raise ISO when cloud cover drops light.",
    ],
  },
  {
    id: "dog-park-chaos",
    title: "Dog park chaos",
    summary: "Fast direction changes and crossing dogs demand AF discipline.",
    example: {
      id: "dog-run",
      caption: "Dog park: 1/1250, AF-C, bursts",
      alt: "Dog running quickly in an off-leash field",
    },
    settings: {
      mode: "Tv",
      aperture: "camera sets",
      shutter: "1/1250–1/2000",
      iso: "400–3200",
      focus: "AF-C on chest/eyes",
    },
    quickSteps: [
      "Prefocus on likely run lanes near owners.",
      "Ignore background dogs; track one target fully.",
      "Cull hard later—keepers come from bursts.",
    ],
  },
  {
    id: "family-group",
    title: "Family group shot",
    summary: "Everyone sharp, no blink disasters, balanced background.",
    example: {
      id: "york-park",
      caption: "Group baseline: f/5.6-f/8 and repeat frames",
      alt: "Family group walking in a municipal park",
    },
    settings: {
      mode: "Av",
      aperture: "f/5.6–f/8",
      shutter: ">= 1/250",
      iso: "100–800",
      focus: "AF-S on front-row eyes",
    },
    quickSteps: [
      "Place everyone on one plane when possible.",
      "Shoot 5-8 frames for blink insurance.",
      "If kids move, switch to Tv 1/500 quickly.",
    ],
  },
];

export const wrongRightPairs: WrongRightPair[] = [
  {
    id: "snow-exposure",
    title: "Snow looks gray",
    wrong: "Meter at 0 EV in snow can render slushy gray scenes.",
    right: "Add +1 to +2 comp so snow returns to white while faces stay natural.",
    fix: "Av/Tv + compensation dial; validate histogram and skin tone.",
    example: {
      id: "card-exposure",
      caption: "Wrong vs right exposure in high-reflective scenes",
      alt: "Side-by-side correct and incorrect exposure treatment",
    },
  },
  {
    id: "baby-motion",
    title: "Baby motion blur",
    wrong: "At 1/60, hand and head movement smears details.",
    right: "Raise shutter to >=1/200 and push ISO as needed.",
    fix: "Use Av wide open, then raise ISO until shutter is safe.",
    example: {
      id: "card-shutter",
      caption: "Wrong vs right shutter for moving subjects",
      alt: "Comparison of blurred versus frozen motion",
    },
  },
  {
    id: "dog-focus-miss",
    title: "Dog soft, background sharp",
    wrong: "Single-shot focus and recomposition misses fast animals.",
    right: "AF-C tracking keeps the focus plane on the dog.",
    fix: "Switch to AF-C and track chest/eyes continuously.",
    example: {
      id: "card-aperture",
      caption: "Wrong focus plane vs subject-locked focus",
      alt: "Comparison of missed versus accurate focus on a subject",
    },
  },
  {
    id: "high-iso-vs-blur",
    title: "Too afraid of ISO",
    wrong: "Keeping ISO low forces slow shutter and soft people.",
    right: "Higher ISO keeps faces sharp; noise is easier to fix than blur.",
    fix: "Raise ISO before sacrificing shutter speed on people or pets.",
    example: {
      id: "card-iso",
      caption: "Sharp/noisy beats clean/blurry for moving subjects",
      alt: "Comparison of low-noise blur versus higher-noise sharp image",
    },
  },
];
