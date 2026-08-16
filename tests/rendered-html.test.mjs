import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the minimal AOFMOKA product storefront", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>AOFMOKA — Wear the Impossible<\/title>/i);
  assert.equal((html.match(/<section\b/g) ?? []).length, 1);
  assert.equal((html.match(/class="product-card"/g) ?? []).length, 51);
  assert.ok(html.indexOf("Green Sunrise AOFMOKA graphic shirt") < html.indexOf("Myth Creation AOFMOKA graphic shirt"));
  assert.match(html, /class="product-size-dock"/);
  assert.doesNotMatch(html, /aofmoka chat|dock-launcher|dock-teaser|dock-emblem|<footer\b|ALL RIGHTS RESERVED|AOFAGENCY/i);
});

test("maps every current FBA-fulfillable listing and exact child-ASIN link", async () => {
  const [catalog, dock, browserScript] = await Promise.all([
    readFile(new URL("app/products.ts", root), "utf8"),
    readFile(new URL("app/LivingDock.tsx", root), "utf8"),
    readFile(new URL("docs/app.js", root), "utf8"),
  ]);
  const images = (await readdir(new URL("public/products/", root))).filter((name) => name.endsWith(".jpg"));
  const asins = [...catalog.matchAll(/"(B[A-Z0-9]{9})"/g)].map((match) => match[1]);
  const names = [...catalog.matchAll(/name: "([^"]+)"/g)].map((match) => match[1]);
  assert.equal(asins.length, 149);
  assert.equal(new Set(asins).size, 149);
  assert.equal(images.length, 51);
  assert.equal(names.length, 51);
  assert.ok(names.every((name) => name.trim().split(/\s+/).length === 2));
  assert.match(catalog, /\["MEDIUM","LARGE","XLARGE"\]/);
  assert.doesNotMatch(catalog, /X-LARGE/);
  assert.match(catalog, /name: "Comet Plasma"[^\n]*sizes: \{MEDIUM:"B0G474KW6W",XLARGE:"B0G477T7YH"\}/);
  assert.match(catalog, /name: "Green Sunrise"[^\n]*sizes: \{MEDIUM:"B0G46FN5X9"\}/);
  assert.match(dock, /const asin = product\.sizes\[size\]/);
  assert.match(dock, /if \(!asin\) return null/);
  assert.match(dock, /href=\{amazonLink\(asin\)\}/);
  assert.match(dock, /\{size\.toLowerCase\(\)\}/);
  assert.doesNotMatch(dock, /target="_blank"|rel="noreferrer"/);
  assert.match(browserScript, /sizes\.filter\(\(size\) => product\.sizes\[size\]\)/);
  assert.match(browserScript, /const displayProducts = \[\.\.\.products\]\.reverse\(\)/);
  assert.match(browserScript, /openProductSizes\(displayProducts\[productIndex\], productIndex\)/);
});

test("keeps Font 4, pure black and white, and the mirrored header fade", async () => {
  const css = await readFile(new URL("app/globals.css", root), "utf8");
  assert.match(css, /--line:/);
  assert.match(css, /--black: #000000/);
  assert.match(css, /--white: #ffffff/);
  assert.doesNotMatch(css, /text-shadow/i);
  assert.match(css, /@font-face[\s\S]*font-family: "AOFMOKA Font 4"/);
  assert.match(css, /url\("\/fonts\/aofmoka-font4-web\.woff2\?v=6"\)/);
  assert.match(css, /\.site-header::before,[\s\S]*\.site-header::after \{[^}]*opacity: 0;[^}]*transition: opacity 220ms ease-out;/);
  assert.match(css, /\.site-header::before \{[^}]*to top/);
  assert.match(css, /\.site-header::after \{[^}]*to bottom/);
  assert.match(css, /\.site-header-scrolled::before,[\s\S]*\.site-header-scrolled::after \{[^}]*opacity: 1/);
  assert.match(css, /\.product-meta h2 \{[\s\S]*white-space: nowrap;/);
  const hexColors = [...css.matchAll(/#[0-9a-fA-F]{6}/g)].map((match) => match[0].toLowerCase());
  assert.deepEqual([...new Set(hexColors)].sort(), ["#000000", "#ffffff"]);
});

test("uses the authentic AOFMOKA logo, Font 4, and Amazon lockup", async () => {
  const [publicLogo, docsLogo, publicFont, docsFont, dock] = await Promise.all([
    readFile(new URL("public/brand/aofmoka-color-symbols-no-text.png", root)),
    readFile(new URL("docs/brand/aofmoka-color-symbols-no-text.png", root)),
    readFile(new URL("public/fonts/aofmoka-font4-web.woff2", root)),
    readFile(new URL("docs/fonts/aofmoka-font4-web.woff2", root)),
    readFile(new URL("app/LivingDock.tsx", root), "utf8"),
  ]);
  const digest = (data) => createHash("sha256").update(data).digest("hex");
  assert.equal(digest(publicLogo), "c07f4016db4735b668346e6a3bd4aae939e44791974f4d084adda2df0fcca578");
  assert.equal(digest(docsLogo), digest(publicLogo));
  assert.equal(digest(docsFont), digest(publicFont));
  assert.match(dock, /amazon-word-white\.svg/);
  assert.match(dock, /amazon-smile-orange\.svg/);
});

test("toggles the same product closed and keeps one-line selected names", async () => {
  const [page, header, script, css] = await Promise.all([
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/LogoHeader.tsx", root), "utf8"),
    readFile(new URL("docs/app.js", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
  ]);
  assert.match(page, /selection\?\.product\.slug === product\.slug && !selection\.closing/);
  assert.match(page, /closeSelection\(\)/);
  assert.match(page, /aria-controls="aofmoka-size-panel"/);
  assert.match(page, /aria-expanded=\{selection\?\.product\.slug === product\.slug && !selection\.closing\}/);
  assert.match(page, /product=\{selection\?\.product \?\? null\}/);
  assert.match(page, /closing=\{selection\?\.closing \?\? false\}/);
  assert.match(script, /panelMode === "open" && selectedProductIndex === productIndex/);
  assert.match(script, /closeProductSizes\(\)/);
  assert.match(css, /\.product-card\[aria-expanded="true"\] h2 \{[^}]*background: var\(--black\);[^}]*color: var\(--white\);/);
  assert.match(css, /\.product-meta h2 \{[\s\S]*white-space: nowrap;/);
  assert.match(header, /window\.scrollTo\(\{ top: 0, left: 0, behavior: "smooth" \}\)/);
});

test("ships only the Amazon size module with a sharp black edge and a solid-to-feathered white perimeter", async () => {
  const [dock, html, script, appCss, docsCss] = await Promise.all([
    readFile(new URL("app/LivingDock.tsx", root), "utf8"),
    readFile(new URL("docs/index.html", root), "utf8"),
    readFile(new URL("docs/app.js", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
    readFile(new URL("docs/dock.css", root), "utf8"),
  ]);
  for (const source of [dock, html, script]) {
    assert.doesNotMatch(source, /chat|dock-launcher|dock-teaser|dock-emblem|dock-connector|new drops/i);
  }
  assert.match(dock, /className="product-size-surface"/);
  assert.match(dock, /productSizes\.map/);
  assert.match(dock, /available at/);
  assert.match(html, /id="aofmoka-size-panel"/);
  assert.match(script, /function openProductSizes/);
  assert.match(script, /function closeProductSizes/);
  for (const css of [appCss, docsCss]) {
    assert.match(css, /\.product-size-panel \{[^}]*padding: var\(--line\);[^}]*border-radius: calc\(var\(--radius\) \+ var\(--line\)\);[^}]*background: #ffffff;/);
    assert.match(css, /\.product-size-panel::before \{[^}]*z-index: -1;[^}]*inset: 0;[^}]*background: #ffffff;[^}]*box-shadow: 0 0 calc\(var\(--line\) \* 1\.6\) calc\(var\(--line\) \* 3\.5\) #ffffff;/);
    assert.match(css, /\.product-size-surface \{[^}]*isolation: isolate;[^}]*overflow: visible;[^}]*border: 0;[^}]*border-radius: var\(--radius\);[^}]*background: #000000;[^}]*color: #ffffff;/);
    assert.match(css, /\.product-size-surface::before \{[^}]*content: none;/);
    assert.doesNotMatch(css, /\.product-size-surface(?:\s|::before)[\s\S]{0,400}filter: blur/);
    assert.match(css, /\.product-size-panel-open \{[^}]*product-size-panel-enter/);
    assert.match(css, /\.product-size-panel-closing \{[^}]*product-size-panel-exit/);
    assert.match(css, /@media \(max-width: 640px\) \{[\s\S]*\.product-size-panel \{[^}]*width: min\(360px, calc\(100vw - 24px\)\);/);
  }
});
