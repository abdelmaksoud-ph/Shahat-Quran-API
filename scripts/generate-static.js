/**
 * Generates the static GitHub Pages site in docs/ from data/surahs.json.
 * Mirrors the Node API routes as static files:
 *   /api/v1/reciter.json
 *   /api/v1/surahs.json
 *   /api/v1/surahs/<id>.json
 *   /api/v1/surahs/<id>-audio.html   (meta-refresh redirect to the primary MP3)
 * Run after `npm run generate`:  node scripts/generate-static.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'surahs.json'), 'utf8'));
const { reciter, surahs } = DATA;
const OUT = path.join(ROOT, 'docs', 'api', 'v1');
const SURAH_DIR = path.join(OUT, 'surahs');

function write(rel, content) {
  const file = path.join(ROOT, 'docs', rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

write('api/v1/index.json', JSON.stringify({
  name: 'Shahat Quran API',
  version: '1.0.0',
  description: 'Quran recitations of Sheikh Al-Shahat Muhammad Anwar (Hafs an Asim) — static GitHub Pages mirror of the Node API',
  reciter,
  endpoints: {
    reciter: 'api/v1/reciter.json',
    surahs: 'api/v1/surahs.json',
    surah: 'api/v1/surahs/<id>.json',
    audioRedirect: 'api/v1/surahs/<id>-audio.html',
  },
}, null, 2) + '\n');

write('api/v1/reciter.json', JSON.stringify({ reciter }, null, 2) + '\n');
write('api/v1/surahs.json', JSON.stringify({ total: surahs.length, reciter, surahs }, null, 2) + '\n');

for (const surah of surahs) {
  write(`api/v1/surahs/${surah.id}.json`, JSON.stringify({ surah }, null, 2) + '\n');
  const mp3 = surah.audio.primary;
  write(`api/v1/surahs/${surah.id}-audio.html`,
`<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<title>سورة ${surah.name} — الشحات محمد أنور</title>
<meta http-equiv="refresh" content="0; url=${mp3}">
</head><body>
<p>جارٍ تحميل تلاوة سورة ${surah.name}…</p>
<p><a href="${mp3}">اضغط هنا إذا لم يبدأ التحميل</a></p>
</body></html>
`);
}

write('index.html',
`<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Shahat Quran API</title>
<style>body{font-family:system-ui,sans-serif;margin:40px auto;max-width:640px;padding:0 16px;line-height:1.8}code{background:#0a1d18;color:#ecd29a;padding:2px 8px;border-radius:6px;direction:ltr;display:inline-block}li{margin:6px 0}a{color:#9a7b24}</style>
</head><body>
<h1>Shahat Quran API</h1>
<p>القرآن الكريم بصوت الشيخ الشحات محمد أنور — رواية حفص عن عاصم</p>
<p>هذا الـAPI صدقة جارية — الاستخدام مجاني للجميع.</p>
<ul>
<li><a href="api/v1/index.json">api/v1/index.json</a></li>
<li><a href="api/v1/reciter.json">api/v1/reciter.json</a></li>
<li><a href="api/v1/surahs.json">api/v1/surahs.json</a> (114 surahs)</li>
<li><code>api/v1/surahs/&lt;id&gt;.json</code> — مثال: <a href="api/v1/surahs/1.json">api/v1/surahs/1.json</a></li>
<li><code>api/v1/surahs/&lt;id&gt;-audio.html</code> — إعادة توجيه للملف الصوتي</li>
</ul>
<p><a href="https://github.com/abdelmaksoud-ph/Shahat-Quran-API">GitHub repository</a></p>
</body></html>
`);

console.log(`generated docs/ — ${surahs.length} surah JSONs + ${surahs.length} audio redirects`);
