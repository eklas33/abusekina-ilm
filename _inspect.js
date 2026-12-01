const fs = require("fs");
const path = require("path");
function sig(p) {
  try {
    const b = fs.readFileSync(p);
    if (b.length < 4) return "?";
    const hex = Buffer.from([b[0], b[1], b[2], b[3]]).toString("hex");
    const map = { "4f676753": "(Ogg)", "66747970": "(M4A)", "494433": "(MP3)", "00000018": "(MP4/M4A)", "00000014": "(MP4/M4A)", "1a45dfa3": "(MKV/WebM)" };
    return map[hex] || "(?)";
  } catch (e) { return "ERR"; }
}
for (const d of [
  "1.tefsir",
  "6.1 tejidul iman",
  "6.2 taiyetul bir",
  "6.3 qesidetu leysel qerib",
  "6.4 menzumetu asbabi inshirah"
]) {
  console.log("== " + d + " ==");
  const dir = path.join("assets/audio", d);
  let files;
  try { files = fs.readdirSync(dir).sort((a, b) => a.localeCompare(b, "am")); }
  catch (e) { console.log("  (missing)"); continue; }
  for (const f of files) {
    const full = path.join(dir, f);
    console.log(JSON.stringify(f) + "  " + fs.statSync(full).size + " " + sig(full));
  }
}