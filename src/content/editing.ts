import type { ExampleAsset } from "./examples";
import { fieldRecipes, type FieldRecipe, type FieldSceneId } from "./field";

export type EditSlider = {
  name: string;
  move: string;
};

export type EditRecipe = {
  id: string;
  title: string;
  /** Field scenes this recipe fits. A scene may list several; pick by the light. */
  sceneIds: FieldSceneId[];
  summary: string;
  tools: string;
  before: string;
  after: string;
  phone: EditSlider[];
  /** Desktop RAW controls — same idea in Lightroom Classic, Darktable, RawTherapee, Canon DPP. */
  desktop: EditSlider[];
  tip: string;
  example: ExampleAsset;
};

export type EditSoftware = {
  id: string;
  name: string;
  platform: string;
  cost: string;
  bestFor: string;
  notes: string;
  openSource: boolean;
};

export type EditRescue = {
  id: string;
  title: string;
  wrong: string;
  saveable: string;
  moves: string[];
  avoid: string;
  example: ExampleAsset;
};

export type ExportRule = {
  id: string;
  use: string;
  size: string;
  format: string;
  sharpen: string;
  notes: string;
};

export type SceneEditFlow = {
  sceneId: FieldSceneId;
  checklist: string[];
};

export type YorkEditPack = {
  id: string;
  title: string;
  summary: string;
  when: string;
  moves: EditSlider[];
  watchouts: string[];
  example: ExampleAsset;
};

/** 1) Scene-matched edit recipes — 5–7 slider moves max. */
export const editRecipes: EditRecipe[] = [
  {
    id: "edit-baby-window",
    title: "Baby window light",
    sceneIds: ["baby-window"],
    summary: "Keep skin soft, recover the bright window a little, avoid plastic faces.",
    tools: "Android Lightroom / Snapseed · darktable / RawTherapee · Canon DPP",
    before: "Face a touch dark; window bright; cool cast possible.",
    after: "Eyes readable, skin warm-neutral, window still bright but not neon.",
    phone: [
      { name: "Exposure", move: "+0.2 to +0.4 if face is shy" },
      { name: "Highlights", move: "−20 to −35" },
      { name: "Shadows", move: "+15 to +25" },
      { name: "Warmth", move: "+5 to +12 (not orange)" },
      { name: "Brilliance / Clarity", move: "low or 0 on baby skin" },
      { name: "Vibrance", move: "+5 to +10" },
    ],
    desktop: [
      { name: "Exposure", move: "+0.15 to +0.35" },
      { name: "Highlights", move: "−25 to −40" },
      { name: "Shadows", move: "+20 to +30" },
      { name: "Temp / WB", move: "+3 to +8 warmer" },
      { name: "Texture / local contrast", move: "−10 to −20 on face (mask)" },
      { name: "Vibrance", move: "+8" },
      { name: "Sharpening", move: "gentle · protect skin" },
    ],
    tip: "Edit for the eyes first. If cheeks look chalky, pull Texture/Clarity back.",
    example: {
      id: "baby-window",
      caption: "Edit: lift face, tame window, soft skin",
      alt: "Baby near a bright indoor window with soft light",
    },
  },
  {
    id: "edit-dog-park",
    title: "Dog park action",
    sceneIds: ["dog-run"],
    summary: "Keep fur detail, freeze feel, and don’t over-denoise into plastic coats.",
    tools: "Android Lightroom / Snapseed · darktable / RawTherapee · Canon DPP",
    before: "Slight underexposure, busy grass, ISO grit on dark fur.",
    after: "Subject pops, grass calmed, eyes/whiskers still crisp.",
    phone: [
      { name: "Exposure", move: "+0.1 to +0.3" },
      { name: "Contrast", move: "+5 to +10" },
      { name: "Shadows", move: "+10 to +20 (black dogs)" },
      { name: "Definition / Clarity", move: "+5 to +12 on subject only if possible" },
      { name: "Vibrance", move: "+5" },
      { name: "Noise reduction", move: "light — stop when fur goes soft" },
    ],
    desktop: [
      { name: "Exposure", move: "+0.1 to +0.25" },
      { name: "Contrast", move: "+8" },
      { name: "Shadows", move: "+15 to +25" },
      { name: "Texture / local contrast", move: "+10 to +20 on subject only" },
      { name: "Dehaze / haze", move: "0 to +5 (overcast parks)" },
      { name: "Noise Reduction", move: "light–medium luminance" },
      { name: "Sharpening", move: "moderate · mask off grass if you can" },
    ],
    tip: "Mask the dog before Clarity/Texture. Global Clarity makes grass scream.",
    example: {
      id: "dog-run",
      caption: "Edit: subject pop + light denoise",
      alt: "Dog running across a grassy park field",
    },
  },
  {
    id: "edit-york-winter",
    title: "York winter snow",
    sceneIds: ["york-park"],
    summary: "Snow stays white, faces stay warm enough, blues don’t go dead.",
    tools: "Android Lightroom / Snapseed · darktable / RawTherapee · Canon DPP",
    before: "Gray snow, cool faces, flat overcast sky.",
    after: "White snow, natural skin, gentle contrast without crunchy trees.",
    phone: [
      { name: "Exposure", move: "+0.3 to +0.7" },
      { name: "Highlights", move: "−10 to −20 if sky/snow clip" },
      { name: "Shadows", move: "+5 to +15" },
      { name: "Warmth", move: "+8 to +18" },
      { name: "Contrast", move: "+5 to +10" },
      { name: "Vibrance", move: "+5 to +12" },
    ],
    desktop: [
      { name: "Exposure", move: "+0.4 to +0.8" },
      { name: "Whites", move: "+10 to +25 (watch clipping)" },
      { name: "Highlights", move: "−15 to −30" },
      { name: "Temp / WB", move: "+5 to +15 warmer" },
      { name: "Tint", move: "+2 to +6 if faces go green/cyan" },
      { name: "Contrast", move: "+8" },
      { name: "Vibrance", move: "+10" },
    ],
    tip: "If snow goes pink, you warmed too far — pull Temp back and use Tint gently.",
    example: {
      id: "york-park",
      caption: "Edit: +exposure, warm faces, white snow",
      alt: "Family walk in a York Region park with winter light",
    },
  },
  {
    id: "edit-golden-hour",
    title: "Golden hour park",
    sceneIds: ["dog-trail", "york-park"],
    summary: "Keep the warm glow without turning skin into apricot puree.",
    tools: "Android Lightroom / Snapseed · darktable / RawTherapee · Canon DPP",
    before: "Nice light, maybe slight underexposure on faces, sky a bit hot.",
    after: "Warm but believable, faces open, rim light preserved.",
    phone: [
      { name: "Exposure", move: "+0.1 to +0.3 for faces" },
      { name: "Highlights", move: "−15 to −30" },
      { name: "Shadows", move: "+10 to +20" },
      { name: "Warmth", move: "0 to +8 (already warm)" },
      { name: "Vibrance", move: "+5 to +10" },
      { name: "Vignette", move: "very light if center needs pull" },
    ],
    desktop: [
      { name: "Exposure", move: "+0.1 to +0.25" },
      { name: "Highlights", move: "−20 to −35" },
      { name: "Shadows", move: "+15 to +25" },
      { name: "Temp / WB", move: "0 to +5 (already warm)" },
      { name: "Vibrance", move: "+8" },
      { name: "Orange / skin luminance", move: "+5 to +10 if available" },
      { name: "Sharpening", move: "moderate · protect sky glow" },
    ],
    tip: "Don’t stack Warmth + Vibrance hard — golden hour already did the work.",
    example: {
      id: "dog-trail",
      caption: "Edit: open faces, protect sky glow",
      alt: "Dog portrait on a wooded trail in warm light",
    },
  },
  {
    id: "edit-birthday",
    title: "Birthday candles",
    sceneIds: ["indoor"],
    summary: "Protect flame highlights, keep faces readable, keep the mood warm.",
    tools: "Android Lightroom / Snapseed · darktable / RawTherapee · Canon DPP",
    before: "Faces dark or flames blown; mixed tungsten/phone light.",
    after: "Candle glow kept, eyes visible, skin not muddy brown.",
    phone: [
      { name: "Exposure", move: "+0.2 to +0.5 for faces" },
      { name: "Highlights", move: "−30 to −50" },
      { name: "Shadows", move: "+20 to +35" },
      { name: "Warmth", move: "+5 to +15" },
      { name: "Noise", move: "moderate — keep candle sparkle" },
      { name: "Vibrance", move: "+5" },
    ],
    desktop: [
      { name: "Exposure", move: "+0.2 to +0.4" },
      { name: "Highlights", move: "−40 to −60" },
      { name: "Shadows", move: "+25 to +40" },
      { name: "Whites", move: "−10 to −20" },
      { name: "Temp / WB", move: "+5 to +12 warmer" },
      { name: "Noise Reduction", move: "medium — keep candle sparkle" },
      { name: "Face / local exposure", move: "+0.2 on faces only if masking exists" },
    ],
    tip: "If flames still clip after Highlights −60, leave a little clip — glow looks worse fully recovered.",
    example: {
      id: "indoor",
      caption: "Edit: faces up, flames protected",
      alt: "Indoor birthday low-light scene",
    },
  },
  {
    id: "edit-baby-park",
    title: "Baby in the park",
    sceneIds: ["baby-park"],
    summary: "Overcast or open shade: lift gently, keep skin soft, calm the playground colours.",
    tools: "Android Lightroom / Snapseed · darktable / RawTherapee · Canon DPP",
    before: "Flat gray light, slightly cool skin, busy coloured play equipment.",
    after: "Soft open face, natural warmth, background colours quieter than the baby.",
    phone: [
      { name: "Exposure", move: "+0.2 to +0.4" },
      { name: "Highlights", move: "−10 to −20 if the sky is in frame" },
      { name: "Shadows", move: "+10 to +20" },
      { name: "Warmth", move: "+4 to +10" },
      { name: "Brilliance / Clarity", move: "0 on skin — never positive on a baby" },
      { name: "Saturation", move: "−5 to −10 if play equipment screams" },
    ],
    desktop: [
      { name: "Exposure", move: "+0.2 to +0.35" },
      { name: "Highlights", move: "−15 to −25" },
      { name: "Shadows", move: "+15 to +20" },
      { name: "Temp / WB", move: "+3 to +8 warmer" },
      { name: "Texture / local contrast", move: "−10 on face (mask), 0 elsewhere" },
      { name: "Vibrance", move: "+5 · pull Saturation −5 if backgrounds shout" },
      { name: "Noise Reduction", move: "light if ISO went past 1600" },
    ],
    tip: "Overcast is a free softbox. Add warmth, not contrast — crunchy edits age baby photos fast.",
    example: {
      id: "baby-park",
      caption: "Edit: gentle lift, warm skin, quiet background",
      alt: "Baby or toddler in a park in soft overcast light",
    },
  },
  {
    id: "edit-portrait",
    title: "Everyday portrait",
    sceneIds: ["portrait"],
    summary: "Eyes first, skin second, background last — a small, repeatable polish.",
    tools: "Android Lightroom / Snapseed · darktable / RawTherapee · Canon DPP",
    before: "Good focus, slightly flat light, maybe a distracting bright patch behind the head.",
    after: "Clear eyes, believable skin, background a half-step darker than the face.",
    phone: [
      { name: "Exposure", move: "+0.1 to +0.3 for the face" },
      { name: "Highlights", move: "−10 to −25" },
      { name: "Shadows", move: "+10 to +20" },
      { name: "Warmth", move: "0 to +6" },
      { name: "Brilliance / Clarity", move: "−5 to −10 on skin" },
      { name: "Vignette", move: "light, if the background is busy" },
    ],
    desktop: [
      { name: "Exposure", move: "+0.1 to +0.25" },
      { name: "Highlights", move: "−15 to −30" },
      { name: "Shadows", move: "+10 to +20" },
      { name: "Temp / WB", move: "0 to +5" },
      { name: "Texture / local contrast", move: "−10 to −15 on skin mask; +10 on eyes mask" },
      { name: "Sharpening", move: "moderate · eyes and hair, not cheeks" },
      { name: "Face / local exposure", move: "−0.2 on the background if it competes" },
    ],
    tip: "If you touch Clarity globally, you will see it on the skin first. Mask it or leave it.",
    example: {
      id: "portrait",
      caption: "Edit: eyes crisp, skin soft, background stepped back",
      alt: "Head-and-shoulders portrait with a soft background",
    },
  },
  {
    id: "edit-action",
    title: "Running kids / sports",
    sceneIds: ["action"],
    summary: "Make the frozen moment pop without plastic grass or halos.",
    tools: "Android Lightroom / Snapseed · darktable / RawTherapee · Canon DPP",
    before: "Fast shutter left it a touch dark; high ISO grain; busy background.",
    after: "Subject bright and crisp, background calm, grain present but fine.",
    phone: [
      { name: "Exposure", move: "+0.2 to +0.4" },
      { name: "Contrast", move: "+5 to +12" },
      { name: "Shadows", move: "+10 to +15" },
      { name: "Definition / Clarity", move: "+5 to +10 on the subject only" },
      { name: "Vibrance", move: "+5" },
      { name: "Noise reduction", move: "light — stop before jerseys go waxy" },
    ],
    desktop: [
      { name: "Exposure", move: "+0.2 to +0.35" },
      { name: "Contrast", move: "+8 to +12" },
      { name: "Shadows", move: "+10 to +20" },
      { name: "Texture / local contrast", move: "+10 to +15 on subject mask" },
      { name: "Dehaze / haze", move: "0 to +5 on gray days" },
      { name: "Noise Reduction", move: "light–medium luminance" },
      { name: "Sharpening", move: "moderate · masking high so grass stays quiet" },
    ],
    tip: "Crop for the direction of motion before you polish — the crop decides the photo.",
    example: {
      id: "action",
      caption: "Edit: subject pop, calm background, fine grain",
      alt: "Child or athlete running across a field, frozen mid-stride",
    },
  },
];

/** 2) Wrong capture → still saveable in edit. */
export const editRescues: EditRescue[] = [
  {
    id: "rescue-gray-snow",
    title: "Gray snow → recoverable white",
    wrong: "Snow metered at 0 EV looks dull gray in camera JPEG/RAW preview.",
    saveable: "Push exposure/whites, warm faces, and protect the brightest snow patches.",
    moves: [
      "Exposure +0.5 to +1.0",
      "Whites +10 to +25 (stop before hard clip on cheeks/hats)",
      "Temp +8 to +15 for open winter shade",
      "Optional radial mask: +0.2 on faces only",
    ],
    avoid: "Don’t crush blacks to fake drama — winter light is soft on purpose.",
    example: {
      id: "card-exposure",
      caption: "Rescue: lift snow without frying faces",
      alt: "Exposure comparison for bright reflective scenes",
    },
  },
  {
    id: "rescue-underexposed-faces",
    title: "Dark faces, bright window",
    wrong: "Camera protected the window; faces fall into shadow.",
    saveable: "Local face lift + global highlight pull usually saves the frame.",
    moves: [
      "Highlights −30 to −50",
      "Shadows +25 to +40",
      "Select Subject / face mask: Exposure +0.3 to +0.6",
      "Warmth +5 to +10 if faces went blue/green",
    ],
    avoid: "Don’t lift global Exposure until the window is fully white mush.",
    example: {
      id: "baby-window",
      caption: "Rescue: face mask + highlight control",
      alt: "Baby near a bright window",
    },
  },
  {
    id: "rescue-high-iso-dog",
    title: "High ISO dog action",
    wrong: "1/1250 kept the dog sharp but dark fur shows grit.",
    saveable: "Light denoise + subject sharpen beats heavy NR that melts whiskers.",
    moves: [
      "Noise Reduction luminance 20–35 (start low)",
      "Texture +10 on dog mask only",
      "Sharpening Amount 40–50 with Masking ~60",
      "Shadows +10 to +20 for black/brown coats",
    ],
    avoid: "Heavy global NR + Clarity — plastic fur, plastic grass.",
    example: {
      id: "dog-run",
      caption: "Rescue: light NR, keep fur edges",
      alt: "Dog running in a field",
    },
  },
  {
    id: "rescue-mixed-wb",
    title: "Mixed indoor white balance",
    wrong: "Window daylight + ceiling tungsten makes skin muddy or green.",
    saveable: "Neutralize toward the dominant light, then fix faces with a local temp tweak.",
    moves: [
      "Set WB from a white/gray object near the subject if available",
      "Temp toward the main light (cooler for window, warmer for lamps)",
      "Tint nudge opposite any green/magenta cast",
      "Face mask: small Temp correction if clothing looks right but skin doesn’t",
    ],
    avoid: "Don’t white-balance from a phone screen or a colored wall.",
    example: {
      id: "indoor",
      caption: "Rescue: WB for the light that hits the face",
      alt: "Indoor mixed-light portrait situation",
    },
  },
];

/** 3) Export / share rules. */
export const exportRules: ExportRule[] = [
  {
    id: "ig-feed",
    use: "Instagram / Facebook feed",
    size: "Long edge ~2048 px (1080 px still fine)",
    format: "JPEG quality 80–90",
    sharpen: "Screen / standard sharpen after resize",
    notes: "Crop 4:5 for feed portraits; leave a little breathing room around faces.",
  },
  {
    id: "whatsapp",
    use: "WhatsApp / iMessage family send",
    size: "Long edge 1600–2048 px",
    format: "JPEG quality ~80",
    sharpen: "Light — apps recompress again",
    notes: "Send as Photo/Document if chat crushes quality. Avoid double-save cycles.",
  },
  {
    id: "print-4x6",
    use: "4×6 / lab print",
    size: "Full resolution; crop to 3:2 if needed",
    format: "JPEG quality 90–100 or TIFF",
    sharpen: "Print sharpen (stronger than screen)",
    notes: "Check faces at 100%. Soft phone-export files look mushy on paper.",
  },
  {
    id: "print-8x10",
    use: "8×10 / wall print",
    size: "Full RAW export; don’t upscale casually",
    format: "JPEG 100 or TIFF 16-bit",
    sharpen: "Output sharpen for matte/glossy as lab recommends",
    notes: "Prefer the sharpest AF keeper, not the most ‘edited’ look.",
  },
  {
    id: "archive",
    use: "Archive master",
    size: "Full size",
    format: "RAW + edited DNG/TIFF or full-res JPEG",
    sharpen: "None (or minimal) on master",
    notes: "Keep a flat master; export sharpened copies per destination.",
  },
  {
    id: "raw-vs-jpeg",
    use: "When to keep RAW",
    size: "Camera native",
    format: "RAW (+ JPEG if you want phone-ready now)",
    sharpen: "N/A until export",
    notes: "Shoot RAW for snow, mixed indoor WB, birthdays, and high ISO pets. JPEG-only is fine for sunny park snapshots you’ll barely edit.",
  },
];

/** 4) Edit-this-scene checklist per field recipe that has an edit recipe. */
export const sceneEditFlows: SceneEditFlow[] = [
  {
    sceneId: "baby-window",
    checklist: [
      "Cull for sharp near eye and real expression",
      "Run baby-window edit recipe",
      "Crop tight enough to remove clutter, leave hands/toes if cute",
      "Export WhatsApp + one print candidate",
    ],
  },
  {
    sceneId: "dog-run",
    checklist: [
      "Keep only frames with locked eyes/chest and clean limbs",
      "Run dog-park edit recipe on subject mask",
      "Crop for direction of motion (space in front of the dog)",
      "Export feed 4:5 and a full 3:2 archive",
    ],
  },
  {
    sceneId: "york-park",
    checklist: [
      "Check snow/path histogram — lift if gray",
      "Run York winter or golden-hour recipe depending on light",
      "Straighten horizon / path lines",
      "Export family share size + optional 4×6",
    ],
  },
  {
    sceneId: "dog-trail",
    checklist: [
      "Pick the frame with catchlight and calm posture",
      "Run golden-hour recipe; protect rim light",
      "Crop vertical for phone wallpaper if wanted",
      "Light print sharpen only on final export",
    ],
  },
  {
    sceneId: "indoor",
    checklist: [
      "Keep the frame where flame glow and faces both survive",
      "Run birthday candles recipe with face mask",
      "Don’t crop candles off the top edge",
      "Export chat JPEG; keep RAW master",
    ],
  },
  {
    sceneId: "baby-park",
    checklist: [
      "Prefer overcast frames with soft contrast",
      "Run the baby-park recipe; keep Clarity and Texture off skin",
      "Crop out playground chaos behind the head",
      "Export WhatsApp + feed crop",
    ],
  },
  {
    sceneId: "portrait",
    checklist: [
      "Confirm nearest eye is sharp before editing mood",
      "Run the everyday-portrait recipe; warmth only if needed",
      "Clean background distractions with a light crop first",
      "Export print candidate at full res",
    ],
  },
  {
    sceneId: "action",
    checklist: [
      "Cull motion first — blur rarely edits into sharp",
      "Run the action recipe; Clarity on the subject only",
      "Crop for stride direction",
      "Screen sharpen after resize only",
    ],
  },
];

/** 5) York winter / indoor dedicated edit pack. */
export const yorkEditPacks: YorkEditPack[] = [
  {
    id: "york-overcast-park",
    title: "Overcast York park",
    summary: "Flat December/January daylight: add shape without fake HDR.",
    when: "Gray sky, wet paths, muted greens, short afternoon window.",
    moves: [
      { name: "Exposure", move: "+0.2 to +0.5" },
      { name: "Contrast", move: "+8 to +15" },
      { name: "Shadows", move: "+10" },
      { name: "Whites", move: "+5 to +15" },
      { name: "Vibrance", move: "+8 to +15" },
      { name: "Dehaze", move: "0 to +8" },
    ],
    watchouts: [
      "Dehaze past +10 turns jackets crunchy.",
      "Don’t warm so far that snow goes peach.",
    ],
    example: {
      id: "york-park",
      caption: "York overcast: gentle contrast + vibrance",
      alt: "Municipal park path in soft overcast light",
    },
  },
  {
    id: "york-open-shade-snow",
    title: "Open shade snow faces",
    summary: "Blue winter shade on cheeks — fix WB before polishing.",
    when: "Subjects under trees/buildings with snow bounce nearby.",
    moves: [
      { name: "Temp", move: "+8 to +18" },
      { name: "Tint", move: "+2 to +6 if cyan/green" },
      { name: "Exposure", move: "+0.3 to +0.7" },
      { name: "Highlights", move: "−10 to −25" },
      { name: "Face mask Exposure", move: "+0.15 to +0.3" },
      { name: "Texture on faces", move: "−10 to −20" },
    ],
    watchouts: [
      "Balance WB on faces, not on the snow alone.",
      "Snow should stay cooler than skin.",
    ],
    example: {
      id: "card-exposure",
      caption: "Snow shade: warm faces, keep snow clean",
      alt: "Exposure and color treatment for snow scenes",
    },
  },
  {
    id: "york-window-afternoon",
    title: "Indoor window afternoon",
    summary: "Best winter softbox — keep the window bright, faces clean.",
    when: "Playmat / couch portraits when parks are dark by 4:30.",
    moves: [
      { name: "Highlights", move: "−25 to −45" },
      { name: "Shadows", move: "+20 to +35" },
      { name: "Temp", move: "match window daylight (slightly cool ok)" },
      { name: "Texture faces", move: "−10 to −25" },
      { name: "Noise Reduction", move: "20–35 if ISO climbed" },
    ],
    watchouts: [
      "Turn off mixed lamps in-camera when you can — an edit can’t fully unmix them.",
      "If overhead tungsten stayed on, neutralize toward the window on faces.",
      "Don’t crush the window to gray — leave a little airy brightness.",
    ],
    example: {
      id: "baby-window",
      caption: "Window winter indoor: highlight/shadow first",
      alt: "Baby by a bright window indoors",
    },
  },
  {
    id: "york-tungsten-living-room",
    title: "Tungsten living room",
    summary: "Warm lamps only — lean into warmth instead of fighting to daylight.",
    when: "Evening crawl sessions, cake tables, couch cuddles.",
    moves: [
      { name: "Temp", move: "warm; stop when walls look natural" },
      { name: "Tint", move: "fix green from cheap LEDs (+ magenta)" },
      { name: "Exposure", move: "+0.2 to +0.5" },
      { name: "Highlights", move: "−20 to −40 on lamps" },
      { name: "Noise Reduction", move: "25–45" },
      { name: "Vibrance", move: "+5 (Saturation usually 0)" },
    ],
    watchouts: [
      "Correcting all the way to daylight kills the cozy mood.",
      "Watch orange clipping on lampshades.",
    ],
    example: {
      id: "indoor",
      caption: "Living room tungsten: warm, not muddy",
      alt: "Indoor evening household light scene",
    },
  },
];

/** All recipes that fit a scene; more than one means "pick by the light you had". */
export function getEditRecipesForScene(sceneId: FieldSceneId): EditRecipe[] {
  return editRecipes.filter((r) => r.sceneIds.includes(sceneId));
}

export function getSceneFlow(sceneId: FieldSceneId): SceneEditFlow | undefined {
  return sceneEditFlows.find((f) => f.sceneId === sceneId);
}

export function getFieldRecipe(sceneId: FieldSceneId): FieldRecipe | undefined {
  return fieldRecipes.find((r) => r.id === sceneId);
}

/** Recommended editors — PC first, then phone. */
export const editSoftware: EditSoftware[] = [
  {
    id: "darktable",
    name: "darktable",
    platform: "Windows · macOS · Linux",
    cost: "Free",
    bestFor: "Open-source Lightroom-style RAW workflow on a PC",
    notes:
      "Best free desktop match for these recipes. Use Exposure, color calibration / white balance, tone equalizer or shadows&highlights, denoise, sharpen. Steeper learning curve than phone apps.",
    openSource: true,
  },
  {
    id: "rawtherapee",
    name: "RawTherapee",
    platform: "Windows · macOS · Linux",
    cost: "Free",
    bestFor: "Open-source RAW developing with fine exposure/noise control",
    notes:
      "Excellent RAW engine. Exposure, highlights, shadows, white balance, noise reduction, and sharpening map cleanly to the desktop recipes here.",
    openSource: true,
  },
  {
    id: "canon-dpp",
    name: "Canon Digital Photo Professional (DPP)",
    platform: "Windows · macOS",
    cost: "Free with Canon ID",
    bestFor: "R50 CR3 RAW with Canon’s own colors — simplest PC start",
    notes:
      "Not open source, but free and made for your camera. Brightness, contrast, highlight/shadow, white balance, NR, sharpness. Good first PC editor before/alongside darktable.",
    openSource: false,
  },
  {
    id: "lightroom-classic",
    name: "Adobe Lightroom Classic / Desktop",
    platform: "Windows · macOS (phone app separate)",
    cost: "Subscription",
    bestFor: "Paid catalog + masking if you already pay for Creative Cloud",
    notes:
      "Desktop recipes use Lightroom-style names. Mobile is fine for quick shares; Classic is the real PC tool.",
    openSource: false,
  },
  {
    id: "lightroom-android",
    name: "Adobe Lightroom (Android)",
    platform: "Android",
    cost: "Free tier (account); Premium optional",
    bestFor: "Best Android editor for R50 files — exposure, WB, noise, selective edits",
    notes:
      "Primary phone recommendation. Free tier covers the Phone/Desktop recipe moves for most family shots. Import from Canon Camera Connect or USB/SD reader. Premium adds better masking/cloud sync — not required to start.",
    openSource: false,
  },
  {
    id: "snapseed",
    name: "Snapseed",
    platform: "Android",
    cost: "Free",
    bestFor: "Fast JPEG polish with no Adobe account — Tools → Tune Image / Curves / White Balance",
    notes:
      "Excellent second app for WhatsApp/Instagram after export. Weaker RAW workflow than Lightroom; use it on JPEG or exports. Open-source alternatives on Android are thin — Snapseed is the practical free pick.",
    openSource: false,
  },
  {
    id: "canon-connect",
    name: "Canon Camera Connect",
    platform: "Android",
    cost: "Free",
    bestFor: "Wireless transfer from R50 to phone (not a full editor)",
    notes:
      "Use to pull JPEGs/RAWs onto the phone, then open in Lightroom or Snapseed. Don’t rely on it for serious edits.",
    openSource: false,
  },
];

export const desktopControlMap = [
  {
    recipeName: "Exposure",
    darktable: "Exposure",
    rawTherapee: "Exposure",
    dpp: "Brightness",
  },
  {
    recipeName: "Highlights / Shadows",
    darktable: "Tone Equalizer or Shadows and Highlights",
    rawTherapee: "Highlights / Shadows",
    dpp: "Highlight / Shadow",
  },
  {
    recipeName: "Temp / WB",
    darktable: "Color Calibration or White Balance",
    rawTherapee: "White Balance",
    dpp: "White Balance",
  },
  {
    recipeName: "Texture / local contrast",
    darktable: "Local Contrast / Diffuse or sharpen",
    rawTherapee: "Contrast by Detail Levels",
    dpp: "Clarity-ish via sharpness carefully",
  },
  {
    recipeName: "Noise Reduction",
    darktable: "Denoise (profiled)",
    rawTherapee: "Noise Reduction",
    dpp: "NR / Reduce noise",
  },
  {
    recipeName: "Whites",
    darktable: "Tone Equalizer (whites band) or Sigmoid / Filmic white point",
    rawTherapee: "Exposure → Highlight compression (less = brighter whites)",
    dpp: "Highlight / top of the tone curve",
  },
  {
    recipeName: "Contrast",
    darktable: "Sigmoid / Filmic contrast or Color Balance RGB → contrast",
    rawTherapee: "Exposure → Contrast",
    dpp: "Contrast",
  },
  {
    recipeName: "Tint",
    darktable: "White Balance → tint (or Color Calibration hue)",
    rawTherapee: "White Balance → Tint",
    dpp: "White balance fine-tune (green / magenta)",
  },
  {
    recipeName: "Vibrance",
    darktable: "Color Balance RGB → vibrance",
    rawTherapee: "Color → Vibrance",
    dpp: "Color saturation (use half as much)",
  },
  {
    recipeName: "Dehaze / haze",
    darktable: "Haze Removal",
    rawTherapee: "Detail → Haze Removal",
    dpp: "No direct control — a small Contrast bump",
  },
  {
    recipeName: "Sharpening",
    darktable: "Sharpen, or Diffuse or Sharpen",
    rawTherapee: "Detail → Sharpening (Unsharp Mask)",
    dpp: "Sharpness / Unsharp mask",
  },
  {
    recipeName: "Orange / skin luminance",
    darktable: "Color Zones → lightness by hue",
    rawTherapee: "Color → HSV Equalizer (V by hue)",
    dpp: "Not available — use Brightness gently",
  },
  {
    recipeName: "Face / local exposure",
    darktable: "Exposure with a drawn or parametric mask",
    rawTherapee: "Local Adjustments → spot exposure",
    dpp: "Not available — global only",
  },
];

export const editHubMeta = {
  title: "Edit desk",
  summary:
    "Finish the R50 frame: scene recipes, rescues for imperfect captures, export sizes, and York winter/indoor color.",
  toolsNote:
    "Android: Lightroom (free tier) for real edits, Snapseed for quick JPEG shares, Canon Camera Connect to transfer. PC: darktable / RawTherapee (open source) or Canon DPP. Desktop recipe names are shared across those apps.",
};
