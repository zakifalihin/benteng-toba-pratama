import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/charcoal-data";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY_INFO.name,
    short_name: "BTP",
    description:
      "Suplier komoditas hasil kelapa (arang batok kelapa, kelapa industri, dan kopra) di Makassar untuk kebutuhan pabrik lokal.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#007A00",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
