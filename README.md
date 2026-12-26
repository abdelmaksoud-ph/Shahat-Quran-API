# Shahat Quran API

REST API for the complete Quran recitation of **Sheikh Al-Shahat Muhammad Anwar**
(الشحات محمد أنور) — رواية حفص عن عاصم، المصحف المرتل.

Zero dependencies: plain Node.js (>= 18) HTTP server. No `npm install` needed.

## Audio sources

Every surah has the same recordings from three sources, fastest first:

1. **Primary:** Way2Quran CDN (`media.way2quran.com`, Cloudflare)
2. **Fallback 1:** Archive.org item direct server
3. **Fallback 2:** Archive.org canonical download URL (survives server moves)

## Run locally

```bash
node scripts/generate-data.js   # regenerate data/surahs.json from data/seed.json
npm start                       # or: node server.js
# Shahat Quran API listening on http://localhost:3000
```

Port can be set with the `PORT` environment variable.

## Endpoints

| Endpoint | Description |
|---|---|
| `GET /` | API info + endpoint list |
| `GET /health` | `{ "ok": true, "time": "..." }` |
| `GET /api/v1/reciter` | Reciter metadata |
| `GET /api/v1/surahs` | All 114 surahs with audio URLs |
| `GET /api/v1/surahs/:id` | One surah (`:id` = 1–114) |
| `GET /api/v1/surahs/:id/audio` | `302` redirect to the fastest audio file (`?source=archive` or `?source=canonical` for fallbacks) |

All responses are JSON with `Access-Control-Allow-Origin: *` (CORS enabled) and cache headers.

### Example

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

### Errors

```json
{ "error": "Surah not found: 115 (valid range 1-114)" }
```

## Deploy on GitHub Pages (live, free)

A static mirror of this API is deployed with GitHub Pages from the `docs/` folder:

**Base URL:** https://abdelmaksoud-ph.github.io/Shahat-Quran-API/

| URL | Mirrors |
|---|---|
| `/api/v1/index.json` | `GET /api/v1` |
| `/api/v1/reciter.json` | `GET /api/v1/reciter` |
| `/api/v1/surahs.json` | `GET /api/v1/surahs` |
| `/api/v1/surahs/<id>.json` | `GET /api/v1/surahs/:id` |
| `/api/v1/surahs/<id>-audio.html` | `GET /api/v1/surahs/:id/audio` (redirect page) |

Regenerate + redeploy: run `npm run generate && npm run static`, then commit & push — Pages rebuilds automatically.

## Deploy the Node server (optional)

Any Node host works — no build step, no dependencies:

- **Render:** New Web Service → connect this repo → Runtime: Node →
  Build Command: *(leave empty)* → Start Command: `node server.js`
- **Railway / Fly.io / VPS:** same start command, set `PORT` if required by the platform.

## Project structure

```
server.js                  # HTTP server (built-ins only)
data/
  seed.json                # surah id/name/ayahs/type (source of truth)
  surahs.json              # generated: seed + audio URLs (served by the API)
scripts/
  generate-data.js         # seed.json -> surahs.json
```

## Credits

Recitations are streamed from [Way2Quran](https://way2quran.com/ar/reciters/al-shahat-muhammad-anwar)
and the Internet Archive item `way2sona_20151219_2128`. Recording rights belong to their owners.
