# LyricsFeast Charts API

Free JSON feeds of trending songs and Apple Music charts. Every song links to its lyrics and to line-by-line translations in 8 languages.

- **No key, no sign-up.** Plain static JSON over HTTPS.
- **CORS enabled**, so you can fetch the feeds straight from a browser.
- **Updated every hour.**
- **Links only.** Titles, artists, original language and page links, never lyrics text.

Docs: https://lyricsfeast.com/charts-api.html · OpenAPI spec: https://lyricsfeast.github.io/charts-api/openapi.yaml

## Feeds

Base URL: `https://lyricsfeast.github.io/charts-api/v1/`

| Feed | What it is |
|---|---|
| [`index.json`](https://lyricsfeast.github.io/charts-api/v1/index.json) | Every feed, with its song count |
| [`trending.json`](https://lyricsfeast.github.io/charts-api/v1/trending.json) | The 30 most read songs on LyricsFeast in the last 7 days |
| `top-month/{lang}.json` | The 50 most read songs of the last 30 days on one language site: [en](https://lyricsfeast.github.io/charts-api/v1/top-month/en.json), [es](https://lyricsfeast.github.io/charts-api/v1/top-month/es.json), [de](https://lyricsfeast.github.io/charts-api/v1/top-month/de.json), [fr](https://lyricsfeast.github.io/charts-api/v1/top-month/fr.json), [it](https://lyricsfeast.github.io/charts-api/v1/top-month/it.json), [pt](https://lyricsfeast.github.io/charts-api/v1/top-month/pt.json), [ru](https://lyricsfeast.github.io/charts-api/v1/top-month/ru.json), [jp](https://lyricsfeast.github.io/charts-api/v1/top-month/jp.json) |
| `apple-music/{country}.json` | Apple Music's 100 most played songs today: [us](https://lyricsfeast.github.io/charts-api/v1/apple-music/us.json), [de](https://lyricsfeast.github.io/charts-api/v1/apple-music/de.json), [it](https://lyricsfeast.github.io/charts-api/v1/apple-music/it.json), [fr](https://lyricsfeast.github.io/charts-api/v1/apple-music/fr.json), [es](https://lyricsfeast.github.io/charts-api/v1/apple-music/es.json), [mx](https://lyricsfeast.github.io/charts-api/v1/apple-music/mx.json), [br](https://lyricsfeast.github.io/charts-api/v1/apple-music/br.json) |

## A song

```json
{
  "rank": 1,
  "title": "Choosin' Texas",
  "artist": "Ella Langley",
  "original_language": "en",
  "lyrics_url": "https://lyricsfeast.com/song-choosin-texas-lyrics-ella-langley.html",
  "pages": {
    "en": "https://lyricsfeast.com/song-choosin-texas-lyrics-ella-langley.html",
    "es": "https://es.lyricsfeast.com/letra-choosin-texas-de-ella-langley-en-espanol.html",
    "de": "https://de.lyricsfeast.com/uebersetzung-choosin-texas-von-ella-langley-songtext-deutsch.html",
    "fr": "https://fr.lyricsfeast.com/paroles-choosin-texas-de-ella-langley-traduction-francais.html"
  },
  "explicit": false,
  "apple_music_url": "https://music.apple.com/us/album/choosin-texas/1844932149?i=1844932150"
}
```

| Field | Meaning |
|---|---|
| `rank` | Position in the chart |
| `title`, `artist` | As shown on LyricsFeast |
| `original_language` | The language the song is sung in (`en`, `es`, `de`, `fr`, `it`, `pt`, `ru`, `jp`, ...), or `null` if there are no lyrics yet |
| `lyrics_url` | The song's main lyrics page |
| `pages` | The song's page on each language site that has it. The site of the song's own language shows the original lyrics; the others add a line-by-line translation |
| `page_url` | (`top-month` only) The song's page on that feed's language site |
| `explicit`, `apple_music_url` | (`apple-music` only) As Apple reports them |

Each file also has `title`, `description`, `updated` (UTC), `source` and `attribution`.

## Examples

JavaScript (browser or Node 18+):

```js
const res = await fetch('https://lyricsfeast.github.io/charts-api/v1/trending.json');
const chart = await res.json();
for (const s of chart.songs) console.log(`${s.rank}. ${s.title} - ${s.artist}: ${s.lyrics_url}`);
```

Python:

```python
import requests

chart = requests.get("https://lyricsfeast.github.io/charts-api/v1/apple-music/de.json", timeout=10).json()
for s in chart["songs"][:10]:
    english = s["pages"].get("en")
    print(f'{s["rank"]}. {s["title"]} - {s["artist"]}  {english}')
```

curl + jq:

```sh
curl -s https://lyricsfeast.github.io/charts-api/v1/top-month/es.json | jq -r '.songs[] | "\(.rank). \(.title) - \(.artist)  \(.page_url)"'
```

More in [`examples/`](examples/): a Discord bot command and a small HTML widget.

## Terms

- Free for any use, commercial too. Please credit [LyricsFeast](https://lyricsfeast.com/) with a link wherever you show the data, and keep the lyrics links pointing to our pages.
- Apple Music feeds: the chart positions come from Apple Music. Credit Apple Music and link each song with `apple_music_url`, as Apple asks.
- The files change at most once an hour, so please don't fetch them more often than every few minutes. URLs under `/charts/v1/` keep this format; a new format would get a new version.

Questions or ideas for another feed: pablo@lyricsfeast.com or open an issue.
