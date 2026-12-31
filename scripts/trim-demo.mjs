// Demo copy only: drop images that no built page uses and shrink the rest (mod8 uploads max ~32 MB).
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import sharp from "sharp";
const all = readdirSync("out", { recursive: true }).map((f) => "out/" + f).filter((f) => statSync(f).isFile());
const text = all.filter((f) => /\.(html|js|css|txt)$/.test(f)).map((f) => readFileSync(f, "utf8")).join("\n");
let gone = 0;
for (const f of all.filter((x) => /^out\/(images|og)\//.test(x))) {
  if (!text.includes(f.slice(3))) { rmSync(f); gone++; continue; }
  if (f.endsWith(".webp") && statSync(f).size > 150e3) {
    const small = await sharp(readFileSync(f)).resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 72 }).toBuffer();
    if (small.length < statSync(f).size) writeFileSync(f, small);
  }
}
console.log("unused images left out:", gone);
