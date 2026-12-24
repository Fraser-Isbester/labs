import font from "../theme/fonts/instrument-sans.woff2";
import { TOOLS, type Tool } from "../theme/tools.js";
import { FONT_PATH, landing } from "./landing";

const PAGES_ORIGIN = "https://fraser-isbester.github.io";

interface Env {
  ASSETS: Fetcher;
}

// Runs on fraser.isbester.com/*. A tool with its own Worker has the more specific route
// /labs/<slug>*, so requests for it never get here.
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/resume" || path === "/resume.pdf") return resume(request, env);
    if (path === "/") return Response.redirect(`${url.origin}/labs`, 301);
    if (path === "/labs" || path === "/labs/") return html(landing());
    if (path === FONT_PATH) {
      return new Response(font, {
        headers: { "Content-Type": "font/woff2", "Cache-Control": "public, max-age=604800" },
      });
    }

    const [, inLabs, slug, rest] = path.match(/^(\/labs)?\/([^/]+)(\/.*)?$/) ?? [];
    const tool = TOOLS.find((t) => t.slug === slug);
    if (!tool || tool.served === "soon") return html(landing(true), 404);

    // Bare /<slug>/... is what some GitHub Pages builds link their assets to, and the slash
    // is what makes relative links resolve.
    if (!inLabs || !rest) return Response.redirect(`${url.origin}/labs/${slug}${rest ?? "/"}${url.search}`, 301);

    if (tool.served === "pages") return proxyPages(request, tool, rest + url.search, url.origin);
    return html(landing(true), 404);
  },
};

function html(body: string, status = 200): Response {
  return new Response(body, { status, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

async function resume(request: Request, env: Env): Promise<Response> {
  // Forward the client's headers so ETag/Range revalidation still works.
  const asset = await env.ASSETS.fetch(new URL("/resume.pdf", request.url), {
    method: request.method === "HEAD" ? "HEAD" : "GET",
    headers: request.headers,
  });
  const headers = new Headers(asset.headers);
  // Render in the browser rather than download; name it sensibly if saved.
  headers.set("Content-Disposition", 'inline; filename="Fraser-Isbester-Resume.pdf"');
  return new Response(asset.body, { status: asset.status, headers });
}

/** For the tools still marked `served: "pages"` in theme/tools.js. */
async function proxyPages(request: Request, tool: Tool, rest: string, origin: string): Promise<Response> {
  if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405 });
  const path = `/${tool.slug}${rest}`;
  const headers = new Headers();
  for (const name of ["accept", "accept-encoding", "if-none-match", "if-modified-since", "if-range", "range"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const upstream = await fetch(PAGES_ORIGIN + path, { method: request.method, headers, redirect: "manual" });

  // A route inside the app, not a missing file: an extension means an asset.
  if (tool.spa && upstream.status === 404 && !/\.[^/]+$/.test(new URL(path, PAGES_ORIGIN).pathname)) {
    return fetch(`${PAGES_ORIGIN}/${tool.slug}/index.html`, { method: request.method });
  }

  // GitHub redirects to its own host, for a missing slash for example. Stay on ours.
  const location = upstream.headers.get("Location");
  if (!location) return upstream;
  const target = new URL(location, PAGES_ORIGIN + path);
  if (target.origin !== PAGES_ORIGIN) return upstream;
  const response = new Response(upstream.body, upstream);
  response.headers.set("Location", `${origin}/labs${target.pathname}${target.search}`);
  return response;
}
