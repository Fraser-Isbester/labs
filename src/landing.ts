import { TOOLS, type Tool } from "../theme/tools.js";
import base from "../theme/base.css";
import page from "../theme/page.css";
import own from "./landing.css";

export const FONT_PATH = "/labs/instrument-sans.woff2";

const font = `@font-face{font-family:"Instrument Sans";src:url("${FONT_PATH}") format("woff2");font-weight:400 700;font-display:swap}`;

function row({ slug, description, served, accent: [light, dark], field }: Tool): string {
  const style = `--light:${light};--dark:${dark};--field:${field}`;
  const body = `<span class="name" translate="no">${slug}</span><span class="what">${description}</span>`;
  return served === "soon"
    ? `<li style="${style}"><div class="row">${body}<span class="soon">Soon</span></div></li>`
    : `<li style="${style}"><a class="row" href="/labs/${slug}/">${body}</a></li>`;
}

export function landing(missing = false): string {
  const title = missing ? "Nothing here" : "Labs";
  const lede = missing ? "That page does not exist. These do." : "Open-source tools by Fraser Isbester.";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${missing ? "Not found" : "Labs: open-source tools by Fraser Isbester"}</title>
<meta name="description" content="Open-source tools by Fraser Isbester.">
${missing ? "" : '<link rel="canonical" href="https://fraser.isbester.com/labs">'}
<style>${font}${base}${page}${own}</style>
<script>try{const t=localStorage.getItem("starlight-theme");if(t)document.documentElement.dataset.theme=t}catch{}</script>
</head>
<body>
<header class="bar"><a class="home" href="/labs/">labs</a><nav><a href="https://github.com/Fraser-Isbester">GitHub</a></nav></header>
<main>
<div class="top"><h1>${title}</h1><p>${lede}</p></div>
<ul>
${TOOLS.map(row).join("\n")}
</ul>
</main>
</body>
</html>
`;
}
