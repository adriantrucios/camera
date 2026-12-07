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
  rule: "Pick a scene → set Mode → dial the three numbers → check the ±0 scale.",
};

export const fieldRecipes: FieldRecipe[] = [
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
  },
];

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
