#!/usr/bin/env node
// Write a command reference from the tool's own --help, so that it cannot drift from it.
// Everything above the marker in the page is written by hand and kept.
//
// Usage: labs-cli-docs <binary> <page.md> [--commands a,b,c] [--check]
//   --commands  for tools whose --help does not list commands the way clap and cobra do
//   --check     change nothing; exit 1 if the page is out of date
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

export const MARKER = "<!-- Generated from --help by labs-cli-docs. Do not edit below. -->";
const SKIP = new Set(["help", "completion"]);

/** The names under "Commands:" (clap) or "Available Commands:" (cobra). */
export function commandsIn(/** @type {string} */ help) {
  const section = help.match(/^(?:Available )?Commands:\n((?:[ \t]+.*\n|\n(?=[ \t]))*)/m)?.[1] ?? "";
  const names = [...section.matchAll(/^ {2}([a-z][\w-]*)/gm)].map((m) => m[1]);
  return names.filter((name) => !SKIP.has(name));
}

/** @param {(path: string[]) => string} help @param {string[]} [top] */
export function reference(name, help, top) {
  const out = [];
  const visit = (/** @type {string[]} */ path, /** @type {string[] | undefined} */ children) => {
    const text = help(path);
    out.push(`## ${[name, ...path].join(" ")}\n\n\`\`\`text wrap\n${text.replace(/[ \t]+$/gm, "").trimEnd()}\n\`\`\`\n`);
    for (const child of children ?? commandsIn(text)) visit([...path, child], undefined);
  };
  visit([], top);
  return out.join("\n");
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { commands: { type: "string" }, check: { type: "boolean" } },
  });
  const [binary, page] = positionals;
  if (!page) throw new Error("usage: labs-cli-docs <binary> <page.md> [--commands a,b,c] [--check]");

  const help = (/** @type {string[]} */ path) => {
    const run = spawnSync(resolve(binary), [...path, "--help"], { encoding: "utf8", env: { ...process.env, NO_COLOR: "1", COLUMNS: "96" } });
    if (run.error) throw run.error;
    if (run.status !== 0) throw new Error(`${[binary, ...path].join(" ")} --help failed: ${run.stderr.trim()}`);
    // Go's flag package prints help to stderr.
    const text = (run.stdout || run.stderr).replaceAll("\r\n", "\n");
    if (!text.trim()) throw new Error(`${[binary, ...path].join(" ")} --help printed nothing`);
    return text;
  };
  const before = readFileSync(page, "utf8");
  const at = before.indexOf(MARKER);
  if (at < 0) throw new Error(`${page} has no line reading ${MARKER}`);
  const name = basename(binary).replace(/\.exe$/, "");
  const after = `${before.slice(0, at)}${MARKER}\n\n${reference(name, help, values.commands?.split(","))}`;

  if (values.check) {
    if (after !== before) throw new Error(`${page} is out of date: run labs-cli-docs without --check`);
  } else writeFileSync(page, after);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href || basename(process.argv[1] ?? "") === "labs-cli-docs") {
  try {
    main();
  } catch (e) {
    console.error(`labs-cli-docs: ${e instanceof Error ? e.message : e}`);
    process.exit(1);
  }
}
