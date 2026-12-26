/**
 * Generates data/surahs.json from data/seed.json (id, name, ayahs, type)
 * by attaching audio URLs from the source templates below.
 *
 * Sources (same recordings, fastest first):
 *  1. Way2Quran CDN (Cloudflare) — primary
 *  2. Archive.org item direct server
 *  3. Archive.org canonical download URL (survives server moves)
 */
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', 'data');
const pad = (id) => String(id).padStart(3, '0');

const SOURCES = {
  primary: (id) => `https://media.way2quran.com/al-shahat-muhammad-anwar/hafs-an-asim/${pad(id)}.mp3`,
  fallbacks: [
    (id) => `https://ia800605.us.archive.org/14/items/way2sona_20151219_2128/${pad(id)}.mp3`,
    (id) => `https://archive.org/download/way2sona_20151219_2128/${pad(id)}.mp3`,
  ],
};

const RECITER = {
  nameAr: 'الشحات محمد أنور',
  nameEn: 'Al-Shahat Muhammad Anwar',
  rewaya: 'حفص عن عاصم',
  country: 'مصر',
  totalSurahs: 114,
};

function main() {
  const seed = JSON.parse(fs.readFileSync(path.join(DIR, 'seed.json'), 'utf8'));
  const surahs = seed.map((s) => ({
    id: s.id,
    name: s.name,
    ayahs: s.ayahs,
    type: s.type,
    audio: {
      primary: SOURCES.primary(s.id),
      fallbacks: SOURCES.fallbacks.map((f) => f(s.id)),
    },
  }));
  const out = {
    reciter: RECITER,
    audioSources: {
      primary: 'https://media.way2quran.com/al-shahat-muhammad-anwar/hafs-an-asim/{nnn}.mp3',
      fallbacks: [
        'https://ia800605.us.archive.org/14/items/way2sona_20151219_2128/{nnn}.mp3',
        'https://archive.org/download/way2sona_20151219_2128/{nnn}.mp3',
      ],
    },
    surahs,
  };
  fs.writeFileSync(path.join(DIR, 'surahs.json'), JSON.stringify(out, null, 2) + '\n');
  console.log(`wrote data/surahs.json — ${surahs.length} surahs`);
}

main();
