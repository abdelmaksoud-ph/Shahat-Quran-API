# Shahat Quran API

**Shahat Quran API** is a lightweight, versioned RESTful API providing structured access to the complete Holy Quran recitations of **Sheikh Al-Shahat Muhammad Anwar**, in the narration of Hafs 'an Asim (رواية حفص عن عاصم).

The API is designed to facilitate seamless integration of Quranic audio resources into websites, mobile applications, and other software solutions. It provides centralized access to Surah metadata, recitation information, and direct audio links through standardized JSON endpoints.

The project aims to make authentic Quranic recitations more accessible to developers and digital platforms through a simple, reliable, and reusable interface.

**This project is dedicated as Sadaqah Jariyah (صدقة جارية), seeking ongoing reward through facilitating access to the Holy Quran.**

---

## API Base URL

**Production:**

https://abdelmaksoud-ph.github.io/Shahat-Quran-API/

## API Reference

| Endpoint | Description |
|---|---|
| `/api/v1/index.json` | General API metadata and information |
| `/api/v1/reciter.json` | Reciter profile and related information |
| `/api/v1/surahs.json` | Complete collection of all 114 Surahs, including audio resources |
| `/api/v1/surahs/{id}.json` | Detailed information for a specific Surah (ID: 1–114) |
| `/api/v1/surahs/{id}-audio.html` | HTML redirect page for the corresponding audio recording |

## Features

- **Complete Quranic Collection:** Structured metadata for all 114 Surahs.
- **Authentic Recitation:** Audio recordings of Sheikh Al-Shahat Muhammad Anwar.
- **Hafs 'an Asim Narration:** Consistent recitation source.
- **Multiple Audio Sources:** Primary and alternative audio URLs to improve resource accessibility.
- **RESTful Architecture:** Organized, predictable, and versioned API endpoints.
- **JSON Responses:** Standardized data structures for straightforward integration.
- **Cross-Origin Resource Sharing (CORS):** Configured to allow requests from external websites and applications.
- **Lightweight Implementation:** Built with native Node.js modules without external runtime dependencies.
- **Static Deployment:** Compatible with GitHub Pages through pre-generated JSON resources.

## Local Development

### Requirements

- Node.js 18 or later.
- No external runtime dependencies.

### Installation and Execution

Clone the repository:

```bash
git clone https://github.com/abdelmaksoud-ph/Shahat-Quran-API.git
cd Shahat-Quran-API
```

Start the local server:

```bash
node server.js
```

The API will be available at:

```text
http://localhost:3000
```

The default port can be customized using the `PORT` environment variable.

## API Usage

### Retrieve a Specific Surah

**Request:**

```http
GET /api/v1/surahs/1
```

**Example using cURL:**

```bash
curl http://localhost:3000/api/v1/surahs/1
```

**Response:**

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

## Available Endpoints

The Node.js server exposes the following HTTP endpoints:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | API information and overview |
| `GET` | `/health` | Server health status |
| `GET` | `/api/v1/reciter` | Reciter information |
| `GET` | `/api/v1/surahs` | Complete Surah collection |
| `GET` | `/api/v1/surahs/:id` | Retrieve an individual Surah |
| `GET` | `/api/v1/surahs/:id/audio` | Redirect to the selected audio source |

All API responses are provided in JSON format, with CORS headers configured to support cross-origin requests.

## Deployment
### Node.js Hosting

The dynamic server implementation (`server.js`) can be deployed to any hosting environment supporting Node.js 18 or later.

Start command:

```bash
node server.js
```

No separate build process is required for the Node.js server.

## Project Structure

```text
Shahat-Quran-API/
│
├── server.js
│
├── data/
│   ├── seed.json
│   └── surahs.json
│
├── scripts/
│   ├── generate-data.js
│   └── generate-static.js
│
└── docs/
    └── api/
        └── v1/
```

| File | Responsibility |
|---|---|
| `server.js` | Node.js HTTP server and API request handling |
| `data/seed.json` | Source dataset containing Surah metadata |
| `data/surahs.json` | Generated dataset containing complete Surah information and audio links |
| `scripts/generate-data.js` | Generates the consolidated Surah dataset |
| `scripts/generate-static.js` | Generates static API resources for GitHub Pages |
| `docs/` | Static deployment directory |

## License & Attribution

This project is intended to facilitate access to Quranic recitation resources for educational, personal, and software development purposes.

Audio resources are hosted by their respective third-party providers. Their availability and usage remain subject to the providers' terms and applicable rights.

---

**Developed with the intention of making the Holy Quran more accessible.**

*صدقة جارية، نسأل الله القبول والنفع.*
