import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: process.env.CIM_SITE || "http://localhost:4321",
  base: process.env.CIM_BASE || "/",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Context Integrity Monitor",
      favicon: "/favicon.png",
      description: "Research on agent context, renewal and continuity.",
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
