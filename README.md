# LUXIMMO by TRAMPILLERA MEDIA

A spatial property intelligence interface built on the original NEXUS platform foundation.

## Current implementation

- Responsive LUXIMMO identity and dark spatial-intelligence design.
- Interactive MapLibre map using OpenStreetMap raster tiles.
- User-triggered Nominatim place search with a client-side request interval guard.
- Global overview and four regional navigation presets: Europe, Middle East, Americas, Asia Pacific.
- Clear distinction between geographic reference hubs and property listings.
- Source registry showing connected geographic services and pending commercial integrations.
- Local JSON listing-feed inspection (maximum 5 MB); imported records remain `UNVERIFIED`, are not uploaded, and cannot be published from this page.
- No fabricated viewer counters, live listing counts, market prices, yields, successful enquiries or AI-runtime claims.

## Current data boundaries

**Connected:** OpenStreetMap basemap tiles and Nominatim place geocoding.

**Not connected:** licensed property listing feeds, market-statistics datasets, CRM/enquiry delivery, user accounts, JARVISER runtime, video hosting, 3D-tour providers.

The map's reference hubs provide geographic orientation only. They are not property assets. Market metrics remain blank until a trustworthy source, sample size, date range, currency and methodology are available.

## Run locally

Serve this directory with any static HTTP server and open `index.html`. The map and geocoder require internet access. No build step is required.

## Privacy and operations

- Place searches are sent to the public Nominatim service only after a user submits a query.
- JSON feed inspection runs locally in the browser; no file is uploaded.
- Do not use the public OSM tile service as an unrestricted production tile backend. For sustained commercial traffic, configure a compliant tile provider or self-hosted tiles and review provider policies.
- Before connecting property sources, establish authorization, rate limits, provenance capture, media rights, deduplication, human review and publication controls.
