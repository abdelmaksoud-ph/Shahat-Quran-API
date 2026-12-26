# Shahat Quran API

API صغير على الويب فيه سور القرآن الكريم كاملة بصوت الشيخ الشحات محمد أنور
(رواية حفص عن عاصم). الهدف منه أن أي تطبيق أو موقع يقدر يجيب أسماء السور
ورابط صوت كل سورة من مكان واحد، من غير ما ينسخ البيانات عنده.

هذا المشروع صدقة جارية — الاستخدام مجاني للجميع، بدون مفاتيح API،
وبدون الحاجة لذكر المصدر.

## النسخة المنشورة (GitHub Pages)

https://abdelmaksoud-ph.github.io/Shahat-Quran-API/

```text
/api/v1/index.json              معلومات عن الـAPI
/api/v1/reciter.json            معلومات القارئ
/api/v1/surahs.json             كل السور الـ114 مع روابط الصوت
/api/v1/surahs/<id>.json        سورة واحدة (id من 1 إلى 114)
/api/v1/surahs/<id>-audio.html  صفحة تنقل لملف الصوت
```

## تشغيل الـAPI على جهازك

المشروع لا يحتاج أي مكتبات خارجية. يكفي Node.js نسخة 18 أو أحدث:

```bash
node server.js
# Shahat Quran API listening on http://localhost:3000
```

يمكن تغيير المنفذ بمتغير `PORT`.

## الـEndpoints

| المسار | ماذا يرجع؟ |
|---|---|
| `GET /` | معلومات عن الـAPI |
| `GET /health` | `{ "ok": true, "time": "..." }` |
| `GET /api/v1/reciter` | معلومات الشيخ |
| `GET /api/v1/surahs` | كل السور مع روابط الصوت |
| `GET /api/v1/surahs/:id` | سورة واحدة |
| `GET /api/v1/surahs/:id/audio` | إعادة توجيه لملف الصوت الأسرع |

كل الردود JSON، وفيها `Access-Control-Allow-Origin: *` عشان أي موقع
يقدر يستخدمها من المتصفح مباشرة.

المثال:

```bash
curl http://localhost:3000/api/v1/surahs/1
```

```json
{
  "surah": {
    "id": 1,
    "name": "الفاتحة",
    "ayahs": 7,
    "type": "مكية",
    "audio": {
      "primary": "https://media.way2quran.com/al-shahat-muhammad-anwar/hafs-an-asim/001.mp3",
      "fallbacks": [
        "https://ia800605.us.archive.org/14/items/way2sona_20151219_2128/001.mp3",
        "https://archive.org/download/way2sona_20151219_2128/001.mp3"
      ]
    }
  }
}
```

لو طلبت سورة مش موجودة، الرد هيكون خطأ واضح:

```json
{ "error": "Surah not found: 115 (valid range 1-114)" }
```

## روابط الصوت

نفس التسجيلات موجودة من ثلاثة مصادر، بنفس الترتيب ده في كل سورة:

1. سيرفر Way2Quran (الأسرع)
2. سيرفر مكتبة Internet Archive المباشر
3. رابط Internet Archive الرسمي

## النشر

النسخة الثابتة (Static) منشورة على GitHub Pages من مجلد `docs/`.
لتحديثها بعد أي تعديل في البيانات:

```bash
npm run generate
npm run static
git add -A && git commit -m "update data" && git push
```

والنسخة اللي شغالة بـ Node (`server.js`) تنفع تتنشر على أي خدمة استضافة
تدعم Node؛ أمر التشغيل هو `node server.js` ووقت البناء فاضي.

## بنية المشروع

```text
server.js                  كود الـAPI (Node.js فقط، بدون مكتبات)
data/
  seed.json                أسماء السور وعدد الآيات ونوعها
  surahs.json              البيانات النهائية مع روابط الصوت
scripts/
  generate-data.js         يبني surahs.json من seed.json
  generate-static.js       يبني نسخة GitHub Pages في docs/
```

حقوق التسجيلات لأصحابها. الصوت مستضاف عند Way2Quran وInternet Archive.
