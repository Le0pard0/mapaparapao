# Our Places Map

A single-page, static web app that displays a couple's meaningful places on an interactive map. It is built with [Leaflet 1.9.4](https://leafletjs.com/) and OpenStreetMap tiles, requires no API key, and can be deployed for free on GitHub Pages.

## Project contents

- `index.html` — The app view (HTML, CSS, and JavaScript). It loads place data from `places.js` and uses Leaflet 1.9.4 from the CDN as its only external dependency.
- `places.js` — The place records (data source of truth). Edit this file to add, edit, or remove map locations.
- `assets/` — Optional folder for local photos referenced by places.
- `assets/README.md` — Notes on adding and referencing photos.

## Quick start (local preview)

Because this is a static site, you can preview it locally in either of these ways:

1. **Open the file directly:** double-click `index.html` or open it in a browser. The map should load as long as you have an internet connection (Leaflet and map tiles are loaded from the web).
2. **Use a simple local server (recommended):** serving the folder avoids browser restrictions on local files and matches how GitHub Pages behaves.

   With Python installed:

   ```bash
   cd mapaparapao
   python -m http.server 8000
   ```

   Then open `http://localhost:8000` in your browser.

   With Node.js installed:

   ```bash
   npx serve .
   ```

## Edit the places

Open `places.js` in VSCode. This file contains the `window.PLACES` array and is the only file you need to change to manage place records.

Each place is an object like this:

```js
{
  title: "Café where we met (example)",
  date: "2024-03-15",
  lat: 19.4326,
  lng: -99.1332,
  emoji: "☕",
  memory: "Replace this text with your real memory.",
  photo: ""
}
```

### Place fields

| Field | Description |
|---|---|
| `title` | Place name shown in the list and popup. |
| `date` | Date in ISO format: `YYYY-MM-DD` (example: `"2024-03-15"`). The app displays it in Spanish. Leave empty (`""`) if unknown. |
| `lat` / `lng` | Decimal coordinates (numbers, not strings). |
| `emoji` | A short emoji shown on the marker and as a photo fallback. |
| `memory` | The memory text shown in the popup. |
| `photo` | Optional relative path to an image (example: `"assets/cafe.jpg"`). Leave empty (`""`) to show the emoji instead. |

### Notes

- To add a place, copy one `{ ... },` block and edit its values.
- To remove a place, delete its entire `{ ... },` block.
- Places are drawn and connected in the order they appear in the `places.js` array. For a timeline-style route, keep them in chronological order.
- The app includes basic validation: entries with invalid coordinates are skipped.
- If a photo path is missing or the image fails to load, the emoji is shown as a fallback.

## Edit page titles and map settings

Open `index.html` and find the `CONFIG` block near the top of the main `<script>` section. Use it for presentation/settings (not place records):

```js
const CONFIG = {
  title: "Nuestros lugares",
  subtitle: "Un mapa de los sitios que hemos compartido.",
  yourName: "Tu nombre",
  partnerName: "Mi persona favorita",
  map: {
    initialZoom: 13,
    maxZoom: 19,
    fitBoundsPadding: 48
  }
};
```

| Field | Description |
|---|---|
| `title` | Main title shown in the header. |
| `subtitle` | Short subtitle shown under the title. |
| `yourName` / `partnerName` | Names reserved for personalization (you can use them in your own copy edits). |
| `map.initialZoom` | Initial zoom level when the map loads. |
| `map.maxZoom` | Maximum zoom level allowed. |
| `map.fitBoundsPadding` | Padding (pixels) used when fitting all markers in view. |

## How to get coordinates (lat/lng) from Google Maps

1. Open [Google Maps](https://www.google.com/maps).
2. Find the location you want.
3. Right-click the exact spot on the map.
4. Click the coordinates shown at the top of the context menu (the first item). This copies them to your clipboard.
5. Paste the values into `places.js` as numbers. The first value is `lat`, the second is `lng`.

Example:

```js
{ lat: 19.4326, lng: -99.1332 }
```

## Add photos

1. Place image files inside the `assets/` folder (for example, `assets/cafe.jpg`).
2. Reference the file from the matching place in `places.js` using a relative path:

   ```js
   photo: "assets/cafe.jpg"
   ```

3. Keep file names simple (lowercase, no spaces) to avoid path issues.

See `assets/README.md` for more details.

## Deploy to GitHub Pages (free)

GitHub Pages can host this project for free from a **public** repository on the GitHub Free plan.

### Prerequisites

- A GitHub account.
- [Git](https://git-scm.com/) installed.
- [GitHub CLI (`gh`)](https://cli.github.com/) installed and authenticated (`gh auth login`).

### Steps

1. Create a public repository and push the project (run these commands inside the project folder):

   ```bash
   cd mapaparapao
   git init
   git add .
   git commit -m "Initial commit: our places map"
   gh repo create mapaparapao --public --source=. --remote=origin --push
   ```

   > Note: On the GitHub Free plan, GitHub Pages for personal accounts requires the repository to be **public**. If you prefer, create the repository manually on GitHub and push with `git remote add origin ...` / `git push -u origin main`.

2. Enable GitHub Pages to serve from the repository's default branch (root):

   ```bash
   gh api repos/{owner}/{repo}/pages -X POST -f "source[branch]=main" -f "source[path]=/"
   ```

   If Pages is already enabled, update it instead:

   ```bash
   gh api repos/{owner}/{repo}/pages -X PUT -f "source[branch]=main" -f "source[path]=/"
   ```

   Replace `{owner}` and `{repo}` with your GitHub username and repository name (for example, `Le0pard0/mapaparapao`).

3. Check the deployment status:

   ```bash
   gh api repos/{owner}/{repo}/pages
   ```

4. Your site will be available at:

   ```
   https://<owner>.github.io/<repo>/
   ```

### Updating the site

After editing `places.js`, `index.html`, or adding photos, commit and push:

```bash
git add .
git commit -m "Update places"
git push
```

GitHub Pages will rebuild and publish the changes automatically.

## External dependencies

- [Leaflet 1.9.4](https://leafletjs.com/) (CSS/JS) loaded from the jsDelivr CDN.
- Map tiles from [OpenStreetMap](https://www.openstreetmap.org/copyright).
- "Cómo llegar" links open Google Maps directions in a new tab.

No API keys are required.
