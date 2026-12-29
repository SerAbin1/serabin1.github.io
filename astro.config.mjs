import { defineConfig, fontProviders } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import expressiveCode from "astro-expressive-code";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";

// https://astro.build/config
export default defineConfig({
  site: "https://serabin1.github.io",
  output: "static",
  // Replaced by src/scripts/prefetch.ts (in-memory, fetch-based).
  prefetch: false,
  redirects: { "/blogs": "/" },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Inter",
      cssVariable: "--font-inter",
      weights: [400, 500, 600, 700],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Fira Code",
      cssVariable: "--font-fira-code",
      weights: [400, 500, 600],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["Consolas", "monospace"],
    },
  ],
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap(),
    expressiveCode({
      themes: ["github-dark"],
      plugins: [pluginCollapsibleSections(), pluginLineNumbers()],
      defaultProps: {
        wrap: false,
        showLineNumbers: false,
      },
      styleOverrides: {
        codeBackground: "#0d1117",
        borderRadius: "0.5rem",
        codeFontSize: "1.05rem",
        codePaddingBlock: "1rem",
        codePaddingInline: "1rem",
        gutterBorderWidth: "0px",
      },
    }),
    mdx(),
  ],
});
