import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

const site = process.env.CIM_SITE || "http://localhost:4321";
const base = process.env.CIM_BASE || "/";
const socialImage = new URL(base.replace(/\/+$/u, "") + "/social-preview.jpg", site).href;
const socialImageAlt =
  "Context Integrity Monitor. Beyond context occupancy. Two schematic traces diverge at a checkpoint.";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Context Integrity Monitor",
      favicon: "/favicon.png",
      description: "Research on agent context, renewal and continuity.",
      head: [
        { tag: "meta", attrs: { property: "og:image", content: socialImage } },
        { tag: "meta", attrs: { property: "og:image:type", content: "image/jpeg" } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        { tag: "meta", attrs: { property: "og:image:alt", content: socialImageAlt } },
        { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
        { tag: "meta", attrs: { name: "twitter:image", content: socialImage } },
        { tag: "meta", attrs: { name: "twitter:image:alt", content: socialImageAlt } },
      ],
      sidebar: [
        { label: "Start here", slug: "" },
        { label: "Charter", slug: "charter" },
        { label: "Roadmap", slug: "roadmap" },
        { label: "Research", items: [{ autogenerate: { directory: "research" } }] },
        { label: "Source catalog", slug: "sources" },
        { label: "Development journal", slug: "journal" },
        { label: "Licenses and attribution", slug: "licensing" },
      ],
    }),
  ],
});
