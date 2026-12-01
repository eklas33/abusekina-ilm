const fs = require("fs");
const path = require("path");
const src = fs.readFileSync("app.js", "utf8").slice(0, fs.readFileSync("app.js", "utf8").indexOf("const icons"));
const factory = new Function("fs", "path", "cwd", src + "\n; return { audioFiles, categories, telegramResources };");
const { audioFiles, categories, telegramResources } = factory(fs, path, process.cwd());

const byCat = {};
for (const [catId, resources] of Object.entries(telegramResources)) {
  for (const res of resources) {
    const ids = [
      ...(res.trackId ? [res.trackId] : []),
      ...(res.trackIds || []),
      ...(res.trackGroups || []).flatMap((g) => g.trackIds)
    ];
    for (const id of ids) {
      (byCat[catId] = byCat[catId] || { ok: 0, missing: 0 });
      if (audioFiles[id] && fs.existsSync(path.join(process.cwd(), audioFiles[id]))) byCat[catId].ok++;
      else byCat[catId].missing++;
    }
  }
}
console.log("Per-category coverage (declared tracks):");
for (const [cat, v] of Object.entries(byCat)) {
  console.log(`  ${cat}: ${v.ok} ok / ${v.missing} missing`);
}