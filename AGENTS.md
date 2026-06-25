# AGENTS.md

## Cursor Cloud specific instructions

This repo is a Pharmacy medicine tracker with two services:

- `PharmacyApp.Api/` — .NET 9 Web API (Medicines + Sales endpoints, JSON file store under `PharmacyApp.Api/Data/`). Listens on `http://localhost:5050` (see `Properties/launchSettings.json`). Swagger UI at `/swagger` in Development.
- `pharmacy-web/` — React + Vite frontend. Dev server on `http://localhost:5173`; it proxies `/api/*` to the API at `:5050` (see `vite.config.js`).

### Running (development)

Run the two services in separate terminals:

- API: `cd PharmacyApp.Api && ASPNETCORE_ENVIRONMENT=Development dotnet run`
- Web: `cd pharmacy-web && npm run dev`

Then open `http://localhost:5173`. The Vite dev proxy forwards `/api` calls to the API, so both must be running for the UI to load data.

### Build / lint / test

- API build: `cd PharmacyApp.Api && dotnet build`. There is no test project and no lint config.
- Web: `cd pharmacy-web && npm run build` (note: `vite build` emits into `PharmacyApp.Api/wwwroot`, enabling single-process `dotnet run` to serve the SPA). There is no test or lint script.

### Non-obvious notes

- The .NET 9 SDK is required (`dotnet` on PATH); it is not part of the npm/repo dependency install. It is preinstalled in the VM snapshot at `/usr/share/dotnet` (symlinked to `/usr/local/bin/dotnet`).
- Data persists to JSON files in `PharmacyApp.Api/Data/` (`medicines.json`, `sales.json`); changes made through the app mutate these files.
- CORS only allows the Vite origin (`http://localhost:5173`); use the proxied `:5173` origin (or same-origin production build) rather than calling `:5050` from a different origin in the browser.
