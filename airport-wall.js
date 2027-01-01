// A private channel carries aggregate counts from the embedding map, also on file://.
const { port1, port2 } = new MessageChannel();
port1.onmessage = ({ data }) => startWall(data);
window.parent.postMessage("flightatlas-wall", location.protocol === "file:" ? "*" : location.origin, [port2]);
const closeWall = () => port1.postMessage("close");
document.getElementById("closeWall").onclick = closeWall;

function startWall({ entries, initial, selection, zh }) {
  const t = (en, cn) => (zh ? cn : en);
  document.documentElement.lang = zh ? "zh-CN" : "en";
  if (!zh) {
    const labels = {
      机场打卡墙: "Airport wall",
      到访年份: "Year visited",
      全部年份: "All years",
      机场代码: "Airport codes",
      三字码: "3-letter",
      四字码: "4-letter",
      机场名: "Names",
      关闭后只显示旗帜和机场代码: "Turn off to show only flags and codes",
      编辑排版: "Edit",
      沉浸查看: "Focus view",
      "导出高清 PNG": "Export high-resolution PNG",
      "导出 PNG": "Export PNG",
      返回地图: "Back to map",
      拖边框调宽高: "Drag edges to resize",
      "点选另一座机场，将当前牌子移到它的位置，其他机场自动重排": "Choose a destination to move this sign",
      移动到: "Move",
      基础大小: "Size",
      牌子相对大小: "Relative sign size",
      撤销: "Undo",
      恢复排版: "Reset layout",
      恢复配色: "Reset colors",
      "恢复当前年份的默认位置和尺寸，保留配色": "Reset positions and sizes for this view, keeping colors",
      "将当前年份的所有机场恢复为统一蓝色，保留排版":
        "Reset colors to blue for this view, keeping the layout",
      配色方式: "Color scheme",
      统一配色: "Uniform",
      "按国家 / 地区": "By country",
      颜色应用范围: "Apply color to",
      仅此机场: "One airport",
      预设颜色: "Palette",
      自定义颜色: "Custom color",
      已到访的机场: "Airports visited",
      机场位置: "Airport positions"
    };
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const key = node.data.trim();
      if (Object.hasOwn(labels, key)) node.data = node.data.replace(key, labels[key]);
    }
    for (const attr of ["title", "aria-label"])
      for (const el of document.querySelectorAll("[" + attr + "]")) {
        const key = el.getAttribute(attr);
        if (Object.hasOwn(labels, key)) el.setAttribute(attr, labels[key]);
      }
  }
  const airports = entries.map(({ code, country, short, name, counts }) => [
    code,
    window.AIRPORT_ICAO[code] || code,
    (country || "XX").toLowerCase(),
    short,
    name,
    counts
  ]);
  const flags = {};
  const regionCodes = [...new Set(airports.map((a) => a[2]))];
  const flagsReady = Promise.all(
    regionCodes.map(async (key) => {
      const image = new Image();
      image.src = "data:image/svg+xml;base64," + (window.WALL_FLAGS[key] || window.WALL_FLAGS.xx);
      await image.decode();
      flags[key] = image;
    })
  );
  const names = document.getElementById("names");
  try {
    names.checked = localStorage.getItem("airport-wall.names") !== "off";
  } catch {}
  names.addEventListener("change", () => {
    try {
      localStorage.setItem("airport-wall.names", names.checked ? "on" : "off");
    } catch {}
    clearMessage();
    reset();
  });
  const white = "#fcfdf8";
  const canvas = document.getElementById("wall"),
    readout = document.getElementById("readout");
  const save = document.getElementById("save"),
    wide = document.getElementById("wide"),
    message = document.getElementById("message");
  const portrait = matchMedia("(max-width:679px) and (orientation:portrait)");
  let mode = 0,
    ready = false,
    url = null;
  function stroke(c, d, w = 2, color = white) {
    c.strokeStyle = color;
    c.lineWidth = w;
    c.stroke(new Path2D(d));
  }
  function box(c, x, y, w, h, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  function circle(c, x, y, r, color = white) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  const presets = zh
    ? {
        航海蓝: "#09539f",
        靛青: "#37499a",
        孔雀绿: "#007569",
        松绿: "#327047",
        赭石: "#995026",
        酒红: "#9b3450",
        紫藤: "#6b468c",
        石墨: "#364355"
      }
    : {
        Blue: "#09539f",
        Indigo: "#37499a",
        Teal: "#007569",
        Green: "#327047",
        Ochre: "#995026",
        Wine: "#9b3450",
        Violet: "#6b468c",
        Graphite: "#364355"
      };
  const countries = {
    cn: ["中国", "#09539f"],
    kr: ["韩国", "#41469d"],
    us: ["美国", "#006f66"],
    jp: ["日本", "#ac3548"],
    tw: ["中国台湾", "#437043"],
    ph: ["菲律宾", "#146b8c"],
    my: ["马来西亚", "#805128"],
    sg: ["新加坡", "#912b62"],
    hk: ["中国香港", "#7d3e82"],
    mo: ["中国澳门", "#2d6e4c"],
    th: ["泰国", "#554291"]
  };
  const regionsLabel = new Intl.DisplayNames([document.documentElement.lang], { type: "region" });
  for (const country of regionCodes) {
    const region = country.toUpperCase();
    const color =
      countries[country]?.[1] ||
      "hsl(" + ((region.charCodeAt(0) * 37 + region.charCodeAt(1) * 83) % 360) + " 58% 34%)";
    const label = zh && countries[country] ? countries[country][0] : regionsLabel.of(region) || region;
    if (!countries[country]) {
      const swatch = document.createElement("canvas").getContext("2d");
      swatch.fillStyle = color;
      countries[country] = [label, swatch.fillStyle];
    } else countries[country][0] = label;
  }
  function groupColor(i) {
    const country = airports[i][2];
    return board.scheme === "uniform" ? board.base : board.groups[country] || countries[country][1];
  }
  function tileColor(i) {
    return board.custom[i] || groupColor(i);
  }
  function letterColor(bg) {
    const rgb = bg
      .slice(1)
      .match(/../g)
      .map((pair) => parseInt(pair, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722 > 0.18 ? "#0e1a28" : white;
  }
  const fontEN = ' "DIN Alternate","Helvetica Neue",Arial,sans-serif';
  const fontCN = ' "PingFang SC","Microsoft YaHei",sans-serif';
  function flag(c, img, x, y, w) {
    const h = w * 0.75;
    c.save();
    c.translate(x, y - h / 2);
    box(c, -1, -1, w + 2, h + 2, 2, "#ffffffb5");
    c.beginPath();
    c.roundRect(0, 0, w, h, 1.4);
    c.clip();
    c.drawImage(img, 0, 0, w, h);
    c.restore();
  }
  function bolt(c, x, y) {
    circle(c, x, y + 1, 2.3, "#00000055");
    circle(c, x, y, 1.8, "#adbcc3");
    circle(c, x - 0.5, y - 0.6, 0.85, white);
    stroke(c, "M" + (x - 0.8) + " " + (y + 0.48) + "l1.6 -.96", 0.6, "#3e4c58");
  }
  function paintTile(c, tile, index, rect) {
    const [, , country, name] = tile;
    let [x, y, width, height] = rect;
    // Normalize larger annual tiles to the lettering and hardware scale of the full wall.
    const scale = Math.min(width / 180, height / 110, Math.max(1, Math.min(width / 425, height / 225)));
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    width /= scale;
    height /= scale;
    const w = width,
      h = height;
    const bg = tileColor(index),
      ink = letterColor(bg);
    c.fillStyle = white;
    c.fillRect(0, 0, w, h);
    box(c, 1.7, 1.7, w - 3.4, h - 3.4, 4, bg);
    const gloss = c.createLinearGradient(0, 0, w * 0.42, h);
    gloss.addColorStop(0, "#ffffff13");
    gloss.addColorStop(0.56, "#ffffff00");
    gloss.addColorStop(1, "#03101c15");
    box(c, 1.7, 1.7, w - 3.4, h - 3.4, 4, gloss);
    for (const u of [13, w - 13]) for (const v of [13, h - 13]) bolt(c, u, v);
    const cx = w / 2,
      cy = h / 2,
      area = w - 42,
      room = h - 32;
    const code = tile[mode];
    const single = w / h > 3.3;
    c.fillStyle = ink;
    c.textAlign = "center";
    c.textBaseline = "alphabetic";
    const en = (size) => {
      c.font = "700 " + size + "px" + fontEN;
    };
    const cn = (size) => {
      c.font = "600 " + size + "px" + fontCN;
    };
    if (!names.checked) {
      // Fit the flag and code as a unit, stacking them on narrower signs.
      en(100);
      const factor = c.measureText(code).width / 100;
      if (w / h < 1.65) {
        const fw = Math.min(area * Math.max(0.46, Math.min(0.69, (0.46 * h) / w)), room * 0.49);
        const sz = Math.min(area / factor, (room - fw * 0.75) * 0.99);
        const gap = Math.min(room * 0.105, Math.max(6, (room - fw * 0.75 - sz * 0.73) * 0.55));
        const top = cy - (fw * 0.75 + gap + sz * 0.73) / 2;
        flag(c, flags[country], cx - fw / 2, top + fw * 0.375, fw);
        en(sz);
        c.fillText(code, cx, top + fw * 0.75 + gap + sz * 0.73, area);
      } else {
        const stretch = Math.min(1, Math.max(0, (w / h - 3) / 2));
        const fw = Math.min(area * 0.245, room * (0.82 + 0.17 * stretch)),
          gap = Math.min(fw * (0.28 + 0.2 * stretch), area * 0.055);
        const sz = Math.min((area - fw - gap) / factor, room * (1.08 + 0.14 * stretch));
        flag(c, flags[country], cx - (fw + gap + sz * factor) / 2, cy, fw);
        en(sz);
        c.fillText(code, cx + (fw + gap) / 2, cy + sz * 0.36);
      }
    } else if (h >= w) {
      const fw = Math.min(w * 0.29, room * 0.32);
      let sz = room * 0.41;
      en(sz);
      sz *= Math.min(1, area / c.measureText(code).width);
      const zh = Math.min(area / name.length, room * 0.21);
      const gap = (room - zh - sz * 0.71 - fw * 0.75) / 3.2;
      flag(c, flags[country], cx - fw / 2, cy - (sz * 0.71 + zh) / 2 - gap, fw);
      en(sz);
      c.fillText(code, cx, cy + (fw * 0.75 - zh + sz * 0.71) / 2);
      cn(zh);
      c.fillText(name, cx, cy + (fw * 0.75 + sz * 0.71) / 2 + gap + zh * 0.36);
    } else if (single) {
      const cnSize = Math.min(h * 0.38, (area * 0.41) / name.length);
      let n = h * 0.56;
      en(n);
      const fw = h * 0.39;
      n *= Math.min(1, (area - fw - 33 - cnSize * name.length) / c.measureText(code).width);
      en(n);
      const step = c.measureText(code).width;
      const origin = cx - (step + fw + cnSize * name.length + 33) / 2;
      flag(c, flags[country], origin, cy, fw);
      c.fillStyle = ink;
      c.fillText(code, origin + fw + 10 + step / 2, cy + n * 0.355);
      cn(cnSize);
      c.fillText(name, origin + fw + step + 33 + (name.length * cnSize) / 2, cy + cnSize * 0.36);
    } else {
      const flagWidth = Math.min(room * 0.36, area * 0.205, 63);
      const gap = Math.max(8, flagWidth * 0.28);
      let sz = Math.min(room * 0.66, 134);
      en(sz);
      sz *= Math.min(1, (area - flagWidth - gap) / c.measureText(code).width);
      en(sz);
      const latin = c.measureText(code).width;
      const zh = Math.min(room * 0.35, area / name.length, sz * 0.75, 59);
      const lineGap = Math.min(22, Math.max(9, room * 0.11));
      const centerTop = cy - (zh + lineGap) / 2;
      const bottom = cy + (sz * 0.71 + lineGap) / 2;
      flag(c, flags[country], cx - (latin + gap + flagWidth) / 2, centerTop, flagWidth);
      c.fillStyle = ink;
      c.fillText(code, cx + (gap + flagWidth) / 2, centerTop + sz * 0.355);
      cn(zh);
      c.fillText(name, cx, bottom + zh * 0.36, area);
    }
    c.restore();
  }
  const year = document.getElementById("year"),
    stats = document.getElementById("stats");
  const editor = document.getElementById("editor"),
    edit = document.getElementById("edit");
  const undo = document.getElementById("undo"),
    restore = document.getElementById("restore");
  const restoreColors = document.getElementById("restoreColors");
  const tilesLayer = document.getElementById("tiles");
  const periods = new Set(airports.flatMap((a) => Object.keys(a[5])));
  if (selection) year.add(new Option(selection, "selection"));
  for (const y of [...periods]
    .filter((y) => /^\d{4}$/.test(y))
    .sort()
    .reverse())
    year.add(new Option(t(y, y + " 年"), y));
  if (periods.has("undated")) year.add(new Option(t("Undated", "年份待定"), "undated"));
  if (initial !== "all" && !Array.from(year.options).some((o) => o.value === initial))
    year.add(new Option(initial, initial));
  year.value = initial;
  const empty = document.getElementById("empty"),
    note = document.getElementById("note");
  const figure = document.querySelector("figure");
  const header = document.querySelector("header");
  new ResizeObserver(() => document.body.style.setProperty("--head", header.offsetHeight + "px")).observe(
    header
  );
  const byCode = new Map(airports.map((t, i) => [t[0], i]));
  const boards = new Map();
  let board,
    revision = 0,
    selected = null,
    drag = null,
    placing = false,
    individual = false;
  // The central slot remains movable. Balance each opposite pair of regions by area.
  function regions(n) {
    const flank = Math.floor((n - Math.round(Math.sqrt(n))) / 2);
    return [flank, Math.floor(n / 2), n - flank];
  }
  function initialOrder(slots, counts) {
    if (slots.length <= 4) return slots.slice();
    const n = slots.length,
      [edge, mid, end] = regions(n);
    const peak = Math.max(...counts);
    const rank = slots.slice().sort((a, b) => counts[b] - counts[a]);
    const focus = rank.shift();
    const sides = [[], []],
      center = [[], []];
    function distribute(groups, limits, i) {
      const sum = (list) => list.reduce((v, j) => v + naturalSize(counts[j], peak), 0);
      const k =
        groups[0].length === limits[0]
          ? 1
          : groups[1].length === limits[1]
            ? 0
            : sum(groups[0]) <= sum(groups[1])
              ? 0
              : 1;
      groups[k].push(i);
    }
    const innerCount = end - edge - 1;
    // Keep the next two most visited airports beside the central one.
    const inner = rank.splice(0, Math.min(2, innerCount));
    while (inner.length < innerCount) inner.push(rank.splice(Math.floor(rank.length / 2), 1)[0]);
    const caps = [mid - edge, end - mid - 1];
    if (caps[0] > caps[1] && caps[1]) center[1].push(inner.shift());
    for (const i of inner) distribute(center, caps, i);
    for (const i of rank) distribute(sides, [edge, edge], i);
    const original = (a, b) => a - b;
    return [
      ...sides[0].sort(original),
      ...center[0].reverse(),
      focus,
      ...center[1],
      ...sides[1].sort(original)
    ];
  }
  // Compress high counts proportionally so the busiest airport remains largest.
  function naturalSize(count, peak) {
    return 80 + Math.round(((count - 1) * 240) / Math.max(12, peak - 1));
  }
  const defaultLayout = (slots, counts) => ({
    order: initialOrder(slots, counts),
    sizes: {},
    edges: { wide: [], tall: [] }
  });
  const defaultColors = () => ({ scheme: "uniform", base: "#09539f", groups: {}, custom: {} });
  const isColor = (v) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);
  function loadBoard() {
    const y = year.value;
    if (!boards.has(y)) {
      const counts = airports.map((t) =>
        y === "all"
          ? Object.entries(t[5]).reduce((n, [key, count]) => n + (key === "selection" ? 0 : count), 0)
          : t[5][y] || 0
      );
      const slots = airports.map((_, i) => i).filter((i) => counts[i]);
      const key =
        "FlightAtlas.wall.v1." +
        y +
        (y === "selection"
          ? "." +
            slots
              .map((i) => airports[i][0])
              .sort()
              .join("")
          : "");
      const data = { ...defaultLayout(slots, counts), ...defaultColors() };
      try {
        const saved = JSON.parse(localStorage.getItem(key)) || {};
        const order = saved.order;
        if (
          Array.isArray(order) &&
          order.length === slots.length &&
          new Set(order).size === slots.length &&
          order.every((code) => slots.includes(byCode.get(code)))
        )
          data.order = order.map((code) => byCode.get(code));
        for (const key of ["wide", "tall"]) {
          const list = saved.edges?.[key];
          if (Array.isArray(list))
            data.edges[key] = list.filter(
              (v) =>
                Array.isArray(v) &&
                v.length === 3 &&
                slots.includes(byCode.get(v[0])) &&
                ["n", "s", "e", "w"].includes(v[1]) &&
                Number.isSafeInteger(v[2]) &&
                v[2] > 0
            );
        }
        if (saved.scheme === "country") data.scheme = "country";
        if (isColor(saved.base)) data.base = saved.base;
        for (const i of slots) {
          const [code, , country] = airports[i];
          if (isColor(saved.groups?.[country])) data.groups[country] = saved.groups[country];
          if (isColor(saved.custom?.[code])) data.custom[i] = saved.custom[code];
          const size = saved.sizes?.[code];
          if (Number.isInteger(size) && size >= 60 && size <= 320) data.sizes[i] = size;
        }
      } catch {}
      boards.set(y, { key, counts, peak: Math.max(0, ...counts), slots, ...data, history: [] });
    }
    board = boards.get(y);
    selected = board.order[Math.floor(board.order.length / 2)];
    placing = false;
    individual = false;
    const n = board.order.length,
      f = board.counts.reduce((a, b) => a + b, 0) / 2;
    stats.textContent = t(
      n + " airports · " + f + (f === 1 ? " flight" : " flights"),
      n + " 座机场 · " + f + " 段已飞行程"
    );
    empty.hidden = !!n;
    figure.hidden = !n;
    empty.textContent = t(
      "No completed flights in this view. Choose another year or edit flights on the map.",
      "当前范围没有已飞航段。请切换年份，或返回地图编辑航线。"
    );
    edit.disabled = !n;
    if (!n) {
      editor.hidden = true;
      tilesLayer.replaceChildren();
      canvas.width = 0;
    }
    clearMessage();
    reset();
  }
  function defaultSize(i) {
    return naturalSize(board.counts[i], board.peak);
  }
  function weight(i) {
    return board.sizes[i] ?? defaultSize(i);
  }
  function baseLayout(mobile, order) {
    const tiles = [];
    if (mobile) {
      let top = 0;
      for (let i = 0; i < order.length; ) {
        const a = order[i],
          b = order[i + 1];
        const mid = Math.floor(order.length / 2);
        const alone =
          order.length === 2 ||
          b === undefined ||
          (order.length > 4 && (i === mid || i === mid - 1)) ||
          Math.max(weight(a), weight(b)) > 2.5 * Math.min(weight(a), weight(b));
        const units = weight(a) + (alone ? 0 : weight(b));
        const height = Math.round(
          order.length === 2 ? 360 * Math.sqrt(units / 100) : units * (order.length <= 11 ? 1.35 : 1)
        );
        const width = alone ? 640 : Math.round((640 * weight(a)) / (weight(a) + weight(b)));
        tiles.push([a, [0, top, width, height]]);
        if (!alone) tiles.push([b, [width, top, 640 - width, height]]);
        top += height;
        i += alone ? 1 : 2;
      }
      return { w: 640, h: top, tiles };
    }
    // Divide areas by accumulated weight while preserving the explicit airport order.
    // Plan short runs of contiguous signs. Score their proportions, not just their area.
    function fit(group, x, y, w, h) {
      const total = group.reduce((sum, i) => sum + weight(i), 0);
      function runs(vertical) {
        const length = vertical ? w : h,
          breadth = vertical ? h : w;
        const plan = [{ cost: 0, tiles: [] }];
        let used = 0;
        for (let j = 1; j <= group.length; j++) {
          used += weight(group[j - 1]);
          const end = Math.round((length * used) / total);
          let run = 0;
          for (let i = j - 1; i >= 0; i--) {
            run += weight(group[i]);
            const start = Math.round((length * (used - run)) / total);
            let pos = 0,
              cost = plan[i].cost;
            const signs = [];
            for (let k = i; k < j; k++) {
              const a = Math.round((breadth * pos) / run);
              pos += weight(group[k]);
              const b = Math.round((breadth * pos) / run);
              const rect = vertical
                ? [x + start, y + a, end - start, b - a]
                : [x + a, y + start, b - a, end - start];
              const ratio = rect[2] / rect[3];
              const loss = Math.min(Math.abs(Math.log(ratio / 1.24)), Math.abs(Math.log(ratio / 2.25)));
              cost += loss ** 2 + 4 * Math.max(0, 0.94 - ratio, ratio / 2.85 - 1) ** 2;
              signs.push([group[k], rect]);
            }
            if (!plan[j] || cost < plan[j].cost) plan[j] = { cost, tiles: plan[i].tiles.concat(signs) };
          }
        }
        return plan[group.length];
      }
      const rows = runs(false),
        cols = runs(true);
      return rows.cost <= cols.cost ? rows : cols;
    }
    function split(group, x, y, w, h) {
      if (group.length <= 36) {
        tiles.push(...fit(group, x, y, w, h).tiles);
        return;
      }
      const total = group.reduce((sum, i) => sum + weight(i), 0);
      let mid = 1,
        left = weight(group[0]);
      while (mid < group.length - 1 && left + weight(group[mid]) / 2 < total / 2)
        left += weight(group[mid++]);
      const a = group.slice(0, mid),
        b = group.slice(mid);
      if (w > h * 1.52) {
        const dx = Math.round((w * left) / total);
        split(a, x, y, dx, h);
        split(b, x + dx, y, w - dx, h);
      } else {
        const dy = Math.round((h * left) / total);
        split(a, x, y, w, dy);
        split(b, x, y + dy, w, h - dy);
      }
    }
    if (order.length <= 4) split(order, 0, 0, 2160, 1230);
    else {
      const [edge, mid, end] = order.length === 5 ? [2, 2, 3] : regions(order.length);
      const total = (list) => list.reduce((sum, i) => sum + weight(i), 0);
      const left = order.slice(0, edge),
        right = order.slice(end);
      const above = order.slice(edge, mid),
        below = order.slice(mid + 1, end);
      const center = order[mid],
        column = total(above) + weight(center) + total(below);
      const unit = 2160 / total(order);
      const x = Math.round(unit * total(left)),
        r = Math.round(unit * total(right)),
        w = 2160 - x - r;
      const y = Math.round((1230 * total(above)) / column),
        bottom = Math.round((1230 * total(below)) / column);
      split(left, 0, 0, x, 1230);
      if (above.length) split(above, x, 0, w, y);
      tiles.push([center, [x, y, w, 1230 - y - bottom]]);
      if (below.length) split(below, x, 1230 - bottom, w, bottom);
      split(right, 2160 - r, 0, r, 1230);
    }
    return { w: 2160, h: 1230, tiles };
  }
  // Work on integer coordinates. A T-junction moves with the entire shared seam.
  // At a four-way junction the two seams may move independently.
  function seam(tiles, rect, axis, far, goal) {
    const cross = 1 - axis,
      extent = axis + 2,
      span = cross + 2;
    const line = rect[axis] + (far ? rect[extent] : 0);
    let low = rect[cross],
      high = low + rect[span];
    const near = [],
      opposite = [],
      seen = new Set();
    let more = true;
    while (more) {
      more = false;
      for (const [, r] of tiles) {
        if (seen.has(r) || r[cross] >= high || r[cross] + r[span] <= low) continue;
        if (r[axis] === line) opposite.push(r);
        else if (r[axis] + r[extent] === line) near.push(r);
        else continue;
        seen.add(r);
        more = true;
        low = Math.min(low, r[cross]);
        high = Math.max(high, r[cross] + r[span]);
      }
    }
    if (!near.length || !opposite.length) return;
    const min = axis ? 74 : 128;
    const room = (rows) => Math.max(0, Math.min(...rows.map((r) => r[extent])) - min);
    const delta = Math.min(room(opposite), Math.max(-room(near), goal - line));
    for (const r of near) r[extent] += delta;
    for (const r of opposite) {
      r[axis] += delta;
      r[extent] -= delta;
    }
  }
  // A full-width row has no vertical seam. Bring its adjacent corner tile
  // into the freed strip, then continue moving that shared seam as usual.
  // The same rule, transposed, handles a full-height column.
  function openSeam(wall, r, axis, far, length) {
    const cross = 1 - axis,
      extent = axis + 2,
      span = cross + 2;
    const full = r[extent],
      min = axis ? 74 : 128;
    if (length >= full || full < 2 * min) return;
    const after = r[cross] + r[span] < (cross ? wall.h : wall.w);
    const border = r[cross] + (after ? r[span] : 0);
    const other = wall.tiles.find(
      ([, b]) =>
        b !== r &&
        b[cross] + (after ? 0 : b[span]) === border &&
        (far ? b[axis] + b[extent] === full : b[axis] === 0)
    )[1];
    const strip = Math.max(min, Math.min(full - min, full - length));
    if (other[extent] === full) {
      other[extent] = strip;
      other[axis] = far ? full - strip : 0;
      const start = Math.min(r[cross], other[cross]),
        combined = r[span] + other[span];
      r[cross] = other[cross] = start;
      r[span] = other[span] = combined;
    } else {
      seam(wall.tiles, other, axis, !far, far ? full - strip : strip);
      if (after) other[cross] = r[cross];
      other[span] += r[span];
    }
    r[extent] = full - other[extent];
    r[axis] = far ? 0 : other[extent];
  }
  function resizeWall(wall, [code, edge, length]) {
    const r = wall.tiles.find(([i]) => airports[i][0] === code)[1];
    const axis = Number(edge === "n" || edge === "s"),
      extent = axis + 2,
      full = axis ? wall.h : wall.w;
    let far = edge === "s" || edge === "e";
    if (r[extent] === full) {
      openSeam(wall, r, axis, far, length);
      return;
    }
    if (r[axis] === 0) far = true;
    if (r[axis] + r[extent] === full) far = false;
    seam(wall.tiles, r, axis, far, far ? r[axis] + length : r[axis] + r[extent] - length);
  }
  const shapeKey = (small) => (small ? "tall" : "wide");
  function layout(small, order = board.order) {
    const wall = baseLayout(small, order);
    for (const change of board.edges[shapeKey(small)]) resizeWall(wall, change);
    return wall;
  }

  function render(target, small, scale, preview = null, draft = null) {
    const { w, h, tiles } = draft || layout(small, preview || board.order);
    scale = Math.min(scale, 8192 / (h + 14));
    const width = Math.round((w + 14) * scale),
      height = Math.round((h + 14) * scale);
    if (target.width !== width) target.width = width;
    if (target.height !== height) target.height = height;
    const c = target.getContext("2d", { alpha: false });
    c.setTransform(width / (w + 14), 0, 0, height / (h + 14), 0, 0);
    box(c, 0, 0, w + 14, h + 14, 0, white);
    c.translate(7, 7);
    for (const [index, rect] of tiles) {
      paintTile(c, airports[index], index, rect);
      if (preview && index === drag.source) {
        const [x, y, rw, rh] = rect;
        c.strokeStyle = "#ffcf53";
        c.lineWidth = 7;
        c.strokeRect(x + 4, y + 4, rw - 8, rh - 8);
      }
    }
    if (target !== canvas || preview) return;
    target.style.aspectRatio = w + 14 + " / " + (h + 14);
    const focused = document.activeElement.dataset.index;
    tilesLayer.replaceChildren();
    for (const [index, [x, y, width, height]] of tiles) {
      const data = airports[index];
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.index = index;
      const sides = availableEdges([x, y, width, height], { w, h });
      b.dataset.sides = sides.join("");
      for (const side of sides) {
        const grip = document.createElement("i");
        grip.dataset.edge = side;
        b.append(grip);
        if (side === "n" || side === "s")
          for (const xside of ["w", "e"]) {
            if (!sides.includes(xside)) continue;
            const corner = document.createElement("i");
            corner.className = "corner";
            corner.dataset.edge = side + xside;
            b.append(corner);
          }
      }
      b.setAttribute("aria-label", data[mode] + " " + data[4] + " · " + trafficText(board.counts[index]));
      b.style.cssText =
        "left:" +
        ((x + 7) / (w + 14)) * 100 +
        "%;top:" +
        ((y + 7) / (h + 14)) * 100 +
        "%;width:" +
        (width / (w + 14)) * 100 +
        "%;height:" +
        (height / (h + 14)) * 100 +
        "%";
      tilesLayer.append(b);
      if (focused === String(index)) b.focus({ preventScroll: true });
    }
  }
  function reset() {
    revision++;
    readout.hidden = true;
    cancelDrag(false);
    save.disabled = !ready || !board.order.length || save.hasAttribute("aria-busy");
    note.hidden = !mode || !board.slots.some((i) => airports[i][1] === airports[i][0]);
    note.textContent = t(
      "Airports without an ICAO code use their IATA code.",
      "缺少四字码的机场保留三字码。"
    );
    if (ready && board.order.length) render(canvas, portrait.matches, portrait.matches ? 2 : 1);
    updateEditor();
  }
  function clearMessage() {
    if (url) URL.revokeObjectURL(url);
    url = null;
    message.replaceChildren();
  }
  document.querySelectorAll("[data-mode]").forEach((b) =>
    b.addEventListener("click", () => {
      mode = Number(b.dataset.mode);
      document
        .querySelectorAll("[data-mode]")
        .forEach((el) => el.setAttribute("aria-pressed", String(el === b)));
      clearMessage();
      reset();
    })
  );
  wide.addEventListener("click", () => {
    const on = document.body.classList.toggle("wide");
    wide.setAttribute("aria-pressed", String(on));
    wide.title = on ? t("Standard view", "还原视图") : t("Focus view", "沉浸查看");
    wide.setAttribute("aria-label", wide.title);
    wide.innerHTML = on
      ? '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3"></path><path d="M21 8h-3a2 2 0 0 1-2-2V3"></path><path d="M3 16h3a2 2 0 0 1 2 2v3"></path><path d="M16 21v-3a2 2 0 0 1 2-2h3"></path></svg>'
      : '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"></path><path d="M21 8V5a2 2 0 0 0-2-2h-3"></path><path d="M3 16v3a2 2 0 0 0 2 2h3"></path><path d="M16 21h3a2 2 0 0 0 2-2v-3"></path></svg>';
  });
  const chosen = document.getElementById("chosen"),
    moveBtn = document.getElementById("move");
  const size = document.getElementById("size"),
    amount = document.getElementById("amount");
  const scheme = document.getElementById("scheme"),
    custom = document.getElementById("custom");
  const group = document.getElementById("group"),
    single = document.getElementById("single");
  const colors = document.getElementById("colors"),
    picker = document.getElementById("picker");
  function current() {
    const { order, sizes, scheme, base, groups, custom, edges } = board;
    return { order, sizes, scheme, base, groups, custom, edges };
  }
  function matchesDefaults(values) {
    return Object.keys(values).every((key) => JSON.stringify(board[key]) === JSON.stringify(values[key]));
  }
  function updateEditor() {
    const editing = !editor.hidden;
    edit.setAttribute("aria-pressed", String(editing));
    edit.textContent = editing ? t("Done", "完成编辑") : t("Edit", "编辑排版");
    if (!board.order.length) return;
    undo.disabled = !board.history.length;
    restore.disabled = matchesDefaults(defaultLayout(board.slots, board.counts));
    restoreColors.disabled = matchesDefaults(defaultColors());
    const tile = airports[selected];
    chosen.textContent = tile[mode] + " · " + tile[3];
    chosen.title = tile[4] + " · " + trafficText(board.counts[selected]);
    moveBtn.textContent = placing ? t("Pick target", "点选目标") : t("Move", "移动到");
    moveBtn.setAttribute("aria-pressed", String(placing));
    tilesLayer.classList.toggle("placing", placing);
    size.value = weight(selected);
    amount.textContent = size.value + "%";
    size.title =
      t("Resets this airport’s edge adjustments. Default ", "调整排版权重会重置该机场的边框，默认 ") +
      defaultSize(selected) +
      "%";
    scheme.value = board.scheme;
    group.title = board.scheme === "country" ? countries[tile[2]][0] : t("All", "整面墙");
    group.textContent = group.title.length > 6 ? tile[2].toUpperCase() : group.title;
    group.setAttribute("aria-pressed", String(!individual));
    single.setAttribute("aria-pressed", String(individual));
    const color = individual ? tileColor(selected) : groupColor(selected);
    if (custom.value !== color) custom.value = color;
    picker.style.setProperty("--sample", color);
    picker.classList.toggle("active", !Object.values(presets).includes(color));
    for (const b of colors.querySelectorAll("button"))
      b.setAttribute("aria-pressed", String(b.dataset.color === color));
    for (const b of tilesLayer.children) {
      if (editing) b.setAttribute("aria-pressed", String(Number(b.dataset.index) === selected));
      else b.removeAttribute("aria-pressed");
    }
  }
  function saveBoard() {
    const byAirport = (obj) => Object.fromEntries(Object.entries(obj).map(([i, v]) => [airports[i][0], v]));
    const data = {
      ...current(),
      order: board.order.map((i) => airports[i][0]),
      sizes: byAirport(board.sizes),
      custom: byAirport(board.custom)
    };
    try {
      localStorage.setItem(board.key, JSON.stringify(data));
    } catch {
      message.innerHTML =
        "<span>" +
        t(
          "Browser storage unavailable. Changes will last until you close the wall.",
          "浏览器限制存储，布局仅在本次打开时保留"
        ) +
        "</span>";
    }
  }
  let continuous = null;
  function commit(changes, control = null, record = true) {
    if (record && (!control || control !== continuous)) {
      board.history.push(current());
      if (board.history.length > 80) board.history.shift();
    }
    continuous = control;
    Object.assign(board, changes);
    placing = false;
    clearMessage();
    reset();
    saveBoard();
  }
  function choose(i) {
    selected = i;
    individual = true;
    placing = false;
    continuous = null;
    updateEditor();
  }
  function reordered(source, target) {
    const next = board.order.slice();
    const dest = next.indexOf(target);
    next.splice(next.indexOf(source), 1);
    next.splice(dest, 0, source);
    return next;
  }
  function moveTile(source, target) {
    selected = source;
    individual = true;
    if (source === target) {
      choose(source);
      return;
    }
    commit({ order: reordered(source, target) });
    if (portrait.matches)
      tilesLayer.querySelector('[data-index="' + source + '"]').scrollIntoView({ block: "nearest" });
  }
  year.addEventListener("change", () => {
    continuous = null;
    loadBoard();
    window.scrollTo(0, 0);
  });
  edit.addEventListener("click", () => {
    editor.hidden = !editor.hidden;
    placing = false;
    individual = false;
    continuous = null;
    cancelDrag();
    clearMessage();
    if (!editor.hidden && portrait.matches) {
      const first = [...tilesLayer.children].find(
        (b) => b.getBoundingClientRect().top >= header.offsetHeight - 10
      );
      if (first) selected = Number(first.dataset.index);
    }
    updateEditor();
  });
  moveBtn.onclick = () => {
    placing = !placing;
    updateEditor();
  };
  undo.onclick = () => {
    if (board.history.length) commit(board.history.pop(), null, false);
  };
  restore.onclick = () => commit(defaultLayout(board.slots, board.counts));
  restoreColors.onclick = () => {
    individual = false;
    commit(defaultColors());
  };
  size.oninput = () => {
    const sizes = { ...board.sizes, [selected]: Number(size.value) };
    if (sizes[selected] === defaultSize(selected)) delete sizes[selected];
    const code = airports[selected][0];
    const edges = Object.fromEntries(
      Object.entries(board.edges).map(([key, list]) => [key, list.filter((e) => e[0] !== code)])
    );
    commit({ sizes, edges }, size);
  };
  scheme.onchange = () => {
    individual = false;
    commit({ scheme: scheme.value, custom: {} });
  };
  group.onclick = () => {
    individual = false;
    updateEditor();
  };
  single.onclick = () => {
    individual = true;
    updateEditor();
  };
  function applyColor(color, control = null) {
    const custom = { ...board.custom };
    if (individual) {
      if (color === groupColor(selected)) delete custom[selected];
      else custom[selected] = color;
      commit({ custom }, control);
    } else if (board.scheme === "country") {
      const country = airports[selected][2];
      for (const i of board.slots) if (airports[i][2] === country) delete custom[i];
      commit({ groups: { ...board.groups, [country]: color }, custom }, control);
    } else commit({ base: color, custom: {} }, control);
  }
  for (const [name, color] of Object.entries(presets)) {
    const b = document.createElement("button");
    b.title = name;
    b.setAttribute("aria-label", name);
    b.style.background = color;
    b.dataset.color = color;
    b.onclick = () => applyColor(color);
    colors.insertBefore(b, picker);
  }
  custom.oninput = () => applyColor(custom.value, custom);
  custom.onchange = size.onchange = () => {
    continuous = null;
  };
  function trafficText(n) {
    return t("Departures and arrivals: " + n, "出发与到达共 " + n + " 次");
  }
  function info(b, x, y) {
    const data = airports[b.dataset.index];
    readout.querySelector("b").textContent = data[mode] + " · " + data[4];
    readout.querySelector("span").textContent = trafficText(board.counts[b.dataset.index]);
    readout.hidden = false;
    readout.style.left =
      Math.max(10, Math.min(innerWidth - 10 - readout.offsetWidth, x - readout.offsetWidth / 2)) + "px";
    readout.style.top =
      (y < readout.offsetHeight + header.offsetHeight + 12 ? y + 20 : y - readout.offsetHeight - 15) + "px";
  }
  function availableEdges([x, y, w, h], wall) {
    const edges = [];
    if (y || h === wall.h) edges.push("n");
    if (y + h < wall.h || h === wall.h) edges.push("s");
    if (x || w === wall.w) edges.push("w");
    if (x + w < wall.w || w === wall.w) edges.push("e");
    return edges;
  }
  function hitEdge(ev, b) {
    if (placing || !b || b === tilesLayer) return "";
    const r = b.getBoundingClientRect(),
      touch = ev.pointerType === "touch";
    const pad = touch ? 16 : editor.hidden ? 5 : 9;
    const dx = Math.min(pad, r.width * 0.26),
      dy = Math.min(pad, r.height * 0.26);
    const x = ev.clientX - r.left,
      y = ev.clientY - r.top;
    const sides = b.dataset.sides;
    const horizontal =
      x < dx && sides.includes("w") ? "w" : x > r.width - dx && sides.includes("e") ? "e" : "";
    const vertical =
      y < dy && sides.includes("n") ? "n" : y > r.height - dy && sides.includes("s") ? "s" : "";
    return vertical + horizontal;
  }
  function edgeCursor(edge) {
    return edge.length === 2
      ? edge === "se" || edge === "nw"
        ? "nwse-resize"
        : "nesw-resize"
      : edge === "e" || edge === "w"
        ? "ew-resize"
        : edge
          ? "ns-resize"
          : "grab";
  }
  function sizePreview(cx, cy, draw) {
    const { wall, source, edge, x, y, sx, sy } = drag;
    const r = wall.tiles.find(([i]) => i === source)[1];
    const draft = { ...wall, tiles: wall.tiles.map(([i, b]) => [i, b.slice()]) };
    const changes = [];
    for (const side of edge) {
      const horizontal = side === "e" || side === "w";
      const delta = Math.round(
        (horizontal ? (cx - x) * sx : (cy - y) * sy) * (side === "n" || side === "w" ? -1 : 1)
      );
      if (!delta) continue;
      const k = horizontal ? 2 : 3;
      const length = Math.max(horizontal ? 128 : 74, r[k] + delta);
      const change = [airports[source][0], side, length];
      const tile = draft.tiles.find(([i]) => i === source)[1],
        before = tile[k];
      resizeWall(draft, change);
      if (tile[k] !== before) changes.push(change);
    }
    if (draw) {
      render(canvas, portrait.matches, portrait.matches ? 2 : 1, board.order, draft);
      const [, , width, height] = draft.tiles.find(([i]) => i === source)[1];
      readout.querySelector("b").textContent = airports[source][mode] + " · " + width + " × " + height;
      readout.querySelector("span").textContent = "";
      readout.hidden = false;
      readout.style.left = Math.max(8, Math.min(innerWidth - readout.offsetWidth - 8, cx + 14)) + "px";
      readout.style.top = Math.max(8, cy - readout.offsetHeight - 16) + "px";
    }
    return changes;
  }
  function finishResize(ev) {
    const changes = sizePreview(ev.clientX, ev.clientY, false);
    const { source } = drag;
    cancelDrag(!changes.length);
    if (!changes.length) return;
    const key = shapeKey(portrait.matches);
    selected = source;
    individual = true;
    const edges = { ...board.edges, [key]: [...board.edges[key], ...changes] };
    commit({ edges });
  }
  function cancelDrag(redraw = true) {
    if (!drag) return;
    const d = drag;
    drag = null;
    cancelAnimationFrame(d.frame);
    if (tilesLayer.hasPointerCapture(d.id)) tilesLayer.releasePointerCapture(d.id);
    tilesLayer.classList.remove("dragging", "resizing");
    readout.hidden = true;
    if (d.moving && redraw) {
      render(canvas, portrait.matches, portrait.matches ? 2 : 1);
      updateEditor();
    }
  }
  // Keep hit areas stable during a drag so the reflow preview cannot shift the drop target.
  function destination(x, y) {
    const b = document.elementFromPoint(x, y);
    return b?.parentElement === tilesLayer ? Number(b.dataset.index) : null;
  }
  function previewDrag() {
    if (drag.edge) {
      sizePreview(drag.cx, drag.cy, true);
      return;
    }
    const { cx, cy, source } = drag;
    const target = destination(cx, cy) ?? source;
    if (drag.target !== target) {
      drag.target = target;
      render(canvas, portrait.matches, portrait.matches ? 2 : 1, reordered(source, target));
      readout.querySelector("b").textContent =
        airports[source][mode] +
        " · " +
        t("Position ", "第 ") +
        (board.order.indexOf(target) + 1) +
        t("", " 位");
      readout.querySelector("span").textContent = "";
      readout.hidden = false;
    }
    readout.style.left = Math.max(8, Math.min(innerWidth - readout.offsetWidth - 8, cx + 12)) + "px";
    readout.style.top = Math.max(8, cy - readout.offsetHeight - 14) + "px";
    if (portrait.matches) {
      const dy = cy > innerHeight - 42 ? 9 : cy < header.offsetHeight + 42 ? -9 : 0;
      if (dy) {
        const y = scrollY;
        window.scrollBy(0, dy);
        if (scrollY !== y) drag.frame = requestAnimationFrame(previewDrag);
      }
    }
  }
  tilesLayer.addEventListener("pointerdown", (ev) => {
    if (!ev.isPrimary || ev.button !== 0 || ev.target === tilesLayer || placing) return;
    if (ev.pointerType === "touch" && ev.target.getAttribute("aria-pressed") !== "true") return;
    const edge = hitEdge(ev, ev.target);
    drag = { source: Number(ev.target.dataset.index), x: ev.clientX, y: ev.clientY, id: ev.pointerId, edge };
    if (edge) {
      const wall = layout(portrait.matches),
        rect = canvas.getBoundingClientRect();
      Object.assign(drag, { wall, sx: (wall.w + 14) / rect.width, sy: (wall.h + 14) / rect.height });
      tilesLayer.style.setProperty("--resize", edgeCursor(edge));
    }
  });
  tilesLayer.addEventListener("pointermove", (ev) => {
    if (!drag) {
      const edge = hitEdge(ev, ev.target);
      if (ev.target !== tilesLayer) ev.target.style.setProperty("--edge", edgeCursor(edge));
      if (!edge && ev.pointerType === "mouse" && editor.hidden && ev.target !== tilesLayer)
        info(ev.target, ev.clientX, ev.clientY);
      else readout.hidden = true;
      return;
    }
    if (drag.id !== ev.pointerId) return;
    if (!drag.moving) {
      if (Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) < 6) return;
      tilesLayer.setPointerCapture(ev.pointerId);
      drag.moving = true;
      tilesLayer.classList.add("dragging");
      if (drag.edge) tilesLayer.classList.add("resizing");
      clearMessage();
    }
    drag.cx = ev.clientX;
    drag.cy = ev.clientY;
    cancelAnimationFrame(drag.frame);
    drag.frame = requestAnimationFrame(previewDrag);
  });
  window.addEventListener("pointerup", (ev) => {
    if (drag?.id !== ev.pointerId) return;
    if (drag.moving && drag.edge) {
      finishResize(ev);
      return;
    }
    const { source, moving } = drag,
      target = destination(ev.clientX, ev.clientY);
    if (!moving || target == null || target === source) {
      cancelDrag();
      return;
    }
    cancelDrag(false);
    moveTile(source, target);
  });
  tilesLayer.addEventListener("click", (ev) => {
    const b = ev.target;
    if (b === tilesLayer) return;
    const i = Number(b.dataset.index);
    if (editor.hidden) {
      selected = i;
      const r = b.getBoundingClientRect();
      info(b, ev.detail ? ev.clientX : r.left + r.width / 2, ev.detail ? ev.clientY : r.top + r.height / 2);
    } else if (placing) moveTile(selected, i);
    else choose(i);
  });
  tilesLayer.addEventListener("pointerleave", (ev) => {
    if (!drag && ev.pointerType === "mouse") readout.hidden = true;
  });
  window.addEventListener("pointercancel", () => cancelDrag());
  window.addEventListener("blur", () => cancelDrag());
  document.addEventListener("pointerdown", () => (readout.hidden = true));
  window.addEventListener(
    "scroll",
    () => {
      if (!drag) readout.hidden = true;
    },
    { passive: true }
  );
  window.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    ev.preventDefault();
    clearMessage();
    readout.hidden = true;
    if (drag) cancelDrag();
    else if (placing) {
      placing = false;
      updateEditor();
    } else if (!editor.hidden) edit.click();
    else if (document.body.classList.contains("wide")) wide.click();
    else closeWall();
  });
  portrait.addEventListener("change", reset);
  loadBoard();
  save.addEventListener("click", async () => {
    const before = revision;
    const offscreen = typeof OffscreenCanvas !== "undefined" && OffscreenCanvas.prototype.convertToBlob;
    const out = offscreen ? new OffscreenCanvas(1, 1) : document.createElement("canvas");
    save.disabled = true;
    clearMessage();
    save.setAttribute("aria-busy", "true");
    message.innerHTML = "<span>" + t("Rendering PNG…", "正在生成高清 PNG…") + "</span>";
    try {
      render(out, portrait.matches, 2);
      const file = offscreen
        ? await out.convertToBlob({ type: "image/png" })
        : await new Promise((resolve) => out.toBlob(resolve, "image/png"));
      if (!file) throw Error("No PNG");
      if (before !== revision) return;
      clearMessage();
      url = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = url;
      a.download =
        t("Airport-wall-", "机场打卡墙-") +
        (year.value === "all" ? "" : year.selectedOptions[0].text.replace(" 年", "年") + "-") +
        (mode ? "ICAO" : "IATA") +
        ".png";
      a.click();
      const view = document.createElement("a");
      view.href = url;
      view.target = "_blank";
      view.rel = "noopener";
      view.textContent = t("Open image", "打开原图");
      message.append(t("PNG ready", "已生成高清 PNG"), view);
    } catch (err) {
      message.innerHTML = "<span>" + t("Export failed. Please retry.", "导出失败，请重试") + "</span>";
    } finally {
      if (before !== revision) clearMessage();
      save.removeAttribute("aria-busy");
      save.disabled = !board.order.length;
      out.width = 0;
    }
  });
  Promise.all([flagsReady, document.fonts.ready])
    .then(() => {
      ready = true;
      reset();
    })
    .catch(() => {
      message.innerHTML =
        "<span>" + t("Unable to load flags. Please reload.", "旗帜未能加载，请刷新页面") + "</span>";
    });
}
