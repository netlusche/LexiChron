# LexiChron

[English (README.md)](./README.md) · **Deutsch** · **[Live-Demo (GitHub Pages)](https://netlusche.github.io/LexiChron/)**

<img src="./icons/icon-192.png" alt="LexiChron Icon" width="96" height="96" align="right">

**LexiChron** ist eine schlanke, performante Progressive Web App (PWA) als minimalistische Wortuhr nach dem Vorbild der **QLOCKTWO Classic**. Entwickelt in purem Vanilla HTML5, CSS3 und ES6 JavaScript ohne Frameworks oder Build-Tools, funktioniert die Uhr vollständig offline, beherrscht sowohl **Deutsch** als auch **Englisch** im klassischen 10×11-Buchstaben-Raster und verwandelt jedes Smartphone, Tablet oder Desktop-Display in eine stilvolle Schreibtisch- oder Wanduhr.

---

## Funktionen

- **Kein Framework, kein Build-Tool:** Reines Vanilla HTML5, modernes CSS (`@layer`, Container Query Units `cqi`, native `<dialog>`-Top-Layer-Animationen) und ES6 JavaScript in einer kompakten `index.html`.
- **Zweisprachige 10×11-Buchstaben-Matrix (110 Zeichen):**
  - **Deutsch:** Klassisches `ES IST …`-Raster inkl. grammatikalischer Unterscheidung `ES IST EIN UHR` (01:00) vs. `EINS` (ab 01:05) sowie Dialekt-Umschaltung zwischen **„Viertel vor / nach“** (`07:15` → *Viertel nach Sieben*) und **„Viertel / Dreiviertel“** (`07:15` → *Viertel Acht*).
  - **Englisch:** Klassisches `IT IS …`-Raster (`FIVE / TEN / A QUARTER / TWENTY / TWENTYFIVE / HALF` `PAST / TO`, `OCLOCK`) inkl. optionaler `AM / PM`-Anzeige.
- **Minuten-Dots & 1:1-Gehäuse:** Vier dezente Lichtpunkte an den Gehäuseecken für die Zwischenminuten (`+1` bis `+4` im Uhrzeigersinn) in einem strikt quadratischen Gehäuse (`aspect-ratio: 1 / 1`), das sich jedem Smartphone-, Tablet- oder Desktop-Viewport anpasst.
- **12 Kuratierte Design-Presets & Eigene Farben:**
  - *Klassiker & Materialien:* **Bauhaus Noir**, **Corten-Stahl**, **Gebürstetes Alu**, **Dark Slate**, **Cyberpunk Green**, **Clean White**
  - *Rot- & Blautöne:* **Bordeaux Rot** (edle Karmin-/Bordeaux-Töne), **Ozeanblau** (tiefe Saphir-/Eisblau-Töne)
  - *Pastell-Editionen:* **Pastell Salbei**, **Pastell Rosé**, **Pastell Lavendel**, **Pastell Apricot**
  - Freie Color-Picker, regelbarer LED-Glow, Nacht-Dimmer (`20%–100%`), Eckenradius und Punktgröße – dauerhaft gespeichert in `localStorage`.
- **100% Offlinefähig & Unterverzeichnis-kompatibel:** Funktioniert sowohl im Domain-Root (`/`) als auch in beliebigen Unterverzeichnissen eines Webservers (z. B. GitHub Pages unter `https://<nutzer>.github.io/LexiChron/`).
- **In-App-Updates im PWA-Modus:** Neue Code-Versionen werden auch in der installierten Standalone-App erkannt, per dezentem Update-Banner gemeldet und auf Knopfdruck installiert (`SKIP_WAITING` + automatischer Reload).
- **Dedizierter Schreibtischuhr-Betrieb:**
  - **Screen Wake Lock API** verhindert das Abschalten des Displays (mit automatischem Stream-Fallback für ältere Tablets/Smartphones).
  - **OLED-Einbrennschutz** verschiebt das Gehäuse im Dauerbetrieb unmerklich um ±2 px.
  - **Vollbild-Modus** (Fullscreen API) und dediziertes `180×180` `apple-touch-icon.png` für den iPhone-/iPad-Homescreen.

---

## Schnellstart

### 1. Lokal starten
`index.html` lässt sich direkt per Doppelklick im Browser öffnen. Für Service-Worker-Caching und die PWA-Installation empfiehlt sich ein lokaler Webserver:

```bash
python3 -m http.server 8080 --directory .
```

Anschließend `http://localhost:8080` aufrufen (oder z. B. `http://localhost:8080/?lang=de` bzw. `?lang=en`).

### 2. GitHub Pages Deployment (inkl. Automatik-Workflow)
Das Repository enthält bereits `.nojekyll` sowie eine fertige GitHub Action (`.github/workflows/deploy-pages.yml`):

1. Repository auf GitHub pushen (Branch `main`).
2. Auf GitHub unter **Settings → Pages** als Quelle (**Source**) **GitHub Actions** auswählen.
3. Bei jedem `git push` auf `main` wird LexiChron automatisch veröffentlicht. Dabei wird die aktuelle Commit-ID automatisch in `sw.js` eingetragen, sodass bereits installierte Homescreen-PWAs das Update sofort erkennen und zur Installation anbieten.

Durch konsequent relative Pfade (`./`) läuft LexiChron ohne jede Anpassung unter `https://<benutzername>.github.io/<repo-name>/` oder in jedem beliebigen Unterordner eines eigenen Webservers.

---

## Installation auf Smartphone, Tablet & Desktop

- **iPhone / iPad (Safari):** Unten auf **Teilen** tippen und **„Zum Home-Bildschirm“** wählen. Über `icons/apple-touch-icon.png` (`180×180`, ohne Transparenz) erscheint das scharfe LexiChron-Icon auf dem Homescreen und startet rahmenlos im Vollbild.
- **Android / Desktop (Chrome, Edge):** In den LexiChron-Einstellungen auf **„Als App installieren“** klicken (oder das Installations-Symbol in der Adressleiste nutzen).

---

## Bedienung & Tastenkürzel

| Aktion | Geste / Taste |
| :--- | :--- |
| **Einstellungen öffnen** | Klick/Tap auf das Uhrengehäuse, Zahnrad-Icon oben rechts oder Taste `S` |
| **Vollbild umschalten** | Vollbild-Icon oben rechts oder Taste `F` |
| **Einstellungen schließen** | Klick neben den Dialog (Light-Dismiss), Taste `Esc` oder `×` |

---

## CSS Custom Properties (`:root`)

Sämtliche visuellen Parameter sind zentral über `:root` steuerbar:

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

## Projektstruktur

```text
LexiChron/
├── index.html                        # Gesamte Single-File-Anwendung (HTML5, CSS3, ES6)
├── manifest.webmanifest              # Unterverzeichnis-sicheres Web App Manifest
├── sw.js                             # Cache-First Service Worker + In-App-Update-Logik
├── favicon.ico                       # Multi-Size (16×16, 32×32) Browser-Favicon
├── icons/
│   ├── apple-touch-icon.png          # 180×180 iOS/iPadOS Homescreen-Icon
│   ├── favicon-32.png                # 32×32 Tab-Favicon
│   ├── favicon.svg                   # Vektor-Favicon
│   ├── icon-192.png                  # 192×192 PWA-Icon
│   ├── icon-512.png                  # 512×512 PWA-Icon
│   └── icon-maskable-512.png         # 512×512 Android Adaptive/Maskable Icon
├── .github/workflows/deploy-pages.yml # Automatisches GitHub-Pages-Deployment
├── .nojekyll                         # Deaktiviert Jekyll-Verarbeitung auf GitHub Pages
├── README.md                         # Dokumentation (Englisch)
├── README.de.md                      # Dokumentation (Deutsch)
└── LICENSE                           # MIT-Lizenz
```

---

## Lizenz

Veröffentlicht unter der [MIT-Lizenz](./LICENSE).
