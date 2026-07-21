import { chromium } from "@playwright/test";

const OUT = process.argv[2] || "/tmp/shots";
const routes = [
  ["home", "/"],
  ["profile", "/profile"],
  ["work", "/work"],
  ["work-mice", "/work/mice"],
  ["stuff", "/stuff"],
  ["internet", "/internet"],
  ["bin", "/bin"],
  ["guestbook", "/guestbook"],
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
await ctx.addInitScript(() => {
  try {
    sessionStorage.setItem("y2k-booted-v1", "1");
  } catch {}
});
const page = await ctx.newPage();
for (const [name, route] of routes) {
  await page.goto("http://localhost:3000" + route, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log("shot", name);
}
// Mobile home
const mp = await browser.newContext({ viewport: { width: 390, height: 844 } });
await mp.addInitScript(() => { try { sessionStorage.setItem("y2k-booted-v1", "1"); } catch {} });
const m = await mp.newPage();
await m.goto("http://localhost:3000/profile", { waitUntil: "networkidle" });
await m.waitForTimeout(400);
await m.screenshot({ path: `${OUT}/mobile-profile.png` });
console.log("shot mobile-profile");

// Boot splash (fresh session)
const bp = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const b = await bp.newPage();
await b.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await b.waitForTimeout(700);
await b.screenshot({ path: `${OUT}/boot.png` });
console.log("shot boot");

await browser.close();
