import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { commandsIn, MARKER, reference } from "./cli-docs.js";

const clap = "Does things.\n\nUsage: x [OPTIONS] <COMMAND>\n\nCommands:\n  index   Bring it up to date\n  hot     Rank code\n  help    Print this message\n\nOptions:\n      --json  Print JSON\n  -h, --help  Print help\n";
const cobra = "Does things.\n\nUsage:\n  x [command]\n\nAvailable Commands:\n  completion  Generate the script\n  serve       Run the daemon\n\nFlags:\n  -h, --help   help for x\n";

test("finds clap and cobra commands, and nothing in the options", () => {
  assert.deepEqual(commandsIn(clap), ["index", "hot"]);
  assert.deepEqual(commandsIn(cobra), ["serve"]);
  assert.deepEqual(commandsIn("Usage: x\n\nOptions:\n  -h, --help\n"), []);
});

test("walks subcommands in the order the tool lists them", () => {
  const help = (path) => (path.length ? `help of ${path.join(" ")}\n` : clap);
  const headings = [...reference("x", help).matchAll(/^## (.*)$/gm)].map((m) => m[1]);
  assert.deepEqual(headings, ["x", "x index", "x hot"]);
});

test("takes an explicit list for tools that do not print one", () => {
  const headings = [...reference("x", () => "usage\n", ["push"]).matchAll(/^## (.*)$/gm)].map((m) => m[1]);
  assert.deepEqual(headings, ["x", "x push"]);
});

test("refuses to document a command whose --help fails", () => {
  const dir = mkdtempSync(join(tmpdir(), "cli-docs-"));
  try {
    const [tool, page] = [join(dir, "x"), join(dir, "cli.md")];
    writeFileSync(tool, "#!/bin/sh\necho 'unknown flag: --help' >&2\nexit 1\n", { mode: 0o755 });
    writeFileSync(page, `intro\n\n${MARKER}\n`);
    const run = spawnSync(process.execPath, [fileURLToPath(new URL("cli-docs.js", import.meta.url)), tool, page], { encoding: "utf8" });
    assert.equal(run.status, 1);
    assert.match(run.stderr, /unknown flag/);
    assert.equal(readFileSync(page, "utf8"), `intro\n\n${MARKER}\n`);
  } finally {
    rmSync(dir, { recursive: true });
  }
});
