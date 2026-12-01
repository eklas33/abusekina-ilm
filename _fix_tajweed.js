const fs = require("fs");
const path = require("path");
const dir = path.join("assets/audio", "5.1.teysir fiahkami tejweed");
const from = "ተይሲር_አህካመ_ተጅዊድ_22የመጨረሻው_ደርስ_1.m4a";
const to = "ተይሲር አህካመ ተጅዊድ 22.m4a";
const a = path.join(dir, from);
const b = path.join(dir, to);
if (!fs.existsSync(a)) { console.log("NOT FOUND: " + JSON.stringify(from)); process.exit(1); }
if (fs.existsSync(b)) { console.log("target exists: " + JSON.stringify(to)); process.exit(1); }
fs.renameSync(a, b);
console.log("renamed -> " + JSON.stringify(to));
console.log("--- " + dir + " ---");
for (const f of fs.readdirSync(dir).sort()) console.log(JSON.stringify(f));