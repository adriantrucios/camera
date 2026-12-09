import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Camera · R50 field guide",
    short_name: "Camera",
    description:
      "Canon EOS R50 field recipes, edit recipes, print sheet, and a short course. Works offline once visited.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#e8eef4",
    theme_color: "#121820",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
