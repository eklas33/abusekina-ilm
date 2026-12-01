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

// ---------- Al-Muyeser: normalize to "አልሙየሰር ፊ አህካሚ ሲያሚ ወአዳቢሂ NN.m4a" ----------
const muyesir = path.join("assets/audio", "3.1 amuyeser fiahkami siyam");
const M = "አልሙየሰር ፊ አህካሚ ሲያሚ ወአዳቢሂ ";
rn(muyesir, "አል_ሙየሰር_ፊ_አህካሚ_ሲያሚ_ወአዳቢሂ_01.m4a", M + "01.m4a");
rn(muyesir, "አልሙየሰሩ_ፊ_አህካሚ_ሲያሚ_ወአዳቢሂ_02.m4a", M + "02.m4a");
rn(muyesir, "አልሙየሰር_ፊ_አህካሚ_ሲያሚ_ወአዳቢሂ_03.m4a", M + "03.m4a");
rn(muyesir, "አል_ሙየሰሩ_ፊ_አህካሚ_ሲያሚ_ወአዳቢሂ_04.m4a", M + "04.m4a");
rn(muyesir, "አል_ሙየሰር_ፊ_አህካሚ_ሲያሚ_ወአዳቢሂ_05.m4a", M + "05.m4a");
rn(muyesir, "አልሙየሰር ፊ አህካሚ ሲያም 06 (2).m4a", M + "06.m4a");
rn(muyesir, "አል_ሙየሰሩ_ፊ_አህካሚ_ሲያሚ_ወአዳቢሂ_07.m4a", M + "07.m4a");
rn(muyesir, "አልሙየሰሩ_ፊ_አህካሚ_ሲያሚ_ወአዳቢሂ_08.m4a", M + "08.m4a");
rn(muyesir, "አልሙየሰር_ፊ_አህካሚ_ሰውሚ_ወአዳቢሂ_09.m4a", M + "09.m4a");
rn(muyesir, "አልሙየሰር_ፊ_አህካሚ_ሲያሚ_ወአዳቢሂ_10.m4a", M + "10.m4a");
rn(muyesir, "አልሙየሰር_ፊ_አህካሚ_ሲያሚ_ወአዳቢሂ_11.m4a", M + "11.m4a");

// ---------- Muzekiratu: normalize to "ሙዘኪረቱን ፊ አህካሚ ሲያም NN.m4a" ----------
const muzek = path.join("assets/audio", "3.2 muzekiratu fiahkami siyam");
const Z = "ሙዘኪረቱን ፊ አህካሚ ሲያም ";
rn(muzek, "ሙዘኪረቱን ፊ አህካሚ ሲያም 01.m4a", Z + "01.m4a");
rn(muzek, "ሙዘኪረቱን ፊ አህካሚ ሲያም 02.m4a", Z + "02.m4a");
rn(muzek, "ሙዘኪረቱን ፊ አህካሚ ሲያም 3 (1).m4a", Z + "03.m4a");
rn(muzek, "ሙዘኪረቱን ፊ አህካሚ ሲያም 04.m4a", Z + "04.m4a");
rn(muzek, "ሙዘኪረቱን ፊ አህካሚ ሲያም 05.m4a", Z + "05.m4a");
rn(muzek, "ሙዘኪረቱን ፊ አህካሚ ሲያም  6.m4a", Z + "06.m4a");
rn(muzek, "ሙዘኪረቱን ፊ አህካሚ ሲያም 07.m4a", Z + "07.m4a");
rn(muzek, "ሙዘኪረቱን ፊ አህካሚ ሲያም 08.m4a", Z + "08.m4a");
rn(muzek, "ሙዘኪረቱን ፊ አህካሚ ሲያም 09.m4a", Z + "09.m4a");

console.log("\n--- " + muyesir + " ---");
for (const f of fs.readdirSync(muyesir)) console.log(JSON.stringify(f));
console.log("\n--- " + muzek + " ---");
for (const f of fs.readdirSync(muzek)) console.log(JSON.stringify(f));