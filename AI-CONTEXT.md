# AI Context – Cloud Identity Summit Website

Projektstand für neue KI-Sessions. Stand: Januar 2027.

## Projekt

- Live: <https://www.identitysummit.cloud>
- Repo: <https://github.com/GregorReimling/identitysummit-swa>
- Lokal: `C:\Coding\identitysummit-swa`. OneDrive wird nicht mehr genutzt.

## Technik

- Astro 7 (statisch), Tailwind CSS 4, Node.js ab 22.23.4
- Hosting: Azure Static Web Apps
- Deployment: `.github/workflows/azure-static-web-apps.yml` bei Push auf `main`, Secret `AZURE_STATIC_WEB_APPS_API_TOKEN`
- Build-Check für Pull Requests: `.github/workflows/build.yml`

## Aufbau

| Pfad | Inhalt |
| :-- | :-- |
| `src/layouts/Layout.astro` | Kopf, Navigation (Desktop und mobil), Footer |
| `src/pages/index.astro` | Startseite: Nachlese 2026 mit Zahlen, Galerie, Sponsoren, Archiv |
| `src/pages/archive/[year].astro` | Archivjahr 2026 aus Sessionize |
| `src/pages/archive/2020–2025.astro` | Einzelseiten, haben Vorrang vor `[year].astro` |
| `src/data/years.ts` | Liste der Archivjahre für Navigation, Startseite und Archiv |
| `public/images/2026/` | Fotos: `<name>.jpg` (1600 px) und `<name>-thumb.jpg` (640 px) |
| `public/staticwebapp.config.json` | 404-Seite |
| `astro.config.mjs` | Sitemap und Weiterleitungen (`/agenda`, `/speaker`) |

## Stand nach dem Summit 2026

- Summit am 3. November 2026 in Frankfurt: 160 Teilnehmer, ausgebucht.
- Nächster Summit: Q3 2027, Ort und Termin noch offen.
- Ticketverkauf (Pretix) ist nicht mehr aktiv.
- Venue ist aus der Navigation genommen, bis der Ort feststeht.
- Sessionize (2026): `zypgzww2`. Es lädt nur das erste Embed pro Seite, `[year].astro` holt das zweite selbst.

## Für den Summit 2027

- Startseite, Agenda und Speaker wieder auf das neue Jahr umstellen, Weiterleitungen in `astro.config.mjs` anpassen.
- Neues Sponsoring-Deck verlinken (`call-for-sponsors.astro`).
- Ticketsystem einbinden und Abschnitt 5 in `datenschutz.astro` anpassen.
- Venue-Seite füllen und wieder in die Navigation aufnehmen.

## Konventionen

- Dateinamen klein, mit Bindestrichen, ohne Leerzeichen.
- Fotos vor dem Commit verkleinern und Metadaten entfernen.
- Vor jedem Commit `npm run build`.
