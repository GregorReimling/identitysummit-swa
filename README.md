# Cloud Identity Summit Website

Website der Cloud Identity Summit Konferenz: <https://www.identitysummit.cloud>

Statische Seite mit Astro und Tailwind CSS, gehostet auf Azure Static Web Apps.

## Arbeiten am Projekt

- Das GitHub-Repo [GregorReimling/identitysummit-swa](https://github.com/GregorReimling/identitysummit-swa) ist der maßgebliche Stand.
- Lokal wird unter `C:\Coding\identitysummit-swa` gearbeitet. **OneDrive wird nicht mehr genutzt.**
- Änderungen laufen über einen Branch und einen Pull Request. Ein Merge nach `main` veröffentlicht die Seite.

Voraussetzung ist Node.js ab 22.23.4.

| Befehl | Zweck |
| :-- | :-- |
| `npm ci` | Abhängigkeiten installieren |
| `npm run dev` | Entwicklungsserver auf `localhost:4321` |
| `npm run build` | Seite nach `dist/` bauen |
| `npm run preview` | Gebaute Seite lokal ansehen |

Details zu Aufbau und Jahreswechsel stehen in [AI-CONTEXT.md](AI-CONTEXT.md).
