// The whole Astro config of a tool's site. See README.md beside this file.
import starlight from "@astrojs/starlight";
import { TOOLS } from "./tools.js";

const OWNER = "https://github.com/Fraser-Isbester";

/**
 * @param {string} slug  A tool from tools.js
 * @param {object} options
 * @param {import("@astrojs/starlight/types").StarlightUserConfig["sidebar"]} options.sidebar
 * @param {string} [options.branch]  The repository's default branch, for "Edit page"
 * @param {Partial<import("@astrojs/starlight/types").StarlightUserConfig>} [options.starlight]
 * @returns {import("astro").AstroUserConfig}
 */
export function site(slug, { sidebar, branch = "main", starlight: extra = {} }) {
  const entry = TOOLS.find((t) => t.slug === slug);
  if (!entry) throw new Error(`${slug} is not in labs/theme/tools.js`);

  const [light, dark] = entry.accent;
  const css =
    `:root{--accent:${light};--field:${entry.field}}` +
    `:root[data-theme="dark"]{--accent:${dark}}` +
    `@media(prefers-color-scheme:dark){:root:not([data-theme]){--accent:${dark}}}`;
  const tool = { ...entry, repo: `${OWNER}/${slug}`, css };

  return {
    site: "https://fraser.isbester.com",
    base: `/labs/${slug}`,
    trailingSlash: "always",
    vite: { plugins: [virtualTool(tool)] },
    integrations: [
      starlight({
        title: slug,
        description: entry.description,
        favicon: "/favicon.svg",
        sidebar,
        editLink: { baseUrl: `${tool.repo}/edit/${branch}/site/` },
        expressiveCode: {
          defaultProps: { frame: "none" },
          themes: ["github-dark-default", "github-light-default"],
          styleOverrides: {
            borderRadius: "6px",
            borderColor: "var(--rule)",
            codeBackground: "var(--wash)",
            frames: { shadowColor: "transparent" },
          },
        },
        ...extra,
        head: [{ tag: "style", content: css }, ...(extra.head ?? [])],
        customCss: ["labs/theme/font.css", "labs/theme/base.css", "labs/theme/docs.css", ...(extra.customCss ?? [])],
        components: {
          SiteTitle: "labs/theme/SiteTitle.astro",
          SocialIcons: "labs/theme/SocialIcons.astro",
          ...extra.components,
        },
      }),
    ],
  };
}

/** Lets the components know which tool they are on. */
function virtualTool(tool) {
  const id = "virtual:labs/tool";
  return {
    name: "labs-tool",
    resolveId: (/** @type {string} */ source) => (source === id ? `\0${id}` : undefined),
    load: (/** @type {string} */ source) => (source === `\0${id}` ? `export const tool = ${JSON.stringify(tool)}` : undefined),
  };
}
