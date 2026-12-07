export type ExampleAsset = {
  /** Filename under /examples/illustrations and optional /examples/photos */
  id: string;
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

const PHOTO_EXT = [".jpg", ".jpeg", ".png", ".webp"] as const;

/**
 * Prefer a real R50 photo if present in /public/examples/photos/{id}.*
 * Otherwise fall back to the generated illustration.
 *
 * At build time we only know static paths — photos are checked via known
 * optional paths listed in `photoOverrides` once you add files.
 */
export const photoOverrides: Partial<Record<string, string>> = {
  // Drop a file in public/examples/photos and register it here, e.g.:
  // "portrait": "/examples/photos/portrait.jpg",
};

export function resolveExample(example: ExampleAsset): ResolvedExample {
  const photo = photoOverrides[example.id];
  if (photo) {
    return {
      src: photo,
      kind: "photo",
      caption: example.caption,
      alt: example.alt,
      swapHint: `Using your photo · replace at public/examples/photos/${example.id}.*`,
    };
  }

  return {
    src: `/examples/illustrations/${example.id}.jpg`,
    kind: "illustration",
    caption: example.caption,
    alt: example.alt,
    swapHint: `Illustration placeholder · drop your R50 shot as public/examples/photos/${example.id}.jpg and register it in src/content/examples.ts`,
  };
}

export function examplePathCandidates(id: string): string[] {
  return PHOTO_EXT.map((ext) => `/examples/photos/${id}${ext}`);
}
