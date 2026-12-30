import { TOOLS, type Tool } from "../theme/tools.js";
import base from "../theme/base.css";
import page from "../theme/page.css";
import own from "./landing.css";

export const FONT_PATH = "/labs/instrument-sans.woff2";

const ORIGIN = "https://fraser.isbester.com";
const DESCRIPTION = "Open-source tools by Fraser Isbester.";
// The paper colours in theme/base.css, for the browser's own chrome.
const PAPER = { light: "#ffffff", dark: "#131416" };

const font = `@font-face{font-family:"Instrument Sans";src:url("${FONT_PATH}") format("woff2");font-weight:400 700;font-display:swap}`;

// Everything interpolated into the page goes through this, text and attributes alike.
const esc = (s: string): string => s.replace(/[&<>"'`]/g, (c) => `&#${c.charCodeAt(0)};`);

function row({ slug, description, served, accent: [light, dark] }: Tool): string {
  const style = esc(`--light:${light};--dark:${dark}`);
  const body = `<span class="name" translate="no">${esc(slug)}</span> <span class="what">${esc(description)}</span>`;
  return served === "soon"
    ? `<li style="${style}"><div class="row">${body} <span class="soon">Soon<span class="vh">, no site yet</span></span></div></li>`
    : `<li style="${style}"><a class="row" href="/labs/${encodeURIComponent(slug)}/">${body}</a></li>`;
}

export function landing(missing = false): string {
  const title = missing ? "Page not found" : "Labs";
  const lede = missing ? "There is no page at that address. These are the tools." : DESCRIPTION;
  const docTitle = missing ? "Page not found" : "Labs: open-source tools by Fraser Isbester";
  const meta = missing
    ? '<meta name="robots" content="noindex">'
    : `<link rel="canonical" href="${ORIGIN}/labs">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Labs">
<meta property="og:title" content="${esc(docTitle)}">
<meta property="og:description" content="${esc(DESCRIPTION)}">
<meta property="og:url" content="${ORIGIN}/labs">
<meta name="twitter:card" content="summary">`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(docTitle)}</title>
<meta name="description" content="${esc(DESCRIPTION)}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="${PAPER.light}">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="${PAPER.dark}">
${meta}
<link rel="preload" href="${FONT_PATH}" as="font" type="font/woff2" crossorigin>
<style>${font}${base}${page}${own}</style>
<script>try{const t=localStorage.getItem("starlight-theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;for(const m of document.querySelectorAll('meta[name="theme-color"]'))m.content=t==="dark"?"${PAPER.dark}":"${PAPER.light}"}}catch{}</script>
</head>
<body>
<header class="bar"><a class="home" href="/labs/"${missing ? "" : ' aria-current="page"'}>labs</a><nav aria-label="Elsewhere"><a href="https://github.com/Fraser-Isbester">GitHub</a></nav></header>
<main>
<div class="top"><h1>${title}</h1><p>${esc(lede)}</p></div>
<ul role="list" aria-label="Tools">
${TOOLS.map(row).join("\n")}
</ul>
</main>
</body>
</html>
`;
}
