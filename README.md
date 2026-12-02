# LexiChron

**English** · [Deutsch (README.de.md)](./README.de.md) · **[Live Demo (GitHub Pages)](https://netlusche.github.io/LexiChron/)**

<img src="./icons/icon-192.png" alt="LexiChron Icon" width="96" height="96" align="right">

**LexiChron** is a lean, zero-dependency Progressive Web App (PWA) word clock inspired by the iconic **QLOCKTWO Classic**. Built with pure Vanilla HTML5, CSS3, and ES6 JavaScript in a single self-contained `index.html`, it runs 100% offline, supports both **English** and **German** 10×11 letter matrices, and turns any smartphone, tablet, or desktop into a minimalist desk or wall clock.

---

## Features

- **Zero Frameworks, Zero Build Tools:** Pure Vanilla HTML5, modern CSS (`@layer`, Container Query Units `cqi`, native `<dialog>` top-layer transitions), and ES6 JavaScript.
- **Bilingual 10×11 Word Matrices (110 Letters):**
  - **English:** Classic `IT IS …` matrix (`FIVE / TEN / A QUARTER / TWENTY / TWENTYFIVE / HALF` `PAST / TO`, `OCLOCK`) with optional `AM / PM` indicator.
  - **German:** Classic `ES IST …` matrix including the grammatical `EIN UHR` (01:00) vs. `EINS` distinction and a dialect toggle between *“Viertel vor / nach”* and Southern/Eastern *“Viertel / Dreiviertel”*.
- **Minute Corner Dots:** Four subtle LED corner indicators (`+1` to `+4` minutes clockwise) around a strict `1:1` square housing that adapts fluidly to any portrait, landscape, or desktop viewport.
- **12 Curated Design Presets & Custom Colors:**
  - *Industrial & Classic:* **Bauhaus Noir**, **Corten Steel**, **Brushed Aluminum**, **Dark Slate**, **Cyberpunk Green**, **Clean White**
  - *Rich Color Tones:* **Crimson Bordeaux** (red tones), **Ocean Sapphire** (blue tones)
  - *Nordic Pastels:* **Pastel Sage**, **Pastel Blush**, **Pastel Lavender**, **Pastel Apricot**
  - Full custom color pickers, glow intensity, night-mode brightness dimmer (`20%–100%`), corner radius, and dot size persisted in `localStorage`.
- **100% Offline-First & Subdirectory-Ready:** Works seamlessly at domain root (`/`) or inside any subfolder (such as GitHub Pages `https://<user>.github.io/LexiChron/`).
- **Live PWA Update Banner:** Detects new deployments even in installed Standalone PWA mode and lets users apply updates with a single tap (`SKIP_WAITING` + automatic reload).
- **Dedicated Desk Clock Mode:**
  - **Screen Wake Lock API** keeps the screen awake (with an automatic stream fallback for older iOS/Android tablets).
  - **OLED Burn-In Protection** gently shifts the housing by ±2 px during 24/7 operation.
  - **Fullscreen API** toggle and crisp `180×180` `apple-touch-icon.png` for iPhone & iPad Home Screens.

---

## Quick Start

### 1. Run Locally
Open `index.html` directly in any modern browser, or serve the folder locally to enable Service Worker offline caching and PWA installation:

```bash
python3 -m http.server 8080 --directory .
```

Then visit `http://localhost:8080` (or `http://localhost:8080/?lang=en` to force English on load).

### 2. Deploy to GitHub Pages (Included Workflow)
This repository ships with `.nojekyll` and an automated GitHub Actions workflow (`.github/workflows/deploy-pages.yml`):

1. Push the repository to GitHub (`main` branch).
2. In your GitHub repository, navigate to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` automatically deploys LexiChron and stamps the short commit SHA into `sw.js` so installed PWAs receive an in-app **“Update available”** prompt automatically.

Because all asset, manifest, and Service Worker paths are strictly relative (`./`), LexiChron works out of the box under `https://<username>.github.io/<repo-name>/` or any custom web server subdirectory.

---

## Installing as an App (iOS, Android & Desktop)

- **iPhone / iPad (Safari):** Tap the **Share** button and choose **Add to Home Screen**. LexiChron includes a dedicated full-bleed `180×180` `apple-touch-icon.png` and launches in full standalone mode.
- **Android / Desktop (Chrome, Edge):** Click **Install App** inside the LexiChron settings dialog (or use the install icon in the browser address bar).

---

## Controls & Keyboard Shortcuts

| Action | Gesture / Shortcut |
| :--- | :--- |
| **Open Settings** | Click/tap anywhere on the clock housing, click the gear icon, or press `S` |
| **Toggle Fullscreen** | Click the fullscreen icon in the top-right corner or press `F` |
| **Close Settings** | Click outside the modal (light-dismiss), press `Esc`, or click `×` |

---

## CSS Custom Properties (`:root`)

All visual tokens live on `:root` and can be customized via the UI or CSS:

```css
:root {
  --bg-body: #0b0c0f;
  --clock-surface: linear-gradient(145deg, #1d1f25 0%, #15171c 58%, #101216 100%);
  --text-inactive: rgba(255, 255, 255, 0.12);
  --text-active: #f5f4ef;
  --text-glow: 0 0 10px rgba(245, 244, 239, 0.55), 0 0 26px rgba(245, 244, 239, 0.24);
  --corner-dot-size: 10px;
  --clock-border-radius: 4px;
  --clock-brightness: 1;
}
```

---

## Project Structure

```text
LexiChron/
├── index.html                        # Complete single-file application (HTML5, CSS3, ES6)
├── manifest.webmanifest              # Subdirectory-safe Web App Manifest
├── sw.js                             # Cache-First Service Worker + in-app update flow
├── favicon.ico                       # Multi-size (16×16, 32×32) browser favicon
├── icons/
│   ├── apple-touch-icon.png          # 180×180 opaque iOS/iPadOS Home Screen icon
│   ├── favicon-32.png                # 32×32 crisp tab icon
│   ├── favicon.svg                   # Scalable vector icon
│   ├── icon-192.png                  # 192×192 PWA icon
│   ├── icon-512.png                  # 512×512 PWA icon
│   └── icon-maskable-512.png         # 512×512 Android adaptive maskable icon
├── .github/workflows/deploy-pages.yml # Automated GitHub Pages deployment + SW versioning
├── .nojekyll                         # Disables Jekyll processing on GitHub Pages
├── README.md                         # Documentation (English)
├── README.de.md                      # Dokumentation (Deutsch)
└── LICENSE                           # MIT License
```

---

## License

Released under the [MIT License](./LICENSE).
