const sourceUrl = "https://davidmegginson.github.io/ourairports-data/airports.csv";
const outputUrl = new URL("../airports-data.js", import.meta.url);

const response = await fetch(sourceUrl);
if (!response.ok) {
  throw new Error(`Unable to download airport data: HTTP ${response.status}`);
}

const rows = parseCsv(await response.text());
const headers = rows.shift();
const column = Object.fromEntries(headers.map((header, index) => [header, index]));
const airports = {};
const scores = {};

for (const row of rows) {
  const code = (row[column.iata_code] || "").trim().toUpperCase();
  const type = (row[column.type] || "").trim();
  if (!/^[A-Z]{3}$/.test(code)) continue;

  const lat = Number(row[column.latitude_deg]);
  const lon = Number(row[column.longitude_deg]);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;

  const score = airportScore(type, row[column.scheduled_service]);
  if (airports[code] && score < scores[code]) continue;

  airports[code] = [
    row[column.name] || code,
    row[column.municipality] || row[column.name] || code,
    row[column.iso_country] || "",
    lat,
    lon
  ];
  scores[code] = score;
}

const sortedAirports = Object.fromEntries(
  Object.entries(airports).sort(([left], [right]) => left.localeCompare(right))
);
const generatedAt = new Date().toISOString();
const contents = [
  `// Generated from OurAirports airports.csv on ${generatedAt}.`,
  "// Includes active and closed airports with a valid three-letter IATA code.",
  `window.BUNDLED_AIRPORTS = ${JSON.stringify(sortedAirports)};`,
  ""
].join("\n");

await import("node:fs/promises").then(({ writeFile }) => writeFile(outputUrl, contents));
console.log(`Wrote ${Object.keys(sortedAirports).length} airports to ${outputUrl.pathname}`);

function airportScore(type, scheduledService) {
  if (type === "closed") return -10;
  const typeScore = {
    large_airport: 5,
    medium_airport: 4,
    small_airport: 3,
    seaplane_base: 2,
    heliport: 1
  }[type] || 0;
  return typeScore + (scheduledService === "yes" ? 1 : 0);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        value += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        value += character;
      }
    } else if (character === '"') {
      quoted = true;
    } else if (character === ",") {
      row.push(value);
      value = "";
    } else if (character === "\n") {
      row.push(value.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      value = "";
    } else {
      value += character;
    }
  }

  if (value || row.length) {
    row.push(value.replace(/\r$/, ""));
    rows.push(row);
  }
  return rows;
}
