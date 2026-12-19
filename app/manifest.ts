import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AGP Music — Assemblage of Gospel Propellers",
    short_name: "AGP Music",
    description:
      "Brotherhood of the Cross and Star (BCS) white garment gospel music group propagating the Gospel through song.",
    start_url: "/",
    display: "standalone",
    background_color: "#FBF6EC",
    theme_color: "#09122B",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
