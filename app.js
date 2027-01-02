const airportOverrides = {
  PEK: { name: "北京首都国际机场", city: "北京", lat: 40.0799, lon: 116.6031 },
  HSF: { name: "绥芬河东宁机场", city: "绥芬河", lat: 44.4553, lon: 130.8469 },
  PKX: { name: "北京大兴国际机场", city: "北京", lat: 39.5098, lon: 116.4105 },
  PVG: { name: "上海浦东国际机场", city: "上海", lat: 31.1443, lon: 121.8083 },
  SHA: { name: "上海虹桥国际机场", city: "上海", lat: 31.1979, lon: 121.3363 },
  DLC: { name: "大连周水子国际机场", city: "大连", lat: 38.9657, lon: 121.5386 },
  HRB: { name: "哈尔滨太平国际机场", city: "哈尔滨", lat: 45.6234, lon: 126.2503 },
  CGQ: { name: "长春龙嘉国际机场", city: "长春", lat: 43.9962, lon: 125.6853 },
  MDG: { name: "牡丹江海浪国际机场", city: "牡丹江", lat: 44.5241, lon: 129.5689 },
  SHE: { name: "沈阳桃仙国际机场", city: "沈阳", lat: 41.6398, lon: 123.4833 },
  FOC: { name: "福州长乐国际机场", city: "福州", lat: 25.9351, lon: 119.6633 },
  YIH: { name: "宜昌三峡机场", city: "宜昌", lat: 30.5566, lon: 111.4799 },
  WUH: { name: "武汉天河国际机场", city: "武汉", lat: 30.774798, lon: 114.213723 },
  TNA: { name: "济南遥墙国际机场", city: "济南", lat: 36.857201, lon: 117.216003 },
  CAN: { name: "广州白云国际机场", city: "广州", lat: 23.3924, lon: 113.2988 },
  SZX: { name: "深圳宝安国际机场", city: "深圳", lat: 22.6393, lon: 113.8107 },
  SJW: { name: "石家庄正定国际机场", city: "石家庄", lat: 38.280701, lon: 114.696999 },
  CGO: { name: "郑州新郑国际机场", city: "郑州", lat: 34.526497, lon: 113.849165 },
  SYX: { name: "三亚凤凰国际机场", city: "三亚", lat: 18.3029, lon: 109.412003 },
  HAK: { name: "海口美兰国际机场", city: "海口", lat: 19.9349, lon: 110.459 },
  TSN: { name: "天津滨海国际机场", city: "天津", lat: 39.1244, lon: 117.3462 },
  ZUH: { name: "珠海金湾机场", city: "珠海", lat: 22.0064, lon: 113.376 },
  CTU: { name: "成都双流国际机场", city: "成都", lat: 30.5785, lon: 103.9471 },
  TFU: { name: "成都天府国际机场", city: "成都", lat: 30.319, lon: 104.445 },
  CKG: { name: "重庆江北国际机场", city: "重庆", lat: 29.7192, lon: 106.6417 },
  XIY: { name: "西安咸阳国际机场", city: "西安", lat: 34.4471, lon: 108.7516 },
  KMG: { name: "昆明长水国际机场", city: "昆明", lat: 25.1019, lon: 102.9292 },
  HGH: { name: "杭州萧山国际机场", city: "杭州", lat: 30.2295, lon: 120.4344 },
  NKG: { name: "南京禄口国际机场", city: "南京", lat: 31.742, lon: 118.862 },
  TAO: { name: "青岛胶东国际机场", city: "青岛", lat: 36.3619, lon: 120.0882 },
  NAY: { name: "北京南苑机场", city: "北京", lat: 39.7822, lon: 116.3863 },
  XMN: { name: "厦门高崎国际机场", city: "厦门", lat: 24.544, lon: 118.1277 },
  MFM: { name: "澳门国际机场", city: "澳门", lat: 22.1496, lon: 113.5916 },
  HKG: { name: "香港国际机场", city: "香港", lat: 22.308, lon: 113.9185 },
  TPE: { name: "台北桃园国际机场", city: "台北", lat: 25.0777, lon: 121.2328 },
  KHH: { name: "高雄国际机场", city: "高雄", lat: 22.5771, lon: 120.3500 },
  CJU: { name: "济州国际机场", city: "济州", lat: 33.5113, lon: 126.493 },
  NRT: { name: "东京成田国际机场", city: "东京", lat: 35.772, lon: 140.3929 },
  HND: { name: "东京羽田机场", city: "东京", lat: 35.5494, lon: 139.7798 },
  UKB: { name: "神户机场", city: "神户", lat: 34.6328, lon: 135.2239 },
  KIX: { name: "大阪关西国际机场", city: "大阪", lat: 34.4273, lon: 135.244 },
  ICN: { name: "首尔仁川国际机场", city: "首尔", lat: 37.4602, lon: 126.4407 },
  GMP: { name: "首尔金浦国际机场", city: "首尔", lat: 37.5583, lon: 126.791 },
  SIN: { name: "新加坡樟宜国际机场", city: "新加坡", lat: 1.3644, lon: 103.9915 },
  SGN: { name: "胡志明市新山一国际机场", city: "胡志明市" },
  DPS: { name: "巴厘岛伍拉赖国际机场", city: "巴厘岛" },
  BKK: { name: "曼谷素万那普国际机场", city: "曼谷", lat: 13.69, lon: 100.7501 },
  PUS: { name: "釜山金海国际机场", city: "釜山", lat: 35.1795, lon: 128.9382 },
  YNT: { name: "烟台蓬莱国际机场", city: "烟台", lat: 37.6572, lon: 120.9872 },
  CEB: { name: "宿务麦克坦国际机场", city: "宿务", lat: 10.3075, lon: 123.9794 },
  KUL: { name: "吉隆坡国际机场", city: "吉隆坡", lat: 2.7456, lon: 101.7072 },
  PEN: { name: "槟城国际机场", city: "槟城", lat: 5.2971, lon: 100.2769 },
  TWU: { name: "斗湖机场", city: "斗湖", lat: 4.3202, lon: 118.128 },
  HKT: { name: "普吉国际机场", city: "普吉", lat: 8.1132, lon: 98.3169 },
  CNX: { name: "清迈国际机场", city: "清迈", lat: 18.7668, lon: 98.9626 },
  DXB: { name: "迪拜国际机场", city: "迪拜", lat: 25.2532, lon: 55.3657 },
  LHR: { name: "伦敦希思罗机场", city: "伦敦", lat: 51.47, lon: -0.4543 },
  CDG: { name: "巴黎戴高乐机场", city: "巴黎", lat: 49.0097, lon: 2.5479 },
  MXP: { name: "米兰马尔彭萨国际机场", city: "米兰", lat: 45.6306, lon: 8.72811 },
  FRA: { name: "法兰克福机场", city: "法兰克福", lat: 50.0379, lon: 8.5622 },
  JFK: { name: "纽约肯尼迪国际机场", city: "纽约", lat: 40.6413, lon: -73.7781 },
  BOS: { name: "波士顿洛根国际机场", city: "波士顿", lat: 42.36197, lon: -71.0079 },
  LAX: { name: "洛杉矶国际机场", city: "洛杉矶", lat: 33.9416, lon: -118.4085 },
  SFO: { name: "旧金山国际机场", city: "旧金山", lat: 37.6213, lon: -122.379 },
  SYD: { name: "悉尼金斯福德·史密斯机场", city: "悉尼", lat: -33.9399, lon: 151.1753 }
};

let airports = buildBundledAirportTable();

const svg = document.getElementById("routeMap");
const countryLayer = document.getElementById("countries");
const graticuleLayer = document.getElementById("graticule");
const heatmapLayer = document.getElementById("heatmap");
const routeLayer = document.getElementById("routes");
const animationLayer = document.getElementById("animationLayer");
const airportLayer = document.getElementById("airports");
const heatLegendLayer = document.getElementById("heatLegend");
const routeInput = document.getElementById("routeInput");
const errorBox = document.getElementById("errorBox");
const showCodesToggle = document.getElementById("showCodesToggle");
const heatmapToggle = document.getElementById("heatmapToggle");
const routeColorInput = document.getElementById("routeColorInput");
const oceanColorInput = document.getElementById("oceanColorInput");
const landColorInput = document.getElementById("landColorInput");
const countryColorInput = document.getElementById("countryColorInput");
const airportColorInput = document.getElementById("airportColorInput");
const routeWidthInput = document.getElementById("routeWidthInput");
const airportSizeInput = document.getElementById("airportSizeInput");
const labelSizeInput = document.getElementById("labelSizeInput");
const countryOpacityInput = document.getElementById("countryOpacityInput");
const resetStyleBtn = document.getElementById("resetStyleBtn");
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const yearFilter = document.getElementById("yearFilter");
const pngWidthInput = document.getElementById("pngWidthInput");
const pngHeightInput = document.getElementById("pngHeightInput");
const exportPresetButtons = [...document.querySelectorAll(".export-presets button")];
const largeCanvasToggle = document.getElementById("largeCanvasToggle");
const exportZoomOutInput = document.getElementById("exportZoomOutInput");
const playAnimationBtn = document.getElementById("playAnimationBtn");
const downloadVideoBtn = document.getElementById("downloadVideoBtn");
const routeWidthOutput = document.getElementById("routeWidthOutput");
const airportSizeOutput = document.getElementById("airportSizeOutput");
const labelSizeOutput = document.getElementById("labelSizeOutput");
const countryOpacityOutput = document.getElementById("countryOpacityOutput");
const defaultMapStyle = {
  routeColor: "#2473ee",
  oceanColor: "#dcecf8",
  landColor: "#fafbfc",
  countryColor: "#9eafbf",
  airportColor: "#1259cc",
  routeWidth: "1.45",
  airportSize: "4",
  labelSize: "11",
  countryOpacity: "0.72"
};
let mapView = null;
let allRoutes = [];
let visibleRoutes = [];
let currentAirportCodes = new Set();
let dragState = null;
let countryFeatures = [];
let activeFlight = null;
const focusLayer = document.getElementById("routeFocus");
let activeFilter = "all";
let mapScope = { mode: "all" };
let animationRunId = 0;
let routeInputErrors = [];
let appliedInput = "";
const systemMessages = new Map();
const defaultMapSize = { width: 1100, height: 660 };
const largeExportMapSize = { width: 2200, height: 1320 };
let mapSize = { ...defaultMapSize };
const defaultPngSize = { width: 4400, height: 2640 };
const videoFramesPerSecond = 30;
const maxVideoSize = { width: 3840, height: 2304 };
const heatMergeMinimumTraffic = 2;
const geographicRouteMinimumKm = 3500;
const centerSelect = document.getElementById("mapCenter");
const regions = {
  china: ["China", "中国", 35, 108],
  us: ["USA", "美国", 39, -98],
  europe: ["Europe", "欧洲", 50, 11],
  canada: ["Canada", "加拿大", 53, -102],
  east: ["East Asia", "东亚", 37, 135],
  southeast: ["SE Asia", "东南亚", 10, 108],
  south: ["South Asia", "南亚", 22, 79],
  west: ["West Asia", "西亚", 30, 50],
  central: ["Central Asia", "中亚", 43, 67],
  africa: ["Africa", "非洲", 4, 20],
  latin: ["Latin America", "拉丁美洲", -7, -70],
  oceania: ["Oceania", "大洋洲", -24, 149]
};

function regionOf({ country, lon, lat }) {
  if (["CN", "HK", "MO", "TW"].includes(country)) return "china";
  if (country === "US") return "us";
  if (country === "CA") return "canada";
  if (country === "RU") return lon < 60 ? "europe" : lon < 110 ? "central" : "east";
  if (/^(AL|AD|AT|BY|BE|BA|BG|HR|CY|CZ|DK|EE|FI|FR|DE|GR|HU|IS|IE|IT|XK|LV|LI|LT|LU|MT|MD|MC|ME|NL|MK|NO|PL|PT|RO|SM|RS|SK|SI|ES|SE|CH|UA|GB|FO|GG|IM|JE|GI|AX|SJ)$/.test(country)) return "europe";
  if (/^(JP|KR|KP|MN)$/.test(country)) return "east";
  if (/^(BN|KH|ID|LA|MY|MM|PH|SG|TH|TL|VN)$/.test(country)) return "southeast";
  if (/^(IN|BD|PK|LK|NP|MV|BT|AF)$/.test(country)) return "south";
  if (/^(KZ|KG|TJ|TM|UZ)$/.test(country)) return "central";
  if (/^(TR|SA|AE|BH|KW|IR|IQ|IL|JO|LB|OM|PS|QA|SY|YE|AM|AZ|GE)$/.test(country)) return "west";
  if (lon >= 95 || lon < -130) return "oceania";
  if (lon < -30) return lat > 52 ? "canada" : "latin";
  return "africa";
}

function regionName(id) {
  return tr(regions[id][0], regions[id][1]);
}

// Count endpoints, not unique airports. Map insertion order resolves ties by first visit.
function trafficCenter(routes, selected = centerSelect.value) {
  const totals = new Map();
  for (const [code, { total }] of buildAirportTraffic(routes)) {
    const airport = airports[code];
    const id = regionOf(airport);
    const group = totals.get(id) || { weight: 0, lat: 0, lon: 0 };
    group.weight += total;
    group.lat += total * airport.lat;
    group.lon += total * unwrapMapLongitude(airport.lon, regions[id][3] - 180);
    totals.set(id, group);
  }
  let id = selected;
  if (!regions[id]) {
    id = null;
    for (const [key, group] of totals) {
      if (!id || group.weight > totals.get(id).weight) id = key;
    }
  }
  if (!id) return { id: null, lat: 20, lon: 0 };
  const group = totals.get(id);
  if (!group) return { id, lat: regions[id][2], lon: regions[id][3] };
  return { id, lat: group.lat / group.weight, lon: group.lon / group.weight };
}

function updateCenterOptions() {
  const selected = centerSelect.value || "auto";
  const { id } = trafficCenter(visibleRoutes, "auto");
  const auto = tr("Auto", "自动") + (id ? " · " + regionName(id) : "");
  centerSelect.replaceChildren(new Option(auto, "auto"));
  for (const key of Object.keys(regions)) centerSelect.add(new Option(regionName(key), key));
  centerSelect.value = selected;
  document.getElementById("centerName").textContent = centerSelect.selectedOptions[0].text;
}

function unwrapMapLongitude(lon, west) {
  return ((lon - west) % 360 + 360) % 360 + west;
}

function minimumMapZoom() {
  return Math.max(0, Math.log2(mapSize.width / 256));
}

function lonLatToWorld(lat, lon, zoom) {
  const scale = 256 * 2 ** zoom;
  const sinLat = Math.sin((Math.max(-85.0511, Math.min(85.0511, lat)) * Math.PI) / 180);
  return {
    x: ((lon + 180) / 360) * scale,
    y: (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale
  };
}

function project(lat, lon, view = mapView) {
  if (!view) return { x: mapSize.width / 2, y: mapSize.height / 2 };
  const world = lonLatToWorld(lat, unwrapMapLongitude(lon, view.west), view.zoom);
  return {
    x: world.x - view.originX,
    y: world.y - view.originY
  };
}

function createSvg(tag, attrs = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function setMapSize(size) {
  mapSize = { ...size };
  svg.setAttribute("viewBox", `0 0 ${mapSize.width} ${mapSize.height}`);
  ["oceanRect", "clipRect"].forEach((id) => {
    const node = document.getElementById(id);
    node.setAttribute("width", String(mapSize.width));
    node.setAttribute("height", String(mapSize.height));
  });
  document.getElementById("mapCredit").setAttribute("y", String(mapSize.height - 16));
}

function buildBundledAirportTable() {
  const bundled = window.BUNDLED_AIRPORTS || {};
  const table = Object.fromEntries(
    Object.entries(bundled).map(([code, airport]) => [
      code,
      {
        name: airport[0],
        city: airport[1],
        country: airport[2],
        lat: airport[3],
        lon: airport[4]
      }
    ])
  );

  for (const [code, override] of Object.entries(airportOverrides)) {
    table[code] = {
      ...(table[code] || {}),
      ...override,
      country: override.country || table[code]?.country || fallbackCountry(code)
    };
  }
  return table;
}

function fallbackCountry(code) {
  const countries = {
    CN: ["PEK", "HSF", "PKX", "PVG", "SHA", "DLC", "HRB", "CGQ", "MDG", "SHE", "FOC", "YIH", "WUH", "TNA", "CAN", "SZX", "TSN", "ZUH", "CTU", "TFU", "CKG", "XIY", "KMG", "HGH", "NKG", "TAO", "XMN", "YNT"],
    HK: ["HKG"],
    MO: ["MFM"],
    TW: ["TPE", "KHH"],
    JP: ["NRT", "HND", "UKB", "KIX"],
    KR: ["CJU", "ICN", "GMP", "PUS"],
    SG: ["SIN"],
    TH: ["BKK", "HKT", "CNX"],
    MY: ["KUL", "PEN", "TWU"],
    PH: ["CEB"],
    AE: ["DXB"],
    GB: ["LHR"],
    FR: ["CDG"],
    DE: ["FRA"],
    US: ["JFK", "LAX", "SFO"],
    AU: ["SYD"]
  };
  return Object.entries(countries).find(([, codes]) => codes.includes(code))?.[0] || "";
}

function drawBaseMap() {
  graticuleLayer.replaceChildren();

  for (let lon = -150; lon <= 180; lon += 30) {
    const x = project(0, lon).x;
    graticuleLayer.append(createSvg("line", { x1: x, y1: 0, x2: x, y2: mapSize.height, class: "grid-line" }));
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = mapView ? project(lat, 0).y : ((90 - lat) / 180) * mapSize.height;
    graticuleLayer.append(createSvg("line", { x1: 0, y1: y, x2: mapSize.width, y2: y, class: "grid-line" }));
  }
}

// A view owns its world copy. Prefer a cut opposite the center, shifting it
// away from flights so a regional route never stretches across the whole map.
function mapExtent(codes, routes, center) {
  const locations = codes.map((code) => airports[code]);
  const spans = [];
  const preferred = center.lon - 180;
  const seen = new Set();
  for (const route of routes) {
    const pair = [route.from, route.to].sort().join("-");
    if (seen.has(pair)) continue;
    seen.add(pair);
    const from = airports[route.from];
    const to = airports[route.to];
    const long = airportDistanceKm(from, to) >= geographicRouteMinimumKm;
    const path = long ? geographicRouteLocations(from, to) : [from, to];
    if (long) locations.push(...path);
    let last = from.lon, low = last, high = last;
    for (const point of path) {
      last = unwrapMapLongitude(point.lon, last - 180);
      low = Math.min(low, last);
      high = Math.max(high, last);
    }
    spans.push([low, high]);
  }

  // Test the preferred cut and the gaps between adjacent endpoints.
  const lons = [...new Set(codes.map((c) => unwrapMapLongitude(airports[c].lon, preferred)))].sort((a, b) => a - b);
  const candidates = [preferred];
  for (let i = 0; i < lons.length; i++) {
    const next = lons[i + 1] ?? lons[0] + 360;
    const padding = Math.min(5, (next - lons[i]) / 2);
    candidates.push(unwrapMapLongitude(lons[i] + padding, preferred - 180),
      unwrapMapLongitude(next - padding, preferred - 180));
  }
  let west = preferred, best = Infinity, crossesEdge = false;
  for (const cut of candidates) {
    let penalty = 0;
    for (const [low, high] of spans) {
      if (unwrapMapLongitude(low, cut) + high - low >= cut + 360) {
        penalty = Math.max(penalty, high - low > 60 ? 35 : 200);
      }
    }
    const cost = Math.abs(cut - preferred) + penalty;
    if (cost < best) {
      west = cut;
      best = cost;
      crossesEdge = penalty > 0;
    }
    if (!cost) break;
  }

  const points = locations.map(({ lat, lon }) => lonLatToWorld(lat, unwrapMapLongitude(lon, west), 0));
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const { x, y } of points) {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }
  return { west, crossesEdge, minX, minY, maxX, maxY, points: points.slice(0, codes.length) };
}

function calculateMapView(airportCodes, {
  focus = false, exporting = false, size = mapSize, routes = visibleRoutes,
  controls = exporting ? [] : mapControlBoxes(), minZoom = minimumMapZoom()
} = {}) {
  const codes = [...airportCodes];
  const legs = focus ? routes.filter((r) => codes.includes(r.from) && codes.includes(r.to)) : routes;
  const center = trafficCenter(legs, focus ? "auto" : centerSelect.value);
  const anchor = lonLatToWorld(center.lat, center.lon, 0);
  if (!codes.length) {
    const zoom = center.id ? Math.max(minZoom, 3.5) : minZoom;
    return { zoom, west: center.lon - 180, fitted: true,
      originX: anchor.x * 2 ** zoom - size.width / 2, originY: anchor.y * 2 ** zoom - size.height / 2 };
  }
  const { west, crossesEdge, minX, minY, maxX, maxY, points } = mapExtent(codes, legs, center);
  // A split transoceanic path should meet both frame edges, including on posters.
  if (crossesEdge) minZoom = Math.max(minZoom, Math.log2(size.width / 256));
  const radius = Number(airportSizeInput.value) + 2;
  const midX = (minX + maxX) / 2, midY = (minY + maxY) / 2;
  const targetX = focus ? midX : lonLatToWorld(center.lat, unwrapMapLongitude(center.lon, west), 0).x;
  const targetY = focus ? midY : anchor.y;
  const halfWidth = size.width * 0.44, halfHeight = size.height * 0.38;
  // Keep the busiest region centered. Allow a small shift before zooming
  // farther out, and keep the full route envelope visible at the zoom floor.
  for (let zoom = Math.max(8, minZoom); ; zoom = Math.max(minZoom, zoom - 0.125)) {
    const scale = 2 ** zoom;
    const fit = (target, low, high, half) => (high - low) * scale > 2 * half
      ? (low + high) * scale / 2 : clamp(target * scale, high * scale - half, low * scale + half);
    const x = fit(targetX, minX, maxX, halfWidth);
    const y = fit(targetY, minY, maxY, halfHeight);
    const view = { zoom, west, originX: x - size.width / 2, originY: y - size.height / 2, fitted: !focus };
    if (zoom === minZoom) {
      if (crossesEdge) view.originX = lonLatToWorld(0, west, zoom).x;
      return view;
    }
    if (crossesEdge) continue;
    if ((maxX - minX) * scale > 2 * halfWidth || (maxY - minY) * scale > 2 * halfHeight) continue;
    if (Math.abs(x - targetX * scale) > size.width * 0.07 || Math.abs(y - targetY * scale) > size.height * 0.13) continue;
    const covered = controls.some((box) => points.some((p) =>
      p.x * scale - view.originX > box.x1 - radius && p.x * scale - view.originX < box.x2 + radius &&
      p.y * scale - view.originY > box.y1 - radius && p.y * scale - view.originY < box.y2 + radius));
    if (!covered) return view;
  }
}

function redrawMap({ exporting = false, routes = visibleRoutes, codes = currentAirportCodes } = {}) {
  animationRunId += 1;
  setAnimationPlaying(false);
  clearAnimationLayer();
  heatmapLayer.style.display = "";
  heatLegendLayer.style.display = "";
  routeLayer.style.display = heatmapToggle.checked ? "none" : "";
  airportLayer.style.display = "";
  applyMapStyle();
  drawCountryOutlines();
  drawBaseMap();
  drawHeatmap(routes);
  drawRoutes(routes);
  updateScale();
  drawAirports(codes, exporting);
  if (!exporting) drawFlightFocus();
  updateMapDescription();
  updateZoomButtons();
}

function updateScale() {
  // Ground distance at the center latitude in the Mercator preview.
  const world = 256 * 2 ** mapView.zoom;
  const centerY = (mapView.originY + mapSize.height / 2) / world;
  const kmPerPixel = 40030 / world / Math.cosh(Math.PI * (1 - 2 * Math.min(1, Math.max(0, centerY))));
  const cssKm = kmPerPixel * mapSize.width / svg.clientWidth;
  const unit = 10 ** Math.floor(Math.log10(cssKm * 110));
  const km = [5, 2, 1].find((n) => n * unit <= cssKm * 110) * unit;
  const scale = document.querySelector(".map-scale");
  scale.textContent = `${Number(km.toPrecision(2))} km`;
  scale.style.width = `${km / cssKm}px`;
}

function updateMapDescription() {
  const description = document.getElementById("mapDesc");
  description.textContent = heatmapToggle.checked
    ? tr("Airport activity by departures and arrivals. Nearby busy airports in one city share a heat spot when they overlap.", "显示按出发和到达次数计算的城市热力图。同城机场仅在当前比例下热区明显重叠时合并。")
    : tr("Flights by direction. Return and repeat flights are drawn separately.", "显示用户输入机场之间的有向航线。往返与重复航班均分别绘制。");
}

function updateModeControls() {
  const heatmapMode = heatmapToggle.checked;
  playAnimationBtn.disabled = heatmapMode;
  downloadVideoBtn.disabled = heatmapMode;
  playAnimationBtn.title = heatmapMode ? tr("Switch to Routes to play flights", "关闭热力图模式后播放航线动态") : tr("Play flights in order", "按航线顺序播放动态");
  downloadVideoBtn.title = heatmapMode ? tr("Switch to Routes to export a video", "关闭热力图模式后导出航线视频") : tr("Export flight animation", "导出航线动态视频");
  const routeModeButton = document.getElementById("routeModeBtn");
  routeModeButton.classList.toggle("is-active", !heatmapMode);
  routeModeButton.setAttribute("aria-pressed", String(!heatmapMode));
  routeModeButton.disabled = heatmapToggle.disabled;
  updateMapViewLabel();
}

function updateMapViewLabel() {
  const label = document.getElementById("mapViewLabel");
  label.hidden = activeFilter === "all" && mapScope.mode === "all";
  const status = activeFilter === "future" ? tr("Future", "未来") : tr("Flown", "已飞");
  const count = tr(flightCountText(visibleRoutes.length), `${visibleRoutes.length} 次飞行`);
  label.textContent = activeFilter === "all" ? count : `${status} · ${count}`;
}

function getMapStyle() {
  const routeColor = routeColorInput.value;
  return {
    routeColor,
    oceanColor: oceanColorInput.value,
    landColor: landColorInput.value,
    countryColor: countryColorInput.value,
    countryOpacity: Number(countryOpacityInput.value),
    airportColor: airportColorInput.value,
    routeWidth: Number(routeWidthInput.value),
    airportSize: Number(airportSizeInput.value),
    labelSize: Number(labelSizeInput.value)
  };
}

function applyMapStyle() {
  const style = getMapStyle();
  svg.style.setProperty("--country-color", hexToRgba(style.countryColor, style.countryOpacity));
  svg.style.setProperty("--airport-color", style.airportColor);
  svg.style.setProperty("--route-color", style.routeColor);
  svg.style.setProperty("--route-width", `${style.routeWidth}`);
  svg.style.setProperty("--airport-size", `${style.airportSize}`);
  document.getElementById("oceanRect").setAttribute("fill", style.oceanColor);
  countryLayer.setAttribute("fill", style.landColor);
  document.querySelector("#arrow path").setAttribute("fill", style.routeColor);
}

function resetMapStyle() {
  routeColorInput.value = defaultMapStyle.routeColor;
  oceanColorInput.value = defaultMapStyle.oceanColor;
  landColorInput.value = defaultMapStyle.landColor;
  countryColorInput.value = defaultMapStyle.countryColor;
  airportColorInput.value = defaultMapStyle.airportColor;
  routeWidthInput.value = defaultMapStyle.routeWidth;
  airportSizeInput.value = defaultMapStyle.airportSize;
  labelSizeInput.value = defaultMapStyle.labelSize;
  countryOpacityInput.value = defaultMapStyle.countryOpacity;
  updateStyleOutputs();
  redrawMap();
}

function updateStyleOutputs() {
  routeWidthOutput.value = Number(routeWidthInput.value).toFixed(2).replace(/0$/, "").replace(/\.0$/, "");
  airportSizeOutput.value = Number(airportSizeInput.value).toFixed(1).replace(/\.0$/, "");
  labelSizeOutput.value = `${labelSizeInput.value} px`;
  countryOpacityOutput.value = `${Math.round(Number(countryOpacityInput.value) * 100)}%`;
}

function setRouteFilter(filter) {
  setSystemMessage("animation", "");
  activeFilter = filter;
  filterButtons.forEach((button) => {
    const active = button.dataset.filter === activeFilter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  applyRouteFilter(false);
}

function hexToRgb(hex) {
  const normalized = hex.replace("#", "");
  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16)
  };
}

function hexToRgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function loadCountryOutlines() {
  try {
    const atlas = window.BUNDLED_WORLD_ATLAS;
    if (!atlas?.objects?.countries || !window.topojson?.feature) {
      throw new Error("bundled map data unavailable");
    }
    countryFeatures = projectCountries(atlas);
    drawCountryOutlines();
    setSystemMessage("country-data", "");
  } catch {
    setSystemMessage("country-data", tr("Country outlines are missing. Rebuild the map data.", "本地国家轮廓数据缺失，请重新生成地图数据"));
  }
}

function projectCountries(atlas) {
  return topojson.feature(atlas, atlas.objects.countries).features.flatMap(({ geometry }) => {
    if (!geometry) return [];
    const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
    return polygons.map((polygon) => polygon.map(projectCountryRing));
  });
}

// Unwrap each ring before filling it. Pacific islands can include both
// -180 and +180, and Antarctica winds once around the south pole.
function projectCountryRing(ring) {
  const points = [];
  for (const [lon, lat] of ring) {
    const point = lonLatToWorld(lat, lon, 0);
    const previous = points.at(-1);
    if (previous) point.x += 256 * Math.round((previous.x - point.x) / 256);
    points.push(point);
  }
  if (Math.abs(points[0].x - points.at(-1).x) > 128) {
    points.push({ x: points.at(-1).x, y: 256 }, { x: points[0].x, y: 256 });
  }
  return points;
}

function drawCountryOutlines() {
  countryLayer.replaceChildren();
  if (!mapView || !countryFeatures.length) return;
  for (const d of countryPaths(countryFeatures, mapView, mapSize)) {
    countryLayer.append(createSvg("path", { d, class: "country-outline", "fill-rule": "evenodd" }));
  }
}

function* countryPaths(features, view, size) {
  const scale = 2 ** view.zoom;
  const worldSize = 256 * scale;
  for (const rings of features) {
    const xs = rings[0].map((p) => p.x * scale - view.originX);
    const first = Math.ceil(-Math.max(...xs) / worldSize);
    const last = Math.floor((size.width - Math.min(...xs)) / worldSize);
    for (let copy = first; copy <= last; copy += 1) {
      const paths = [];
      for (const ring of rings) {
        const points = ring.map(({ x, y }) => `${(x * scale + copy * worldSize - view.originX).toFixed(1)},${(y * scale - view.originY).toFixed(1)}`);
        paths.push(`M${points.join(" ")}Z`);
      }
      yield paths.join(" ");
    }
  }
}

function parseRoutes(text) {
  const errors = [];
  const routes = [];
  text.split(/\n|,/).forEach((raw, index) => {
    const line = raw.trim().toUpperCase();
    if (!line) return;
    const match = line.match(/^([A-Z]{3})\s*(?:-|→|>|TO)\s*([A-Z]{3})(?:\s+(.*))?$/);
    if (!match) {
      errors.push(tr(`Line ${index + 1}: invalid format: ${raw.trim()}`, `第 ${index + 1} 行格式无法识别：${raw.trim()}`));
      return;
    }
    const [, from, to, tagText = ""] = match;
    const tags = tagText.replace(/\bMSN[:： -]*([0-9]+)\b/g, "MSN$1").split(/\s+/).filter(Boolean);
    const distance = tags.find((tag) => /^\d{1,5}(?:\.\d+)?(?:KM|公里)$/.test(tag));
    if (from === to) {
      errors.push(tr(`Line ${index + 1}: both airports are ${from}`, `第 ${index + 1} 行起降机场相同：${from}`));
      return;
    }
    if (!airports[from] || !airports[to]) {
      errors.push(tr(`Line ${index + 1}: unknown airport: `, `第 ${index + 1} 行缺少机场坐标：`) + [from, to].filter((code) => !airports[code]).join(", "));
      return;
    }
    const serial = tags.find(tag => /^MSN\d+$/.test(tag))?.slice(3) || "";
    const registration = tags.find(tag => /^#[A-Z0-9][A-Z0-9-]*$/.test(tag))?.slice(1).replaceAll("-", "") || "";
    const aircraft = tags.find(tag => /^@[A-Z0-9][A-Z0-9().-]*$/.test(tag))?.slice(1) || "";
    const year = tags.find((tag) => /^[1-9]\d{3}$/.test(tag)) || "";
    routes.push({
      from,
      to,
      ordinal: routes.length + 1,
      year,
      distanceKm: parseFloat(distance) || null,
      aircraft,
      registration,
      serial,
      future: tags.includes("FUTURE") || tags.includes("未来")
    });
  });
  return { routes, errors };
}

function updateYearOptions(routes) {
  const { options } = scopeOptions(routes);
  const available = new Set(options.map((o) => o.value));
  if (mapScope.mode === "multiple") {
    mapScope.years = mapScope.years.filter((year) => available.has(year));
    if (!mapScope.years.length) mapScope = { mode: "all" };
  }
  if (!available.has(mapScope.mode) || (mapScope.mode === "range" &&
    (!available.has(mapScope.start) || !available.has(mapScope.end)))) {
    mapScope = { mode: "all" };
  }

  // Keep the action available even when the user reopens the same kind of filter.
  const advanced = isAdvancedScope(mapScope.mode);
  const label = scopeTitle(mapScope, true);
  if (advanced) {
    const current = new Option(label, "current");
    current.hidden = true;
    options.unshift(current);
  }
  yearFilter.replaceChildren(...options);
  yearFilter.value = advanced ? "current" : mapScope.mode;
  yearFilter.title = mapScope.mode === "multiple" ? scopeTitle(mapScope) : label;
  yearFilter.setAttribute("aria-label", tr("Filter flights: ", "航线筛选：") + yearFilter.title);
  const manifestYear = document.getElementById("manifestYear");
  manifestYear.hidden = mapScope.mode === "all";
  manifestYear.textContent = label;
}

function routePath(fromAirport, toAirport, routeIndex, laneSpec = {}, view = mapView) {
  const lonGap = Math.abs(unwrapMapLongitude(fromAirport.lon, view.west) - unwrapMapLongitude(toAirport.lon, view.west));
  if (airportDistanceKm(fromAirport, toAirport) >= geographicRouteMinimumKm || lonGap > 180) {
    return geographicRoutePath(fromAirport, toAirport, laneSpec, view);
  }
  const laneOffset = laneSpec.offset || 0;
  const ovalPair = Boolean(laneSpec.oval);
  const a = project(fromAirport.lat, fromAirport.lon, view);
  const b = project(toAirport.lat, toAirport.lon, view);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const distance = Math.hypot(dx, dy);
  const normalX = -dy / (distance || 1);
  const normalY = dx / (distance || 1);
  const zoomCompression = Math.max(0.34, Math.min(1, (view.zoom - 1.8) / 4.2));
  const shortRouteFactor = Math.max(0.22, Math.min(1, distance / 180));
  const minimumArc = 8 + 16 * zoomCompression * shortRouteFactor;
  const maximumArc = 46 + 72 * zoomCompression;
  const arc = Math.min(maximumArc, Math.max(minimumArc, distance * 0.16 * shortRouteFactor));
  const side = routeIndex % 2 === 0 ? 1 : -1;
  const transPacific = isTransPacific(fromAirport, toAirport);
  const laneSide = laneOffset ? Math.sign(laneOffset) : side;
  const laneMagnitude = Math.max(1, Math.abs(laneOffset));
  const curveSide = transPacific ? northwardSide(normalY) : laneSide;
  const northLift = transPacific
    ? Math.min(180, Math.max(72, distance * 0.38)) * zoomCompression
    : ovalPair ? 0 : Math.min(32, distance * 0.04);
  const laneSpacing = Math.max(6, Math.min(18, distance * 0.035) * zoomCompression * shortRouteFactor);
  const ovalArc = ovalPair
    ? Math.max(4, Math.min(arc * 1.65, distance * 0.32 + 4 * zoomCompression))
    : arc;
  const curveAmount = transPacific
    ? arc * curveSide + laneOffset * laneSpacing
    : curveSide * (ovalArc + (laneMagnitude - 1) * laneSpacing);
  const mx = (a.x + b.x) / 2 + normalX * curveAmount;
  const my = (a.y + b.y) / 2 + normalY * curveAmount - northLift;
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

function isTransPacific(fromAirport, toAirport) {
  const eastAsiaToNorthAmerica =
    fromAirport.lon > 95 && fromAirport.lon < 150 && toAirport.lon < -50 && toAirport.lon > -170;
  const northAmericaToEastAsia =
    toAirport.lon > 95 && toAirport.lon < 150 && fromAirport.lon < -50 && fromAirport.lon > -170;
  return eastAsiaToNorthAmerica || northAmericaToEastAsia;
}

function geographicRouteLocations(from, to) {
  const northAmerica = from.lon < 0 ? from : to;
  if (isTransPacific(from, to) && northAmerica.lon > -100) {
    // The Pacific path must not depend on the chosen map center.
    const fromLon = unwrapMapLongitude(from.lon, 0);
    const toLon = unwrapMapLongitude(to.lon, 0);
    const controlLatitude = 2 * 62 - (from.lat + to.lat) / 2;
    return Array.from({ length: 129 }, (_, index) => {
      const t = index / 128;
      return {
        lat: (1 - t) ** 2 * from.lat + 2 * (1 - t) * t * controlLatitude + t ** 2 * to.lat,
        lon: fromLon + (toLon - fromLon) * t
      };
    });
  }
  return greatCircleLocations(from, to);
}

function greatCircleLocations(from, to) {
  const toVector = (airport) => {
    const lat = airport.lat * Math.PI / 180;
    const lon = airport.lon * Math.PI / 180;
    return [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)];
  };
  const a = toVector(from);
  const b = toVector(to);
  const angle = Math.acos(Math.max(-1, Math.min(1, a.reduce((sum, value, index) => sum + value * b[index], 0))));
  const steps = Math.max(48, Math.ceil(angle * 64));
  // Spherical interpolation keeps long flights on their geographic north/south course.
  return Array.from({ length: steps + 1 }, (_, index) => {
    if (index === 0) return { lat: from.lat, lon: from.lon };
    if (index === steps) return { lat: to.lat, lon: to.lon };
    const t = index / steps;
    if (Math.abs(Math.sin(angle)) < 1e-8) {
      const deltaLon = ((to.lon - from.lon + 540) % 360) - 180;
      return { lat: from.lat + (to.lat - from.lat) * t, lon: from.lon + deltaLon * t };
    }
    const firstWeight = Math.sin((1 - t) * angle) / Math.sin(angle);
    const secondWeight = Math.sin(t * angle) / Math.sin(angle);
    const [x, y, z] = a.map((value, axis) => value * firstWeight + b[axis] * secondWeight);
    return {
      lat: Math.atan2(z, Math.hypot(x, y)) * 180 / Math.PI,
      lon: Math.atan2(y, x) * 180 / Math.PI
    };
  });
}

function geographicRoutePath(from, to, laneSpec, view) {
  const points = geographicRouteLocations(from, to).map((location) => project(location.lat, location.lon, view));
  const laneSpacing = Math.max(2, Math.min(8, 2 ** (view.zoom - 1)));
  const commands = [];
  const worldSize = 256 * 2 ** view.zoom;
  const left = lonLatToWorld(0, view.west, view.zoom).x - view.originX;
  const wrappedDelta = (dx) => dx - Math.round(dx / worldSize) * worldSize;
  let last;
  points.forEach((point, index) => {
    const previous = points[Math.max(0, index - 1)];
    const next = points[Math.min(points.length - 1, index + 1)];
    const dx = wrappedDelta(next.x - previous.x);
    const dy = next.y - previous.y;
    const length = Math.hypot(dx, dy) || 1;
    const offset = (laneSpec.offset || 0) * laneSpacing * Math.sin(Math.PI * index / (points.length - 1));
    const x = point.x - dy / length * offset;
    const y = point.y + dx / length * offset;
    if (last && Math.abs(x - last.x) > worldSize / 2) {
      const eastbound = x < last.x;
      const edge = left + (eastbound ? worldSize : 0);
      const dx = wrappedDelta(x - last.x);
      const fraction = dx ? Math.min(1, Math.max(0, (edge - last.x) / dx)) : 0;
      const edgeY = (last.y + fraction * (y - last.y)).toFixed(1);
      commands.push(`L ${edge.toFixed(1)} ${edgeY} M ${(left + (eastbound ? 0 : worldSize)).toFixed(1)} ${edgeY}`);
    }
    commands.push(`${index ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`);
    last = { x, y };
  });
  return commands.join(" ");
}

function northwardSide(normalY) {
  return normalY <= 0 ? 1 : -1;
}

function drawRoutes(routes) {
  routeLayer.replaceChildren();
  const directions = [];

  for (const { route, d } of buildVisibleRoutePaths(routes)) {
    const path = createSvg("path", {
      d,
      class: "route-line",
      opacity: 0.88
    });
    routeLayer.append(createSvg("path", { d, class: "route-halo" }), path);
    if (airportDistanceKm(airports[route.from], airports[route.to]) > 6000) {
      addDirectionMarker(path, directions);
    }
  }
  for (const { icon } of directions) routeLayer.append(icon);
}

function directionMarker(path, directions) {
  const length = path.getTotalLength();
  if (length < 240) return;
  const distance = length * 0.61;
  const point = path.getPointAtLength(distance);
  if (directions.some(({ x, y }) => Math.hypot(point.x - x, point.y - y) < 36)) return;
  const next = path.getPointAtLength(distance + 2);
  const angle = Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI + 45;
  return { x: point.x, y: point.y, angle };
}

function addDirectionMarker(path, directions) {
  if (!window.lucide) return;
  const point = directionMarker(path, directions);
  if (!point) return;
  const icon = createSvg("g", {
    transform: `translate(${point.x} ${point.y}) rotate(${point.angle}) translate(-12 -12)`,
    "data-x": point.x, "data-y": point.y,
    class: "route-plane"
  });
  const plane = lucide.createElement(lucide.Plane);
  plane.setAttribute("fill", routeColorInput.value);
  plane.setAttribute("stroke", "#fff");
  plane.setAttribute("stroke-width", "1.4");
  icon.append(plane);
  directions.push({ icon, x: point.x, y: point.y });
}

function buildAirportTraffic(routes) {
  const traffic = new Map();
  for (const route of routes) {
    const from = traffic.get(route.from) || { departures: 0, arrivals: 0, total: 0 };
    from.departures += 1;
    from.total += 1;
    traffic.set(route.from, from);

    const to = traffic.get(route.to) || { departures: 0, arrivals: 0, total: 0 };
    to.arrivals += 1;
    to.total += 1;
    traffic.set(route.to, to);
  }
  return traffic;
}

function drawHeatmap(routes) {
  heatmapLayer.replaceChildren();
  heatLegendLayer.replaceChildren();
  if (!heatmapToggle.checked || !routes.length) {
    heatmapLayer.style.display = "none";
    heatLegendLayer.style.display = "none";
    return;
  }

  const traffic = buildAirportTraffic(routes);
  const maxAirportTraffic = Math.max(...[...traffic.values()].map((counts) => counts.total));
  const entries = buildCityHeatEntries(traffic, maxAirportTraffic)
    .sort((left, right) => left.total - right.total);
  const maxCount = Math.max(...entries.map((entry) => entry.total));
  const zoomCompression = Math.max(0.38, Math.min(1, (mapView.zoom - 1.75) / 3.75));

  for (const entry of entries) {
    const intensity = maxCount > 1 ? (entry.total - 1) / (maxCount - 1) : 0;
    const radius = heatRadius(intensity, zoomCompression);
    const color = heatColor(intensity);
    const airportCodes = entry.codes.join(" / ");
    const city = locale.zh ? entry.city : airportCityEnglish(entry.codes[0]);
    const accessibleLabel = tr(
      `${city} (${airportCodes}): ${entry.total} total (departures: ${entry.departures}, arrivals: ${entry.arrivals})`,
      `${city}（${airportCodes}）：${entry.total} 次（出发 ${entry.departures} / 到达 ${entry.arrivals}）`
    );
    const group = createSvg("g", {
      class: "city-heat",
      "data-city": city,
      "data-airports": entry.codes.join(","),
      "data-traffic": entry.total,
      role: "img",
      "aria-label": accessibleLabel
    });
    const title = createSvg("title");
    title.textContent = accessibleLabel;
    group.append(
      title,
      createSvg("circle", {
        cx: entry.x,
        cy: entry.y,
        r: radius.toFixed(1),
        fill: color,
        opacity: (0.13 + intensity * 0.18).toFixed(2),
        class: "heat-glow"
      }),
      createSvg("circle", {
        cx: entry.x,
        cy: entry.y,
        r: Math.max(4, radius * 0.38).toFixed(1),
        fill: color,
        opacity: (0.24 + intensity * 0.34).toFixed(2),
        class: "heat-core"
      }),
      createSvg("circle", {
        cx: entry.x,
        cy: entry.y,
        r: radius.toFixed(1),
        fill: "transparent",
        class: "heat-hit"
      })
    );
    heatmapLayer.append(group);
  }

  drawHeatLegend(maxCount);
}

function buildCityHeatEntries(traffic, maxAirportTraffic) {
  const cities = new Map();
  const zoomCompression = Math.max(0.38, Math.min(1, (mapView.zoom - 1.75) / 3.75));
  for (const [code, counts] of traffic) {
    const airport = airports[code];
    const city = (airport.city || airport.name || code).trim();
    const country = airport.country || "";
    const key = city ? `${country}|${city.toLocaleLowerCase()}` : `${country}|${code}`;
    const point = project(airport.lat, airport.lon);
    const entry = cities.get(key) || { city, members: [] };
    entry.members.push({
      code,
      departures: counts.departures,
      arrivals: counts.arrivals,
      total: counts.total,
      x: point.x,
      y: point.y,
      radius: heatRadius(
        maxAirportTraffic > 1 ? (counts.total - 1) / (maxAirportTraffic - 1) : 0,
        zoomCompression
      )
    });
    cities.set(key, entry);
  }

  return [...cities.values()].flatMap(({ city, members }) => {
    const frequentMembers = members.filter((member) => member.total >= heatMergeMinimumTraffic);
    const infrequentMembers = members.filter((member) => member.total < heatMergeMinimumTraffic);
    const clusters = clusterOverlappingHeatMembers(frequentMembers);
    return [
      ...clusters.map((cluster) => heatEntryFromMembers(city, cluster)),
      ...infrequentMembers.map((member) => heatEntryFromMembers(city, [member]))
    ];
  });
}

function clusterOverlappingHeatMembers(members) {
  const remaining = new Set(members);
  const clusters = [];

  while (remaining.size) {
    const seed = remaining.values().next().value;
    remaining.delete(seed);
    const cluster = [seed];
    const queue = [seed];

    while (queue.length) {
      const current = queue.shift();
      for (const candidate of [...remaining]) {
        const distance = Math.hypot(candidate.x - current.x, candidate.y - current.y);
        const overlapDistance = (candidate.radius + current.radius) * 0.78;
        if (distance > overlapDistance) continue;
        remaining.delete(candidate);
        cluster.push(candidate);
        queue.push(candidate);
      }
    }
    clusters.push(cluster);
  }
  return clusters;
}

function heatEntryFromMembers(city, members) {
  const total = members.reduce((sum, member) => sum + member.total, 0);
  return {
    city,
    codes: members.map((member) => member.code).sort(),
    departures: members.reduce((sum, member) => sum + member.departures, 0),
    arrivals: members.reduce((sum, member) => sum + member.arrivals, 0),
    total,
    x: members.reduce((sum, member) => sum + member.x * member.total, 0) / total,
    y: members.reduce((sum, member) => sum + member.y * member.total, 0) / total
  };
}

function heatColor(intensity) {
  const hue = Math.round(46 - intensity * 42);
  const lightness = Math.round(58 - intensity * 10);
  return `hsl(${hue}, 86%, ${lightness}%)`;
}

function heatRadius(intensity, zoomCompression) {
  return (11 + Math.sqrt(Math.max(0, intensity)) * 31) * zoomCompression;
}

function drawHeatLegend(maxCount) {
  const x = mapSize.width - 184;
  const y = mapSize.height - 26;
  const lowColor = heatColor(0);
  const hotColor = heatColor(1);
  heatLegendLayer.append(
    createSvg("rect", { x: x - 10, y: y - 20, width: 176, height: 28, rx: 6, class: "heat-legend-bg" }),
    createSvg("circle", { cx: x, cy: y - 3, r: 5, fill: lowColor, opacity: 0.6 }),
    createSvg("circle", { cx: x + 18, cy: y - 3, r: 7, fill: hotColor, opacity: 0.82 }),
    createSvg("text", { x: x + 32, y, class: "heat-legend-text" })
  );
  const range = maxCount === 1 ? "1" : `1–${maxCount}`;
  heatLegendLayer.lastElementChild.textContent = tr(`Visits: ${range}`, `城市热度 ${range} 次`);
}

function buildRouteLaneIndexes(routes) {
  const groups = new Map();
  routes.forEach((route) => {
    const groupKey = [route.from, route.to].sort().join("-");
    if (!groups.has(groupKey)) groups.set(groupKey, []);
    groups.get(groupKey).push(route);
  });

  const lanes = new Map();
  for (const groupRoutes of groups.values()) {
    if (groupRoutes.length === 1) {
      lanes.set(groupRoutes[0], { offset: 0, oval: false });
      continue;
    }
    const sortedCodes = [groupRoutes[0].from, groupRoutes[0].to].sort();
    const distanceKm = airportDistanceKm(airports[sortedCodes[0]], airports[sortedCodes[1]]);
    const ovalPair = groupRoutes.length === 2 && distanceKm <= 1800;
    const physicalOffsets = symmetricLaneOffsets(groupRoutes.length);

    groupRoutes.forEach((route, index) => {
      const orientation = route.from === sortedCodes[0] ? 1 : -1;
      lanes.set(route, {
        offset: physicalOffsets[index] * orientation,
        oval: ovalPair
      });
    });
  }
  return lanes;
}

function symmetricLaneOffsets(count) {
  return Array.from({ length: count }, (_, index) => {
    const magnitude = Math.floor(index / 2) + 1;
    return (index % 2 === 0 ? -1 : 1) * magnitude;
  });
}

function airportDistanceKm(fromAirport, toAirport) {
  const toRadians = (degrees) => (degrees * Math.PI) / 180;
  const lat1 = toRadians(fromAirport.lat);
  const lat2 = toRadians(toAirport.lat);
  const deltaLat = lat2 - lat1;
  const deltaLon = toRadians(toAirport.lon - fromAirport.lon);
  const a = Math.sin(deltaLat / 2) ** 2
    + Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function buildVisibleRoutePaths(routes = visibleRoutes, view = mapView) {
  const laneIndexes = buildRouteLaneIndexes(routes);
  return routes.map((route, index) => ({
    route,
    index,
    d: routePath(
      airports[route.from],
      airports[route.to],
      index,
      laneIndexes.get(route),
      view
    )
  }));
}

function clearAnimationLayer() {
  animationLayer.replaceChildren();
}

function playRouteAnimation() {
  setSystemMessage("animation", "");
  if (heatmapToggle.checked) {
    setSystemMessage("animation", tr("Switch to Routes to play flights.", "请先关闭热力图模式，再播放航线动态"));
    return;
  }
  const routePaths = buildVisibleRoutePaths();
  if (!routePaths.length) {
    setSystemMessage("animation", tr("No flights to play with these filters.", "当前筛选没有可播放的航线"));
    return;
  }

  if (activeFlight !== null) fitMap();
  const runId = ++animationRunId;
  setAnimationPlaying(true);
  clearAnimationLayer();
  heatmapLayer.style.display = "none";
  heatLegendLayer.style.display = "none";
  routeLayer.style.display = "none";
  airportLayer.style.display = "none";

  const routeGroup = createSvg("g", { class: "animated-routes" });
  const airportGroup = createSvg("g", { class: "animated-airports" });
  const plane = createSvg("circle", { r: 6, class: "animated-plane" });
  plane.style.visibility = "hidden";
  const label = createSvg("text", { class: "animated-label", x: 0, y: 0 });
  animationLayer.append(routeGroup, airportGroup, plane, label);

  let routeIndex = 0;
  const duration = 900;
  const transitionDuration = 650;
  const arrivalPause = 350;
  const seenAirports = new Set();

  function revealAirport(code) {
    if (seenAirports.has(code)) return;
    seenAirports.add(code);
    const airport = airports[code];
    const point = project(airport.lat, airport.lon);
    const airportSize = getMapStyle().airportSize;
    airportGroup.append(createSvg("circle", {
      cx: point.x,
      cy: point.y,
      r: airportSize,
      "data-airport": code,
      class: "animated-airport"
    }));
    copyAirportLabel(airportGroup, code);
  }

  function movePlaneToNextRoute(fromPoint, nextItem) {
    const nextAirport = airports[nextItem.route.from];
    const toPoint = project(nextAirport.lat, nextAirport.lon);
    const distance = Math.hypot(toPoint.x - fromPoint.x, toPoint.y - fromPoint.y);
    label.textContent = "";

    if (distance < 1) {
      setTimeout(() => {
        if (runId === animationRunId) requestAnimationFrame(animateRoute);
      }, transitionDuration);
      return;
    }

    function startTransition(startTime) {
      function transitionFrame(now) {
        if (runId !== animationRunId) return;
        const progress = Math.min(1, (now - startTime) / transitionDuration);
        const eased = easeInOut(progress);
        const x = fromPoint.x + (toPoint.x - fromPoint.x) * eased;
        const y = fromPoint.y + (toPoint.y - fromPoint.y) * eased;
        plane.setAttribute("cx", x.toFixed(1));
        plane.setAttribute("cy", y.toFixed(1));

        if (progress < 1) {
          requestAnimationFrame(transitionFrame);
        } else {
          setTimeout(() => {
            if (runId === animationRunId) requestAnimationFrame(animateRoute);
          }, arrivalPause);
        }
      }

      requestAnimationFrame(transitionFrame);
    }

    requestAnimationFrame(startTransition);
  }

  function animateRoute(startTime) {
    if (runId !== animationRunId) return;
    const item = routePaths[routeIndex];
    const animatedPath = createSvg("path", { d: item.d, class: "animated-route" });
    routeGroup.append(animatedPath);
    revealAirport(item.route.from);
    animatedPath.setAttribute("d", item.d);
    label.textContent = `${item.index + 1}. ${item.route.from} → ${item.route.to}`;

    const total = animatedPath.getTotalLength();
    animatedPath.setAttribute("stroke-dasharray", String(total));

    function frame(now) {
      if (runId !== animationRunId) return;
      const progress = Math.min(1, (now - startTime) / duration);
      const length = total * easeInOut(progress);
      const point = animatedPath.getPointAtLength(length);
      animatedPath.setAttribute("stroke-dashoffset", String(total - length));
      plane.setAttribute("cx", point.x.toFixed(1));
      plane.setAttribute("cy", point.y.toFixed(1));
      plane.style.visibility = "visible";
      label.setAttribute("x", String(Math.min(point.x + 12, mapSize.width - 140)));
      label.setAttribute("y", String(Math.max(point.y - 12, 22)));

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        revealAirport(item.route.to);
        routeIndex += 1;
        if (routeIndex < routePaths.length) {
          movePlaneToNextRoute(point, routePaths[routeIndex]);
        } else {
          setTimeout(() => {
            if (runId === animationRunId) {
              redrawMap();
            }
          }, transitionDuration);
        }
      }
    }

    requestAnimationFrame(frame);
  }

  setTimeout(() => {
    if (runId === animationRunId) requestAnimationFrame(animateRoute);
  }, 420);
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - ((-2 * t + 2) ** 2) / 2;
}

function copyAirportLabel(group, code) {
  const label = airportLayer.querySelector(`[data-code="${code}"]`);
  if (!label) return;
  const leader = airportLayer.querySelector(`[data-leader="${code}"]`);
  if (leader) group.prepend(leader.cloneNode(true));
  group.append(label.cloneNode(true));
}

function labelObstacles(exporting) {
  const boxes = [{ x1: 0, y1: mapSize.height - 38, x2: 160, y2: mapSize.height }];
  if (heatmapToggle.checked) {
    boxes.push({ x1: mapSize.width - 200, y1: mapSize.height - 50, x2: mapSize.width, y2: mapSize.height });
  } else {
    for (const icon of routeLayer.querySelectorAll(".route-plane")) {
      const x = Number(icon.dataset.x);
      const y = Number(icon.dataset.y);
      boxes.push({ x1: x - 13, y1: y - 13, x2: x + 13, y2: y + 13 });
    }
  }
  return exporting ? boxes : boxes.concat(mapControlBoxes());
}

function mapControlBoxes() {
  const boxes = [];
  const frame = svg.getBoundingClientRect();
  if (!frame.width || !frame.height) return boxes;
  const scale = mapSize.width / frame.width;
  for (const element of document.querySelectorAll(".map-toolbar > *, .zoom-controls, .map-scale")) {
    const rect = element.getBoundingClientRect();
    if (!rect.width) continue;
    boxes.push({
      x1: (rect.left - frame.left) * scale - 4,
      y1: (rect.top - frame.top) * scale - 4,
      x2: (rect.right - frame.left) * scale + 4,
      y2: (rect.bottom - frame.top) * scale + 4
    });
  }
  return boxes;
}

function drawAirports(airportCodes, exporting = false) {
  airportLayer.replaceChildren();
  const { airportSize, labelSize } = getMapStyle();
  const points = [];
  for (const code of airportCodes) {
    const airport = airports[code];
    const p = project(airport.lat, airport.lon);
    const marker = createSvg("g", { class: "airport-marker" });
    const dot = createSvg("circle", { cx: p.x, cy: p.y, r: airportSize, class: "airport-dot" });
    const title = createSvg("title");
    title.textContent = `${code} · ${airportDisplayName(code)}`;
    marker.append(title, dot);
    airportLayer.append(marker);
    if (p.x < 0 || p.x > mapSize.width || p.y < 0 || p.y > mapSize.height) continue;
    points.push({ code, marker, ...p });
  }
  if (!showCodesToggle.checked) return;
  const halfWidth = Math.ceil(labelSize * 1.25) + 2;
  const halfHeight = Math.ceil(labelSize * 0.625 + 0.75);
  const labels = layoutAirportLabels(points, airportSize, labelObstacles(exporting), halfWidth, halfHeight);
  for (const { code, x, y, label, marker } of labels) {
    const dx = label.x - x;
    const dy = label.y - y;
    const length = Math.hypot(dx, dy);
    const inset = Math.min((halfWidth - 1) / Math.abs(dx), (halfHeight - 1) / Math.abs(dy));
    const end = { x2: label.x - dx * inset, y2: label.y - dy * inset };
    const needsLeader = length * (1 - inset) > airportSize + 7;
    if (needsLeader) {
      airportLayer.prepend(createSvg("line", {
        class: "airport-leader", "data-leader": code,
        x1: x, y1: y, ...end,
        stroke: "#425d78", "stroke-width": 0.85, "stroke-opacity": 0.68, "pointer-events": "none"
      }));
    }
    const text = createSvg("text", {
      x: label.x, y: label.y + labelSize * 0.35, "text-anchor": "middle",
      "font-size": labelSize, "stroke-width": Math.min(4, labelSize * 0.3),
      class: "airport-label", "data-code": code
    });
    text.textContent = code;
    marker.append(text);
    if (!exporting) {
      // Draw the hovered pair above neighbouring dots, even at identical coordinates.
      marker.addEventListener("pointerenter", () => {
        const highlight = createSvg("g", { class: "airport-highlight", "pointer-events": "none" });
        highlight.append(createSvg("line", { x1: x, y1: y, ...end }));
        highlight.append(createSvg("circle", { cx: x, cy: y, r: airportSize, stroke: "white", "stroke-width": 1.7 }));
        airportLayer.append(highlight);
      });
      marker.addEventListener("pointerleave", () => airportLayer.querySelector(".airport-highlight")?.remove());
    }
  }
}

function layoutAirportLabels(points, airportSize, obstacles, halfWidth, halfHeight, {
  size = mapSize, originY = mapView.originY, compact = false
} = {}) {
  const radius = airportSize + (compact ? 2 : 3);
  const boxes = obstacles.slice();
  for (const { x, y } of points) {
    boxes.push({ x1: x - radius, y1: y - radius, x2: x + radius, y2: y + radius });
  }

  // Use slots on shared baselines that pan with the map. The slot size
  // includes the white text outline and changes with the chosen font.
  const rowHeight = 2 * halfHeight;
  const origin = compact ? halfHeight - 1 : originY % rowHeight;
  const rows = new Map();
  for (let row = Math.ceil((halfHeight + origin) / rowHeight); ; row++) {
    const y = row * rowHeight - origin;
    if (y > size.height - halfHeight) break;
    const blocks = boxes.filter((b) => b.y1 < y + halfHeight && b.y2 > y - halfHeight)
      .sort((a, b) => a.x1 - b.x1);
    blocks.push({ x1: size.width - 3, x2: size.width });
    rows.set(row, blocks);
  }

  // Compare the gap to the edge of the text, not the distance to its center.
  function gap(a, end) {
    const dx = Math.max(0, Math.abs(a.x - end.x) - halfWidth);
    const dy = Math.max(0, Math.abs(a.y - end.y) - halfHeight);
    return Math.hypot(dx, dy);
  }

  function place(point, evaluate) {
    let best = point.label ? evaluate(point, point.label) : Infinity;
    let slot;
    const row = Math.round((point.y + origin) / rowHeight);
    for (let step = 0; step <= 2 * (rows.size + 1); step++) {
      const offset = Math.ceil(step / 2) * (step % 2 ? -1 : 1);
      const y = (row + offset) * rowHeight - origin;
      if (Math.abs(y - point.y) > best + rowHeight + halfHeight) break;
      const occupied = rows.get(row + offset);
      if (!occupied) continue;
      let left = 3;
      for (const block of occupied) {
        if (block === point.label) continue;
        if (block.x1 - left >= 2 * halfWidth) {
          const x = Math.max(left + halfWidth, Math.min(block.x1 - halfWidth, point.x));
          const cost = evaluate(point, { x, y });
          if (cost < best) {
            best = cost;
            slot = { x, y, x1: x - halfWidth, x2: x + halfWidth, row: row + offset };
          }
        }
        left = Math.max(left, block.x2);
      }
    }
    if (!slot) return;
    if (point.label) {
      const old = rows.get(point.label.row);
      old.splice(old.indexOf(point.label), 1);
    }
    point.label = slot;
    const occupied = rows.get(slot.row);
    occupied.splice(occupied.findIndex((b) => b.x1 >= slot.x2), 0, slot);
  }

  for (const point of points) {
    place(point, gap);
    if (!point.label && !compact) {
      // A short viewport may need the edge rows. Repack with tighter margins
      // before allowing overlap; never shrink the selected font or drop a code.
      for (const p of points) delete p.label;
      return layoutAirportLabels(points, airportSize, obstacles, halfWidth - 2, halfHeight - 0.5, { size, originY, compact: true });
    }
  }
  for (const point of points) {
    if (point.label) continue;
    point.label = {
      x: clamp(point.x, halfWidth, size.width - halfWidth),
      y: clamp(point.y - radius - halfHeight, halfHeight, size.height - halfHeight)
    };
  }

  untangleAirportLabels(points);

  // Prefer clear sightlines over a slightly closer slot hidden behind another label.
  function hitsLabel(a, end, label) {
    const dx = end.x - a.x;
    const dy = end.y - a.y;
    const w = halfWidth - 2;
    const h = halfHeight - 1;
    return Math.abs(2 * (label.x - a.x) - dx) < Math.abs(dx) + 2 * w &&
      Math.abs(2 * (label.y - a.y) - dy) < Math.abs(dy) + 2 * h &&
      Math.abs(lineSide(a, end, label)) < Math.abs(dx) * h + Math.abs(dy) * w;
  }
  function score(a, end) {
    let cost = gap(a, end);
    for (const b of points) {
      if (a === b) continue;
      if (leadersCross(a, end, b)) return Infinity;
      if (hitsLabel(a, end, b.label)) cost += rowHeight;
      if (hitsLabel(b, b.label, end)) cost += rowHeight;
    }
    return cost;
  }
  for (const point of points) {
    if (point.label.row !== undefined) place(point, score);
  }
  return points;
}

function lineSide(a, b, p) {
  return (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
}

function leadersCross(a, end, b) {
  return lineSide(a, end, b) * lineSide(a, end, b.label) < 0 &&
    lineSide(b, b.label, a) * lineSide(b, b.label, end) < 0;
}

function untangleAirportLabels(points) {
  // Balance lengths first, then exchange crossing endpoints. Each uncrossing
  // shortens the combined segments and preserves the occupied label boxes.
  function swapPairs(limit, shouldSwap) {
    for (let pass = 0; pass < limit; pass++) {
      let changed = false;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          if (!shouldSwap(a, b)) continue;
          [a.label, b.label] = [b.label, a.label];
          changed = true;
        }
      }
      if (!changed) break;
    }
  }
  swapPairs(4, (a, b) =>
    (a.x - b.x) * (a.label.x - b.label.x) + (a.y - b.y) * (a.label.y - b.label.y) < 0);
  swapPairs(12, (a, b) => leadersCross(a, a.label, b));
}

function render(preserveView = false) {
  systemMessages.delete("animation");
  // Flight numbers belong to the applied log, not a later revision of it.
  if (mapScope.mode === "custom" && appliedInput !== routeInput.value) mapScope = { mode: "all" };
  appliedInput = routeInput.value;
  const { routes, errors } = parseRoutes(appliedInput);
  allRoutes = routes;
  routeInputErrors = errors;
  updateYearOptions(routes);
  document.getElementById("inputCount").textContent = flightCountText(routes.length);
  applyRouteFilter(preserveView);
  updateStatusMessages();
}

function applyRouteFilter(preserveView = false) {
  clearFlightFocus();
  visibleRoutes = scopeRoutes(allRoutes, mapScope, activeFilter);
  updateCenterOptions();
  const airportsUsed = new Set(visibleRoutes.flatMap(({ from, to }) => [from, to]));

  currentAirportCodes = airportsUsed;
  updateMapViewLabel();
  if (!preserveView) mapView = calculateMapView(airportsUsed);
  redrawMap();

  document.getElementById("flightCount").textContent = visibleRoutes.length;
  document.getElementById("airportCount").textContent = airportsUsed.size;
  document.getElementById("manifestCount").textContent = visibleRoutes.length;
  renderManifest(visibleRoutes);
}

function zoomMap(delta, anchor = { x: mapSize.width / 2, y: mapSize.height / 2 }) {
  if (!mapView) return;
  const nextZoom = Math.max(minimumMapZoom(), Math.min(9, mapView.zoom + delta));
  if (nextZoom === mapView.zoom) return;

  const scale = 2 ** (nextZoom - mapView.zoom);
  const anchorWorldX = mapView.originX + anchor.x;
  const anchorWorldY = mapView.originY + anchor.y;
  mapView = {
    ...mapView,
    fitted: false,
    zoom: nextZoom,
    originX: anchorWorldX * scale - anchor.x,
    originY: anchorWorldY * scale - anchor.y
  };
  redrawMap();
}

function fitMap() {
  clearFlightFocus();
  mapView = calculateMapView(currentAirportCodes);
  redrawMap();
}

function updateZoomButtons() {
  document.getElementById("zoomInBtn").disabled = !mapView || mapView.zoom >= 9;
  document.getElementById("zoomOutBtn").disabled = !mapView || mapView.zoom <= minimumMapZoom();
}

function svgPointFromEvent(event) {
  const rect = svg.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * mapSize.width,
    y: ((event.clientY - rect.top) / rect.height) * mapSize.height
  };
}

function startPan(event) {
  if (event.button !== 0 || !mapView) return;
  dragState = {
    clientX: event.clientX,
    clientY: event.clientY,
    originX: mapView.originX,
    originY: mapView.originY
  };
  svg.classList.add("is-dragging");
  svg.setPointerCapture(event.pointerId);
}

function panMap(event) {
  if (!dragState || !mapView) return;
  const rect = svg.getBoundingClientRect();
  const scaleX = mapSize.width / rect.width;
  const scaleY = mapSize.height / rect.height;
  mapView = {
    ...mapView,
    fitted: false,
    originX: dragState.originX - (event.clientX - dragState.clientX) * scaleX,
    originY: dragState.originY - (event.clientY - dragState.clientY) * scaleY
  };
  redrawMap();
}

function endPan(event) {
  if (!dragState) return;
  dragState = null;
  svg.classList.remove("is-dragging");
  if (svg.hasPointerCapture(event.pointerId)) svg.releasePointerCapture(event.pointerId);
}

function clearFlightFocus() {
  activeFlight = null;
  focusLayer.replaceChildren();
  document.querySelector(".flight-row[aria-pressed='true']")?.setAttribute("aria-pressed", "false");
}

function focusFlight(index) {
  if (activeFlight === index) return fitMap();
  clearFlightFocus();
  activeFlight = index;
  document.querySelector(`.flight-row[data-index="${index}"]`).setAttribute("aria-pressed", "true");
  const route = visibleRoutes[index];
  const codes = [route.from, route.to];
  mapView = calculateMapView(codes, { focus: true });
  redrawMap();
}

function drawFlightFocus() {
  focusLayer.replaceChildren();
  if (activeFlight === null || heatmapToggle.checked) return;
  const path = routeLayer.querySelectorAll(".route-line")[activeFlight];
  const d = path.getAttribute("d");
  focusLayer.append(createSvg("path", { d, class: "route-halo" }), createSvg("path", { d, class: "focused-line" }));
  const route = visibleRoutes[activeFlight];
  for (const code of [route.from, route.to]) {
    const { lat, lon } = airports[code];
    const { x, y } = project(lat, lon);
    focusLayer.append(createSvg("circle", { cx: x, cy: y, r: Number(airportSizeInput.value) + 4, class: "focused-dot" }));
  }
}

function refreshLanguage() {
  updateYearOptions(allRoutes);
  updateCenterOptions();
  document.getElementById("inputCount").textContent = flightCountText(parseRoutes(routeInput.value).routes.length);
  const list = document.getElementById("routeList");
  const scroll = list.scrollTop;
  renderManifest(visibleRoutes);
  list.scrollTop = scroll;
  updateModeControls();
  updateMapDescription();
  drawAirports(currentAirportCodes);
  if (heatmapToggle.checked) drawHeatmap(visibleRoutes);
  routeInputErrors = parseRoutes(appliedInput).errors;
  systemMessages.clear();
  if (!countryFeatures.length) loadCountryOutlines();
  updateStatusMessages();
}

function renderManifest(routes) {
  const directedCounts = new Map();
  for (const { from, to } of routes) {
    const pair = `${from}-${to}`;
    directedCounts.set(pair, (directedCounts.get(pair) || 0) + 1);
  }
  document.getElementById("routeCount").textContent = directedCounts.size;
  const list = document.getElementById("routeList");
  list.replaceChildren();
  list.scrollTop = 0;
  const showGuide = !allRoutes.length && activeFilter === "all" && mapScope.mode === "all";
  list.hidden = showGuide;
  document.getElementById("flightGuide").hidden = !showGuide;
  document.getElementById("emptyManifest").hidden = showGuide || routes.length > 0;
  routes.forEach((route, index) => {
    const li = document.createElement("li");
    const row = document.createElement("button");
    row.className = "flight-row";
    row.type = "button";
    row.dataset.index = index;
    row.setAttribute("aria-pressed", String(index === activeFlight));
    row.title = `${yearText(route.year)} · ` + tr(`Locate flight ${index + 1}`, `定位第 ${index + 1} 次飞行`);
    const number = document.createElement("span");
    number.className = "route-number";
    number.textContent = String(index + 1).padStart(2, "0");
    row.append(number);
    const total = directedCounts.get(`${route.from}-${route.to}`);
    for (const code of [route.from, route.to]) {
      const title = document.createElement("strong");
      title.className = "route-codes";
      title.textContent = code;
      const name = document.createElement("span");
      name.className = "route-airport-name";
      name.textContent = airportDisplayName(code);
      row.append(title, name);
      if (code === route.from) {
        const direction = document.createElement("span");
        direction.className = "route-direction";
        direction.setAttribute("aria-label", tr("to", "到"));
        const plane = document.createElement("i");
        plane.dataset.lucide = "plane";
        direction.append(plane);
        row.append(direction);
      }
    }
    if (total > 1) {
      const repeat = document.createElement("span");
      repeat.className = "route-repeat";
      const n = countPrevious(routes, route);
      repeat.textContent = tr(`Flight ${n} of ${total} in this direction`, `同向第 ${n} / ${total} 次`);
      row.append(repeat);
    }
    li.append(row);
    if (!route.future) li.append(flightCards.button(route));
    list.append(li);
  });
  window.lucide?.createIcons({ attrs: { "aria-hidden": "true" } });
}

function setAnimationPlaying(playing) {
  playAnimationBtn.hidden = playing;
  document.getElementById("stopAnimationBtn").hidden = !playing;
}

function setSystemMessage(key, message) {
  if (message) systemMessages.set(key, message);
  else systemMessages.delete(key);
  updateStatusMessages();
}

function updateStatusMessages() {
  errorBox.textContent = [...routeInputErrors, ...systemMessages.values()].join(tr("; ", "；"));
  document.getElementById("exportStatus").textContent = [systemMessages.get("png-export"), systemMessages.get("video-export")].filter(Boolean).join(tr("; ", "；"));
}

function airportDisplayName(code) {
  return (locale.zh ? airports[code]?.name : window.BUNDLED_AIRPORTS?.[code]?.[0]) || code;
}

function airportCityEnglish(code) {
  const cities = { NRT: "Tokyo", MFM: "Macau", TPE: "Taipei", MXP: "Milan", DPS: "Bali",
    KUL: "Kuala Lumpur", CEB: "Cebu", PUS: "Busan" };
  return cities[code] || window.BUNDLED_AIRPORTS?.[code]?.[1]?.split(" (")[0] || airportDisplayName(code);
}

function countPrevious(routes, target) {
  let count = 0;
  for (const route of routes) {
    if (route === target) return count + 1;
    if (route.from === target.from && route.to === target.to) count += 1;
  }
  return count + 1;
}

function buildExportSvgBlob(size = defaultPngSize, options = {}) {
  const { includeRoutes = true, includeAirports = true, includeHeatmap = true } = options;
  const clone = svg.cloneNode(true);
  clone.querySelector("#routeFocus").remove();
  clone.querySelector(".airport-highlight")?.remove();
  clone.setAttribute("lang", document.documentElement.lang);
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
  clone.setAttribute("width", String(size.width));
  clone.setAttribute("height", String(size.height));
  // The workspace canvas fills its panel; exported SVGs keep explicit pixel dimensions.
  clone.style.width = `${size.width}px`;
  clone.style.height = `${size.height}px`;
  clone.style.background = getMapStyle().oceanColor;
  const clonedRouteLayer = clone.querySelector("#routes");
  const clonedAirportLayer = clone.querySelector("#airports");
  const clonedHeatmapLayer = clone.querySelector("#heatmap");
  const clonedHeatLegendLayer = clone.querySelector("#heatLegend");
  const clonedAnimationLayer = clone.querySelector("#animationLayer");
  if (clonedRouteLayer) clonedRouteLayer.style.display = includeRoutes && !heatmapToggle.checked ? "" : "none";
  if (clonedAirportLayer) clonedAirportLayer.style.display = includeAirports ? "" : "none";
  if (clonedHeatmapLayer) clonedHeatmapLayer.style.display = includeHeatmap && heatmapToggle.checked ? "" : "none";
  if (clonedHeatLegendLayer) clonedHeatLegendLayer.style.display = includeHeatmap && heatmapToggle.checked ? "" : "none";
  if (clonedAnimationLayer) {
    clonedAnimationLayer.replaceChildren();
    clonedAnimationLayer.style.display = "none";
  }
  inlineExportStyles(clone);
  const styles = [...document.styleSheets]
    .map((sheet) => {
      try {
        return [...sheet.cssRules].map((rule) => rule.cssText).join("\n");
      } catch {
        return "";
      }
    })
    .join("\n");
  const styleNode = document.createElementNS("http://www.w3.org/2000/svg", "style");
  styleNode.textContent = styles;
  clone.insertBefore(styleNode, clone.firstChild);
  return new Blob([new XMLSerializer().serializeToString(clone)], { type: "image/svg+xml;charset=utf-8" });
}

function inlineExportStyles(clone) {
  const style = getMapStyle();

  clone.querySelectorAll(".grid-line").forEach((node) => {
    node.setAttribute("stroke", "#6088a6");
    node.setAttribute("stroke-width", ".7");
    node.setAttribute("opacity", ".09");
  });

  clone.querySelectorAll(".country-outline").forEach((node) => {
    node.setAttribute("fill", style.landColor);
    node.setAttribute("stroke", hexToRgba(style.countryColor, style.countryOpacity));
    node.setAttribute("stroke-width", ".75");
    node.setAttribute("stroke-linejoin", "round");
  });

  clone.querySelectorAll(".route-halo").forEach((node) => {
    node.setAttribute("fill", "none");
    node.setAttribute("stroke", "#ffffff99");
    node.setAttribute("stroke-width", String(style.routeWidth + 1.3));
    node.setAttribute("stroke-linecap", "round");
  });

  clone.querySelectorAll(".route-line").forEach((node) => {
    node.setAttribute("fill", "none");
    node.setAttribute("stroke", style.routeColor);
    node.setAttribute("stroke-width", String(style.routeWidth));
    node.setAttribute("stroke-linecap", "round");
    node.setAttribute("marker-end", "url(#arrow)");
    node.removeAttribute("filter");
  });

  clone.querySelectorAll(".airport-dot").forEach((node) => {
    node.setAttribute("r", String(style.airportSize));
    node.setAttribute("fill", style.airportColor);
    node.setAttribute("stroke", "#fff");
    node.setAttribute("stroke-width", "1.7");
    node.removeAttribute("filter");
  });

  clone.querySelectorAll(".airport-label").forEach((node) => {
    node.setAttribute("paint-order", "stroke");
    node.setAttribute("stroke", "rgba(255, 253, 248, .94)");
    node.setAttribute("fill", "#253c56");
    node.setAttribute("font-family", "Helvetica Neue, Arial, sans-serif");
    node.setAttribute("font-weight", "600");
  });

  clone.querySelectorAll(".map-credit").forEach((node) => {
    node.setAttribute("paint-order", "stroke");
    node.setAttribute("stroke", "rgba(255, 253, 248, .86)");
    node.setAttribute("stroke-width", "4");
    node.setAttribute("fill", "rgba(62, 78, 82, .72)");
    node.setAttribute("font-family", "system-ui, sans-serif");
    node.setAttribute("font-size", "11");
    node.setAttribute("font-weight", "700");
  });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function downloadSvg(routes) {
  const size = { width: defaultPngSize.width, height: Math.round(defaultPngSize.width * mapSize.height / mapSize.width) };
  const blob = captureExport(routes, false, () => buildExportSvgBlob(size));
  downloadBlob(blob, "route-map.svg");
}

// Snapshot the selected layers synchronously. Restore the preview before any
// asynchronous image decoding or video recording can yield to the browser.
function captureExport(routes, largeCanvas, snapshot) {
  const sameRoutes = routes.length === visibleRoutes.length && routes.every((route, i) => route === visibleRoutes[i]);
  if (sameRoutes && !largeCanvas) return snapshot();
  const previousMapSize = mapSize;
  const previousMapView = mapView;
  const codes = new Set(routes.flatMap(({ from, to }) => [from, to]));
  try {
    if (largeCanvas) setMapSize(largeExportMapSize);
    mapView = calculateMapView(codes, { routes, exporting: true });
    if (largeCanvas) shrinkExportScale(Number(exportZoomOutInput.value));
    redrawMap({ exporting: true, routes, codes });
    return snapshot();
  } finally {
    if (largeCanvas) setMapSize(previousMapSize);
    mapView = previousMapView;
    redrawMap();
  }
}

function shrinkExportScale(steps) {
  steps = clamp(steps, 0, 2);
  exportZoomOutInput.value = String(steps);
  if (!mapView || !steps) return;
  const nextZoom = Math.max(minimumMapZoom(), mapView.zoom - steps);
  if (nextZoom === mapView.zoom) return;
  const scale = 2 ** (nextZoom - mapView.zoom);
  const centerX = mapView.originX + mapSize.width / 2;
  const centerY = mapView.originY + mapSize.height / 2;
  mapView = {
    ...mapView,
    zoom: nextZoom,
    originX: centerX * scale - mapSize.width / 2,
    originY: centerY * scale - mapSize.height / 2
  };
}

function getPngExportSize() {
  const width = clamp(Number(pngWidthInput.value) || defaultPngSize.width, 300, 12000);
  const height = clamp(Number(pngHeightInput.value) || defaultPngSize.height, 180, 7200);
  pngWidthInput.value = String(width);
  pngHeightInput.value = String(height);
  return { width, height };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function downloadPng(size, filename, routes) {
  setSystemMessage("png-export", "");
  let blob;
  try {
    blob = captureExport(routes, largeCanvasToggle.checked, () => buildExportSvgBlob(size));
  } catch (error) {
    setSystemMessage("png-export", tr("PNG export failed: ", "PNG 导出失败：") + (error?.message || tr("Could not render the map.", "无法创建导出地图")));
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size.width;
      canvas.height = size.height;
      const context = canvas.getContext("2d");
      if (!context) {
        setSystemMessage("png-export", tr("PNG export failed. The image exceeds the canvas limit.", "PNG 导出失败：图片尺寸超出浏览器画布限制"));
        return;
      }
      context.fillStyle = getMapStyle().oceanColor;
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((pngBlob) => {
        if (pngBlob) downloadBlob(pngBlob, filename);
        else setSystemMessage("png-export", tr("PNG export failed. Try a smaller image.", "PNG 导出失败：图片尺寸可能超出浏览器限制"));
      }, "image/png");
    };
    image.onerror = () => {
      setSystemMessage("png-export", tr("PNG export failed. Could not convert the map to an image.", "PNG 导出失败：地图画面无法转换为图片"));
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(blob);
}

async function downloadRouteVideo(routes) {
  setSystemMessage("video-export", "");
  if (heatmapToggle.checked) {
    setSystemMessage("video-export", tr("Switch to Routes to export video.", "请先关闭热力图模式，再导出航线视频"));
    return;
  }
  if (!routes.length) {
    setSystemMessage("video-export", tr("No flights to export with these filters.", "当前筛选没有可导出的视频航线"));
    return;
  }
  if (!window.MediaRecorder) {
    setSystemMessage("video-export", tr("This browser does not support video recording.", "当前浏览器不支持视频录制"));
    return;
  }
  document.getElementById("languageSelect").disabled = centerSelect.disabled = true;
  downloadVideoBtn.disabled = true;
  playAnimationBtn.disabled = true;
  heatmapToggle.disabled = true;
  document.getElementById("routeModeBtn").disabled = true;
  downloadVideoBtn.textContent = tr("Rendering 0%", "生成中 0%");
  downloadVideoBtn.setAttribute("aria-busy", "true");
  let stream = null;
  let recorder = null;

  try {
    const size = getVideoExportSize(getPngExportSize());
    const { videoMapSize, pathMetrics, background } = captureExport(routes, largeCanvasToggle.checked, () => ({
      videoMapSize: { ...mapSize },
      pathMetrics: buildVisibleRoutePaths(routes).map(createPathMetric),
      background: buildBaseMapImage()
    }));
    const baseImage = await background;

    const canvas = document.createElement("canvas");
    canvas.width = size.width;
    canvas.height = size.height;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context || !canvas.captureStream) throw new Error(tr("This browser cannot capture video frames.", "当前浏览器无法捕获视频画面"));

    drawVideoBaseFrame(context, baseImage, size);
    stream = canvas.captureStream(videoFramesPerSecond);
    const videoBitsPerSecond = Math.min(
      40000000,
      Math.max(8000000, Math.round(12000000 * (size.width * size.height) / (1920 * 1080)))
    );
    const recorderConfig = createVideoRecorder(stream, videoBitsPerSecond);
    recorder = recorderConfig.recorder;
    const mimeType = recorderConfig.mimeType;
    const chunks = [];
    recorder.ondataavailable = (event) => {
      if (event.data.size) chunks.push(event.data);
    };

    await startMediaRecorder(recorder);
    await renderVideoFrames(context, baseImage, pathMetrics, size, videoMapSize);
    await stopMediaRecorder(recorder);
    if (!chunks.length) throw new Error(tr("The encoder returned no video.", "编码器没有生成视频数据"));

    const recordedMimeType = recorder.mimeType || mimeType || "video/webm";
    const extension = recordedMimeType.includes("mp4") ? "mp4" : "webm";
    downloadBlob(
      new Blob(chunks, { type: recordedMimeType }),
      `route-animation-${size.width}x${size.height}.${extension}`
    );
  } catch (error) {
    if (recorder?.state === "recording") recorder.stop();
    setSystemMessage("video-export", tr("Video export failed: ", "视频导出失败：") + (error?.message || tr("The browser could not finish recording.", "浏览器编码器无法完成录制")));
  } finally {
    stream?.getTracks().forEach((track) => track.stop());
    document.getElementById("languageSelect").disabled = centerSelect.disabled = false;
    downloadVideoBtn.disabled = false;
    playAnimationBtn.disabled = false;
    heatmapToggle.disabled = false;
    downloadVideoBtn.textContent = tr("Export video", "导出视频");
    downloadVideoBtn.removeAttribute("aria-busy");
    updateModeControls();
  }
}

function getVideoExportSize(requestedSize) {
  const scale = Math.min(
    1,
    maxVideoSize.width / requestedSize.width,
    maxVideoSize.height / requestedSize.height
  );
  return {
    width: Math.max(2, Math.round((requestedSize.width * scale) / 2) * 2),
    height: Math.max(2, Math.round((requestedSize.height * scale) / 2) * 2)
  };
}

function createVideoRecorder(stream, videoBitsPerSecond) {
  const candidates = [
    "video/mp4;codecs=avc1.42E01E",
    "video/mp4",
    "video/webm;codecs=vp9",
    "video/webm;codecs=vp8",
    "video/webm"
  ];
  const supportedTypes = typeof MediaRecorder.isTypeSupported === "function"
    ? candidates.filter((type) => MediaRecorder.isTypeSupported(type))
    : [];

  for (const mimeType of supportedTypes) {
    try {
      return {
        recorder: new MediaRecorder(stream, { mimeType, videoBitsPerSecond }),
        mimeType
      };
    } catch {
      // Try the next browser-supported container.
    }
  }

  try {
    return {
      recorder: new MediaRecorder(stream, { videoBitsPerSecond }),
      mimeType: ""
    };
  } catch {
    throw new Error(tr("No compatible video format is available.", "浏览器没有可用的视频编码格式"));
  }
}

function startMediaRecorder(recorder) {
  return new Promise((resolve, reject) => {
    recorder.addEventListener("start", resolve, { once: true });
    recorder.addEventListener("error", () => reject(new Error(tr("Could not start the video encoder.", "视频编码器启动失败"))), { once: true });
    recorder.start(1000);
  });
}

function stopMediaRecorder(recorder) {
  return new Promise((resolve, reject) => {
    recorder.addEventListener("stop", resolve, { once: true });
    recorder.addEventListener("error", () => reject(new Error(tr("Video encoding was interrupted.", "视频编码过程中断"))), { once: true });
    recorder.stop();
  });
}

function buildBaseMapImage() {
  return loadImageFromBlob(buildExportSvgBlob(
    { width: mapSize.width, height: mapSize.height },
    { includeRoutes: false, includeAirports: false, includeHeatmap: false }
  ));
}

function loadImageFromBlob(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function createPathMetric(item) {
  const path = createSvg("path", { d: item.d });
  animationLayer.append(path);
  const total = path.getTotalLength();
  const samples = [];
  const steps = Math.max(28, Math.ceil(total / 8));
  for (let step = 0; step <= steps; step += 1) {
    const point = path.getPointAtLength((total * step) / steps);
    const move = step > 0 && Math.abs(point.x - samples.at(-1).x) > 128 * 2 ** mapView.zoom;
    samples.push({ x: point.x, y: point.y, move });
  }
  path.remove();
  return {
    ...item,
    total,
    samples,
    fromPoint: project(airports[item.route.from].lat, airports[item.route.from].lon),
    toPoint: project(airports[item.route.to].lat, airports[item.route.to].lon)
  };
}

async function renderVideoFrames(context, baseImage, metrics, size, videoMapSize) {
  const framesPerRoute = Math.round(0.9 * videoFramesPerSecond);
  const transitionFrames = Math.round(0.65 * videoFramesPerSecond);
  const arrivalHoldFrames = Math.round(0.35 * videoFramesPerSecond);
  const blankFrames = Math.round(0.42 * videoFramesPerSecond);
  const scaleX = size.width / videoMapSize.width;
  const scaleY = size.height / videoMapSize.height;
  const style = getMapStyle();

  for (let frame = 0; frame < blankFrames; frame += 1) {
    drawVideoBaseFrame(context, baseImage, size);
    await nextFrame();
  }

  for (let routeIndex = 0; routeIndex < metrics.length; routeIndex += 1) {
    downloadVideoBtn.textContent = tr("Rendering ", "生成中 ") + `${Math.round((routeIndex / metrics.length) * 100)}%`;
    const metric = metrics[routeIndex];
    const completedMetrics = metrics.slice(0, routeIndex);
    for (let frame = 0; frame <= framesPerRoute; frame += 1) {
      const progress = easeInOut(frame / framesPerRoute);
      drawVideoFrame(context, baseImage, completedMetrics, metric, progress, scaleX, scaleY, style, size, videoMapSize);
      await nextFrame();
    }

    const nextMetric = metrics[routeIndex + 1];
    if (nextMetric) {
      const completedThroughCurrent = metrics.slice(0, routeIndex + 1);
      for (let frame = 0; frame <= transitionFrames; frame += 1) {
        const progress = easeInOut(frame / transitionFrames);
        drawVideoTransitionFrame(
          context,
          baseImage,
          completedThroughCurrent,
          metric.toPoint,
          nextMetric.fromPoint,
          progress,
          scaleX,
          scaleY,
          style,
          size
        );
        await nextFrame();
      }
      for (let frame = 0; frame < arrivalHoldFrames; frame += 1) {
        drawVideoTransitionFrame(
          context,
          baseImage,
          completedThroughCurrent,
          metric.toPoint,
          nextMetric.fromPoint,
          1,
          scaleX,
          scaleY,
          style,
          size
        );
        await nextFrame();
      }
    } else {
      for (let frame = 0; frame < transitionFrames; frame += 1) {
        drawVideoFrame(context, baseImage, completedMetrics, metric, 1, scaleX, scaleY, style, size, videoMapSize);
        await nextFrame();
      }
    }
    downloadVideoBtn.textContent = tr("Rendering ", "生成中 ") + `${Math.round(((routeIndex + 1) / metrics.length) * 100)}%`;
  }
}

function drawVideoBaseFrame(context, baseImage, size) {
  context.clearRect(0, 0, size.width, size.height);
  context.drawImage(baseImage, 0, 0, size.width, size.height);
}

function drawVideoFrame(context, baseImage, completedMetrics, metric, progress, scaleX, scaleY, style, size, videoMapSize) {
  drawVideoBaseFrame(context, baseImage, size);

  const visibleCount = Math.max(1, Math.floor(metric.samples.length * progress));
  const samples = metric.samples.slice(0, visibleCount);
  context.save();
  context.scale(scaleX, scaleY);
  context.lineCap = "round";
  context.lineJoin = "round";

  for (const completedMetric of completedMetrics) {
    strokeVideoRoute(context, completedMetric.samples, style);
  }
  strokeVideoRoute(context, samples, style);

  const visibleAirportCodes = new Set();
  for (const completedMetric of completedMetrics) {
    if (!visibleAirportCodes.has(completedMetric.route.from)) {
      visibleAirportCodes.add(completedMetric.route.from);
      drawVideoAirport(context, completedMetric.fromPoint, style);
    }
    if (!visibleAirportCodes.has(completedMetric.route.to)) {
      visibleAirportCodes.add(completedMetric.route.to);
      drawVideoAirport(context, completedMetric.toPoint, style);
    }
  }
  if (!visibleAirportCodes.has(metric.route.from)) {
    visibleAirportCodes.add(metric.route.from);
    drawVideoAirport(context, metric.fromPoint, style);
  }

  if (progress >= 1 && !visibleAirportCodes.has(metric.route.to)) {
    drawVideoAirport(context, metric.toPoint, style);
  }

  const point = samples[samples.length - 1];
  drawVideoPlane(context, point, style);

  context.font = "900 14px Menlo, Consolas, monospace";
  context.lineWidth = 5;
  context.strokeStyle = "rgba(255, 253, 248, .95)";
  context.fillStyle = style.airportColor;
  const text = `${metric.index + 1}. ${metric.route.from} → ${metric.route.to}`;
  const labelX = Math.min(point.x + 12, videoMapSize.width - 150);
  const labelY = Math.max(point.y - 12, 24);
  context.strokeText(text, labelX, labelY);
  context.fillText(text, labelX, labelY);
  context.restore();
}

function drawVideoTransitionFrame(context, baseImage, completedMetrics, fromPoint, toPoint, progress, scaleX, scaleY, style, size) {
  drawVideoBaseFrame(context, baseImage, size);
  context.save();
  context.scale(scaleX, scaleY);
  context.lineCap = "round";
  context.lineJoin = "round";

  const visibleAirportCodes = new Set();
  for (const metric of completedMetrics) {
    strokeVideoRoute(context, metric.samples, style);
    if (!visibleAirportCodes.has(metric.route.from)) {
      visibleAirportCodes.add(metric.route.from);
      drawVideoAirport(context, metric.fromPoint, style);
    }
    if (!visibleAirportCodes.has(metric.route.to)) {
      visibleAirportCodes.add(metric.route.to);
      drawVideoAirport(context, metric.toPoint, style);
    }
  }

  const point = {
    x: fromPoint.x + (toPoint.x - fromPoint.x) * progress,
    y: fromPoint.y + (toPoint.y - fromPoint.y) * progress
  };
  drawVideoPlane(context, point, style);
  context.restore();
}

function drawVideoPlane(context, point, style) {
  context.fillStyle = style.routeColor;
  context.strokeStyle = "#fffdf8";
  context.lineWidth = 3;
  context.beginPath();
  context.arc(point.x, point.y, 6, 0, Math.PI * 2);
  context.fill();
  context.stroke();
}

function strokeVideoRoute(context, samples, style) {
  context.strokeStyle = "rgba(255, 253, 248, .68)";
  context.lineWidth = style.routeWidth + 2.2;
  drawSamplePath(context, samples);
  context.stroke();
  context.strokeStyle = style.routeColor;
  context.lineWidth = style.routeWidth + 0.8;
  drawSamplePath(context, samples);
  context.stroke();
}

function drawVideoAirport(context, point, style) {
  context.fillStyle = style.airportColor;
  context.strokeStyle = "#fffdf8";
  context.lineWidth = 2.6;
  context.beginPath();
  context.arc(point.x, point.y, style.airportSize, 0, Math.PI * 2);
  context.fill();
  context.stroke();
}

function drawSamplePath(context, samples) {
  context.beginPath();
  context.moveTo(samples[0].x, samples[0].y);
  for (let index = 1; index < samples.length; index += 1) {
    const { x, y, move } = samples[index];
    if (move) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
}

function nextFrame() {
  return new Promise((resolve) => setTimeout(resolve, 1000 / videoFramesPerSecond));
}

document.getElementById("clearBtn").addEventListener("click", () => {
  routeInput.value = "";
  render();
});
playAnimationBtn.addEventListener("click", playRouteAnimation);
exportPresetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const [width, height] = button.dataset.size.split("x");
    pngWidthInput.value = width;
    pngHeightInput.value = height;
  });
});
showCodesToggle.addEventListener("change", () => {
  drawAirports(currentAirportCodes);
  const group = animationLayer.querySelector(".animated-airports");
  if (!group) return;
  group.querySelectorAll(".airport-label, .airport-leader").forEach((label) => label.remove());
  group.querySelectorAll(".animated-airport").forEach((dot) => {
    copyAirportLabel(group, dot.dataset.airport);
  });
});
heatmapToggle.addEventListener("change", () => {
  updateModeControls();
  if (mapView?.fitted) mapView = calculateMapView(currentAirportCodes);
  redrawMap();
});
filterButtons.forEach((button) => {
  button.addEventListener("click", () => setRouteFilter(button.dataset.filter));
});
centerSelect.addEventListener("change", () => {
  updateCenterOptions();
  fitMap();
});
[routeColorInput, oceanColorInput, landColorInput, countryColorInput, airportColorInput, routeWidthInput, airportSizeInput, labelSizeInput, countryOpacityInput].forEach((input) => {
  input.addEventListener("input", () => {
    updateStyleOutputs();
    redrawMap();
  });
});
resetStyleBtn.addEventListener("click", resetMapStyle);
document.getElementById("zoomInBtn").addEventListener("click", () => zoomMap(1));
document.getElementById("zoomOutBtn").addEventListener("click", () => zoomMap(-1));
document.getElementById("fitBtn").addEventListener("click", fitMap);
svg.addEventListener("wheel", (event) => {
  event.preventDefault();
  zoomMap(event.deltaY < 0 ? 1 : -1, svgPointFromEvent(event));
}, { passive: false });
svg.addEventListener("pointerdown", startPan);
svg.addEventListener("pointermove", panMap);
svg.addEventListener("pointerup", endPan);
svg.addEventListener("pointercancel", endPan);
svg.addEventListener("lostpointercapture", endPan);

setMapSize(defaultMapSize);
mapView = calculateMapView(new Set());
drawBaseMap();
updateStyleOutputs();
updateModeControls();
initialize();

function initialize() {
  render(false);
  loadCountryOutlines();
}
