# LASU Smart Campus Navigator

A mobile-first campus navigation project for Lagos State University (LASU). The current milestone provides an interactive map foundation, searchable destination listings, a selected-place details panel, and browser geolocation. It does not yet provide AI responses, route calculation, or voice-guided navigation. No LASU-verified campus destination dataset is available, so destination pins remain pending verification.

## Requirements

- Node.js 24 recommended. The locked map and lint dependencies require Node.js 22.13 or later on the 22.x line.
- npm

## Installation and development

From the repository directory in PowerShell or another terminal:

```powershell
npm ci
npm run dev
```

Open <http://localhost:3000>. Search the 16 provisional destinations by name, category or description. Try `Buba Marwa`, `3-in-1`, `library` or `Epe`. Select a result to read its source and coordinate status. The map starts at an approximate Ojo view. Choosing a provisional result leaves the map in place.

## Checks

```powershell
npm audit
npm run lint
npm run typecheck
npm test
npm run build
```

The project uses ESLint 10 with a zero-warning limit. The flat configuration loads the Next.js Core Web Vitals plugin directly alongside React, Hooks, TypeScript, accessibility and import rules. Use `npm ci --strict-peer-deps` to check compatibility when updating the lockfile.

For a static phone preview, set `LASU_STATIC_EXPORT=1` in the build environment and run `npm run build`. Serve the resulting `out/` directory over HTTPS behind owner-only access. The static build disables Cache Components and Partial Prefetching. Without this variable the normal Next.js server build stays enabled. Keep field observations out of both builds.

Vitest checks the 16 IDs, evidence links, campus counts, original OSM points, missing coordinates, search results, verified-only filtering, empty datasets, map-style URL validation and map error classification.

For a browser check, open the production build with `npm start`. Confirm an empty search shows 16 results. Search for `library` and check both the building and the CBT Centre. Search for `Epe` and check both Epe venues. Select an OSM record and a LASU listing. The source and coordinate messages should change, with zero destination pins or automatic zoom. Repeat on a narrow screen and check that the last card is reachable.

## Map provider configuration

MapLibre GL JS renders the map. Provider configuration is kept in `src/lib/map-provider.ts`. By default, the app uses the OpenFreeMap Positron style, which requires no API key:

```text
https://tiles.openfreemap.org/styles/positron
```

To use another compatible style, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_MAP_STYLE_URL`:

```dotenv
NEXT_PUBLIC_MAP_STYLE_URL=https://your-provider.example/style.json
```

Only HTTPS style URLs without embedded credentials are accepted. An absent or blank value uses the default style; an invalid value produces an accessible map configuration error. Never put private credentials in a `NEXT_PUBLIC_*` variable. If another provider requires a browser key, use a restricted public key and check its terms.

MapLibre displays attribution declared by the selected style. OpenFreeMap's public instance currently documents keyless public use and no request limits, but is offered as-is without an availability guarantee. Review the provider's current terms and availability before production use. Do not bulk-download or prefetch tiles unless the chosen provider explicitly permits it.

## Place data and verification

The [typed catalog](src/lib/campus-places.ts) contains **16 provisional destinations**. The [evidence register](docs/destination-evidence.json) links to each record by `id`. The page passes the campus label and source locator to the listing interface. The register records evidence and outstanding field checks. No visits or LASU point approvals are claimed.

| Source group | Count | Coordinate treatment |
| --- | ---: | --- |
| Existing OpenStreetMap records via Mapcarta | 2 | Retain the original reference points |
| LASU publications for Ojo | 12 | `null` |
| LASU publications for Epe | 2 | `null` |

The original Ojo area reference brings the Ojo search count to 13. The campus of the School of Transport and Logistics building remains unconfirmed. A school event held at a conference centre does not establish the school's address. The library and its exam centre have separate records linked by `parentId` and no shared entrance is assumed.

### Reading the evidence

- `inherited_osm` preserves the two starter records, their original URLs and access dates. The campus point represents an area. Neither reference establishes an entrance.
- `lasu_scheduled_venue` records a venue in [University Events](https://lasu.edu.ng/home/events/) or the [convocation programme](https://www.lasu.edu.ng/home/news/read.php?id=635). Use the event date and locator to find an entry on a changing events page.
- `lasu_event_report` uses the [Industry Week report](https://www.lasu.edu.ng/home/news/read.php?id=689) for the conference centre. `lasu_facility_page` uses the [Health Centre page](https://healthcenter.lasu.edu.ng/).
- IDs prefixed with `local:` are project references. `missingCoordinates` is true exactly when the catalog value is `null`. A false value alone never qualifies a place for a map pin.

### Field review

1. Match the campus, sign and public pedestrian entrance. Record the place ID, visit time in WAT, sign wording, landmark and any access uncertainty in private notes. Stay in permitted areas and avoid collecting personal details.
2. Where permitted, take three fresh phone fixes at the same doorway at least 30 seconds apart. Record latitude and longitude in decimal degrees with horizontal accuracy in metres. Leave missing values blank. Suggested screening targets are accuracy of 10 m or better and at most 15 m between fixes.
3. Repeat independently on another visit. Revisit disagreements. Keep raw readings out of this public repository. Never substitute a campus centre, a nearby gate or another building's point.
4. Keep the listing provisional until the evidence is reconciled and LASU confirms the specific entrance and point. Record any future approved change in both files, update the tests and obtain project approval before changing status.

The model requires coordinates for `verified` records and `null` for `unverified` records. Provisional records allow either reference coordinates or `null`. Only verified places reach the marker layer and selection zoom. User geolocation is independent of destination verification.

## Known limitations

- Campus destination markers and map-driven destination zooming are pending LASU-verified coordinates.
- Search covers the 16 bundled records. There is no geocoder or server-backed search.
- The map and tiles require an internet connection; offline maps are not implemented.
- Browser geolocation requires permission and a secure context (HTTPS or localhost during development). Device coordinates are used only to center the browser map and are not sent to an application backend.
- Route calculation, turn-by-turn or voice guidance, AI responses, traffic, building access details, and live campus updates are not implemented.
