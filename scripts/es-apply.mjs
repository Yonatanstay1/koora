// Rewrites a COPY of the source in Spanish using data/es.json. Unknown texts stay in English and are listed.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { norm, texts } from "./es-lib.mjs";
import ts from "typescript";
const root = process.argv[2];
const { text: D, short: W } = JSON.parse(readFileSync("data/es.json", "utf8"));
const missing = new Set();
const look = (raw, kind, inCond) => {
  const n = norm(raw);
  if (kind === "str" && raw === "free") return null; // a status value in the code, not a text
  if (D[n]) return D[n];
  if ((kind !== "str" || inCond) && W[n]) return W[n];
  // "· guests" / "nights ·" style pieces
  const m = n.match(/^([^A-Za-z]*)([A-Za-z][a-z.]*)([^A-Za-z]*)$/);
  if (m && kind !== "str" && W[m[2]]) return m[1] + W[m[2]] + m[3];
  return null;
};
const query = (s) => s.replace(/([?&](?:interest|message)=)([^&"`$]+)/g, (a, k, v) => { const t = D[decodeURIComponent(v)]; return t ? k + encodeURIComponent(t) : a; });
for (const dir of ["app", "components", "data", "lib"])
  for (const f of readdirSync(`${root}/${dir}`, { recursive: true }).filter((f) => /\.tsx?$/.test(f))) {
    const p = `${root}/${dir}/${f}`;
    let code = readFileSync(p, "utf8");
    for (const t of texts(p, code).sort((a, b) => b.s - a.s)) {
      const src = code.slice(t.s, t.e);
      const before = code.slice(Math.max(0, t.s - 6), t.s);
      const es = look(t.raw, t.kind, /[?:]\s*$/.test(before));
      if (!es) { const n = norm(t.raw); if ((t.kind !== "str" || / /.test(n)) && /[a-z]{2}/.test(n)) missing.add(`${dir}/${f} [${t.kind}] ${n}`); continue; }
      const lead = t.raw.match(/^\s*/)[0], tail = t.raw.match(/\s*$/)[0];
      let out;
      if (t.kind === "jsx") out = lead + es.replace(/[{}<>]/g, (c) => `{"${c}"}`) + tail;
      else if (t.kind === "tpl") {
        const q = (s) => s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${").replace(/\n/g, "\\n");
        const open = t.node === ts.SyntaxKind.TemplateHead ? "`" : "}", close = t.node === ts.SyntaxKind.TemplateTail ? "`" : "${";
        out = open + q(lead + es + tail) + close;
      } else out = t.kind === "attr" ? `{${JSON.stringify(lead + es + tail)}}` : JSON.stringify(lead + es + tail);
      code = code.slice(0, t.s) + out + code.slice(t.e);
    }
    code = query(code).replace(/"I would like local recommendations for "/, JSON.stringify(D["I would like local recommendations for"] + " "));
    if (f === "layout.tsx" && dir === "app") code = code.replace('lang="en"', 'lang="es"');
    if (f === "AvailabilityCalendar.tsx") code = code.replace('"en-US"', '"es-CR"');
    writeFileSync(p, code);
  }
if (process.env.ES_REPORT) console.log([...missing].join("\n"));
console.log(`Spanish copy: ${missing.size} texts without a translation`);
