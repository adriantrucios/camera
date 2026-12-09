import { illustrationIds, photoFiles } from "./example-manifest";

/** An illustration id: the file name under public/examples/illustrations without extension. */
export type ExampleId = (typeof illustrationIds)[number];

export type ExampleAsset = {
  /** Illustration id. A photo with the same name in public/examples/photos replaces it. */
  id: ExampleId;
  caption: string;
  alt: string;
};

export type ResolvedExample = {
  src: string;
  kind: "photo" | "illustration";
  caption: string;
  alt: string;
  swapHint: string;
};

/**
 * Manual overrides for a photo that lives elsewhere or under another name.
 * Files dropped into public/examples/photos are picked up automatically at
 * build time by scripts/sync-examples.mjs and need no entry here.
 */
export const photoOverrides: Partial<Record<ExampleId, string>> = {};

/** Prefer a real R50 photo when one exists; otherwise fall back to the illustration. */
export function resolveExample(example: ExampleAsset): ResolvedExample {
  const photo = photoOverrides[example.id] ?? photoFiles[example.id];
  if (photo) {
    return {
      src: photo,
      kind: "photo",
      caption: example.caption,
      alt: example.alt,
      swapHint: `Your photo · ${photo}`,
    };
  }

  return {
    src: `/examples/illustrations/${example.id}.jpg`,
    kind: "illustration",
    caption: example.caption,
    alt: example.alt,
    swapHint: `Illustration placeholder · drop your R50 shot at public/examples/photos/${example.id}.jpg and rebuild`,
  };
}
