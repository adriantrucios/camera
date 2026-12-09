import type { ExampleAsset } from "./examples";

export type FieldRecipe = {
  id: string;
  scene: string;
  mode: string;
  aperture: string;
  shutter: string;
  iso: string;
  focus: string;
  notes: string;
  r50: string;
  example: ExampleAsset;
};

export type TroubleRow = {
  problem: string;
  fix: string;
};

export type ControlTip = {
  control: string;
  does: string;
};

/** Kit lens assumed: RF-S 18-45mm (and any RF lens that reports f-numbers). */
export const fieldMeta = {
  camera: "Canon EOS R50",
  kit: "RF-S 18-45mm (or any RF lens)",
  location: "York, Ontario · parks, babies, dogs, and everyday light",
  rule: "Pick a scene → set Mode → dial the three numbers → check the ±0 scale.",
};

export const fieldRecipes = [
  {
    id: "day-skyline",
    scene: "Daytime skyline / landscape",
    mode: "Av",
    aperture: "f/8",
    shutter: "camera sets",
    iso: "100",
    focus: "AF-S · single point on main subject",
    notes: "If bright sky goes white, dial exposure comp −0.7 to −1.3.",
    r50: "Mode dial → Av. Turn rear dial for f-number. ISO button on top → 100.",
    example: {
      id: "day-skyline",
      caption: "f/8 · ISO 100 · Av — sharp near to far",
      alt: "Daytime city skyline with sharp detail from near railing to distant buildings",
    },
  },
  {
    id: "night-skyline",
    scene: "Night skyline / balcony city",
    mode: "M",
    aperture: "f/8–f/11",
    shutter: '2"–30"',
    iso: "100",
    focus: "AF once, then MF lock",
    notes: "Tripod + 2s timer. Raise shutter until exposure scale ≈ 0. Shoot RAW.",
    r50: "Mode → M. Dial = shutter. UP key switches dial to aperture. ISO button → 100. RIGHT = self-timer.",
    example: {
      id: "night-skyline",
      caption: 'M · f/8–f/11 · 2"–30" · ISO 100 · tripod',
      alt: "Night city skyline with glowing windows and light trails from a long exposure",
    },
  },
  {
    id: "portrait",
    scene: "Portrait / one person",
    mode: "Av",
    aperture: "f/1.8–f/4",
    shutter: "≥ 1/125 (watch it)",
    iso: "100–400",
    focus: "AF-S · eye / nearest eye",
    notes: "Stand close, put background far. Kit zoom wide open (lowest f it allows).",
    r50: "Av + widest aperture. If shutter drops under 1/60, raise ISO.",
    example: {
      id: "portrait",
      caption: "Av · widest f · eye focus · background melts",
      alt: "Portrait with sharp eyes and a softly blurred background from a wide aperture",
    },
  },
  {
    id: "action",
    scene: "Kids / sports / birds",
    mode: "Tv",
    aperture: "camera sets",
    shutter: "1/500–1/2000",
    iso: "400+",
    focus: "AF-C · track subject",
    notes: "If aperture blinks at max open and still dark, raise ISO more.",
    r50: "Mode → Tv. Dial = shutter. ISO button as needed. AF method → Servo / continuous.",
    example: {
      id: "action",
      caption: "Tv · 1/500+ · AF-C — freeze the stride",
      alt: "Child running frozen mid-stride with a fast shutter speed",
    },
  },
  {
    id: "street",
    scene: "Street / walking people",
    mode: "Tv or Av",
    aperture: "f/4–f/5.6 if Av",
    shutter: "1/125–1/250",
    iso: "200–800",
    focus: "AF-C or AF-S",
    notes: "Safe handheld baseline. Step closer instead of cropping later.",
    r50: "Tv at 1/250 is the safe default outdoors.",
    example: {
      id: "street",
      caption: "1/125–1/250 · safe handheld street baseline",
      alt: "People walking on a city sidewalk frozen with a moderate shutter speed",
    },
  },
  {
    id: "pan",
    scene: "Panning car / cyclist",
    mode: "Tv",
    aperture: "camera sets",
    shutter: "1/25–1/60",
    iso: "100–400",
    focus: "AF-C",
    notes: "Swing with the subject; keep shutter pressed while moving. Expect many misses.",
    r50: "Tv → 1/40 as a start. Burst if available.",
    example: {
      id: "pan",
      caption: "Tv · 1/25–1/60 · pan with the subject",
      alt: "Cyclist relatively sharp with streaked background from a panning shutter",
    },
  },
  {
    id: "silky",
    scene: "Silky water / light trails",
    mode: "M",
    aperture: "f/8–f/16",
    shutter: '1"–10"',
    iso: "100",
    focus: "AF then MF",
    notes: "Tripod required. Daylight needs 6–10 stop ND or the frame goes white.",
    r50: "M + ISO 100 + 2s timer. Past 30s → BULB (keep turning shutter left).",
    example: {
      id: "silky",
      caption: 'Tripod · 1"–10" · ISO 100 · silky water',
      alt: "Waterfall with smooth silky water from a long shutter on a tripod",
    },
  },
  {
    id: "ghost-crowd",
    scene: "Still object, moving crowd",
    mode: "M",
    aperture: "f/11",
    shutter: '1"–5"',
    iso: "100",
    focus: "AF on object, then MF",
    notes: "Object sharp, people blur. Daytime: ND filter.",
    r50: "Same long-exposure checklist as night skyline.",
    example: {
      id: "ghost-crowd",
      caption: 'Still subject sharp · crowd ghosts at 1"–5"',
      alt: "Sharp statue with ghosted walking crowd from a multi-second exposure",
    },
  },
  {
    id: "indoor",
    scene: "Indoor / dusk handheld",
    mode: "Av",
    aperture: "widest",
    shutter: "≥ 1/60",
    iso: "800–1600",
    focus: "AF-S on face",
    notes: "Noise beats blur. Prefer window light over ceiling-only light.",
    r50: "Av wide open → raise ISO until shutter is safe.",
    example: {
      id: "indoor",
      caption: "Widest f · ISO 800–1600 · keep shutter safe",
      alt: "Indoor window-light portrait at higher ISO for a handholdable shutter",
    },
  },
  {
    id: "bokeh-lights",
    scene: "Bokeh / night lights",
    mode: "Av",
    aperture: "f/1.8–f/2.8",
    shutter: "≥ 1/60",
    iso: "800–3200",
    focus: "AF on subject in front of lights",
    notes: "Subject close, lights far. Kit lens: zoom longer + stand closer for more blur.",
    r50: "Av + lowest f. If dark, ISO up — don’t slow shutter into handshake.",
    example: {
      id: "bokeh-lights",
      caption: "Widest f · subject near · lights far",
      alt: "Foreground subject with round creamy bokeh from distant night lights",
    },
  },
  {
    id: "baby-window",
    scene: "Baby by a window (home)",
    mode: "Av",
    aperture: "widest",
    shutter: "≥ 1/200",
    iso: "400–1600",
    focus: "AF-S or eye AF · nearest eye",
    notes:
      "Babies move in tiny bursts. Sit them in open shade by a window (not harsh noon sun). Watch shutter — if it drops under 1/200, raise ISO.",
    r50: "Av + widest f. ISO button until shutter is safe. Single point / eye AF on the near eye.",
    example: {
      id: "baby-window",
      caption: "Widest f · ≥1/200 · eye focus · window light",
      alt: "Baby near a bright window with soft light and a gently blurred background",
    },
  },
  {
    id: "baby-park",
    scene: "Baby / toddler in a York park",
    mode: "Tv",
    aperture: "camera sets",
    shutter: "1/500–1/1000",
    iso: "400–1600",
    focus: "AF-C · track the face",
    notes:
      "Grass, playgrounds, and blankets in York Region parks. Crawl / toddle = treat like action. Overcast park days are softer and kinder than hard sun.",
    r50: "Tv → 1/500 (start). AF Servo / continuous. Burst if they keep moving.",
    example: {
      id: "baby-park",
      caption: "Tv · 1/500+ · AF-C · park grass",
      alt: "Toddler crawling on grass in a suburban Ontario park",
    },
  },
  {
    id: "dog-run",
    scene: "Dog running (off-leash field)",
    mode: "Tv",
    aperture: "camera sets",
    shutter: "1/1000–1/2000",
    iso: "400–3200",
    focus: "AF-C · track the chest or eyes",
    notes:
      "Dogs change direction without warning. Prefocus on the path they’ll run. Expect a high miss rate — keep shooting.",
    r50: "Tv → 1/1000+. AF continuous. Raise ISO rather than slowing the shutter.",
    example: {
      id: "dog-run",
      caption: "Tv · 1/1000+ · AF-C · freeze the stride",
      alt: "Dog running across a grassy Ontario park field frozen mid-stride",
    },
  },
  {
    id: "dog-trail",
    scene: "Dog on a wooded trail",
    mode: "Av",
    aperture: "f/2.8–f/4",
    shutter: "≥ 1/250",
    iso: "200–800",
    focus: "AF-S or AF-C · eyes",
    notes:
      "Conservation trails around York (Boyd, Kortright, local ravines). Sit / stand portraits: blur the trees, keep the eyes sharp. Watch mottled forest light.",
    r50: "Av · fairly wide. If shutter dips under 1/250, bump ISO.",
    example: {
      id: "dog-trail",
      caption: "Av · f/2.8–f/4 · eyes sharp · trail bokeh",
      alt: "Dog sitting on a wooded boardwalk trail with soft forest background",
    },
  },
  {
    id: "york-park",
    scene: "York park walk / playground",
    mode: "Av",
    aperture: "f/5.6–f/8",
    shutter: "camera sets (≥ 1/250 if kids)",
    iso: "100–400",
    focus: "AF-S on main subject · or AF-C if moving",
    notes:
      "Maple paths, playgrounds, and family walks across York Region. f/5.6–f/8 keeps a small group sharp. If kids sprint the equipment, switch to Tv 1/500.",
    r50: "Av → f/8 for the whole path. ISO 100 in bright sun. Flip to Tv when motion starts.",
    example: {
      id: "york-park",
      caption: "Av · f/5.6–f/8 · ISO 100–400 · park path",
      alt: "Family walking a paved path through a leafy municipal park in York Region Ontario",
    },
  },
] as const satisfies readonly FieldRecipe[];

/** Union of every field scene id, so content that points at a scene fails to compile on a typo. */
export type FieldSceneId = (typeof fieldRecipes)[number]["id"];

export function isFieldSceneId(id: string): id is FieldSceneId {
  return fieldRecipes.some((recipe) => recipe.id === id);
}

export const troubleTable: TroubleRow[] = [
  {
    problem: "Whole photo white / blown",
    fix: "Way too much light. Faster shutter, higher f-number, ISO 100, or ND. Daylight long exposure without ND will always blow.",
  },
  {
    problem: "Whole photo black",
    fix: "Not enough light. Slower shutter, lower f-number, or higher ISO. Check lens is mounted (F00 = no lens).",
  },
  {
    problem: "Exposure scale sits on +",
    fix: "Camera thinks it’s too bright → speed up shutter / stop down / lower ISO until marker ≈ 0.",
  },
  {
    problem: "Exposure scale sits on −",
    fix: "Too dark → slow shutter / open aperture / raise ISO until ≈ 0.",
  },
  {
    problem: "Snow / white wall looks gray",
    fix: "Meter aimed for middle gray. Add +1 to +2 exposure compensation (Av/Tv).",
  },
  {
    problem: "Face dark against bright window",
    fix: "+ exposure comp, or move subject, or expose for the face (accept bright window).",
  },
  {
    problem: "Soft / blurry people",
    fix: "Usually shutter too slow or focus missed. 1/250+ for walkers, 1/500+ for runners. AF point on the eye.",
  },
  {
    problem: "Background sharp, subject soft at f/1.8",
    fix: "Focus plane wrong. Single AF point on the nearest eye — not the nose or background.",
  },
];

export const r50Controls: ControlTip[] = [
  {
    control: "Mode dial",
    does: "Av = you set aperture. Tv = you set shutter. M = you set both. Skip Auto/scene modes while learning.",
  },
  {
    control: "Dial behind shutter",
    does: "In Tv/M: changes shutter. In Av: changes aperture. In M: press UP on the pad to switch the dial between shutter and aperture.",
  },
  {
    control: "ISO button (top)",
    does: "Hold/press ISO, turn dial. Default home: ISO 100 outdoors.",
  },
  {
    control: "Shutter half-press",
    does: "Locks focus (AF-S) and meters. Don’t mash full press without a half-press.",
  },
  {
    control: "RIGHT on pad",
    does: "Self-timer — use 2s on a tripod so you don’t shake the camera.",
  },
  {
    control: "INFO (playback)",
    does: "Cycle until histogram appears. Spike hard left = crushed blacks; hard right = blown highlights.",
  },
  {
    control: "F00 on screen",
    does: "No lens detected. Mount/extend the kit zoom so the camera can read aperture.",
  },
];

export const longExposureChecklist = [
  "Tripod solid",
  "2s self-timer (RIGHT key)",
  "RAW",
  "ISO 100",
  "Long exp. noise reduction = Auto",
  "Focus, then switch to MF",
  "Exposure scale ≈ 0 before shooting",
];
