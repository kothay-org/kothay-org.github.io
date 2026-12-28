// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightVersionsPlugin from "starlight-versions";

// https://astro.build/config
export default defineConfig({
  site: "https://kothay-org.github.io/",
  integrations: [
    starlight({
      title: "Kothay",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/shsiddhant/kothay",
        },
      ],
      sidebar: [
        { label: "Getting Started", slug: "getting-started" },
        { label: "CLI Reference", slug: "cli" },
        {
          label: "TUI",
          items: [{ autogenerate: { directory: "tui" } }],
        },
        { label: "Changelog", slug: "changelog" },
      ],
      plugins: [
        starlightVersionsPlugin({
          versions: [{ slug: "0.4.0" }, { slug: "0.3.0" }],
        }),
      ],
    }),
  ],
});
