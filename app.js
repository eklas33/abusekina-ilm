const ramadanLessons = (prefix, combinedTitle) => [
  ...Array.from({ length: 18 }, (_, index) => `${prefix} ${index + 1}`),
  combinedTitle,
  ...Array.from({ length: 6 }, (_, index) => `${prefix} ${index + 21}`)
];
const mewizetuLabels = ["01", "02", "03", "04", "05", "06", "08", "09", "10"];
const womenTopicLessons = (prefix) => Array.from({ length: 7 }, (_, index) => `${prefix} ${String(index + 1).padStart(2, "0")}`);
const mkrWomenLessons = (prefix) => Array.from({ length: 4 }, (_, index) => `${prefix} ${index + 1}`);
const umdatulMariaLabels = [
  ...Array.from({ length: 23 }, (_, index) => String(index + 1).padStart(2, "0")),
  "23 (alternate)",
  ...Array.from({ length: 24 }, (_, index) => String(index + 24).padStart(2, "0"))
];
const tenbihatLabels = [
  ...Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, "0")),
  "12 B",
  ...Array.from({ length: 36 }, (_, index) => String(index + 13).padStart(2, "0")),
  "Extra OGG"
];
const tenbihatAudioFilenames = [
  ...Array.from({ length: 12 }, (_, index) => `ተንቢሀት ${String(index + 1).padStart(2, "0")}.m4a`),
  "ተንቢሀት 12b.m4a",
  "ተንቢሀት 13 (2).m4a",
  ...Array.from({ length: 9 }, (_, index) => `ተንቢሀት ${index + 14}.m4a`),
  "ተንቢሀት 23 (1).m4a",
  ...Array.from({ length: 25 }, (_, index) => `ተንቢሀት ${index + 24}.m4a`),
  "1..ogg"
];
const atbiyaLabels = ["01", "02", "03 A", "03 B", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25 A", "25 B", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35 A", "35 B", "36", "37", "38", "39 A", "39 B", "40"];
const menhajuLabels = ["01", "02", "03", "04", "06", "07", "08", "09", "10", "11", "12", "13", "14"];
const nurulAdebiLabels = ["01", "02", "05", "06", "07", "08"];
const baqiyatuSalihaLabels = ["01"];
const adabulAsharaLabels = ["01"];
const arbainLabels = [
  ...Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, "0")),
  "13",
  "13 (alternate)",
  "14",
  "14 (alternate)"
];
const adabulAhlulQuranLabels = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "09 A", "09 B", "10"];
const adabulDurusWelMedresaLabels = [...Array.from({ length: 3 }, (_, index) => String(index + 1).padStart(2, "0")), "04 A", "04 B", ...Array.from({ length: 17 }, (_, index) => String(index + 5).padStart(2, "0")), "22 A", "22 B"];
const beyquniyaLabels = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14 A", "14 B", "15", "16", "17"];
const tejdidulImanLabels = ["01 A", "01 B", "02", "03", "04", "05", "06", "07", "08", "09", "10"];
const taiyetulAlbirLabels = Array.from({ length: 8 }, (_, index) => String(index + 1).padStart(2, "0"));
const qasidatuLeysalGharibLabels = ["01", "02"];
const manzumatAsbabiLabels = ["01"];
const teysirAhkameTajweedLabels = Array.from({ length: 22 }, (_, index) => String(index + 1).padStart(2, "0"));
const tefsirLabels = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "14", "15", "16", "16 B", "18", "18 B", "20 A", "20 B", "21", "22", "22 B", "24", "Al-Ikhlas 1", "Al-Ikhlas 2"];

const categories = [
  { id: "aqeedah", name: "Aqeedah", icon: "◈", description: "Foundations of Islamic belief", outline: ["Key terms from the lesson material", "Questions to review with your teacher", "References used in your course"], pdfs: ["Usulu Selasa", "Newaqidul Arbaea", "Nawaqidul Islam", "Names and Attributes of Allah", "Explanation of Kitab At-Tawheed", "Haiyetu Abu Dawud", "Tawheed Principles", "Mawlid Discussion"], lessons: ["Usulu Selasa 01", "Usulu Selasa 02", "Usulu Selasa 03", "Usulu Selasa 04", "Usulu Selasa 05", "Usulu Selasa 06", "Usulu Selasa 07-1", "Usulu Selasa 07", "Usulu Selasa 08 A", "Usulu Selasa 08 B", "Newaqidul Arbaea 01", "Newaqidul Arbaea 02", "Newaqidul Arbaea 03", "Newaqidul Arbaea 04", "Newaqidul Arbaea 05", "Nawaqidul Islam 01", "Nawaqidul Islam 02", "Nawaqidul Islam 03", "Lamiyetu Ibn Taymiyah 01", "Lamiyetu Ibn Taymiyah 02", "Lamiyetu Ibn Taymiyah 03", "Haiyetu Abu Dawud 01", "Haiyetu Abu Dawud 02", "Haiyetu Abu Dawud 03", "Tawheed Principles 01", "Tawheed Principles 02", "Mawlid Discussion 01", "Mawlid Discussion 02", "Mawlid Discussion 03", "Mawlid Discussion 04", "Mawlid Discussion 05", "Mawlid Discussion 06", "Mawlid Discussion 07"] },
  { id: "fiqh", name: "Fiqh", icon: "⚖", description: "Worship and daily practice", outline: ["Topic overview from the course", "Practice or examples provided by your teacher", "Questions to review with your teacher"], pdfs: ["A Beginner’s Guide to Fiqh", "The Book of Purification", "A Guide to Salah", "Al-Muyeser fi Ahkami Siyam wa Adabih", "Muzekiratu fi Ahkami Siyam"], lessons: [...Array.from({ length: 11 }, (_, index) => `Al-Muyeser fi Ahkami Siyam wa Adabih ${String(index + 1).padStart(2, "0")}`), ...Array.from({ length: 9 }, (_, index) => `Muzekiratu fi Ahkami Siyam ${String(index + 1).padStart(2, "0")}`)] },
  { id: "hadith", name: "Hadith", icon: "☼", description: "Prophetic teachings and wisdom", outline: ["Hadith text and translation from your material", "Source and key vocabulary", "Explanation and lessons provided by your teacher"], pdfs: ["100 Hadeeth", "Al-Arbaʿin an-Nawawi"], lessons: [...Array.from({ length: 11 }, (_, index) => `Meto Hadith ${String(index + 1).padStart(2, "0")}`), ...arbainLabels.map((label) => `Al-Arbaʿin an-Nawawi ${label}`)] },
  { id: "tafsir", name: "Tafsir", icon: "❋", description: "Reflections on the Qur’an", outline: ["Passage and translation used in the lesson", "Vocabulary and context from your material", "Explanation and references provided by your teacher"], pdfs: ["Tafsir Material"], lessons: tefsirLabels.map((label) => `Tafsir Lesson ${label}`) },
  { id: "tajweed", name: "Tajweed", icon: "۞", description: "Recite the Qur’an beautifully", outline: ["Recitation rule introduced in the lesson", "Examples and practice from your course material", "Feedback and notes from your teacher"], pdfs: ["Teysir Ahkame Tajweed"], lessons: teysirAhkameTajweedLabels.map((label) => `Teysir Ahkame Tajweed ${label}`) },
  { id: "tazkiya", name: "Tazkiya", icon: "✧", description: "Purification of the heart and faith", outline: [], pdfs: ["Renewal of Faith", "Taiyetul Albir", "Qasidatu Leysal Gharib", "Manzumat Asbabi Inshirahi al-Sadr"], lessons: [...tejdidulImanLabels.map((label) => `Tejdidul Iman ${label}`), ...taiyetulAlbirLabels.map((label) => `Taiyetul Albir ${label}`), ...qasidatuLeysalGharibLabels.map((label) => `Qasidatu Leysal Gharib ${label}`), ...manzumatAsbabiLabels.map((label) => `Manzumat Asbabi Inshirahi al-Sadr ${label}`)] },
  { id: "adab", name: "Adab", icon: "❋", description: "Manners and conduct", outline: [], pdfs: ["At-Tibyan fi Adabi Hamalat al-Quran", "Menhaju Yewmiyon Litalibel Ilm", "Nurul Adebi Wasiyaul Qalbi Litalibel Ilm", "Al-Baqiyat al-Salihat", "The Ten Manners: Text", "The Ten Manners: Explanation", "Al-Adab al-Mufrad"], lessons: [...atbiyaLabels.map((label) => `At-Tibyan Lesson ${label}`), ...menhajuLabels.map((label) => `Menhaju Yewmiyon Lesson ${label}`), ...nurulAdebiLabels.map((label) => `Nurul Adebi Lesson ${label}`), ...baqiyatuSalihaLabels.map((label) => `Al-Baqiyat al-Salihat Lesson ${label}`), ...adabulAsharaLabels.map((label) => `The Ten Manners Lesson ${label}`), ...adabulAhlulQuranLabels.map((label) => `Adabul Ahlul Quran Lesson ${label}`), ...adabulDurusWelMedresaLabels.map((label) => `Adabul Durus wel-Medresa Lesson ${label}`)] },
  { id: "mustalah", name: "Mustalah al-Hadith", icon: "☼", description: "The principles and terminology of Hadith", outline: [], pdfs: ["Sharh al-Manzumat al-Bayquniyah"], lessons: beyquniyaLabels.map((label) => `Sharh al-Bayquniyah ${label}`) },
  { id: "women", name: "Fiqhul Meriat fi Remedan Tenbihat ala Ahkami Tektessu bil Mueminat", icon: "◉", description: "Lessons and guidance for women", outline: [], pdfs: ["Admonition for Women", "Fiqhul Mer'ati fi Ramadan", "Jamiu Nasiha Women", "Risaletul Hijab", "Sharh Umdatul Maria"], lessons: [...mewizetuLabels.map((label) => `Admonition for Women ${label}`), ...womenTopicLessons("Fiqhul Mer'ati fi Ramadan"), ...mkrWomenLessons("General Advice for Women"), ...Array.from({ length: 15 }, (_, index) => `Risaletul Hijab ${String(index + 1).padStart(2, "0")}`), ...umdatulMariaLabels.map((label) => `Sharh Umdatul Maria ${label}`), ...tenbihatLabels.map((label) => `Tenbihat ala Ahkam Tekhtessu bil Mu'minat ${label}`)] },
  { id: "ramadan", name: "Ramadan Lessons", icon: "☾", description: "Lessons and benefits related to Ramadan", outline: [], pdfs: ["26 Benefits: Making the Most of Ramadan"], lessons: ramadanLessons("26 Benefits", "26 Benefits 19 & 20 (combined)") },
  { id: "nahw", name: "Arabic Grammar (Nahw)", icon: "ا", description: "Arabic grammar for beginners", outline: [], pdfs: ["Nahw Material"], lessons: ["Nahw Audio 1", "Nahw Audio 2", "Nahw Audio 3", "Nahw Audio 4", "Nahw Audio 5", "Nahw Audio 6", "Nahw Audio 7", "Nahw Audio 8", "Nahw Audio 9", "Nahw Audio 10", "Nahw Audio 11", "Nahw Audio 12", "Nahw Audio 13", "Nahw Audio 14", "Nahw Audio 15", "Nahw Audio 16", "Nahw Audio 17 A", "Nahw Audio 17 B", "Nahw Audio 18", "Nahw Audio 19", "Nahw Audio 20", "Nahw Audio 21", "Nahw Audio 22", "Nahw Audio 23"] },
  { id: "lectures", name: "Short Lectures", icon: "♫", description: "Short reminders and lectures", outline: [], pdfs: [], lessons: ["Sabr", "Tawbah and Rajab", "Hasad", "Day of Arafah", "Tadagiw dai"] }
];

const telegramResources = {
  tafsir: [{ title: "የአጫጭር ሱራዎች ተፍሲር", titleAm: "የአጫጭር ሱራዎች ተፍሲር", titleAr: "تفسير سور القرآن", localMaterials: true, trackIds: Array.from({ length: 24 }, (_, index) => `tafsir-${index + 1}`), pdfIndices: [0] }],
  aqeedah: [
    { title: "Usulu Selasa", titleAm: "ኡሱሉ ሰላሳ", titleAr: "الأصول الثلاثة", localMaterials: true, trackIds: Array.from({ length: 10 }, (_, index) => `aqeedah-${index + 1}`), pdfIndices: [0] },
    { title: "Newaqidul Arbaea", titleAm: "ቀዋዒዱል አርበዓ", titleAr: "القواعد الأربع", localMaterials: true, trackIds: Array.from({ length: 5 }, (_, index) => `aqeedah-${index + 11}`), pdfIndices: [1] },
    { title: "Nawaqidul Islam", titleAm: "ነዋቂዱል ኢስላም", titleAr: "نواقض الإسلام", localMaterials: true, trackIds: Array.from({ length: 3 }, (_, index) => `aqeedah-${index + 16}`), pdfIndices: [2] },
    { title: "Lamiyetu Ibn Taymiyah", titleAm: "ላሚየቱ ኢብን ተይሚያህ", titleAr: "لامية ابن تيمية", localMaterials: true, trackIds: Array.from({ length: 3 }, (_, index) => `aqeedah-${index + 19}`), pdfIndices: [], image: "assets/images/lamiyetu-ibnu-teymiyah.jpg" },
    { title: "Haiyetu Abu Dawud", titleAm: "ሐኢየቱ ኢብን አቢ ዳውድ", titleAr: "حائية أبي داود", localMaterials: true, trackIds: Array.from({ length: 3 }, (_, index) => `aqeedah-${index + 22}`), pdfIndices: [5] },
    { title: "Tawheed Principles", titleAm: "የተውሂድ ቀዋዒዶች", titleAr: "قواعد التوحيد", localMaterials: true, trackIds: ["aqeedah-25", "aqeedah-26"], pdfIndices: [6] },
    { title: "Mawlid Discussion", titleAm: "መውሊድን የተመለከተ ውይይት", titleAr: "حوار مع مجيزي الاحتفال بالمولد النبوي", localMaterials: true, trackIds: Array.from({ length: 7 }, (_, index) => `aqeedah-${index + 27}`), pdfIndices: [7] }
  ],
  hadith: [
    { title: "Meto Hadith", titleAm: "መቶ ሀዲስ", titleAr: "مائة حديث", localMaterials: true, trackIds: Array.from({ length: 11 }, (_, index) => `hadith-${index + 1}`), pdfIndices: [0] },
    { title: "አርበዑን ነወዊያ", titleAm: "አርበዑን ነወዊያ", titleAr: "الأربعون النووية", icon: "♫", localMaterials: true, trackIds: Array.from({ length: arbainLabels.length }, (_, index) => `hadith-${index + 12}`), pdfIndices: [1] }
  ],
  fiqh: [
    { title: "Al-Muyeser fi Ahkami Siyam wa Adabih", titleAm: "አልሙየሰር ፊ አህካሚ ሲያሚ ወአዳቢሂ", titleAr: "الميسر في أحكام الصيام وآدابه", localMaterials: true, trackIds: Array.from({ length: 11 }, (_, index) => `fiqh-${index + 1}`), pdfIndices: [3] },
    { title: "Muzekiratu fi Ahkami Siyam", titleAm: "ሙዘኪረቱን ፊ አህካሚ ሲያም", titleAr: "مذكرة في أحكام الصيام", localMaterials: true, trackIds: Array.from({ length: 9 }, (_, index) => `fiqh-${index + 12}`), pdfIndices: [4] }
  ],
  tazkiya: [
    { title: "ተጅዲዱል ኢማን", titleAm: "ተጅዲዱል ኢማን", titleAr: "تجديد الإيمان", localMaterials: true, trackIds: Array.from({ length: 11 }, (_, index) => `tazkiya-${index + 1}`), pdfIndices: [0] },
    { title: "ታኢየቱል ኢልቤሪ", titleAm: "ታኢየቱል ኢልቤሪ", titleAr: "تائية أبي إسحاق الإلبيري", localMaterials: true, trackIds: Array.from({ length: 8 }, (_, index) => `tazkiya-${index + 12}`), pdfIndices: [1] },
    { title: "ቀሲደቱ ለይሰል ገሪቡ", titleAm: "ቀሲደቱ ለይሰል ገሪቡ", titleAr: "قصيدة ليس الغريب", localMaterials: true, trackIds: ["tazkiya-20", "tazkiya-21"], pdfIndices: [2] },
    { title: "መንዙመቱ አስባቢ ኢንሺራሂ ሰድር", titleAm: "መንዙመቱ አስባቢ ኢንሺራሂ ሰድር", titleAr: "منظومة في أسباب انشراح الصدر", localMaterials: true, trackIds: ["tazkiya-22"], pdfIndices: [3] }
  ],
  adab: [
    { title: "አቲብያን ፊ አዳቢ ሀመለቲል ቁርአን", titleAm: "አቲብያን ፊ አዳቢ ሀመለቲል ቁርአን", titleAr: "التبيان في آداب حملة القرآن", localMaterials: true, trackIds: Array.from({ length: atbiyaLabels.length }, (_, index) => `adab-${index + 1}`), pdfIndices: [0] },
    { title: "መንሀጁ የውሚን ሊጧሊበል ኢልም", titleAm: "መንሀጁ የውሚን ሊጧሊበል ኢልም", titleAr: "منهج يومي لطالب العلم", localMaterials: true, trackIds: Array.from({ length: menhajuLabels.length }, (_, index) => `adab-${index + 45}`), pdfIndices: [1] },
    { title: "ኑሩል አደቢ ወሲፋኡል ቀልቢ ሊጧሊበል ኢልም", titleAm: "ኑሩል አደቢ ወሲፋኡል ቀልቢ ሊጧሊበል ኢልም", titleAr: "نور الأدب وصفاء القلب لطالب العلم", localMaterials: true, trackIds: Array.from({ length: nurulAdebiLabels.length }, (_, index) => `adab-${index + 58}`), pdfIndices: [2] },
    { title: "አልባቂያቱ ሷሊሀት", titleAm: "አልባቂያቱ ሷሊሀት", titleAr: "الباقيات الصالحات", localMaterials: true, trackIds: ["adab-64"], pdfIndices: [3] },
    { title: "አዳቡል አሸራህ", titleAm: "አዳቡል አሸራህ", titleAr: "الآداب العشرة", localMaterials: true, trackIds: ["adab-65"], pdfIndices: [4, 5] },
    { title: "አዳቡል ሙፍረድ", titleAm: "አዳቡል ሙፍረድ", titleAr: "الأدب المفرد", localMaterials: true, trackIds: [], pdfIndices: [6] },
    { title: "አዳቡ አህሊል ቁርአን", titleAm: "አዳቡ አህሊል ቁርአን", titleAr: "آداب أهل القرآن", localMaterials: true, trackIds: Array.from({ length: adabulAhlulQuranLabels.length }, (_, index) => `adab-${index + 66}`), pdfIndices: [] },
    { title: "Adabul Durus wel-Medresa", titleAm: "አዳቡ ዱሩስ ወልመድረሳ", titleAr: "آداب الدروس والمدرسة", localMaterials: true, trackIds: Array.from({ length: adabulDurusWelMedresaLabels.length }, (_, index) => `adab-${index + 78}`), pdfIndices: [] },
  ],
  mustalah: [{ title: "ሸርህ መንዙመቱል በይቁኒያ የኢብን ኡሰይሚን", titleAm: "ሸርህ መንዙመቱል በይቁኒያ የኢብን ኡሰይሚን", titleAr: "شرح المنظومة البيقونية في مصطلح الحديث", localMaterials: true, trackIds: Array.from({ length: 18 }, (_, index) => `mustalah-${index + 1}`), pdfIndices: [0] }],
  women: [
    { title: "መውዒዘቱ ኒሳዕ", url: "https://t.me/studentabusekina/101", localMaterials: true, trackIds: Array.from({ length: mewizetuLabels.length }, (_, index) => `women-${index + 1}`), pdfIndices: [0] },
    { title: "Fiqhul Mer'ati fi Ramadan", titleAm: "ፊቅሁል መርአቲ ፊ ረመዷን", titleAr: "فقه المرأة في رمضان", icon: "♫", localMaterials: true, trackIds: Array.from({ length: 7 }, (_, index) => `women-${index + 10}`), pdfIndices: [1] },
    { title: "ጠቅላላ ምክሮች ለሴቶች", titleAm: "ጠቅላላ ምክሮች ለሴቶች", titleAr: "نصيحة عامة للنساء", icon: "♫", localMaterials: true, trackIds: Array.from({ length: 4 }, (_, index) => `women-${index + 17}`), pdfIndices: [2] },
    { title: "ሪሳለቱል ሂጃብ", titleAr: "رسالة الحجاب", titleAm: "ሪሳለቱል ሂጃብ", icon: "♫", localMaterials: true, trackIds: Array.from({ length: 15 }, (_, index) => `women-${index + 21}`), pdfIndices: [3] },
    { title: "ሸርህ ኡምደቱል መርዓ", titleAr: "شرح عمدة المرأة", titleAm: "ሸርህ ኡምደቱል መርዓ", localMaterials: true, trackIds: Array.from({ length: umdatulMariaLabels.length }, (_, index) => `women-${index + 36}`), pdfIndices: [4] },
    { title: "Tenbihat ala Ahkam Tekhtessu bil Mu'minat", titleAm: "ተንብሀት ዓላ አህካም ተኽሱ ቢል ሙእሚናት", titleAr: "تنبيهات على أحكام تخُص بالمؤمنات", icon: "♫", localMaterials: true, trackIds: Array.from({ length: tenbihatLabels.length }, (_, index) => `women-${index + 36 + umdatulMariaLabels.length}`), pdfIndices: [5] }
  ],
  ramadan: [
    {
      title: "All Ramadan Materials",
      titleAm: "ሁሉም የረመዷን ማቴሪያሎች",
      titleAr: "جميع مواد رمضان",
      icon: "☾",
      localMaterials: true,
      trackGroups: [
        { title: "26 Benefits", titleAm: "26 ፋይዳዎች", titleAr: "٢٦ فائدة", pdfIndex: 0, trackIds: Array.from({ length: 25 }, (_, index) => `ramadan-${index + 1}`) }
      ],
      pdfIndices: [0]
    }
  ],
  nahw: [{ title: "Nahw Audio Lessons", titleAm: "የነሕው የድምፅ ትምህርቶች", titleAr: "دروس النحو الصوتية", localMaterials: true, trackIds: Array.from({ length: 24 }, (_, index) => `nahw-${index + 1}`), pdfIndices: [0] }],
  tajweed: [{ title: "ተይሲር አህካሚ ተጅዊድ", titleAm: "ተይሲር አህካሚ ተጅዊድ", titleAr: "تيسير أحكام التجويد", localMaterials: true, trackIds: Array.from({ length: 22 }, (_, index) => `tajweed-${index + 1}`), pdfIndices: [0] }],
  lectures: [
    { title: "ሶብር", trackId: "lectures-1" },
    { title: "ተውበት እና ረጀብ", trackId: "lectures-2" },
    { title: "ሂስድ", trackId: "lectures-3" },
    { title: "የአረፋ ቀን", trackId: "lectures-4" },
    { title: "Tadagiw dai", trackId: "lectures-5" }
  ]
};

const arabicCategories = {
  aqeedah: { name: "العقيدة", description: "أصول العقيدة الإسلامية", outline: ["مصطلحات أساسية من المادة التعليمية", "أسئلة للمراجعة مع المعلّم", "المراجع المعتمدة في المقرر"], pdfs: ["الأصول الثلاثة", "القواعد الأربع", "نواقض الإسلام", "أسماء الله وصفاته", "شرح كتاب التوحيد", "حائية أبي داود", "دروس رمضانية في مسجد غوفا أبو هريرة", "حوار مع مجيزي الاحتفال بالمولد النبوي"], lessons: ["الأصول الثلاثة 01", "الأصول الثلاثة 02", "الأصول الثلاثة 03", "الأصول الثلاثة 04", "الأصول الثلاثة 05", "الأصول الثلاثة 06", "الأصول الثلاثة 07-1", "الأصول الثلاثة 07", "الأصول الثلاثة 08 أ", "الأصول الثلاثة 08 ب", "القواعد الأربع 01", "القواعد الأربع 02", "القواعد الأربع 03", "القواعد الأربع 04", "القواعد الأربع 05", "نواقض الإسلام 01", "نواقض الإسلام 02", "نواقض الإسلام 03", "لامية ابن تيمية 01", "لامية ابن تيمية 02", "لامية ابن تيمية 03", "حائية أبي داود 01", "حائية أبي داود 02", "حائية أبي داود 03", "قواعد التوحيد 01", "قواعد التوحيد 02", "حوار المولد النبوي 01", "حوار المولد النبوي 02", "حوار المولد النبوي 03", "حوار المولد النبوي 04", "حوار المولد النبوي 05", "حوار المولد النبوي 06", "حوار المولد النبوي 07"] },
  fiqh: { name: "الفقه", description: "العبادات والأحكام اليومية", outline: ["عرض موجز للموضوع من المقرر", "تطبيقات وأمثلة يقدّمها المعلّم", "أسئلة للمراجعة مع المعلّم"], pdfs: ["مدخل إلى الفقه", "كتاب الطهارة", "دليل الصلاة", "الميسر في أحكام الصيام وآدابه", "مذكرة في أحكام الصيام"], lessons: [...Array.from({ length: 11 }, (_, index) => `الميسر في أحكام الصيام وآدابه ${String(index + 1).padStart(2, "0")}`), ...Array.from({ length: 9 }, (_, index) => `مذكرة في أحكام الصيام ${String(index + 1).padStart(2, "0")}`)] },
  hadith: { name: "الحديث", description: "الأحاديث النبوية وحِكَمها", outline: ["نص الحديث وترجمته من المادة التعليمية", "المصدر والمفردات الأساسية", "الشرح والفوائد التي يقدّمها المعلّم"], pdfs: ["مائة حديث", "الأربعون النووية"], lessons: [...Array.from({ length: 11 }, (_, index) => `مائة حديث ${String(index + 1).padStart(2, "0")}`), ...arbainLabels.map((label) => `الأربعون النووية ${label}`)] },
  tafsir: { name: "التفسير", description: "تدبّر معاني القرآن الكريم", outline: ["الآيات وترجمتها في الدرس", "المفردات والسياق من المادة التعليمية", "الشرح والمراجع التي يقدّمها المعلّم"], pdfs: ["مادة التفسير"], lessons: tefsirLabels.map((label) => `درس التفسير ${label}`) },
  tajweed: { name: "التجويد", description: "تلاوة القرآن الكريم بالتجويد", outline: ["حكم التجويد الذي يتناوله الدرس", "أمثلة وتدريبات من المقرر", "ملاحظات المعلّم وتوجيهاته"], pdfs: ["تيسير أحكام التجويد"], lessons: teysirAhkameTajweedLabels.map((label) => `تيسير أحكام التجويد ${label}`) },
  tazkiya: { name: "تزكية النفس", description: "تزكية القلب والإيمان", pdfs: ["تجديد الإيمان", "تائية أبي إسحاق الإلبيري", "قصيدة ليس الغريب", "منظومة في أسباب انشراح الصدر"], lessons: [...tejdidulImanLabels.map((label) => `تجديد الإيمان ${label.replace(" A", " أ").replace(" B", " ب")}`), ...taiyetulAlbirLabels.map((label) => `تائية الإلبيري ${label}`), ...qasidatuLeysalGharibLabels.map((label) => `قصيدة ليس الغريب ${label}`), ...manzumatAsbabiLabels.map((label) => `منظومة أسباب انشراح الصدر ${label}`)] },
  adab: { name: "الآداب", description: "الأخلاق والسلوك", pdfs: ["التبيان في آداب حملة القرآن", "منهج يومي لطالب العلم", "نور الأدب وصفاء القلب لطالب العلم", "الباقيات الصالحات", "متن الآداب العشرة", "شرح الآداب العشرة", "الأدب المفرد"], lessons: [...atbiyaLabels.map((label) => `درس التبيان ${label.replace(" A", " أ").replace(" B", " ب")}`), ...menhajuLabels.map((label) => `درس المنهج اليومي ${label}`), ...nurulAdebiLabels.map((label) => `درس نور الأدب ${label}`), ...baqiyatuSalihaLabels.map((label) => `درس الباقيات الصالحات ${label}`), ...adabulAsharaLabels.map((label) => `درس الآداب العشرة ${label}`), ...adabulAhlulQuranLabels.map((label) => `درس آداب أهل القرآن ${label.replace(" A", " أ").replace(" B", " ب")}`), ...adabulDurusWelMedresaLabels.map((label) => `درس آداب الدروس والمدرسة ${label.replace(" A", " أ").replace(" B", " ب")}`)] },
  mustalah: { name: "مصطلح الحديث", description: "أصول الحديث ومصطلحاته", pdfs: ["شرح المنظومة البيقونية في مصطلح الحديث"], lessons: beyquniyaLabels.map((label) => `شرح البيقونية ${label.replace(" A", " أ").replace(" B", " ب")}`) },
  women: { name: "فقه المرأة في رمضان تنبيهات على أحكام تخص بالمؤمنات", description: "دروس وتوجيهات للنساء", pdfs: ["موعظة النساء", "فقه المرأة في رمضان", "جوامع نصيحة النساء", "رسالة الحجاب", "شرح عمدة المرأة"], lessons: [...mewizetuLabels.map((label) => `موعظة النساء ${label}`), ...womenTopicLessons("فقه المرأة في رمضان"), ...mkrWomenLessons("نصيحة عامة للنساء"), ...Array.from({ length: 15 }, (_, index) => `رسالة الحجاب ${String(index + 1).padStart(2, "0")}`), ...umdatulMariaLabels.map((label) => `شرح عمدة المرأة ${label}`), ...tenbihatLabels.map((label) => `تنبيهات على أحكام تخُص بالمؤمنات ${label}`)] },
  ramadan: { name: "دروس رمضان", description: "دروس وفوائد عن شهر رمضان", pdfs: ["٢٦ فائدة في اغتنام رمضان"], lessons: ramadanLessons("فائدة", "الفائدتان ١٩ و٢٠") },
  nahw: { name: "النحو العربي", description: "قواعد اللغة العربية للمبتدئين", pdfs: ["مادة النحو"], lessons: ["النحو - المقطع الصوتي ١", "النحو - المقطع الصوتي ٢", "النحو - المقطع الصوتي ٣", "النحو - المقطع الصوتي ٤", "النحو - المقطع الصوتي ٥", "النحو - المقطع الصوتي ٦", "النحو - المقطع الصوتي ٧", "النحو - المقطع الصوتي ٨", "النحو - المقطع الصوتي ٩", "النحو - المقطع الصوتي ١٠", "النحو - المقطع الصوتي ١١", "النحو - المقطع الصوتي ١٢", "النحو - المقطع الصوتي ١٣", "النحو - المقطع الصوتي ١٤", "النحو - المقطع الصوتي ١٥", "النحو - المقطع الصوتي ١٦", "النحو - المقطع الصوتي ١٧ أ", "النحو - المقطع الصوتي ١٧ ب", "النحو - المقطع الصوتي ١٨", "النحو - المقطع الصوتي ١٩", "النحو - المقطع الصوتي ٢٠", "النحو - المقطع الصوتي ٢١", "النحو - المقطع الصوتي ٢٢", "النحو - المقطع الصوتي ٢٣"] },
  lectures: { name: "محاضرات قصيرة", description: "مواعظ ومحاضرات قصيرة", lessons: ["الصبر", "التوبة ورجب", "الحسد", "يوم عرفة", "Tadagiw dai"] }
};

const amharicCategories = {
  aqeedah: { name: "ዓቂዳ", description: "የእስልምና እምነት መሠረቶች", outline: ["ከትምህርቱ ዋና ዋና ቃላት", "ከመምህርዎ ጋር ለመድገም የሚረዱ ጥያቄዎች", "በትምህርቱ የተጠቀሱ ምንጮች"], pdfs: ["ኡሱሉ ሰላሳ", "ቀዋዒዱል አርበዓ", "ነዋቂዱል ኢስላም", "የአላህ ስሞችና ባሕርያት", "የኪታቡ ተውሒድ ማብራሪያ", "ሐኢየቱ አቡ ዳውድ", "የረመዷን ደርስ በጎፋ አቡ ሁረይራ መስጊድ", "መውሊድን የተመለከተ ውይይት"], lessons: ["ኡሱሉ ሰላሳ 01", "ኡሱሉ ሰላሳ 02", "ኡሱሉ ሰላሳ 03", "ኡሱሉ ሰላሳ 04", "ኡሱሉ ሰላሳ 05", "ኡሱሉ ሰላሳ 06", "ኡሱሉ ሰላሳ 07-1", "ኡሱሉ ሰላሳ 07", "ኡሱሉ ሰላሳ 08 ሀ", "ኡሱሉ ሰላሳ 08 ለ", "ቀዋዒዱል አርበዓ 01", "ቀዋዒዱል አርበዓ 02", "ቀዋዒዱል አርበዓ 03", "ቀዋዒዱል አርበዓ 04", "ቀዋዒዱል አርበዓ 05", "ነዋቂዱል ኢስላም 01", "ነዋቂዱል ኢስላም 02", "ነዋቂዱል ኢስላም 03", "ላሚየቱ ኢብን ተይሚያህ 01", "ላሚየቱ ኢብን ተይሚያህ 02", "ላሚየቱ ኢብን ተይሚያህ 03", "ሐኢየቱ አቡ ዳውድ 01", "ሐኢየቱ አቡ ዳውድ 02", "ሐኢየቱ አቡ ዳውድ 03", "የተውሂድ ቀዋኢዶች 01", "የተውሂድ ቀዋኢዶች 02", "የመውሊድ ውይይት 01", "የመውሊድ ውይይት 02", "የመውሊድ ውይይት 03", "የመውሊድ ውይይት 04", "የመውሊድ ውይይት 05", "የመውሊድ ውይይት 06", "የመውሊድ ውይይት 07"] },
  fiqh: { name: "ፊቅህ", description: "አምልኮና የዕለት ተዕለት ተግባር", outline: ["ከትምህርቱ የርዕስ ማጠቃለያ", "መምህርዎ የሚያቀርቡት ልምምድና ምሳሌዎች", "ከመምህርዎ ጋር ለመድገም የሚረዱ ጥያቄዎች"], pdfs: ["የፊቅህ መግቢያ መመሪያ", "የንጽህና ሕጎች", "የሶላት መመሪያ", "አልሙየሰር ፊ አህካሚ ሲያሚ ወአዳቢሂ", "ሙዘኪረቱን ፊ አህካሚ ሲያም"], lessons: [...Array.from({ length: 11 }, (_, index) => `አልሙየሰር ፊ አህካሚ ሲያሚ ወአዳቢሂ ${String(index + 1).padStart(2, "0")}`), ...Array.from({ length: 9 }, (_, index) => `ሙዘኪረቱን ፊ አህካሚ ሲያም ${String(index + 1).padStart(2, "0")}`)] },
  hadith: { name: "ሐዲስ", description: "የነቢዩ ትምህርቶችና ጥበቦች", outline: ["በትምህርቱ ያለው የሐዲስ ጽሑፍና ትርጉም", "ምንጭና ዋና ዋና ቃላት", "መምህርዎ የሚያቀርቡት ማብራሪያና ትምህርቶች"], pdfs: ["መቶ ሀዲስ", "አርበዑን ነወዊያ"], lessons: [...Array.from({ length: 11 }, (_, index) => `መቶ ሀዲስ ደርስ ${String(index + 1).padStart(2, "0")}`), ...arbainLabels.map((label) => `አርበዑን ነወዊያ ${label}`)] },
  tafsir: { name: "ተፍሲር", description: "ቁርአን ላይ ማሰላሰል", outline: ["በትምህርቱ የተጠቀሱ አንቀጾችና ትርጉም", "ከትምህርቱ የቃላት ትርጉምና ዐውድ", "መምህርዎ የሚያቀርቡት ማብራሪያና ምንጮች"], pdfs: ["የተፍሲር ማቴሪያል"], lessons: tefsirLabels.map((label) => `ተፍሲር ትምህርት ${label}`) },
  tajweed: { name: "ተጅዊድ", description: "ቁርአንን በትክክለኛ አነባበብ መቅራት", outline: ["በትምህርቱ የተገለጸው የአነባበብ ሕግ", "ከትምህርቱ የተወሰዱ ምሳሌዎችና ልምምዶች", "የመምህርዎ ግብረ መልስና ማስታወሻዎች"], pdfs: ["ተይሲር አህካሚ ተጅዊድ"], lessons: teysirAhkameTajweedLabels.map((label) => `ተይሲር አህካመ ተጅዊድ ${label}`) },
  tazkiya: { name: "ተዝኪያ", description: "የልብና የኢማን ማጥራት", pdfs: ["ተጅዲዱል ኢማን", "ታኢየቱል ኢልቤሪ", "ቀሲደቱ ለይሰል ገሪቡ", "መንዙመቱ አስባቢ ኢንሺራሂ ሰድር"], lessons: [...tejdidulImanLabels.map((label) => `ተጅዲዱል ኢማን ${label.replace(" A", " አ").replace(" B", " ቢ")}`), ...taiyetulAlbirLabels.map((label) => `ታኢየቱል ኢልቤሪ ${label}`), ...qasidatuLeysalGharibLabels.map((label) => `ቀሲደቱ ለይሰል ገሪቡ ${label}`), ...manzumatAsbabiLabels.map((label) => `መንዙመቱ አስባቢ ኢንሺራሂ ሰድር ${label}`)] },
  adab: { name: "አዳብ", description: "ሥነ ምግባርና አካሄድ", pdfs: ["አቲብያን ፊ አዳቢ ሀመለቲል ቁርአን", "መንሀጁ የውሚን ሊጧሊበል ኢልም", "ኑሩል አደቢ ወሲፋኡል ቀልቢ ሊጧሊበል ኢልም", "አልባቂያቱ ሷሊሀት", "የአስሩ አዳቦች ጽሑፍ", "የአስሩ አዳቦች ማብራሪያ", "አዳቡል ሙፍረድ"], lessons: [...atbiyaLabels.map((label) => `አቲብያን ትምህርት ${label.replace(" A", " አ").replace(" B", " ቢ")}`), ...menhajuLabels.map((label) => `መንሀጁ የውሚን ትምህርት ${label}`), ...nurulAdebiLabels.map((label) => `ኑሩል አደቢ ትምህርት ${label}`), ...baqiyatuSalihaLabels.map((label) => `አልባቂያቱ ሷሊሀት ${label}`), ...adabulAsharaLabels.map((label) => `አዳቡል አሸራህ ${label}`), ...adabulAhlulQuranLabels.map((label) => `አዳቡ አህሊል ቁርአን ${label.replace(" A", " አ").replace(" B", " ቢ")}`), ...adabulDurusWelMedresaLabels.map((label) => `አዳቡ ዱሩስ ወልመድረሳ ${label.replace(" A", " አ").replace(" B", " ቢ")}`)] },
  mustalah: { name: "የሐዲስ ሙስጠለህ", description: "የሐዲስ መርሆዎችና ቃላት", pdfs: ["የበይቁኒያ ስላት ማብራሪያ"], lessons: beyquniyaLabels.map((label) => `ሸርህ በይቁኒያ ${label.replace(" A", " አ").replace(" B", " ቢ")}`) },
  women: { name: "ሴቶችን የሚመለከቱ ትምህርቶች", description: "ለሴቶች የተዘጋጁ ትምህርቶችና መመሪያዎች", pdfs: ["መውዒዘቱ ኒሳእ", "ፊቅሁል መርአቲ ፊ ረመዷን", "ጁዋምዕ ነሲህታቱ ኒሳእ", "ሪሳለቱል ሂጃብ", "ሸርህ ኡምደቱል መርዓ"], lessons: [...mewizetuLabels.map((label) => `መውዒዘቱ ኒሳእ ${label}`), ...womenTopicLessons("ፊቅሁል መርአቲ ፊ ረመዷን"), ...mkrWomenLessons("ጠቅላላ ምክሮች ለሴቶች"), ...Array.from({ length: 15 }, (_, index) => `ሪሳለቱል ሂጃብ ${String(index + 1).padStart(2, "0")}`), ...umdatulMariaLabels.map((label) => `ሸርህ ኡምደቱል መርዓ ${label}`), ...tenbihatLabels.map((label) => `ተንብሀት ዓላ አህካም ተኽሱ ቢል ሙእሚናት ${label}`)] },
  ramadan: { name: "የረመዷን ትምህርቶች", description: "ከረመዷን ጋር የተያያዙ ትምህርቶችና ጥቅሞች", pdfs: ["ረመዷንን ለመጠቀም 26 ፋይዳዎች"], lessons: ramadanLessons("26 ፋይዳ", "ፋይዳዎች 19 እና 20") },
  nahw: { name: "የዓረብኛ ሰዋሰው (ነህው)", description: "ለጀማሪዎች የዓረብኛ ሰዋሰው", pdfs: ["የነህው ማቴሪያል"], lessons: ["የነህው ድምፅ 1", "የነህው ድምፅ 2", "የነህው ድምፅ 3", "የነህው ድምፅ 4", "የነህው ድምፅ 5", "የነህው ድምፅ 6", "የነህው ድምፅ 7", "የነህው ድምፅ 8", "የነህው ድምፅ 9", "የነህው ድምፅ 10", "የነህው ድምፅ 11", "የነህው ድምፅ 12", "የነህው ድምፅ 13", "የነህው ድምፅ 14", "የነህው ድምፅ 15", "የነህው ድምፅ 16", "የነህው ድምፅ 17 A", "የነህው ድምፅ 17 B", "የነህው ድምፅ 18", "የነህው ድምፅ 19", "የነህው ድምፅ 20", "የነህው ድምፅ 21", "የነህው ድምፅ 22", "የነህው ድምፅ 23"] },
  lectures: { name: "አጫጭር ሙሐደራዎች", description: "አጫጭር ምክሮችና ሙሐደራዎች", lessons: ["ሶብር", "ተውበት እና ረጀብ", "ሂስድ", "የአረፋ ቀን", "Tadagiw dai"] }
};

const messages = {
  am: {
    metaDescription: "ለእስልምና ትምህርቶች የተዘጋጀ የመማሪያ ቤተ መጻሕፍት።", brandTagline: "ተማር · አሰላስል · እደግ", teacherName: "ኡስታዝ አቡ ሰኪና", teacherSubtitle: "የትምህርት ቤተ መጻሕፍትዎ", footerKnowledge: "እውቀት ብርሃን ነው።", footerLine: "አቡ ሰኪና · በራስዎ ፍጥነት ይማሩ", languageSwitch: "English", switchToAmharic: "የመተግበሪያ ቋንቋን ወደ አማርኛ ቀይር", switchToEnglish: "የመተግበሪያ ቋንቋን ወደ እንግሊዝኛ ቀይር", switchToArabic: "የመተግበሪያ ቋንቋን ወደ ዓረብኛ ቀይር", install: "ጫን",
    search: "ፈልግ", searchLabel: "ትምህርቶችን፣ መጻሕፍትንና ደረጃዎችን ፈልግ", navLabel: "ዋና ምናሌ", home: "መነሻ", subjects: "ትምህርቶች", saved: "የተቀመጡ", openMaterials: "የሚከተሉትን ትምህርቶች ክፈት፦", chooseLesson: "ትምህርት ይምረጡ", breadcrumb: "የገጽ መንገድ", read: "አንብብ", readyToPlay: "ለማጫወት ዝግጁ",
    welcome: "የትምህርት ቦታዎ", welcomeTitle: "አሰላሙ ዐለይኩም", welcomeText: "በራስዎ ፍጥነት በእውቀት ውስጥ ትንንሽ እርምጃዎችን ይውሰዱ።", continueLearning: "ትምህርትዎን ይቀጥሉ", pickUp: "ካቆሙበት ይቀጥሉ", startLearning: "የትምህርት ጉዞዎን ለመጀመር አንድ ዘርፍ ይምረጡ።",
    exploreSubjects: "ትምህርቶችን ይመልከቱ", continueWith: "ትምህርት ይምረጡና ይቀጥሉ", browseAll: "ሁሉንም ትምህርቶች ይመልከቱ", browseSubjects: "ትምህርቶችን ይመልከቱ", curriculum: "የትምህርት ዝርዝር", choosePath: "ለመጀመር የጥናት መንገድ ይምረጡ።", allSubjects: "ሁሉም ትምህርቶች", noSubjects: "ከፍለጋዎ ጋር የሚዛመድ ትምህርት የለም። ሌላ ቃል ይሞክሩ።",
    yourLibrary: "ቤተ መጻሕፍትዎ", savedTitle: "የተቀመጡ ትምህርቶች", savedDescription: "የሚወዷቸው ትምህርቶች በአንድ ቦታ።", favorites: "ተወዳጆች", savedCountOne: "የተቀመጠ ትምህርት", savedCountMany: "የተቀመጡ ትምህርቶች", emptySaved: "ትምህርትን ለማስቀመጥ ♡ ይጫኑ፤ እዚህ ይታያል።",
    continueListening: "ማዳመጥዎን ይቀጥሉ", emptyListening: "የማዳመጥ ሂደትዎ እዚህ ይታያል።", studyWith: "ከኡስታዝ አቡ ሰኪና ጋር ይማሩ", pdfMaterials: "የPDF ትምህርቶች", readStudy: "በራስዎ ፍጥነት ያንብቡና ያጥኑ", studyResources: "የትምህርት ምንጮች", telegramHint: "PDF ወይም ድምፅ ያለበትን ምንጭ በቴሌግራም ለመክፈት ይጫኑ።", openResource: "በቴሌግራም ክፈት", missingLink: "አገናኝ አልተሰጠም",
    sampleOutline: "የናሙና ይዘት", sampleWarning: "እነዚህ የናሙና ይዘቶች ናቸው፤ ሙሉ የትምህርት ማቴሪያል አይደሉም። የPDF ፋይሎችዎን assets/pdfs ውስጥ ያስቀምጡና app.js ውስጥ ያገናኙ።", audioLessons: "የድምፅ ትምህርቶች", sampleEntries: "የናሙና ትምህርቶች", noAudio: "የድምፅ ፋይል የለም", audioReady: "የድምፅ ፋይሉ ዝግጁ ነው", audioWarning: "እነዚህ የናሙና ይዘቶች ናቸው። MP3 ፋይሎችን assets/audio ውስጥ ያስቀምጡና app.js ውስጥ ያገናኙ።",
    sampleLabel: "የአቡ ሰኪና የትምህርት ቤተ መጻሕፍት · ናሙና", lessonOutline: "የትምህርቱ ይዘት", sampleHeading: "የናሙና ትምህርት ይዘት", sampleIntro: "ይህ ቅድመ እይታ ለትምህርት ማቴሪያልዎ የተዘጋጀ ናሙና ነው። ትምህርት ለማቀድ ይጠቀሙበት፤ ከዚያ በመምህር በተገመገመ ይዘትና ምንጮች ይተኩት።", studyNotes: "የጥናት ማስታወሻዎች", sampleNotes: "የትምህርት ማቴሪያሉን ሲያቀርቡ የራስዎን ማስታወሻዎች፣ ምሳሌዎችና ምንጮች እዚህ ያክሉ።", pdfTip: "እውነተኛውን ማቴሪያል ለማሳየትና ለማውረድ፣ PDF ፋይሉን assets/pdfs ውስጥ ያስቀምጡና app.js ውስጥ ከዚህ ርዕስ ጋር ያገናኙ።",
    pdfMaterial: "የPDF ማቴሪያል", reading: "ንባብ", downloadPdf: "PDF አውርድ", printSample: "ናሙናውን አትም", closeReader: "አንባቢውን ዝጋ", audioPlayer: "የድምፅ ማጫወቻ", previousLesson: "ያለፈው ትምህርት", nextLesson: "ቀጣዩ ትምህርት", play: "አጫውት", pause: "ለጊዜው አቁም", addFavorite: "ወደ ተወዳጆች ጨምር", removeFavorite: "ከተወዳጆች አስወግድ", playbackSpeed: "የማጫወቻ ፍጥነት", audioProgress: "የድምፅ ሂደት", downloadAudio: "ድምፁን አውርድ", chooseAudio: "መጀመሪያ የድምፅ ትምህርት ይምረጡ።",
    addedFavorite: "ወደ ተወዳጆች ተጨምሯል", removedFavorite: "ከተወዳጆች ተወግዷል", addAudio: "ለዚህ ትምህርት የድምፅ ፋይል ያክሉ", audioFolder: "በ assets/audio ውስጥ።", unableInstall: "መጫን አልተቻለም። የአሳሹን ምናሌ ይሞክሩ።", installed: "አቡ ሰኪና ተጭኗል።", installCancelled: "መጫኑ ተሰርዟል።", audioPlayError: "ይህን የድምፅ ፋይል ማጫወት አልተቻለም።"
  },
  en: {
    metaDescription: "A learning library for Islamic studies.", brandTagline: "LEARN · REFLECT · GROW", teacherName: "Ustaz Abusekina", teacherSubtitle: "Your learning library", footerKnowledge: "Knowledge is a light.", footerLine: "Abusekina · Learn at your own pace", languageSwitch: "العربية", switchToArabic: "Switch language to Arabic", switchToEnglish: "Switch language to English", switchToAmharic: "Switch language to Amharic", install: "Install",
    search: "Search", searchLabel: "Search subjects, books, and lessons", navLabel: "Main navigation", home: "Home", subjects: "Subjects", saved: "Saved", openMaterials: "Open materials for", chooseLesson: "Choose a lesson", breadcrumb: "Breadcrumb", read: "Read", readyToPlay: "Ready to play",
    welcome: "YOUR LEARNING SPACE", welcomeTitle: "As-salamu alaykum", welcomeText: "Small steps in knowledge, at your own pace.", continueLearning: "Continue learning", pickUp: "Pick up where you left off", startLearning: "Choose a subject to begin your learning journey.",
    exploreSubjects: "Explore subjects", continueWith: "Continue with a subject", browseAll: "Browse all subjects", browseSubjects: "Browse subjects", curriculum: "YOUR CURRICULUM", choosePath: "Choose a study path to get started.", allSubjects: "All subjects", noSubjects: "No subjects match your search. Try another word.",
    yourLibrary: "YOUR LIBRARY", savedTitle: "Saved lessons", savedDescription: "Your favorite lessons, all in one place.", favorites: "Favorites", savedCountOne: "saved lesson", savedCountMany: "saved lessons", emptySaved: "Save a lesson with ♡ and it will appear here.",
    continueListening: "Continue listening", emptyListening: "Your listening progress will show here.", studyWith: "STUDY WITH USTAZ ABUSEKINA", pdfMaterials: "PDF Materials", readStudy: "Read and study at your own pace", studyResources: "Study resources", telegramHint: "Open a resource on Telegram to view its PDF or listen to its audio.", openResource: "Open on Telegram", missingLink: "Link not provided",
    sampleOutline: "Sample outline", sampleWarning: "Sample outlines are placeholders, not full course materials. Add your PDFs to assets/pdfs and map them in app.js.", audioLessons: "Audio Lessons", sampleEntries: "sample entries", noAudio: "No audio file", audioReady: "Audio file ready", audioWarning: "These are sample entries. Add MP3 files to assets/audio and map each path in audioFiles near the top of app.js.",
    sampleLabel: "Abusekina learning library · sample", lessonOutline: "lesson outline", sampleHeading: "Sample lesson outline", sampleIntro: "This preview is a placeholder for your course material. Use it to plan a lesson, then replace it with instructor-approved content and references.", studyNotes: "Study notes", sampleNotes: "Add your own notes, examples, and references here when you provide the lesson material.", pdfTip: "Add your PDF under assets/pdfs and map it to this title in app.js to display and download the real material.",
    pdfMaterial: "PDF MATERIAL", reading: "Reading", downloadPdf: "Download PDF", printSample: "Print sample", closeReader: "Close reader", audioPlayer: "Audio player", previousLesson: "Previous lesson", nextLesson: "Next lesson",     play: "Play", pause: "Pause", addFavorite: "Add to favorites", removeFavorite: "Remove from favorites", playbackSpeed: "Playback speed", audioProgress: "Audio progress", downloadAudio: "Download audio", chooseAudio: "Choose an audio lesson first.",
    addedFavorite: "Added to favorites", removedFavorite: "Removed from favorites", addAudio: "Add an audio file for", audioFolder: "in assets/audio.", unableInstall: "Unable to start installation. Try your browser menu.", installed: "Abusekina was installed.", installCancelled: "Installation cancelled.", audioPlayError: "Unable to play this audio file."
  },
  ar: {
    metaDescription: "مكتبة تعليمية للدراسات الإسلامية.", brandTagline: "تعلّم · تدبّر · ارتقِ", teacherName: "الأستاذ أبو سكينة", teacherSubtitle: "مكتبتك التعليمية", footerKnowledge: "العلم نور.", footerLine: "أبو سكينة · تعلّم حسب وتيرتك", languageSwitch: "አማርኛ", switchToArabic: "تغيير لغة التطبيق إلى العربية", switchToEnglish: "تغيير لغة التطبيق إلى الإنجليزية", switchToAmharic: "تغيير لغة التطبيق إلى الأمهرية", install: "تثبيت",
    search: "بحث", searchLabel: "ابحث في المواد والكتب والدروس", navLabel: "التنقّل الرئيسي", home: "الرئيسية", subjects: "المواد", saved: "المحفوظات", openMaterials: "افتح مواد", chooseLesson: "اختر درسًا", breadcrumb: "مسار التنقّل", read: "قراءة", readyToPlay: "جاهز للتشغيل",
    welcome: "مساحة التعلّم الخاصة بك", welcomeTitle: "السلام عليكم", welcomeText: "خطوات صغيرة في طلب العلم، حسب وتيرتك.", continueLearning: "تابع التعلّم", pickUp: "واصل من حيث توقفت", startLearning: "اختر مادة لبدء رحلتك التعليمية.",
    exploreSubjects: "استكشف المواد", continueWith: "اختر مادة للمتابعة", browseAll: "استعرض جميع المواد", browseSubjects: "استعرض المواد", curriculum: "المواد التعليمية", choosePath: "اختر مسارًا دراسيًا للبدء.", allSubjects: "جميع المواد", noSubjects: "لا توجد مواد تطابق بحثك. جرّب كلمة أخرى.",
    yourLibrary: "مكتبتك", savedTitle: "الدروس المحفوظة", savedDescription: "دروسك المفضلة في مكان واحد.", favorites: "المفضلة", savedCountOne: "درس محفوظ", savedCountMany: "دروس محفوظة", emptySaved: "اضغط على ♡ بجانب أي درس لحفظه هنا.",
    continueListening: "تابع الاستماع", emptyListening: "سيظهر تقدمك في الاستماع هنا.", studyWith: "الدراسة مع الأستاذ أبو سكينة", pdfMaterials: "مواد PDF", readStudy: "اقرأ وادرس حسب وتيرتك", studyResources: "مصادر التعلّم", telegramHint: "افتح المصدر على تيليغرام لعرض ملف PDF أو الاستماع إلى الصوت.", openResource: "افتح على تيليغرام", missingLink: "لم يُرفق رابط",
    sampleOutline: "مخطط تجريبي", sampleWarning: "هذه مخططات تجريبية وليست مواد دراسية كاملة. أضف ملفات PDF إلى assets/pdfs واربطها في app.js.", audioLessons: "دروس صوتية", sampleEntries: "دروس تجريبية", noAudio: "لا يوجد ملف صوتي", audioReady: "الملف الصوتي جاهز", audioWarning: "هذه دروس تجريبية. أضف ملفات MP3 إلى assets/audio واربط مساراتها في audioFiles أعلى app.js.",
    sampleLabel: "مكتبة أبو سكينة التعليمية · نموذج", lessonOutline: "مخطط الدرس", sampleHeading: "مخطط درس تجريبي", sampleIntro: "هذا النموذج مكان مخصص لمادتك التعليمية. استخدمه للتخطيط، ثم استبدله بمحتوى ومراجع يعتمدها المعلّم.", studyNotes: "ملاحظات الدراسة", sampleNotes: "أضف ملاحظاتك وأمثلتك ومراجعك هنا عند توفير المادة التعليمية.", pdfTip: "أضف ملف PDF إلى assets/pdfs واربطه بهذا العنوان في app.js لعرض المادة وتنزيلها.",
    pdfMaterial: "مادة PDF", reading: "قراءة", downloadPdf: "تنزيل PDF", printSample: "طباعة النموذج", closeReader: "إغلاق القارئ", audioPlayer: "مشغل الصوت", previousLesson: "الدرس السابق", nextLesson: "الدرس التالي",     play: "تشغيل", pause: "إيقاف مؤقت", addFavorite: "أضف إلى المفضلة", removeFavorite: "إزالة من المفضلة", playbackSpeed: "سرعة التشغيل", audioProgress: "تقدم الصوت", downloadAudio: "تنزيل الصوت", chooseAudio: "اختر درسًا صوتيًا أولًا.",
    addedFavorite: "أُضيف إلى المفضلة", removedFavorite: "أُزيل من المفضلة", addAudio: "أضف ملفًا صوتيًا للدرس", audioFolder: "في assets/audio.", unableInstall: "تعذّر بدء التثبيت. جرّب قائمة المتصفح.", installed: "تم تثبيت تطبيق أبو سكينة.", installCancelled: "تم إلغاء التثبيت.", audioPlayError: "تعذّر تشغيل هذا الملف الصوتي."
  }
};

const AUDIO_CDN_BASE = "https://media.githubusercontent.com/media/eklas33/abusekina-ilm/main/";
const getAudioUrl = (path) =>
  `${AUDIO_CDN_BASE}${path.split("/").map(encodeURIComponent).join("/")}`;
const audioFileEntries = (categoryId, firstTrackNumber, directory, filenames) =>
  Object.fromEntries(filenames.map((filename, index) => [
    `${categoryId}-${firstTrackNumber + index}`,
    `assets/audio/${directory}/${filename}`
  ]));
const atbiyaFilenameSuffixes = {
  "03 A": "03 1",
  "03 B": "03 2",
  "17": "17 (2)",
  "18": "18_2",
  "24": "24 (2)",
  "25 A": "25a - Copy",
  "25 B": "25b - Copy",
  "28": "28 - Copy",
  "35 A": "35A",
  "35 B": "35B",
  "39 A": "39A",
  "39 B": "39B"
};
const atbiyaAudioFilenames = atbiyaLabels.map((label) =>
  `አቲብያን_ፊ_አዳቢ_ሀመለቲል_ቁርአን_${atbiyaFilenameSuffixes[label] || label}.m4a`
);

const audioFiles = {
  ...Object.fromEntries(Array.from({ length: 24 }, (_, index) => {
    const number = index + 1;
    return [`tafsir-${number}`, `assets/audio/1.tefsir/tefsir-${String(number).padStart(2, "0")}.m4a`];
  })),
  ...Object.fromEntries(Array.from({ length: 22 }, (_, index) => {
    const number = index + 1;
    return [`tajweed-${number}`, `assets/audio/5.1.teysir fiahkami tejweed/ተይሲር አህካመ ተጅዊድ ${String(number).padStart(2, "0")}.m4a`];
  })),
  ...audioFileEntries("tazkiya", 1, "6.1 tejidul iman", [
    "ተጅዲዱል ኢማን 01(A).m4a",
    "ተጅዲዱል ኢማን 01(B).m4a",
    ...Array.from({ length: 9 }, (_, index) => `ተጅዲዱል ኢማን ${String(index + 2).padStart(2, "0")}.m4a`)
  ]),
  ...audioFileEntries("tazkiya", 12, "6.2 taiyetul bir", [
    "ታኢየቱል አልቤሪ ①.m4a",
    "ታኢየቱል አልቤሪ ②.m4a",
    "ታኢየቱል አልቤሪ ③.m4a",
    "ታኢየቱል አልቤሪ ④.m4a",
    "ታኢየቱል አልቤሪ ⑤.m4a",
    "ታኢየቱል አልቤሪ 06.m4a",
    "ታኢየቱል ኢልቤሪ 07 (2).m4a",
    "ታኢየቱል ኢልቤሪ 08.m4a"
  ]),
  ...audioFileEntries("tazkiya", 20, "6.3 qesidetu leysel qerib", [
    "ለይሰል غሪቡ 01 (1).m4a",
    "ለይሰል غሪቡ 02.m4a"
  ]),
  "tazkiya-22": "assets/audio/6.4 menzumetu asbabi inshirah/record (33).ogg",
  ...audioFileEntries("mustalah", 1, "8.1 sherh beyquniya ibniuseymin", [
    "ሸርህ በይቁኒያ ①.m4a",
    "ሸርህ በይቁኒያ ②.m4a",
    "ሸርህ በይቁኒያ ③.m4a",
    "ሸርህ በይቁኒያ ④.m4a",
    "ሸርህ በይቁኒያ ⑤.m4a",
    "ሸርህ በይቁኒያ ⑥ (2).m4a",
    "ሸርህ በይቁኒያ ⑦ (2).m4a",
    "ሸርህ በይቁኒያ ⑧ (2).mp3",
    "ሸርህ በይቁኒያ ⑨ (2).m4a",
    "ሸርህ አልበይቁኒያ 10.m4a",
    "ሸርህ አልበይቁኒያ 11 (2).m4a",
    "ሸርህ አልበይቁኒያ 12 (2).m4a",
    "ሸርህ አልበይቁኒያ 13.m4a",
    "ሸርህ አልበይቁኒያ 14A.m4a",
    "ሸርህ አልበይቁኒያ 14B.m4a",
    "ሸርህ አልበይቁኒያህ 15.m4a",
    "ሸርህ አልበይቁኒያህ 16.m4a",
    "ሸርህ አልበይቁኒያህ 17.m4a"
  ]),
  ...Object.fromEntries(Array.from({ length: atbiyaLabels.length }, (_, index) => {
    const number = index + 1;
    return [`women-${number + 36}`, `assets/audio/sharh-umdatul-maria/sharh-umdatul-maria-${String(number).padStart(2, "0")}.ogg`];
  })),
  ...Object.fromEntries(Array.from({ length: 7 }, (_, index) => {
    const number = index + 84;
    return [`women-${number}`, `assets/audio/tenbihat-ala-ahkami-tektessu-bil-mueminat/tenbihat-ala-ahkami-tektessu-bil-mueminat-${String(index + 1).padStart(2, "0")}.m4a`];
  })),
  ...audioFileEntries("adab", 66, "7.7 adabul-ahlul-quran", [
    ...Array.from({ length: 8 }, (_, index) => `adabul-ahlul-quran-${String(index + 1).padStart(2, "0")}.ogg`),
    "adabul-ahlul-quran-09.ogg",
    "adabul-ahlul-quran-09a.ogg",
    "adabul-ahlul-quran-09b.ogg",
    "adabul-ahlul-quran-10.ogg"
  ]),
  "adab-65": "assets/audio/7.5 adabul ashrah/አዳቡል አሸራህ(አስሩ አዳቦች).m4a",
  "adab-64": "assets/audio/7.4 albaqiyatu salihat/አልባቂያቱ ሷሊሀት የረመዷን ደርስ.m4a",
  "adab-58": "assets/audio/7.3 nurul adebiwesifelqelbi litalibelilm/ኑሩል አደብ…1.m4a",
  "adab-59": "assets/audio/7.3 nurul adebiwesifelqelbi litalibelilm/ኑሩል አደብ… 2.m4a",
  ...audioFileEntries("adab", 60, "7.3 nurul adebiwesifelqelbi litalibelilm", [
    "ኑሩል አደብ ⑤.m4a",
    "ኑሩል አደብ ⑥.m4a",
    "ኑሩል አደብ ⑦.m4a",
    "ኑሩል አደብ ⑧.m4a"
  ]),
  ...audioFileEntries("adab", 45, "7.2 menhaju yewmin litalibel ilm", [
    "መንሀጁ_የውሚን_ሊጣሊበል_ኢልም_ክፍል_01.m4a",
    "መንሀጁል የውሚ ሊጧሊበል ኢልም 02.m4a",
    "መንሀጁል የውሚ ሊጧሊበል ኢልም 03.m4a",
    "መንሀጁል የውሚ ሊጧሊበል ኢልም 04.m4a",
    ...Array.from({ length: 9 }, (_, index) => `መንሀጁ የውሚዮን ሊጣሊበል ኢልም ${String(index + 6).padStart(2, "0")}.m4a`)
  ]),
  ...audioFileEntries("adab", 1, "7.1 atbiya fi hamiletil quran", atbiyaAudioFilenames),
  ...audioFileEntries("adab", 78, "7.8 adabulduruswelmedresa", [
    "1.ogg", "2.ogg", "3.ogg", "4a.ogg", "4b.ogg", "5.ogg", "6.ogg", "7.ogg",
    "8.ogg", "9.ogg", "10.ogg", "11.ogg", "12.m4a", "13.ogg", "14.ogg", "15.ogg",
    "16.ogg", "17.ogg", "18.ogg", "19.ogg", "20.ogg", "21.ogg", "22a.ogg", "22b.ogg"
  ]),
  ...Object.fromEntries(Array.from({ length: 11 }, (_, index) => {
    const number = index + 1;
    return [`fiqh-${number}`, `assets/audio/3.1 amuyeser fiahkami siyam/አልሙየሰር ፊ አህካሚ ሲያሚ ወአዳቢሂ ${String(number).padStart(2, "0")}.m4a`];
  })),
  ...Object.fromEntries(Array.from({ length: 9 }, (_, index) => {
    const number = index + 1;
    return [`fiqh-${number + 11}`, `assets/audio/3.2 muzekiratu fiahkami siyam/ሙዘኪረቱን ፊ አህካሚ ሲያም ${String(number).padStart(2, "0")}.m4a`];
  })),
  "aqeedah-11": "assets/audio/2.2.qewaidu arba/qawaid-arba-01.m4a",
  "aqeedah-12": "assets/audio/2.2.qewaidu arba/qawaid-arba-02.m4a",
  "aqeedah-13": "assets/audio/2.2.qewaidu arba/qawaid-arba-03.m4a",
  "aqeedah-14": "assets/audio/2.2.qewaidu arba/qawaid-arba-04.m4a",
  "aqeedah-15": "assets/audio/2.2.qewaidu arba/qawaid-arba-05.m4a",
  "aqeedah-16": "assets/audio/2.3.newaqidul islam/nawaqidul-islam-01.m4a",
  "aqeedah-17": "assets/audio/2.3.newaqidul islam/nawaqidul-islam-02.m4a",
  "aqeedah-18": "assets/audio/2.3.newaqidul islam/nawaqidul-islam-03.m4a",
  "aqeedah-19": "assets/audio/2.4.lamiyetu ibnu teymiya/lamiyetu-ibnu-teymiyah-01.m4a",
  "aqeedah-20": "assets/audio/2.4.lamiyetu ibnu teymiya/lamiyetu-ibnu-teymiyah-02.m4a",
  "aqeedah-21": "assets/audio/2.4.lamiyetu ibnu teymiya/lamiyetu-ibnu-teymiyah-03.m4a",
  "aqeedah-22": "assets/audio/2.5.haiyetu ibnu dawd/ሀኢየቱ ኢብኑ አቢዳውድ 01.m4a",
  "aqeedah-23": "assets/audio/2.5.haiyetu ibnu dawd/ሀኢየቱ ኢብን አቢዳውድ 02.m4a",
  "aqeedah-24": "assets/audio/2.5.haiyetu ibnu dawd/ሀኢየቱ ኢብን አቢ ዳውድ 03.m4a",
  "aqeedah-25": "assets/audio/2.6.yetewhid kewaidoch/አሳሳቢዎቹ_የተውሂድ_ቀዋኢዶች_01የረመዷን_ደርስ.m4a",
  "aqeedah-26": "assets/audio/2.6.yetewhid kewaidoch/አሳሳቢዎቹ_የተውሂድ_ቀዋኢዶች_02የረመዷን_ደርስ.m4a",
  "aqeedah-27": "assets/audio/2.7.mewlid yetemelekete/1.ogg",
  "aqeedah-28": "assets/audio/2.7.mewlid yetemelekete/2.ogg",
  "aqeedah-29": "assets/audio/2.7.mewlid yetemelekete/3.ogg",
  "aqeedah-30": "assets/audio/2.7.mewlid yetemelekete/4.ogg",
  "aqeedah-31": "assets/audio/2.7.mewlid yetemelekete/5.ogg",
  "aqeedah-32": "assets/audio/2.7.mewlid yetemelekete/6.ogg",
  "aqeedah-33": "assets/audio/2.7.mewlid yetemelekete/7.ogg",
  "aqeedah-1": "assets/audio/2.1.usulu selasa/ኡሱሉ ሰላሳ 01.m4a",
  "aqeedah-2": "assets/audio/2.1.usulu selasa/ኡሱሉ ሰላሳ 02.m4a",
  "aqeedah-3": "assets/audio/2.1.usulu selasa/ኡሱሉ ሰላሳ 03.m4a",
  "aqeedah-4": "assets/audio/2.1.usulu selasa/ኡሱሉ ሰላሳ 04.m4a",
  "aqeedah-5": "assets/audio/2.1.usulu selasa/ኡሱሉ ሰላሳ 05.m4a",
  "aqeedah-6": "assets/audio/2.1.usulu selasa/ኡሱሉ ሰላሳ 06.m4a",
  "aqeedah-7": "assets/audio/2.1.usulu selasa/ኡሱሉ ሰላሳ 07-١.m4a",
  "aqeedah-8": "assets/audio/2.1.usulu selasa/ኡሱሉ ሰላሳ 07.m4a",
  "aqeedah-9": "assets/audio/2.1.usulu selasa/ኡሱሉ ሰላሳ 08 a.m4a",
  "aqeedah-10": "assets/audio/2.1.usulu selasa/ኡሱሉ ሰላሳ 08 b.m4a",
  ...audioFileEntries("nahw", 1, "11 nehw", [
    ...Array.from({ length: 16 }, (_, index) => `${index + 1}.ogg`),
    "17.ogg",
    "17b.ogg",
    ...Array.from({ length: 6 }, (_, index) => `${index + 18}.ogg`)
  ]),
  ...audioFileEntries("lectures", 1, "12.1 sobir", ["Sebr.m4a"]),
  ...audioFileEntries("lectures", 2, "12.2 tewba and rejeb", ["ተውበት እና ረጀብ.m4a"]),
  ...audioFileEntries("lectures", 3, "12.3 hisd", ["ሂስድ.m4a"]),
  ...audioFileEntries("lectures", 4, "12.4 arefa", ["arefa.ogg"]),
  ...audioFileEntries("lectures", 5, "12.5 tadagiw dai", ["ታዳጊው ዳዒ.m4a"]),
  ...audioFileEntries("ramadan", 1, "10.yeremedan materialoch 26", [
    "1-26 ፋኢዳ.m4a",
    "2-26 ፋኢዳ.m4a",
    "3-26 ፋኢዳ.m4a",
    "4-26 ፋኢዳ.m4a",
    "5-26 ፋኢዳ.m4a",
    "6-26 ፋኢዳ.m4a",
    "7-26 ፋኢዳ.m4a",
    "8-26 ፋኢዳ.m4a",
    "9-26 ፋኢዳ.m4a",
    "10-26 ፋኢዳ (1).m4a",
    "11-26 ፋኢዳ.m4a",
    "12-26 ፋኢዳ.m4a",
    "13-26 ፋኢዳ.m4a",
    "14-26 ፋኢዳ.m4a",
    "15-26 ፋኢዳ.m4a",
    "16-26 ፋኢዳ.m4a",
    "17-26 ፋኢዳ (3).m4a",
    "18-26 ፋኢዳ.m4a",
    "19 እና 20-26 ፋኢዳ (1).m4a",
    "21-26 ፋኢዳ1.m4a",
    "22-26 ፋኢዳ.m4a",
    "23-26 ፋኢዳ.m4a",
    "24-26 ፋኢዳ.m4a",
    "25-26 ፋኢዳ.m4a",
    "26-26 ፋኢዳ.m4a"
  ]),
  ...Object.fromEntries([
    ["women-1", "assets/audio/9.1 mewizetu nisae/መውኢዘቱ ኒሳዕ 01.m4a"],
    ["women-2", "assets/audio/9.1 mewizetu nisae/መውኢዘቱ ኒሳእ 2.m4a"],
    ["women-3", "assets/audio/9.1 mewizetu nisae/መዉኢዘቱ ኒሳእ 03.m4a"],
    ["women-4", "assets/audio/9.1 mewizetu nisae/መውኢዘቱ ኒሳእ 04.m4a"],
    ["women-5", "assets/audio/9.1 mewizetu nisae/መውኢዘቱ ኒሳእ 05.m4a"],
    ["women-6", "assets/audio/9.1 mewizetu nisae/መውኢዘቱ ኒሳእ 06.m4a"],
    ["women-7", "assets/audio/9.1 mewizetu nisae/መውኢዘቱ ኒሳእ 08.m4a"],
    ["women-8", "assets/audio/9.1 mewizetu nisae/መውኢዘቱ ኒሳእ 09.m4a"],
    ["women-9", "assets/audio/9.1 mewizetu nisae/መውኢዘቱ ኒሳእ 10.m4a"]
  ]),
  ...audioFileEntries("women", 10, "9.2 fiqhul merati fi remedan", Array.from({ length: 7 }, (_, index) => `ፊቅሁል መርአቲ ፊ ረመዷን ${String(index + 1).padStart(2, "0")}.m4a`)),
  ...audioFileEntries("women", 17, "9.3 teklala mkr lesetoch", [
    "1.የረመዷን_የሴቶች_ደርስ_የሰለፊይ_ሴት_መለያዎች.m4a",
    "2.የረመዷን_የሴቶች_ደርስ_10_ምክር_ለሙስሊም_ሴቶች.m4a",
    "3.የረመዷን_የሴቶች_ደርስ_በሂጃብ_ላይ_ያዘዘሽ_ማነው.m4a",
    "4.የረመዷን የሴቶች ደርስ - መልካሟ ሴት.m4a"
  ]),
  ...audioFileEntries("women", 21, "9.4 risaletul hijab", [
    ...Array.from({ length: 11 }, (_, index) => `ሪሳለቱል ሂጃብ ${String(index + 1).padStart(2, "0")}.m4a`),
    "ሪሳለቱል ሂጃብ 12A.m4a",
    "ሪሳለቱል ሂጃብ 12B.m4a",
    "ሪሳለቱል ሂጃብ 13.m4a",
    "ሪሳለቱል ሂጃብ 14.m4a"
  ]),
  ...audioFileEntries("women", 36, "9.5 sherh umdetul meria", [
    ...Array.from({ length: 23 }, (_, index) => `${index + 1}.ogg`),
    "23 (2).ogg",
    ...Array.from({ length: 24 }, (_, index) => `${index + 24}.ogg`)
  ]),
  ...audioFileEntries("women", 36 + umdatulMariaLabels.length, "9.6 tenbihat ala ahkam teksu bilmuiminat", tenbihatAudioFilenames),
  ...audioFileEntries("hadith", 1, "3.1 meto hadis", [
    ...Array.from({ length: 10 }, (_, index) => `መቶ ሀዲስ ${String(index + 1).padStart(2, "0")}.m4a`),
    "መቶ ሀዲስ 11.m4a"
  ]),
  ...audioFileEntries("hadith", 12, "3.2.arbain hadis", [
    ...Array.from({ length: 12 }, (_, index) => `አርበኢን ${String(index + 1).padStart(2, "0")}.m4a`),
    "አርበኢን 13.m4a",
    "አርበዒን 13 (2).m4a",
    "አርበኢን 14.m4a",
    "አርበኢን 14 (2).m4a"
  ])
};
// Add PDF paths here using the same category-number keys, e.g. "aqeedah-1": "assets/pdfs/introduction-to-aqeedah.pdf".
const pdfFiles = {
  "tafsir-1": "assets/pdfs/04-materia-tefsir.pdf",
  "tajweed-1": "assets/pdfs/teysir-ahkame-tajweed.pdf",
  "tazkiya-4": "assets/pdfs/manzumat-asbabi-inshirahi-sadr.pdf",
  "tazkiya-3": "assets/pdfs/qasidatu-leysal-gharib.pdf",
  "tazkiya-2": "assets/pdfs/taiyetul-albir.pdf",
  "tazkiya-1": "assets/pdfs/tejdidul-iman.pdf",
  "women-5": "assets/pdfs/sharh-umdatul-maria.pdf",
  "women-6": "assets/pdfs/tenbihat pdf.pdf",
  "mustalah-1": "assets/pdfs/sherh-beyquniya.pdf",
  "adab-7": "assets/pdfs/adabul-mufred.pdf",
  "adab-5": "assets/pdfs/adabul-ashara-text.pdf",
  "adab-6": "assets/pdfs/adabul-ashara-explanation.pdf",
  "adab-4": "assets/pdfs/baqiyatu-saliha.pdf",
  "adab-3": "assets/pdfs/nurul-adebi-wasifaul-qalbi-litalibel-ilm.pdf",
  "adab-2": "assets/pdfs/menhaju-yewmiyon-litalibel-ilm.pdf",
  "adab-1": "assets/pdfs/atbiya-fi-adabi-hamiletul-quran.pdf",
  "hadith-1": "assets/pdfs/meto-hadith.pdf",
  "hadith-2": "assets/pdfs/arbaun-nawawi.pdf",
  "fiqh-5": "assets/pdfs/muzekiratu-fi-ahkami-siyam.pdf",
  "fiqh-4": "assets/pdfs/almuyeser-fi-ahkami-siyam.pdf",
  "aqeedah-8": "assets/pdfs/mawlid-discussion.pdf",
  "aqeedah-7": "assets/pdfs/tawheed-principles.pdf",
  "aqeedah-6": "assets/pdfs/haiyetu-abu-dawud.pdf",
  "aqeedah-3": "assets/pdfs/nawaqidul-islam.pdf",
  "aqeedah-2": "assets/pdfs/qawaid-arba.pdf",
  "aqeedah-1": "assets/pdfs/usulu-selasa.pdf",
  "nahw-1": "assets/pdfs/05 مادة النحو.pdf",
  "ramadan-1": "assets/pdfs/ramadan-benefits.pdf",
  "women-1": "assets/pdfs/women-lessons.pdf",
  "women-2": "assets/pdfs/women-topics.pdf",
  "women-3": "assets/pdfs/jamiu-nasiha-women.pdf",
  "women-4": "assets/pdfs/risaletul-hijab.pdf"
};
const pdfTitleOverrides = {
  "women-6": {
    en: "Tenbihat ala Ahkam Tekhtessu bil Mu'minat",
    am: "ተንብሀት ዓላ አህካም ተኽሱ ቢል ሙእሚናት",
    ar: "تنبيهات على أحكام تخص المؤمنات"
  }
};
const icons = { play: "▶", pause: "Ⅱ" };
const appView = document.querySelector("#appView");
const audio = document.querySelector("#audioElement");
const audioPreloader = new Audio();
audioPreloader.preload = "metadata";
const audioDock = document.querySelector("#audioDock");
const dialog = document.querySelector("#pdfDialog");
const toast = document.querySelector("#toast");
const installButton = document.querySelector("#installApp");
const languageToggle = document.querySelector("#languageToggle");
let activeCategory = null;
let activeResource = null;
let activeTrack = null;
let audioPreloadSrc = "";
let activeNav = "home";
let toastTimer;
let searchQuery = "";
let deferredInstallPrompt = null;
let activePdf = null;
let language = "am";
let favorites = loadJSON("abusekina-favorites", []);
let lastTrack = loadJSON("abusekina-last-track", null);

function loadJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
const savedLanguage = loadJSON("abusekina-language", "am");
language = ["am", "en", "ar"].includes(savedLanguage) ? savedLanguage : "am";
function t(key) { return messages[language][key] || key; }
function localizeCategory(category) {
  if (language === "ar") return { ...category, ...arabicCategories[category.id] };
  if (language === "am") return { ...category, ...amharicCategories[category.id] };
  return category;
}
function localizeResourceTitle(resource) {
  if (language === "ar" && resource.titleAr) return resource.titleAr;
  if (language === "am" && resource.titleAm) return resource.titleAm;
  return resource.title;
}
function getPdfTitle(categoryId, index, category) {
  return pdfTitleOverrides[`${categoryId}-${index + 1}`]?.[language] || category.pdfs[index];
}
function getResourceTrackIds(resource) {
  return [
    ...(resource.trackId ? [resource.trackId] : []),
    ...(resource.trackIds || []),
    ...(resource.trackGroups || []).flatMap((group) => group.trackIds)
  ];
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2500);
}
function getCategory(id) { return categories.find((category) => category.id === id); }
function getTrackList(categoryId) {
  const category = getCategory(categoryId);
  if (!category) return [];
  const localized = localizeCategory(category);
  return category.lessons.map((title, index) => {
    const id = `${category.id}-${index + 1}`;
    const src = audioFiles[id] || "";
    return { id, categoryId: category.id, category: localized.name, title: localized.lessons[index], index, duration: src ? t("audioReady") : t("noAudio"), src };
  });
}
function enableLessonRowPlayback() {
  appView.querySelectorAll(".lesson-row").forEach((row) => {
    const playButton = row.querySelector(".play-inline");
    if (!playButton) return;
    row.dataset.playTrack = playButton.dataset.playTrack;
    row.setAttribute("role", "button");
    row.setAttribute("tabindex", "0");
    row.setAttribute("aria-label", playButton.getAttribute("aria-label"));
  });
}
function preloadTrack(track) {
  if (!track?.src) return;
  const src = getAudioUrl(track.src);
  if (src === audioPreloadSrc || src === audio.currentSrc) return;
  audioPreloadSrc = src;
  audioPreloader.src = src;
  audioPreloader.load();
}
function findTrackById(trackId) {
  return categories.flatMap((category) => getTrackList(category.id)).find((track) => track.id === trackId);
}
function categoryCard(category) {
  const localized = localizeCategory(category);
  return `<button class="category-card" type="button" data-category="${category.id}" aria-label="${escapeHTML(t("openMaterials"))} ${escapeHTML(localized.name)}"><span class="category-icon" aria-hidden="true">${category.icon}</span><span class="category-copy"><h3>${escapeHTML(localized.name)}</h3><p>${escapeHTML(localized.description)}</p></span><span class="category-arrow" aria-hidden="true">›</span></button>`;
}
function setActiveNav(tab) {
  document.querySelectorAll(".nav-tab").forEach((button) => {
    button.querySelector("small").textContent = t(button.dataset.nav);
    if (button.dataset.nav === tab) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}
function applyLanguage() {
  const isArabic = language === "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.title = language === "am" ? "አቡ ሰኪና — የትምህርት ቤተ መጻሕፍት" : isArabic ? "أبو سكينة — مكتبة التعلّم" : "Abusekina — Learn with Ustaz Abusekina";
  if (activeTrack) activeTrack = getTrackList(activeTrack.categoryId).find((track) => track.id === activeTrack.id) || activeTrack;
  document.querySelector('meta[name="description"]').content = t("metaDescription");
  languageToggle.textContent = t("languageSwitch");
  const switchKey = language === "am" ? "switchToEnglish" : language === "en" ? "switchToArabic" : "switchToAmharic";
  languageToggle.setAttribute("aria-label", t(switchKey));
  languageToggle.title = t(switchKey);
  document.querySelector(".brand").setAttribute("aria-label", t("home"));
  document.querySelector(".brand-copy small").textContent = t("brandTagline");
  document.querySelector(".teacher-badge strong").textContent = t("teacherName");
  document.querySelector(".teacher-badge small").textContent = t("teacherSubtitle");
  const search = document.querySelector("#globalSearch");
  search.placeholder = t("search");
  search.setAttribute("aria-label", t("searchLabel"));
  document.querySelector("#bottomNav").setAttribute("aria-label", t("navLabel"));
  document.querySelector(".site-footer span:first-child").textContent = t("footerKnowledge");
  document.querySelector(".site-footer span:last-child").textContent = t("footerLine");
  document.querySelector("#installApp strong").textContent = t("install");
  document.querySelector("#installApp").setAttribute("aria-label", t("install"));
  document.querySelector("#audioDock").setAttribute("aria-label", t("audioPlayer"));
  document.querySelector("#dockTitle").textContent = activeTrack?.title || t("chooseLesson");
  document.querySelector("#dockCategory").textContent = activeTrack ? `${activeTrack.category} · ${t("teacherName")}` : t("teacherName");
  document.querySelector("#prevTrack").setAttribute("aria-label", t("previousLesson"));
  document.querySelector("#nextTrack").setAttribute("aria-label", t("nextLesson"));
  document.querySelector("#togglePlay").setAttribute("aria-label", audio.paused ? t("play") : t("pause"));
  document.querySelector("#dockFavorite").setAttribute("title", activeTrack && favorites.includes(activeTrack.id) ? t("removeFavorite") : t("addFavorite"));
  document.querySelector("#downloadTrack").setAttribute("aria-label", t("downloadAudio"));
  document.querySelector("#playbackSpeed").setAttribute("aria-label", t("playbackSpeed"));
  document.querySelector("#seekBar").setAttribute("aria-label", t("audioProgress"));
  document.querySelector(".reader-toolbar .eyebrow").textContent = t("pdfMaterial");
  document.querySelector("#readerTitle").textContent = t("reading");
  document.querySelector("#pdfDownload").textContent = t("downloadPdf");
  document.querySelector("#printPdf").textContent = t("printSample");
  document.querySelector("#closeReader").setAttribute("aria-label", t("closeReader"));
  setActiveNav(activeNav);
  if (activeTrack) updateFavoriteButton();
}
function getLastTrack() {
  if (!lastTrack) return null;
  return categories.flatMap((category) => getTrackList(category.id)).find((track) => track.id === lastTrack.id) || null;
}
function renderHome(scrollToTop = true) {
  activeCategory = null;
  activeResource = null;
  activeNav = "home";
  setActiveNav(activeNav);
  const listening = getLastTrack();
  appView.innerHTML = `
    <section class="hero"><div class="hero-copy"><span class="eyebrow">${escapeHTML(t("welcome"))}</span><h1>${escapeHTML(t("welcomeTitle"))}</h1><p>${escapeHTML(t("welcomeText"))}</p></div><span class="hero-star" aria-hidden="true">✦</span></section>
    <section class="panel home-progress"><div class="section-heading"><div><h2>${escapeHTML(t("continueLearning"))}</h2><p>${escapeHTML(t("pickUp"))}</p></div></div>${listening ? `<div class="recent-row"><span class="row-icon">♫</span><span class="row-copy"><strong>${escapeHTML(listening.title)}</strong><small>${escapeHTML(listening.category)} · ${escapeHTML(lastTrack.progress || t("readyToPlay"))}</small></span><button class="row-action" type="button" data-play-track="${listening.id}">${escapeHTML(t("play"))}</button></div>` : `<div class="empty-state">${escapeHTML(t("startLearning"))}</div>`}</section>
    <section aria-labelledby="featuredTitle"><div class="section-heading"><div><h2 id="featuredTitle">${escapeHTML(t("exploreSubjects"))}</h2><p>${escapeHTML(t("continueWith"))}</p></div></div><div class="category-grid">${categories.slice(0, 3).map(categoryCard).join("")}</div><button class="browse-button" type="button" data-show-subjects>${escapeHTML(t("browseAll"))} <span aria-hidden="true">›</span></button></section>`;
  if (scrollToTop) window.scrollTo({ top: 0, behavior: "auto" });
}
function renderSubjects(scrollToTop = true) {
  activeCategory = null;
  activeResource = null;
  activeNav = "subjects";
  setActiveNav(activeNav);
  const term = searchQuery.trim().toLowerCase();
  const shown = categories.filter((category) => {
    const localized = localizeCategory(category);
    return !term || `${localized.name} ${localized.description} ${localized.pdfs.join(" ")} ${localized.lessons.join(" ")}`.toLowerCase().includes(term);
  });
  const count = language === "ar" ? `${shown.length} من ${categories.length}` : language === "am" ? `ከ ${categories.length} ውስጥ ${shown.length}` : `${shown.length} of ${categories.length}`;
  appView.innerHTML = `<section class="page-intro"><span class="eyebrow">${escapeHTML(t("curriculum"))}</span><h1>${escapeHTML(t("subjects"))}</h1><p>${escapeHTML(t("choosePath"))}</p></section><section aria-labelledby="subjectsTitle"><div class="section-heading"><div><h2 id="subjectsTitle">${escapeHTML(t("allSubjects"))}</h2><p>${escapeHTML(count)}</p></div></div><div class="category-grid">${shown.length ? shown.map(categoryCard).join("") : `<div class="empty-state">${escapeHTML(t("noSubjects"))}</div>`}</div></section>`;
  if (scrollToTop) window.scrollTo({ top: 0, behavior: "auto" });
}
function renderSaved(scrollToTop = true) {
  activeCategory = null;
  activeResource = null;
  activeNav = "saved";
  setActiveNav(activeNav);
  const savedTracks = categories.flatMap((category) => getTrackList(category.id)).filter((track) => favorites.includes(track.id));
  const listening = getLastTrack();
  const savedCount = language === "ar" ? `${savedTracks.length} ${savedTracks.length === 1 ? t("savedCountOne") : t("savedCountMany")}` : `${savedTracks.length} ${savedTracks.length === 1 ? t("savedCountOne") : t("savedCountMany")}`;
  appView.innerHTML = `<section class="page-intro"><span class="eyebrow">${escapeHTML(t("yourLibrary"))}</span><h1>${escapeHTML(t("savedTitle"))}</h1><p>${escapeHTML(t("savedDescription"))}</p></section><section class="panel"><div class="section-heading"><div><h2>${escapeHTML(t("favorites"))}</h2><p>${escapeHTML(savedCount)}</p></div></div>${savedTracks.length ? savedTracks.map((track) => `<div class="recent-row"><span class="row-icon">♡</span><span class="row-copy"><strong>${escapeHTML(track.title)}</strong><small>${escapeHTML(track.category)}</small></span><button class="row-action" type="button" data-play-track="${track.id}">${escapeHTML(t("play"))}</button></div>`).join("") : `<div class="empty-state">${escapeHTML(t("emptySaved"))}</div>`}</section><section class="panel saved-progress"><div class="section-heading"><div><h2>${escapeHTML(t("continueListening"))}</h2><p>${escapeHTML(t("pickUp"))}</p></div></div>${listening ? `<div class="recent-row"><span class="row-icon">♫</span><span class="row-copy"><strong>${escapeHTML(listening.title)}</strong><small>${escapeHTML(listening.category)} · ${escapeHTML(lastTrack.progress || t("readyToPlay"))}</small></span><button class="row-action" type="button" data-play-track="${listening.id}">${escapeHTML(t("play"))}</button></div>` : `<div class="empty-state">${escapeHTML(t("emptyListening"))}</div>`}</section><button class="browse-button" type="button" data-show-subjects>${escapeHTML(t("browseSubjects"))} <span aria-hidden="true">›</span></button>`;
  if (scrollToTop) window.scrollTo({ top: 0, behavior: "auto" });
}
function renderLocalResource(categoryId, resourceIndex, scrollToTop = true) {
  const sourceCategory = getCategory(categoryId);
  const resource = telegramResources[categoryId]?.[resourceIndex];
  if (!sourceCategory || !resource?.localMaterials) {
    activeResource = null;
    return renderCategory(categoryId);
  }
  const category = localizeCategory(sourceCategory);
  const allTracks = getTrackList(categoryId);
  const resourceTrackIds = getResourceTrackIds(resource);
  const tracks = resourceTrackIds.length
    ? allTracks.filter((track) => resourceTrackIds.includes(track.id))
    : allTracks;
  const resourceTitle = localizeResourceTitle(resource);
  activeCategory = categoryId;
  activeNav = "subjects";
  setActiveNav(activeNav);
  const pdfIndices = resource.pdfIndices || category.pdfs.map((_, index) => index);
  const pdfRows = pdfIndices.map((index) => {
    const title = getPdfTitle(categoryId, index, category);
    if (!title || !pdfFiles[`${categoryId}-${index + 1}`]) return "";
    return `<div class="pdf-row"><span class="row-icon pdf">PDF</span><span class="row-copy"><strong>${escapeHTML(title)}</strong><small>${escapeHTML(t("pdfMaterial"))}</small></span><button class="row-action" type="button" data-read-pdf="${categoryId}" data-pdf-index="${index}">${escapeHTML(t("read"))}</button></div>`;
  }).filter(Boolean).join("");
  const pdfPanel = pdfRows
    ? `<section class="resource-panel"><h2>${escapeHTML(t("pdfMaterials"))}</h2><p class="panel-subtitle">${escapeHTML(t("readStudy"))}</p><div class="pdf-list">${pdfRows}</div></section>`
    : "";
  const imagePanel = resource.image
    ? `<section class="resource-panel"><h2>${escapeHTML(resourceTitle)}</h2><a class="resource-image-link" href="${escapeHTML(resource.image)}" target="_blank" rel="noopener noreferrer"><img class="resource-image" src="${escapeHTML(resource.image)}" alt="${escapeHTML(resourceTitle)}"></a></section>`
    : "";
  const audioGroups = resource.trackGroups
    ? resource.trackGroups.map((group) => ({
      title: localizeResourceTitle(group),
      tracks: tracks.filter((track) => group.trackIds.includes(track.id))
    }))
    : [{ title: "", tracks }];
  const audioGroupRows = audioGroups.map((group) => `<section class="lesson-group">${group.title ? `<h3>${escapeHTML(group.title)}</h3>` : ""}<div class="lesson-list">${group.tracks.map((track, index) => `<div class="lesson-row"><span class="lesson-number">${String(index + 1).padStart(2, "0")}</span><span class="row-copy"><strong>${escapeHTML(track.title)}</strong><small>${language === "ar" ? "الدرس" : language === "am" ? "ትምህርት" : "Lesson"} ${String(index + 1).padStart(2, "0")} · ${escapeHTML(track.duration)}</small></span><button class="favorite-inline ${favorites.includes(track.id) ? "active" : ""}" type="button" data-favorite="${track.id}" aria-label="${escapeHTML(favorites.includes(track.id) ? t("removeFavorite") : t("addFavorite"))}">${favorites.includes(track.id) ? "♥" : "♡"}</button><button class="play-inline" type="button" data-play-track="${track.id}" aria-label="${escapeHTML(t("play"))} ${escapeHTML(track.title)}">▶</button></div>`).join("")}</div></section>`).join("");
  appView.innerHTML = `<nav class="breadcrumb" aria-label="${escapeHTML(t("breadcrumb"))}"><button type="button" data-back-resources="${categoryId}">${escapeHTML(category.name)}</button></nav>
    <section class="category-hero"><span class="category-icon" aria-hidden="true">${category.icon}</span><div><span class="eyebrow">${escapeHTML(t("studyWith"))}</span><h1>${escapeHTML(resourceTitle)}</h1><p>${escapeHTML(category.description)}</p></div></section>
    <div class="resource-grid">${pdfPanel}${imagePanel}
      <section class="resource-panel"><h2>${escapeHTML(t("audioLessons"))}</h2><p class="panel-subtitle">${escapeHTML(category.name)} · ${tracks.length}</p>${audioGroupRows}</section></div>`;
  enableLessonRowPlayback();
  preloadTrack(tracks[0]);
  if (scrollToTop) window.scrollTo({ top: 0, behavior: "auto" });
}
function renderCategory(categoryId, scrollToTop = true) {
  if (activeResource?.categoryId === categoryId) return renderLocalResource(categoryId, activeResource.index, scrollToTop);
  if (activeResource) activeResource = null;
  const sourceCategory = getCategory(categoryId);
  if (!sourceCategory) return renderHome();
  const category = localizeCategory(sourceCategory);
  activeCategory = categoryId;
  activeNav = "subjects";
  setActiveNav(activeNav);
  const resources = telegramResources[categoryId];
  if (resources) {
    const tracks = getTrackList(categoryId);
    const linkedTrackIds = new Set(resources.flatMap(getResourceTrackIds));
    const linkedPdfIndices = new Set(resources.flatMap((resource) => resource.pdfIndices || []));
    const audioTracks = tracks.filter((track) => !linkedTrackIds.has(track.id));
    const availablePdfRows = category.pdfs.map((title, index) => {
      if (linkedPdfIndices.has(index) || !pdfFiles[`${categoryId}-${index + 1}`]) return "";
      return `<div class="pdf-row"><span class="row-icon pdf">PDF</span><span class="row-copy"><strong>${escapeHTML(title)}</strong><small>${escapeHTML(t("pdfMaterial"))}</small></span><button class="row-action" type="button" data-read-pdf="${categoryId}" data-pdf-index="${index}">${escapeHTML(t("read"))}</button></div>`;
    }).filter(Boolean).join("");
    const showCategoryMedia = categoryId !== "women" && categoryId !== "ramadan";
    const pdfPanel = showCategoryMedia && availablePdfRows
      ? `<section class="resource-panel"><h2>${escapeHTML(t("pdfMaterials"))}</h2><p class="panel-subtitle">${escapeHTML(t("readStudy"))}</p><div class="pdf-list">${availablePdfRows}</div></section>`
      : "";
    const audioPanel = showCategoryMedia && audioTracks.length
      ? `<section class="resource-panel"><h2>${escapeHTML(t("audioLessons"))}</h2><p class="panel-subtitle">${escapeHTML(category.name)} · ${audioTracks.length}</p><div class="lesson-list">${audioTracks.map((track) => `<div class="lesson-row"><span class="lesson-number">${String(track.index + 1).padStart(2, "0")}</span><span class="row-copy"><strong>${escapeHTML(track.title)}</strong><small>${escapeHTML(track.duration)}</small></span><button class="favorite-inline ${favorites.includes(track.id) ? "active" : ""}" type="button" data-favorite="${track.id}" aria-label="${escapeHTML(favorites.includes(track.id) ? t("removeFavorite") : t("addFavorite"))}">${favorites.includes(track.id) ? "♥" : "♡"}</button><button class="play-inline" type="button" data-play-track="${track.id}" aria-label="${escapeHTML(t("play"))} ${escapeHTML(track.title)}">▶</button></div>`).join("")}</div></section>`
      : "";
    const resourceRows = resources.map((resource, index) => {
      const resourceTitle = localizeResourceTitle(resource);
      const action = resource.trackId
        ? `<button class="row-action" type="button" data-play-track="${escapeHTML(resource.trackId)}">${escapeHTML(t("play"))}</button>`
        : resource.url
          ? `<a class="row-action" href="${escapeHTML(resource.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(t("openResource"))} ${escapeHTML(resourceTitle)}">${escapeHTML(t("openResource"))}</a>`
          : "";
      if (resource.localMaterials) {
        return `<button class="pdf-row telegram-resource-button" type="button" data-open-resource="${categoryId}" data-resource-index="${index}" aria-label="${escapeHTML(t("openMaterials"))} ${escapeHTML(resourceTitle)}"><span class="row-icon pdf" aria-hidden="true">${escapeHTML(resource.icon || "TG")}</span><span class="row-copy"><strong>${escapeHTML(resourceTitle)}</strong><small>${index + 1} / ${resources.length}</small></span><span class="telegram-resource-arrow" aria-hidden="true">›</span></button>`;
      }
      return `<div class="pdf-row"><span class="row-icon pdf" aria-hidden="true">TG</span><span class="row-copy"><strong>${escapeHTML(resourceTitle)}</strong><small>${index + 1} / ${resources.length}</small></span>${action}</div>`;
    }).join("");
    appView.innerHTML = `<nav class="breadcrumb" aria-label="${escapeHTML(t("breadcrumb"))}"><button type="button" data-home>${escapeHTML(t("home"))}</button><span aria-hidden="true">›</span><span>${escapeHTML(category.name)}</span></nav>
      <section class="category-hero"><span class="category-icon" aria-hidden="true">${category.icon}</span><div><span class="eyebrow">${escapeHTML(t("studyWith"))}</span><h1>${escapeHTML(category.name)}</h1><p>${escapeHTML(category.description)}</p></div></section>
      <div class="resource-grid">${pdfPanel}${audioPanel}<section class="resource-panel ${pdfPanel || audioPanel ? "" : "resource-panel--full"}"><h2>${escapeHTML(t("studyResources"))}</h2><div class="pdf-list">${resourceRows}</div></section></div>`;
    enableLessonRowPlayback();
    preloadTrack(tracks[0]);
    if (scrollToTop) window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }
  const tracks = getTrackList(categoryId);
  const hasSamplePdfs = category.pdfs.some((_, index) => !pdfFiles[`${categoryId}-${index + 1}`]);
  const hasMissingAudio = tracks.some((track) => !track.src);
  appView.innerHTML = `<nav class="breadcrumb" aria-label="${escapeHTML(t("breadcrumb"))}"><button type="button" data-home>${escapeHTML(t("home"))}</button><span aria-hidden="true">›</span><span>${escapeHTML(category.name)}</span></nav>
    <section class="category-hero"><span class="category-icon" aria-hidden="true">${category.icon}</span><div><span class="eyebrow">${escapeHTML(t("studyWith"))}</span><h1>${escapeHTML(category.name)}</h1><p>${escapeHTML(category.description)}</p></div></section>
    <div class="resource-grid"><section class="resource-panel"><h2>${escapeHTML(t("pdfMaterials"))}</h2><p class="panel-subtitle">${escapeHTML(t("readStudy"))}</p><div class="pdf-list">${category.pdfs.map((title, index) => {
      const isAvailable = Boolean(pdfFiles[`${categoryId}-${index + 1}`]);
      const count = language === "ar" ? `من ${category.pdfs.length}` : language === "am" ? `ከ ${category.pdfs.length}` : `of ${category.pdfs.length}`;
      const detail = isAvailable ? t("pdfMaterial") : `${t("sampleOutline")} · ${index + 1} ${count}`;
      return `<div class="pdf-row"><span class="row-icon pdf">PDF</span><span class="row-copy"><strong>${escapeHTML(title)}</strong><small>${escapeHTML(detail)}</small></span><button class="row-action" type="button" data-read-pdf="${category.id}" data-pdf-index="${index}">${escapeHTML(t("read"))}</button></div>`;
    }).join("")}</div>${hasSamplePdfs ? `<p class="resource-note">${escapeHTML(t("sampleWarning"))}</p>` : ""}</section>
    <section class="resource-panel"><h2>${escapeHTML(t("audioLessons"))}</h2><p class="panel-subtitle">${escapeHTML(category.name)} · ${tracks.length}</p><div class="lesson-list">${tracks.map((track) => `<div class="lesson-row"><span class="lesson-number">${String(track.index + 1).padStart(2, "0")}</span><span class="row-copy"><strong>${escapeHTML(track.title)}</strong><small>${language === "ar" ? "الدرس" : language === "am" ? "ትምህርት" : "Lesson"} ${String(track.index + 1).padStart(2, "0")} · ${escapeHTML(track.duration)}</small></span><button class="favorite-inline ${favorites.includes(track.id) ? "active" : ""}" type="button" data-favorite="${track.id}" aria-label="${escapeHTML(favorites.includes(track.id) ? t("removeFavorite") : t("addFavorite"))}">${favorites.includes(track.id) ? "♥" : "♡"}</button><button class="play-inline" type="button" data-play-track="${track.id}" aria-label="${escapeHTML(t("play"))} ${escapeHTML(track.title)}">▶</button></div>`).join("")}</div>${hasMissingAudio ? `<p class="resource-note">${escapeHTML(t("audioWarning"))}</p>` : ""}</section></div>`;
  enableLessonRowPlayback();
  preloadTrack(tracks[0]);
  if (scrollToTop) window.scrollTo({ top: 0, behavior: "auto" });
}
function navigateTo(tab) {
  if (tab === "home") return renderHome();
  if (tab === "subjects") return renderSubjects();
  renderSaved();
}
function renderPdf(categoryId, index) {
  const sourceCategory = getCategory(categoryId);
  const category = sourceCategory ? localizeCategory(sourceCategory) : null;
  const title = category ? getPdfTitle(categoryId, index, category) : null;
  if (!category || !title) return;
  activePdf = { categoryId, index };
  document.querySelector("#readerTitle").textContent = title;
  const pdfPath = pdfFiles[`${categoryId}-${index + 1}`];
  const download = document.querySelector("#pdfDownload");
  const printButton = document.querySelector("#printPdf");
  download.hidden = !pdfPath;
  if (pdfPath) {
    download.href = pdfPath;
    download.download = pdfPath.split("/").pop();
    printButton.hidden = true;
    document.querySelector("#pdfContent").innerHTML = `<iframe class="pdf-frame" src="${escapeHTML(pdfPath)}#toolbar=1&navpanes=0" title="${escapeHTML(title)} PDF reader"></iframe>`;
  } else {
    download.removeAttribute("href");
    download.removeAttribute("download");
    printButton.hidden = false;
    document.querySelector("#pdfContent").innerHTML = `<article class="pdf-page"><div class="page-kicker">${escapeHTML(t("sampleLabel"))}</div><h3>${escapeHTML(title)}</h3><p class="page-subtitle">${escapeHTML(category.name)} · ${escapeHTML(t("lessonOutline"))}</p><hr><h4>${escapeHTML(t("sampleHeading"))}</h4><p>${escapeHTML(t("sampleIntro"))}</p><ul>${category.outline.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul><h4>${escapeHTML(t("studyNotes"))}</h4><p>${escapeHTML(t("sampleNotes"))}</p><div class="page-number">${language === "ar" ? "نموذج · ١" : language === "am" ? "ናሙና · 1" : "Sample preview · 1"}</div></article><p class="reader-tip">${escapeHTML(t("pdfTip"))}</p>`;
  }
  dialog.showModal();
}
function updateFavoriteButton() {
  if (!activeTrack) return;
  const button = document.querySelector("#dockFavorite");
  const saved = favorites.includes(activeTrack.id);
  button.classList.toggle("active", saved);
  button.textContent = saved ? "♥" : "♡";
  button.setAttribute("aria-label", saved ? t("removeFavorite") : t("addFavorite"));
  button.setAttribute("title", saved ? t("removeFavorite") : t("addFavorite"));
}
function toggleFavorite(trackId) {
  const saved = favorites.includes(trackId);
  favorites = saved ? favorites.filter((id) => id !== trackId) : [...favorites, trackId];
  localStorage.setItem("abusekina-favorites", JSON.stringify(favorites));
  if (activeTrack?.id === trackId) updateFavoriteButton();
  if (activeCategory) renderCategory(activeCategory, false);
  else if (activeNav === "saved") renderSaved(false);
  else if (activeNav === "subjects") renderSubjects(false);
  else renderHome(false);
  showToast(saved ? t("removedFavorite") : t("addedFavorite"));
}
function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}
function setPlayButtonState(isPlaying) {
  const button = document.querySelector("#togglePlay");
  button.textContent = isPlaying ? icons.pause : icons.play;
  button.setAttribute("aria-label", isPlaying ? t("pause") : t("play"));
}
function applyPlaybackSpeed() {
  const speed = Number(document.querySelector("#playbackSpeed").value);
  audio.playbackRate = Number.isFinite(speed) && speed > 0 ? speed : 1;
}
function getPlaylistForTrack(track) {
  const allTracks = getTrackList(track.categoryId);
  if (activeResource?.categoryId === track.categoryId) {
    const resource = telegramResources[track.categoryId]?.[activeResource.index];
    const resourceTrackIds = resource ? getResourceTrackIds(resource) : [];
    if (resourceTrackIds.includes(track.id)) {
      const scopedTracks = allTracks.filter((item) => resourceTrackIds.includes(item.id));
      if (scopedTracks.length) return scopedTracks;
    }
  }
  return allTracks;
}
function startTrack(track, autoplay = true) {
  if (!track) return;
  activeTrack = track;
  audioDock.hidden = false;
  document.querySelector("#dockTitle").textContent = track.title;
  document.querySelector("#dockCategory").textContent = `${track.category} · ${t("teacherName")}`;
  const download = document.querySelector("#downloadTrack");
  setPlayButtonState(false);
  if (track.src) {
    const encodedSrc = getAudioUrl(track.src);
    audio.src = encodedSrc;
    applyPlaybackSpeed();
    download.href = encodedSrc;
    download.download = track.src.split("/").pop();
    if (autoplay) {
      audio.play().catch((error) => {
        if (error?.name === "AbortError") return;
        setPlayButtonState(false);
        showToast(t("audioPlayError"));
      });
    }
  } else {
    audio.removeAttribute("src");
    audio.load();
    download.href = "#";
    download.removeAttribute("download");
    showToast(`${t("addAudio")} “${track.title}” ${t("audioFolder")}`);
  }
  document.querySelector("#totalTime").textContent = track.duration;
  document.querySelector("#seekBar").value = 0;
  document.querySelector("#currentTime").textContent = "0:00";
  updateFavoriteButton();
  lastTrack = { id: track.id, categoryId: track.categoryId, progress: t("readyToPlay") };
  localStorage.setItem("abusekina-last-track", JSON.stringify(lastTrack));
  if (activeCategory) renderCategory(activeCategory, false);
  else if (activeNav === "saved") renderSaved(false);
}
function moveTrack(step) {
  if (!activeTrack) return;
  const tracks = getPlaylistForTrack(activeTrack);
  if (!tracks.length) return;
  const index = tracks.findIndex((track) => track.id === activeTrack.id);
  const next = tracks[(index + step + tracks.length) % tracks.length];
  startTrack(next);
}

languageToggle.addEventListener("click", () => {
  const reading = dialog.open ? activePdf : null;
  if (dialog.open) dialog.close();
  language = language === "am" ? "en" : language === "en" ? "ar" : "am";
  localStorage.setItem("abusekina-language", JSON.stringify(language));
  applyLanguage();
  if (activeCategory) renderCategory(activeCategory);
  else if (activeNav === "subjects") renderSubjects(false);
  else if (activeNav === "saved") renderSaved(false);
  else renderHome(false);
  if (reading) renderPdf(reading.categoryId, reading.index);
});

function prepareTrackFromEvent(event) {
  const playButton = event.target.closest("[data-play-track]");
  if (playButton) preloadTrack(findTrackById(playButton.dataset.playTrack));
}
appView.addEventListener("pointerover", prepareTrackFromEvent);
appView.addEventListener("focusin", prepareTrackFromEvent);
appView.addEventListener("click", (event) => {
  if (event.target.closest("[data-show-subjects]")) return renderSubjects();
  const resourceButton = event.target.closest("[data-open-resource]");
  if (resourceButton) {
    activeResource = { categoryId: resourceButton.dataset.openResource, index: Number(resourceButton.dataset.resourceIndex) };
    return renderCategory(activeResource.categoryId);
  }
  const backButton = event.target.closest("[data-back-resources]");
  if (backButton) {
    activeResource = null;
    return renderCategory(backButton.dataset.backResources);
  }
  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) return renderCategory(categoryButton.dataset.category);
  if (event.target.closest("[data-home]")) {
    activeNav = "home";
    setActiveNav(activeNav);
    return renderHome();
  }
  const readButton = event.target.closest("[data-read-pdf]");
  if (readButton) return renderPdf(readButton.dataset.readPdf, Number(readButton.dataset.pdfIndex));
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) return toggleFavorite(favoriteButton.dataset.favorite);
  const playButton = event.target.closest("[data-play-track]");
  if (playButton) {
    const track = findTrackById(playButton.dataset.playTrack);
    if (track) startTrack(track);
  }
});
document.querySelector("#bottomNav").addEventListener("click", (event) => {
  const button = event.target.closest("[data-nav]");
  if (button) navigateTo(button.dataset.nav);
});
document.querySelector("#globalSearch").addEventListener("input", (event) => {
  searchQuery = event.target.value;
  if (!activeCategory) {
    renderSubjects(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) { event.preventDefault(); document.querySelector("#globalSearch").focus(); }
  if (event.key === "Escape" && dialog.open) dialog.close();
});
appView.addEventListener("keydown", (event) => {
  const row = event.target.closest(".lesson-row[data-play-track]");
  if (!row || !["Enter", " "].includes(event.key)) return;
  event.preventDefault();
  const track = findTrackById(row.dataset.playTrack);
  if (track) startTrack(track);
});
document.querySelector("#closeReader").addEventListener("click", () => dialog.close());
document.querySelector("#printPdf").addEventListener("click", () => window.print());
document.querySelector("#togglePlay").addEventListener("click", () => {
  if (!activeTrack) return showToast(t("chooseAudio"));
  if (!activeTrack.src) return showToast(`${t("addAudio")} “${activeTrack.title}” ${t("audioFolder")}`);
  if (audio.paused) {
    applyPlaybackSpeed();
    audio.play().catch((error) => {
      if (error?.name === "AbortError") return;
      setPlayButtonState(false);
      showToast(t("audioPlayError"));
    });
  } else {
    audio.pause();
  }
});
document.querySelector("#prevTrack").addEventListener("click", () => moveTrack(-1));
document.querySelector("#nextTrack").addEventListener("click", () => moveTrack(1));
document.querySelector("#dockFavorite").addEventListener("click", () => { if (activeTrack) toggleFavorite(activeTrack.id); });
document.querySelector("#playbackSpeed").addEventListener("change", applyPlaybackSpeed);
document.querySelector("#seekBar").addEventListener("input", (event) => { if (Number.isFinite(audio.duration)) audio.currentTime = audio.duration * Number(event.target.value) / 100; });
audio.addEventListener("timeupdate", () => {
  if (!Number.isFinite(audio.duration)) return;
  document.querySelector("#currentTime").textContent = formatTime(audio.currentTime);
  document.querySelector("#totalTime").textContent = formatTime(audio.duration);
  document.querySelector("#seekBar").value = String(audio.currentTime / audio.duration * 100);
  if (activeTrack) {
    lastTrack = { id: activeTrack.id, categoryId: activeTrack.categoryId, progress: `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}` };
    localStorage.setItem("abusekina-last-track", JSON.stringify(lastTrack));
  }
});
audio.addEventListener("loadedmetadata", () => {
  applyPlaybackSpeed();
  document.querySelector("#totalTime").textContent = formatTime(audio.duration);
});
audio.addEventListener("play", () => {
  applyPlaybackSpeed();
  setPlayButtonState(true);
});
audio.addEventListener("pause", () => setPlayButtonState(false));
audio.addEventListener("error", () => {
  if (!audio.getAttribute("src")) return;
  setPlayButtonState(false);
  showToast(t("audioPlayError"));
});
audio.addEventListener("ended", () => moveTrack(1));

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  const installPrompt = deferredInstallPrompt;
  deferredInstallPrompt = null;
  installButton.hidden = true;
  try {
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
      showToast(choice.outcome === "accepted" ? t("installed") : t("installCancelled"));
  } catch (error) {
    console.error("Unable to install the app:", error);
      showToast(t("unableInstall"));
  }
});
window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
  deferredInstallPrompt = null;
  showToast(t("installed"));
});
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Unable to register the offline app:", error);
    });
  });
}

applyLanguage();
renderHome();
