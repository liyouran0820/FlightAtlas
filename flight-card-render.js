// One canvas at 4× resolution for both preview and download.
const flightCardRenderer = (() => {
  const plane = new Path2D("M34 16q-1-2.1-5-2.3l-7.3-.3L12 1.8h-3l5.2 11.8-8.2.7-3.7-4.1H.5l2.2 5.8-2.2 5.8h1.8L6 17.7l8.2.7L9 30.2h3l9.7-11.6 7.3-.3q4-.2 5-2.3Z");
  const format = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const date = iso => iso ? format.format(new Date(iso)) : "";

  // Count completed calendar months, clamping a month-end anniversary to its last day.
  function age(first, flown) {
    if (!first || !flown || first > flown) return "";
    const [y, m, d] = first.split("-").map(Number);
    const [fy, fm] = flown.split("-").map(Number);
    const end = Date.parse(flown);
    let months = (fy - y) * 12 + fm - m;
    function anniversary(n) {
      return Math.min(Date.UTC(y, m - 1 + n, d), Date.UTC(y, m + n, 0));
    }
    if (anniversary(months) > end) months--;
    const days = (end - anniversary(months)) / 86400000;
    return [months >= 12 && Math.floor(months / 12) + " yr", months % 12 && months % 12 + " mo",
      (days || !months) && days + " d"].filter(Boolean).join(" ");
  }

  function draw(canvas, route, data, image, theme, layout) {
    const blue = theme === "blue";
    const ink = blue ? "#fff" : "#152d35";
    const muted = blue ? "#d0e1ef" : "#536c74";
    const accent = blue ? "#ffda88" : "#006b66";
    const wide = layout === "landscape";
    const width = wide ? 570 : 436;
    const cardWidth = wide ? width + 480 : width;
    const mediaTop = data.departure || data.arrival ? 248 : 222;
    const mediaHeight = wide ? 380 : blue ? 185 : 208;
    const lower = mediaTop + mediaHeight;
    const ageText = age(data.first, data.date);
    const fields = [
      ["Aircraft type", data.model], ["Registration", data.registration],
      ["First flight", date(data.first)], ["Delivery date", date(data.delivery)],
      ["Age on flight date", ageText], ["Serial number (MSN)", data.serial]
    ].filter(([, value], i) => i < 2 || value);
    const height = wide ? mediaHeight : lower + 80 + Math.floor((fields.length - 1) / 2) * (blue ? 64 : 68);
    canvas.width = cardWidth * 4;
    canvas.height = height * 4;
    const ctx = canvas.getContext("2d");
    ctx.scale(4, 4);
    ctx.imageSmoothingQuality = "high";
    ctx.textBaseline = "middle";
    function rect(x, y, w, h, color, r = 0) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fill();
    }
    function text(value, x, y, size, weight, color, max, align = "left") {
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.font = weight + " " + size + 'px "Helvetica Neue", Arial, sans-serif';
      ctx.fillText(value || "—", x, y, max);
    }
    function jet(x, y, angle, scale) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);
      ctx.translate(-17, -16);
      ctx.fillStyle = accent;
      ctx.fill(plane);
      ctx.restore();
    }
    function line(x1, y1, x2, y2, color, thickness, dash = []) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = thickness;
      ctx.setLineDash(dash);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    function gradient(x, y, w, h, from, to) {
      const g = ctx.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, from);
      g.addColorStop(1, to);
      return g;
    }
    rect(0, 0, cardWidth, height, blue ? gradient(0, 0, cardWidth, height, "#446780", "#304d68") : "#fff", 26);
    ctx.clip();
    ctx.save();
    if (wide) ctx.translate(width + 22, 0);
    const longHeader = data.airline.length > 21 || data.number.length > 9;
    let start = 24;
    if (blue) {
      jet(39, 36, -Math.PI / 6, .88);
      rect(26, 49, 25, 2, accent);
      start = 64;
    } else {
      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.roundRect(310, 32, 15, 13, 2);
      ctx.stroke();
      line(310, 36, 325, 36, muted, 1.3);
      for (const x of [314, 321]) line(x, 29, x, 34, muted, 1.3);
    }
    const space = (blue ? 309 : 299) - start;
    const brand = data.airline || "Flight log";
    const number = data.number || "#" + String(route.ordinal).padStart(3, "0");
    if (longHeader) {
      text(brand, start, 27, 17, 700, blue ? ink : accent, space);
      text(number, start, 49, 15, 600, accent, space);
    } else {
      ctx.font = '700 18px "Helvetica Neue",Arial,sans-serif';
      const n = Math.min(98, ctx.measureText(number).width);
      text(brand, start, 39, 21, 700, blue ? ink : accent, space - n - 20);
      const split = start + Math.min(ctx.measureText(brand).width, space - n - 20) + 10;
      rect(split, 28, 1, 21, blue ? "#ffffff70" : "#b3ceca");
      text(number, split + 10, 39, 18, 700, accent, n + 1);
    }
    text(date(data.date) || route.year, 412, 39, 15, 500, blue ? ink : muted, 81, "right");
    rect(24, 73, 388, 1, blue ? "#ffffff40" : "#dce6e8");

    for (const [i, code] of [route.from, route.to].entries()) {
      const x = i ? 412 : 24;
      const align = i ? "right" : "left";
      if (blue) {
        [...code].forEach((ch, j) => {
          const left = (i ? 271 : 24) + 48 * j;
          rect(left, 97, 45, 59, "#18334a55", 5);
          rect(left, 95, 45, 59, gradient(0, 95, 0, 59, "#304965", "#1e334a"), 5);
          text(ch, left + 22.5, 127, 44, 700, "#ffd47a", 42, "center");
          rect(left, 124, 45, 1.6, "#101e2ecf");
        });
      } else {
        text(code, x + (i ? 2 : -2), 126, 58, 700, ink, 122, align);
      }
      const [name, city] = window.BUNDLED_AIRPORTS[code] || [code, code];
      const town = city?.split(" (")[0] || code;
      const rest = name.startsWith(town + " ") ? name.slice(town.length + 1) : name;
      text(town, x, 174, 18, 600, ink, 185, align);
      text(rest, x, 196, 14, 400, muted, 188, align);
      if (data.departure || data.arrival) text(i ? data.arrival : data.departure, x, 219, 14.5, 600, accent, 188, align);
    }
    const span = blue ? 42 : 56;
    for (const sign of [-1, 1]) {
      line(218 + 20 * sign, 111, 218 + span * sign, 111, blue ? "#ffdf95aa" : "#83b7b1", 1.2, [4, 3]);
      if (!blue) {
        rect(214 + span * sign, 107, 8, 8, accent, 4);
        if (sign < 0) rect(215.5 + span * sign, 108.5, 5, 5, "#fff", 3);
      }
    }
    jet(218, 111, 0, blue ? .82 : .92);
    const km = Number(data.distance) || Math.round(airportDistanceKm(airports[route.from], airports[route.to]));
    const distance = (Number(data.distance) ? "" : "≈ ") + km.toLocaleString("en-US") + " km";
    text(distance, 218, 141, 14, 600, accent, blue ? 95 : 126, "center");

    ctx.restore();
    let photoCorner = "bottom-right";
    ctx.save();
    ctx.translate(0, wide ? 0 : mediaTop);
    ctx.beginPath();
    ctx.rect(0, 0, width, mediaHeight);
    ctx.clip();
    if (image) {
      const scale = Math.max(width / image.width, mediaHeight / image.height);
      const w = image.width * scale, h = image.height * scale;
      ctx.drawImage(image, (width - w) / 2, (mediaHeight - h) / 2, w, h);
      if (data.credit || data.caption) {
        rect(0, mediaHeight - 36, width, 36, gradient(0, mediaHeight - 36, 0, 36, "#10223500", "#102235ce"));
        ctx.shadowColor = "#0008";
        ctx.shadowBlur = 4;
        if (data.caption) text(data.caption, 16, mediaHeight - 14, 11, 500, "#fff", data.credit ? 152 : 404);
        if (data.credit) text(data.credit, width - 16, mediaHeight - 14, 11, 500, "#fff", data.caption ? width - 191 : width - 32, "right");
      }
    } else {
      // Reuse the map projection, including the North Pacific arc, without changing mapView.
      const size = { width, height: mediaHeight };
      const view = calculateMapView([route.from, route.to], { routes: [route], size, focus: true, exporting: true, minZoom: 0 });
      rect(0, 0, width, mediaHeight, blue ? "#20425e" : "#e2f1f3");
      ctx.lineWidth = .8;
      ctx.fillStyle = blue ? "#426780" : "#c4dfdf";
      ctx.strokeStyle = blue ? "#57788e" : "#f2f9f8";
      for (const path of countryPaths(countryFeatures, view, size)) {
        const polygon = new Path2D(path);
        ctx.fill(polygon, "evenodd");
        ctx.stroke(polygon);
      }
      const a = airports[route.from], b = airports[route.to];
      const arc = new Path2D(routePath(a, b, 0, {}, view));
      ctx.lineWidth = 3;
      ctx.strokeStyle = accent;
      ctx.stroke(arc);
      const ends = [a, b].map(p => project(p.lat, p.lon, view));
      // Keep the upload control clear of both airport markers on narrow screens.
      const corners = ["bottom-right", "bottom-left", "top-right", "top-left"];
      photoCorner = corners.find(corner => ends.every(({x,y}) =>
        (corner.endsWith("right") ? width - x : x) > 187 ||
        (corner.startsWith("bottom") ? mediaHeight - y : y) > 92));
      for (const [i, {x, y}] of ends.entries()) {
        rect(x - 6, y - 6, 12, 12, accent, 6);
        rect(x - 3, y - 3, 6, 6, blue ? "#233d58" : "#fff", 3);
        const other = ends[1-i];
        const below = y < 34 || (y < mediaHeight - 34 && y > other.y);
        const top = y + (below ? 21 : -21);
        rect(x - 21, top - 10, 42, 20, blue ? "#16334e" : "#ffffffea", 6);
        text(i ? route.to : route.from, x, top + 1, 12, 700, ink, 36, "center");
      }
    }
    ctx.restore();

    if (wide) {
      const top = mediaTop - 4;
      rect(width + 28, top, 424, 1, blue ? "#ffffff46" : "#dce6e8");
      const cols = fields.length <= 4 ? 2 : 3;
      const pitch = (height - top - 8) / Math.ceil(fields.length / cols);
      fields.forEach(([label, value], i) => {
        const col = i % cols;
        const x = width + 28 + col * (cols === 2 ? 226 : 151);
        const y = top + (Math.floor(i / cols) + .5) * pitch - 7;
        const max = cols === 2 ? 196 : col === 2 ? 122 : 135;
        text(blue ? label.toUpperCase() : label, x, y, 11.5, 500, muted, max);
        text(value, x, y + 22, 17, 600, label.startsWith("Age") ? accent : ink, max);
      });
    } else fields.forEach(([label, value], i) => {
      const right = i % 2 === 1;
      const x = right ? 412 : 24;
      const y = lower + 31 + Math.floor(i / 2) * (blue ? 64 : 68);
      const align = right ? "right" : "left";
      const max = right ? 166 : 206;
      text(blue ? label.toUpperCase() : label, x, y, blue ? 12 : 14, 500, muted, max, align);
      text(value, x, y + 23, 18.5, 600, label.startsWith("Age") ? accent : ink, max, align);
    });
    const summary = [brand, number, date(data.date) || route.year, route.from, data.departure, route.to,
      data.arrival, distance, ...fields.map(([k,v]) => k + " " + (v || "—")), image && data.caption, image && data.credit];
    canvas.setAttribute("aria-label", summary.filter(Boolean).join(" · "));
    return { top: wide ? 0 : mediaTop / height, width: width / cardWidth, height: mediaHeight / height, photoCorner };
  }
  return { draw };
})();
