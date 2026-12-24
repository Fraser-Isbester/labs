#!/usr/bin/env node
// Every internal link in a built site must lead to a file, and every fragment to an id.
// Usage: labs-links <slug> [dist]
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const [slug, dist = "dist"] = process.argv.slice(2);
if (!slug) {
  console.error("usage: labs-links <slug> [dist]");
  process.exit(2);
}
const base = `/labs/${slug}/`;
const outside = ["/labs/"]; // Served by the labs Worker.
const pages = readdirSync(dist, { recursive: true }).map(String).filter((f) => f.endsWith(".html"));
const broken = [];
for (const page of pages) {
  const from = new URL(base + page.replaceAll("\\", "/").replace(/index\.html$/, ""), "http://site");
  for (const [, link] of readFileSync(join(dist, page), "utf8").matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(link.replaceAll("&amp;", "&"), from);
    if (url.host !== "site" || !url.protocol.startsWith("http") || outside.includes(url.pathname)) continue;
    if (!url.pathname.startsWith(base) || !resolves(url)) broken.push(`${page}: ${link}`);
  }
}

function resolves(/** @type {URL} */ url) {
  let file = join(dist, decodeURIComponent(url.pathname.slice(base.length)));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) return false;
  const id = decodeURIComponent(url.hash.slice(1));
  return !id || id === "_top" || readFileSync(file, "utf8").includes(` id="${id}"`);
}

if (!pages.length || broken.length) {
  console.error(pages.length ? `broken links:\n${broken.join("\n")}` : `no pages in ${dist}`);
  process.exit(1);
}
console.log(`${pages.length} pages, no broken links`);
