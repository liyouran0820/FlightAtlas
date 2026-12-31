import { mkdir, writeFile } from "node:fs/promises";

const countrySource = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";
const topojsonSource = "https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js";
const countryOutput = new URL("../country-data.js", import.meta.url);
const vendorDirectory = new URL("../vendor/", import.meta.url);
const topojsonOutput = new URL("../vendor/topojson-client.min.js", import.meta.url);

const [countryResponse, topojsonResponse] = await Promise.all([
  fetch(countrySource),
  fetch(topojsonSource)
]);

if (!countryResponse.ok) {
  throw new Error(`Unable to download country outlines: HTTP ${countryResponse.status}`);
}
if (!topojsonResponse.ok) {
  throw new Error(`Unable to download TopoJSON client: HTTP ${topojsonResponse.status}`);
}

const atlas = await countryResponse.json();
const topojsonClient = await topojsonResponse.text();
const generatedAt = new Date().toISOString();

await mkdir(vendorDirectory, { recursive: true });
await Promise.all([
  writeFile(
    countryOutput,
    [
      `// Generated from world-atlas countries-110m.json on ${generatedAt}.`,
      `window.BUNDLED_WORLD_ATLAS = ${JSON.stringify(atlas)};`,
      ""
    ].join("\n")
  ),
  writeFile(topojsonOutput, `${topojsonClient.trim()}\n`)
]);

console.log(`Wrote country outlines to ${countryOutput.pathname}`);
console.log(`Wrote TopoJSON client to ${topojsonOutput.pathname}`);
