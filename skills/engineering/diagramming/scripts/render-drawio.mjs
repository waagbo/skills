#!/usr/bin/env node
// Renders a .drawio file to PNG in a headless browser, through draw.io's own
// export page (the one the desktop app and the official export server use), so
// the PNG matches what draw.io itself would export. For machines with no
// draw.io desktop app or no display: CI, containers, remote sessions.
//
// Usage: node render-drawio.mjs <in.drawio> [out.png] [--scale 2] [--border 16]
//                               [--page 0] [--transparent]
// Needs: Node 18+, plus `playwright` or `puppeteer` resolvable from the
// working directory, and network access to the export page.
// DRAWIO_EXPORT_URL overrides the export page (a self-hosted draw.io, say).
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const flags = { scale: "2", border: "16", page: "0" };
const positional = [];
for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === "--transparent") flags.transparent = true;
  else if (arg.startsWith("--")) flags[arg.slice(2)] = args[++i];
  else positional.push(arg);
}
const [input, output = input?.replace(/\.drawio(\.xml)?$/, "") + ".png"] =
  positional;
if (!input) {
  console.error(
    "usage: render-drawio.mjs <in.drawio> [out.png] [--scale 2] [--border 16] [--page 0] [--transparent]",
  );
  process.exit(2);
}

const EXPORT_URL =
  process.env.DRAWIO_EXPORT_URL ?? "https://app.diagrams.net/export3.html";

// Resolve the browser library from the caller's project first, then from
// wherever this script lives.
async function loadBrowser() {
  const bases = [pathToFileURL(resolve("package.json")).href, import.meta.url];
  for (const name of ["playwright", "puppeteer"]) {
    for (const base of bases) {
      try {
        const path = createRequire(base).resolve(name);
        const mod = await import(pathToFileURL(path).href);
        return { name, lib: mod.default ?? mod };
      } catch {}
    }
  }
  console.error(
    "render-drawio: needs `playwright` or `puppeteer`. Install one (`npm i -D playwright && npx playwright install chromium`), or render with the draw.io desktop CLI instead.",
  );
  process.exit(1);
}

const xml = await readFile(input, "utf8");
const { name, lib } = await loadBrowser();
const proxy = process.env.HTTPS_PROXY ?? process.env.https_proxy;
const browser =
  name === "playwright"
    ? await lib.chromium.launch(proxy ? { proxy: { server: proxy } } : {})
    : await lib.launch({
        args: proxy ? [`--proxy-server=${proxy}`] : [],
      });

try {
  const page = await browser.newPage();
  const setViewport = (size) =>
    name === "playwright" ? page.setViewportSize(size) : page.setViewport(size);
  await page.goto(EXPORT_URL, { waitUntil: "load", timeout: 60_000 });
  await page.evaluate(
    (data) => window.render(data),
    {
      xml,
      format: "png",
      scale: flags.scale,
      border: flags.border,
      from: flags.page,
      to: flags.page,
      bg: flags.transparent ? "none" : undefined,
    },
  );
  await page.waitForSelector("#LoadingComplete", {
    state: "attached",
    timeout: 60_000,
  });
  const bounds = JSON.parse(
    await page.$eval("#LoadingComplete", (el) => el.getAttribute("bounds")),
  );
  await setViewport({
    width: Math.ceil(bounds.x + bounds.width),
    height: Math.ceil(bounds.y + bounds.height),
  });
  const png = await page.screenshot({
    type: "png",
    fullPage: true,
    omitBackground: Boolean(flags.transparent),
  });
  await writeFile(output, png);
  console.log(`rendered ${output}`);
} finally {
  await browser.close();
}
