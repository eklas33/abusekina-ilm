const fs = require("fs");
const path = require("path");
const src = fs.readFileSync("app.js", "utf8").slice(0, fs.readFileSync("app.js", "utf8").indexOf("const icons"));
const factory = new Function("fs", "path", "cwd", src + "\n; return { audioFiles, categories, telegramResources };");
const { audioFiles } = factory(fs, path, process.cwd());

for (const [label, range] of [["fiqh (Al-Muyeser)", [1, 11]], ["fiqh (Muzekiratu)", [12, 20]]]) {
  const ok = [], missing = [];
  for (let i = range[0]; i <= range[1]; i++) {
    const id = `fiqh-${i}`;
    const p = audioFiles[id];
    if (p && fs.existsSync(path.join(process.cwd(), p))) ok.push(id);
    else missing.push(id + " -> " + (p || "NO MAPPING"));
  }
  console.log(label + ": " + ok.length + "/" + (range[1] - range[0] + 1) + " ok, " + missing.length + " missing");
  if (missing.length) console.log(missing.join("\n"));
}