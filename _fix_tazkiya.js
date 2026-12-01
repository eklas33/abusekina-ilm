const fs = require("fs");
const path = require("path");

function rn(dir, from, to) {
  const a = path.join(dir, from);
  const b = path.join(dir, to);
  if (!fs.existsSync(a)) { console.log("NOT FOUND: " + JSON.stringify(from)); return; }
  if (fs.existsSync(b)) { console.log("SKIP (exists): " + JSON.stringify(to)); return; }
  fs.renameSync(a, b);
  console.log("renamed -> " + JSON.stringify(to));
}

// ---- 6.2 taiyetul bir -> "ታኢየቱል ኢልቤሪ NN.m4a" ----
const tai = path.join("assets/audio", "6.2 taiyetul bir");
const T = "ታኢየቱል ኢልቤሪ ";
const circled = { "\u2460": "01", "\u2461": "02", "\u2462": "03", "\u2463": "04", "\u2464": "05" };
for (const [c, n] of Object.entries(circled)) {
  rn(tai, "ታኢየቱል አልቤሪ " + c + ".m4a", T + n + ".m4a");
}
rn(tai, "ታኢየቱል አልቤሪ 06.m4a", T + "06.m4a");
rn(tai, "ታኢየቱል ኢልቤሪ 07 (2).m4a", T + "07.m4a");
rn(tai, "ታኢየቱል ኢልቤሪ 08.m4a", T + "08.m4a");

// ---- 6.3 qesidetu leysel qerib -> "ለይሰል ገሪቡ NN.m4a" ----
const qes = path.join("assets/audio", "6.3 qesidetu leysel qerib");
const Q = "ለይሰል ገሪቡ ";
rn(qes, "ለይሰል غሪቡ 01 (1).m4a", Q + "01.m4a");
rn(qes, "ለይሰል غሪቡ 02.m4a", Q + "02.m4a");

// ---- 6.4 menzumetu asbabi inshirah -> clean name ----
const men = path.join("assets/audio", "6.4 menzumetu asbabi inshirah");
rn(men, "record (33).ogg", "menzumetu asbabi inshirah 01.ogg");

console.log("\n--- " + tai + " ---");
for (const f of fs.readdirSync(tai)) console.log(JSON.stringify(f));
console.log("\n--- " + qes + " ---");
for (const f of fs.readdirSync(qes)) console.log(JSON.stringify(f));
console.log("\n--- " + men + " ---");
for (const f of fs.readdirSync(men)) console.log(JSON.stringify(f));