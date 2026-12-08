import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cognify Digital",
    short_name: "Cognify",
    description: "Websites, bespoke software, CRM systems and automation built around your business.",
    start_url: "/",
    display: "standalone",
    background_color: "#100E16",
    theme_color: "#100E16",
    icons: [{ src: "/icon", sizes: "32x32", type: "image/png" }],
  };
}
