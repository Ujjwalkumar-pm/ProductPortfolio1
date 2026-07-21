// One-off: recompress public/y2k PNGs with palette quantization (keeps alpha).
import sharp from "sharp";
import { readdir, stat, rename } from "node:fs/promises";
import path from "node:path";

const dir = new URL("../public/y2k/", import.meta.url).pathname;
const files = (await readdir(dir)).filter((f) => f.toLowerCase().endsWith(".png"));
let before = 0;
let after = 0;
for (const f of files) {
  const p = path.join(dir, f);
  const tmp = p + ".tmp";
  const s = await stat(p);
  before += s.size;
  await sharp(p).png({ palette: true, quality: 90, effort: 7 }).toFile(tmp);
  const s2 = await stat(tmp);
  if (s2.size < s.size) {
    await rename(tmp, p);
    after += s2.size;
  } else {
    const { unlink } = await import("node:fs/promises");
    await unlink(tmp);
    after += s.size;
  }
}
console.log(
  `${files.length} pngs: ${(before / 1e6).toFixed(1)}MB -> ${(after / 1e6).toFixed(1)}MB`
);
