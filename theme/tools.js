// The one list of tools. The /labs landing page and every tool's own site read it.
// Adding a tool is an edit here, on purpose: nothing is discovered.
//
// served  "worker"  the tool has its own Worker on /labs/<slug>*, which wins over this one
//         "pages"   this Worker still proxies the tool's old GitHub Pages site
//         "soon"    no site yet: listed, not linked
// accent  link and mark colour, [on light, on dark]; both must reach 4.5:1 on the page
// field   the colour the entry page's picture stands on

/**
 * @typedef {object} Tool
 * @property {string} slug
 * @property {string} description
 * @property {"worker" | "pages" | "soon"} served
 * @property {[light: string, dark: string]} accent
 * @property {string} field
 */

/** @type {Tool[]} */
export const TOOLS = [
  {
    slug: "cgraph",
    description: "See where a codebase is alive, from its git history.",
    served: "worker",
    accent: ["#b8430a", "#ff8a4a"],
    field: "#100e0d",
  },
  {
    slug: "scry",
    description: "Run a fleet of Kubernetes clusters from one terminal.",
    served: "soon",
    accent: ["#6d3fa6", "#c6a5f2"],
    field: "#2b1a42",
  },
  {
    slug: "tusk",
    description: "Watch a live PostgreSQL server, and act when it misbehaves.",
    served: "pages",
    accent: ["#2a5caa", "#8db8f2"],
    field: "#16325c",
  },
  {
    slug: "writ",
    description: "Follow a change from first push to production.",
    served: "soon",
    accent: ["#a3243b", "#f394a2"],
    field: "#4a0f1b",
  },
  {
    slug: "inferenced",
    description: "Meter your team's AI inference without touching application code.",
    served: "pages",
    accent: ["#0b6b66", "#5fcbc2"],
    field: "#07403d",
  },
  {
    slug: "cloudsql-autoscaler",
    description: "Scale Cloud SQL instances with their load.",
    served: "pages",
    accent: ["#855600", "#ecbc4f"],
    field: "#4d3300",
  },
  {
    slug: "airspace",
    description: "United States airspace in 3D, from FAA, NOAA and USGS data.",
    served: "worker",
    accent: ["#ad1f6c", "#f48dc1"],
    field: "#4a0c2e",
  },
];
