# FlightAtlas

**English** | [简体中文](README.zh-CN.md)

**Open the map:** [https://liyouran0820.github.io/FlightAtlas/](https://liyouran0820.github.io/FlightAtlas/)

Map your flights, see which airports you use most, and replay your trips in order. Export a map, video, or travel poster. FlightAtlas runs in your browser without a backend.

## Get started

Open the link above or open `index.html` locally. The **All** tab shows examples when the flight list is empty. Type directly over the examples, one flight per line. You can include a distance such as `1100km` with or without a year. **Edit** opens the same draft. Select **Update map** to apply it.

```text
PEK-PVG 2025
PVG → PEK 2026 FUTURE
LHR TO JFK
LHR-CDG 2025 344km
CDG-LHR 2026 344km FUTURE
```

- Use three-letter IATA codes. Each line is a separate flight. Return trips and repeated flights remain distinct, in input order. Enter only the endpoints you want drawn.
- The year and distance are optional. If you change the airports, update or remove the distance too. Flights without a year appear under **All years** and **Undated**.
- Mark a planned flight with `FUTURE` or `未来`. Remove the marker after the flight. This does not affect other flights on the same route.

## Language and map center

Use the language menu (**EN** or **中**) at the top right to switch between English and Simplified Chinese. English is the default. Switching keeps your draft, filters, and view. Where browser storage is available, the language preference and wall settings are saved locally. The full flight list is not saved. Individual card edits are stored locally. Airport names without a Chinese translation use the original database name.

**Auto** centers the map on the region with the most departures and arrivals in the current selection. Each departure and arrival counts once, so a flight within a region counts twice. Return and repeat flights count separately. Ties go to the region encountered first. Within that region, busier airports carry more weight in the center point.

Open **Auto** above the map to choose a region such as China, the USA, or Europe. Changing filters recalculates the automatic center but keeps a manual selection. **Fit all flights** returns to the chosen view after zooming or panning. Long routes are illustrative. Flights between China and the US arc north across the Pacific and continue at the opposite edge when the map wraps there.

## Explore and export

- Use **All years** above the map to switch to a single year or open the advanced filters. The list of years comes from your updated flight log. **Edit** always opens the full list.
- Select a flight to locate it. Select it again to return to the full view. The highlight is not exported. Hover over an airport marker or code to see its name.
- **Style** adjusts the map colors, borders, lines, markers, and code size (8–18 px). **Codes** toggles airport codes and leader lines. **Reset style** restores the defaults.
- **Heatmap** replaces the route lines with departure and arrival counts. Airports in the same city share a heat spot only when each has at least two visits and their heat spots overlap substantially. Zoom in to separate them.
- **Play** animates flights in order. Return to **Routes** before playing or exporting a video. On phones, use the bottom navigation to switch between the map, log, editor, and style controls.
- Under **Export → Map & video**, choose SVG, PNG, or video. With the same flights, SVG and standard canvas exports keep the current view. Changing flights or using the large canvas fits the selected routes again.

## Filter the map

Open **All years** on the map. **Year range** includes both endpoints and excludes undated flights. **Select years** lets you combine nonconsecutive years. Under **Custom flights**, pick individual entries or enter a temporary list without changing the log. Temporary input works even with an empty log.

Check the totals and select **Apply**. The log, counts, automatic center, heatmap, playback, and initial export selection follow the map. Return trips and repeated flights stay separate and in order. Switch between **All**, **Flown**, and **Future** in the dialog or the flight log.

Choose the same filter again to adjust it. Close the dialog to discard changes, or use **Reset filters** to restore all years and statuses. Updating the source log with changed content clears a custom selection so that old list numbers cannot select different flights.

## Choose flights to export

Open **Export**. The map, heatmap, video, and poster share one selection. It starts with the map filters and resets to them each time you reopen the dialog. Changing it leaves your map and log untouched.

- **Export range** offers all years, individual years, and **Undated** when available. **Year range** includes both endpoints and excludes undated flights. **Select years** lets you choose nonconsecutive years.
- **Custom flights → Pick flights** lets you search by airport, route, year, or flight number in the list (e.g. `#2`). **Select all** adds the matching flights. **Clear** deselects everything. Repeated and return flights can be selected separately and keep their original order.
- **Custom flights → Enter flights** uses a temporary list instead of your log. Enter one flight per line using the editor's format. This works even with an empty log.

Set **Flight status** to **All**, **Flown**, or **Future**. Check the counts and distance before downloading. Downloads are disabled for empty selections or invalid input.

## Aircraft and flight cards

Optionally add a model, registration and manufacturer serial number to a flight, for example `PEK-PVG 2026 @737-800 #B5486 MSN36748`. Select **Update map** and open **Aircraft** to group completed flights by model, family, variant or registration. Repeat flights count separately. Each registration represents one aircraft. You can also review flights missing a model or registration.

Select the ticket icon next to a completed flight or open a card from its aircraft details. Use **Edit** to enter a flight number, terminals and dates. Aircraft age is calculated from the first flight to the travel date. Choose portrait or landscape and blue or white, then select **Save PNG**. Edits affect that card only.

With an MSN present, opening or editing a card looks up a photo on Wikimedia Commons. Queries use the MSN and public categories. Your route and uploaded photos stay on your device. Choose a registration if several match. Open **Details** for the source and license. If no photo is available, use the route map or choose your own image. Card edits and cached photos stay in this browser until site data is cleared. Re-enter the same flight to retrieve its card. Edits to temporary flights last for the current selection only.

## Airport wall

Choose **Airport wall** next to **Heatmap**, or tap the four-square icon on narrow screens. Each departure and arrival on a completed flight counts once, including repeats. A Future-only selection shows an empty wall.

- The wall opens with the map selection. Switch to all years, a single year, or undated flights without changing the map. **Map selection** returns to an advanced filter or temporary list.
- Switch between IATA and ICAO codes. Turn off **Names** for flags and codes only. Airports without an ICAO code keep their IATA code.
- Choose **Edit**, select a sign, then drag its face to move it or its edges and corners to resize it. You can also choose **Move** and tap the destination. Apply a color to the wall, a country or region, or one airport.
- **Reset layout** keeps your colors. **Reset colors** keeps the layout. You can undo either action. Choose **Export PNG** to save the current view and close the wall to return to the map.

When browser storage is available, the wall remembers the name toggle and airport codes, order, sizes and colors for edited views. Portrait and landscape edge adjustments are stored separately. The wall does not save flight entries.

## Travel poster

1. Open **Export → Poster**. Choose your flights, or select **All years** and **All** for the complete log.
2. Check the flight and airport totals. Missing distances are estimated using great-circle distance. The automatic center uses the poster selection; a manual center carries over from the map.
3. Choose a resolution and export JPG or PNG. The 5:3 composition stays the same up to 8800 × 5280. Use **Open image** if your browser does not save the file, or try a lower resolution if memory is limited.

## Update the local data

The app includes the airport database, map boundaries, and poster assets. No installation or network connection is needed for ordinary local use.

```bash
node scripts/build-airports-data.mjs
node scripts/build-map-data.mjs
```

To update only the ICAO lookup, run `node scripts/build-airports-data.mjs --codes-only`. To rebuild flags, run `npm pack flag-icons@7.5.0` followed by `python3 scripts/build-wall-flags.py flag-icons-7.5.0.tgz`. Keep the downloaded archive outside the repository.

Review the generated files and run the checks below. Closed airports are included. Active airports take precedence when a code is reused. Chinese names and coordinate corrections live in `airportOverrides`.

To rebuild the poster assets only, install the build tools and run:

```bash
npm install --no-save --no-package-lock sharp jszip
node scripts/build-poster-data.mjs
```

The script downloads its inputs by default. You can also pass local paths to `countries-50m.json` and `GRAY_50M_SR_OB.zip`, in that order.

## Verify changes

```bash
node --check wall-dialog.js
node --check airport-wall.js
node --check airport-codes.js
node --check vendor/wall-flags.js
node --check aircraft.js
node --check aircraft-photos.js
node --check flight-card.js
node --check flight-card-render.js
node --check locale.js
node --check app.js
node --check workspace-ui.js
node --check export-scope.js
node --check poster.js
node --check poster-data.js
node --check airports-data.js
node --check country-data.js
node --check scripts/build-airports-data.mjs
node --check scripts/build-map-data.mjs
node --check scripts/build-poster-data.mjs
node --check vendor/lucide.min.js
node --check vendor/topojson-client.min.js
```

Test both languages on desktop and mobile. Check edits, year and status filters, cancel and reset, clearing custom selections after log edits, automatic and manual centering, repeat and return flights, transpacific arcs, heatmap grouping, playback, and exports. Verify year ranges, nonconsecutive years, individual flights, and temporary input with an empty log. Confirm exports inherit the selected flights without changing the main view. For posters, check totals, labels, distances, offline JPG and PNG downloads, and disabled downloads for empty or invalid selections.

Test the airport wall with an empty list, repeated flights, undated entries, future flights and a temporary selection. Verify the two resets independently, check PNG export, and confirm the map retains its view.

Check aircraft counts, both card entry points, independent edits for repeats, photo lookup and caching, and PNG exports in both orientations.
