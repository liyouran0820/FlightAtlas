// The preview and both image formats share one 2200 x 1320 composition.
const flightPoster = (() => {
  const size = largeExportMapSize;
  const { width, height } = size;
  const navy = "#103552";
  const slate = "#426784";
  const blue = "#095eab";
  const face = '"Helvetica Neue", Arial, "PingFang SC", sans-serif';
  const plane = window.lucide && new Path2D(lucide.createElement(lucide.Plane).querySelector("path").getAttribute("d"));
  const titleBox = { x1: 0, y1: 0, x2: 548, y2: 384 };
  const compassBox = { x1: 1970, y1: 1070, x2: 2200, y2: 1320 };
  let assets;

  function loadAssets() {
    if (!assets) {
      assets = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "poster-data.js";
        script.onerror = reject;
        script.onload = resolve;
        document.head.append(script);
      }).then(async () => {
        const image = new Image();
        image.src = window.POSTER_RELIEF;
        await image.decode();
        return { image, countries: projectCountries(window.POSTER_ATLAS) };
      }).catch((error) => {
        assets = null;
        throw error;
      });
    }
    return assets;
  }

  function summarize(routes, year) {
    const years = [...new Set(routes.map((route) => route.year).filter(Boolean))].sort();
    let title = year || yearText("");
    if (year === "all") {
      title = years.length > 1 ? `${years[0]} – ${years.at(-1)}` : years[0] || yearText("all");
      if (routes.some((r) => !r.year)) title = yearText("all");
    }
    const km = routes.reduce((sum, route) =>
      sum + (route.distanceKm ?? airportDistanceKm(airports[route.from], airports[route.to])), 0);
    return {
      title, flights: routes.length, codes: new Set(routes.flatMap((r) => [r.from, r.to])),
      distance: Math.round(km).toLocaleString("en-US"),
      estimated: routes.some((r) => !r.distanceKm),
      future: routes.filter((r) => r.future).length
    };
  }

  function surface(w, h) {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("Canvas unavailable");
    return ctx;
  }

  // Inverse Mercator: each projected scanline samples one latitude of Gray Earth.
  function terrain(image, land, view) {
    const ctx = surface(width, height);
    const world = 256 * 2 ** view.zoom;
    const left = -((view.originX % world + world) % world);
    for (let y = 0; y < height; y++) {
      const lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * (view.originY + y + 0.5) / world)));
      const row = (0.5 - lat / Math.PI) * image.height;
      for (let x = left; x < width; x += world) {
        ctx.drawImage(image, 0, row, image.width, 1, x, y, world, 1);
      }
    }
    const bitmap = ctx.getImageData(0, 0, width, height);
    const pixels = bitmap.data;
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 0.35;
    for (const polygon of land) {
      ctx.fill(polygon, "evenodd");
      ctx.stroke(polygon);
    }
    const mask = ctx.getImageData(0, 0, width, height).data;
    const shelf = surface(width, height);
    shelf.filter = "blur(14px)";
    shelf.drawImage(ctx.canvas, 0, 0);
    const edge = shelf.getImageData(0, 0, width, height).data;
    shelf.canvas.width = 0;

    let seed = 388;
    for (let y = 0; y < height; y++) {
      const v = y / height;
      const north = (1 - v) ** 2;
      for (let x = 0; x < width; x++) {
        const i = 4 * (y * width + x);
        const a = mask[i + 3] / 255;
        const coast = edge[i + 3] / 255;
        const value = pixels[i];
        const sea = Math.max(-32, Math.min(22, (value - 85) * 1.38));
        const rock = Math.max(-52, Math.min(5, (value - 163) * 0.6)) - Math.max(0, value - 176) * 0.22;
        seed = Math.imul(seed, 1664525) + 1013904223 | 0;
        const grain = seed / 1073741824;
        pixels[i] = (246 + rock) * a + (166 + north * 40 + v * 13 + sea + coast * 47) * (1 - a) + grain;
        pixels[i + 1] = (248 + rock * 0.85) * a + (211 + north * 16 + v * 10 + sea * 0.75 + coast * 22) * (1 - a) + grain;
        pixels[i + 2] = (246 + rock * 0.67) * a + (235 + north * 7 + v * 2 + sea * 0.38 + coast * 7) * (1 - a) + grain;
        pixels[i + 3] = 255;
      }
    }
    ctx.putImageData(bitmap, 0, 0);
    return ctx.canvas;
  }

  function compose(data, routes, stats) {
    const view = calculateMapView(stats.codes, {
      size, routes, exporting: true, controls: [titleBox, compassBox], minZoom: 0
    });
    const land = Array.from(countryPaths(data.countries, view, size), (d) => new Path2D(d));
    const paths = buildVisibleRoutePaths(routes, view);
    const directions = [];
    const obstacles = [titleBox, compassBox,
      { x1: 0, y1: 0, x2: 48, y2: height }, { x1: width - 48, y1: 0, x2: width, y2: height }];
    for (const item of paths) {
      item.curve = new Path2D(item.d);
      const path = createSvg("path", { d: item.d });
      const length = path.getTotalLength();
      const { from, to } = item.route;
      if (airportDistanceKm(airports[from], airports[to]) > 6000) {
        const marker = directionMarker(path, directions);
        if (marker) directions.push(marker);
      }
      // Reserve each short stretch of a route as a label obstacle.
      const steps = Math.max(1, Math.ceil(length / 12));
      for (let i = 0; i <= steps; i++) {
        const { x, y } = path.getPointAtLength(length * i / steps);
        obstacles.push({ x1: x - 7, x2: x + 7, y1: y - 7, y2: y + 7 });
      }
    }
    const points = [...stats.codes].map((code) => {
      const { lat, lon } = airports[code];
      return { code, ...project(lat, lon, view) };
    });
    for (const point of points) {
      point.radius = 5.25;
      for (const other of points) {
        if (other === point) continue;
        const gap = Math.hypot(other.x - point.x, other.y - point.y);
        point.radius = Math.max(1.4, Math.min(point.radius, gap * 0.44));
      }
    }
    layoutAirportLabels(points, 5, obstacles, 23, 12, { size, originY: view.originY });
    const pacific = project(22, 182, view);
    const oceanLabel = pacific.x > 900 && pacific.x < width - 300 && pacific.y > 160 && pacific.y < height - 180 &&
      !obstacles.some((b) => b.x2 > pacific.x - 220 && b.x1 < pacific.x + 220 &&
        b.y2 > pacific.y - 32 && b.y1 < pacific.y + 32);
    return { stats, view, land, paths, points, directions, oceanLabel: oceanLabel && pacific,
      background: terrain(data.image, land, view) };
  }

  function line(ctx, x1, y1, x2, y2, color, weight = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = weight;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function text(ctx, value, x, y, px, color, weight = 500, spacing = 0, maxWidth = width) {
    ctx.font = `${weight} ${px}px ${face}`;
    ctx.fillStyle = color;
    ctx.letterSpacing = `${spacing}px`;
    ctx.fillText(value, x, y, maxWidth);
  }

  function drawPlane(ctx, x, y, angle, color, outline) {
    if (!plane) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle * Math.PI / 180);
    ctx.scale(1.4, 1.4);
    ctx.translate(-12, -12);
    if (outline) {
      ctx.lineWidth = 2;
      ctx.strokeStyle = "white";
      ctx.stroke(plane);
    }
    ctx.fillStyle = color;
    ctx.fill(plane);
    ctx.restore();
  }

  function drawTitle(ctx, stats) {
    ctx.save();
    ctx.translate(94, 87);
    drawPlane(ctx, 14, 0, 45, blue, false);
    text(ctx, tr("MY FLIGHT JOURNEY", "我的飞行足迹"), 50, 6, 19, blue, 600, 4);
    const years = stats.title.split(" · ");
    if (years.length > 12) {
      text(ctx, tr(`${years.length} years`, `${years.length} 个年份`), -5, 130, 85, navy, 500, 0, 414);
    } else if (years.length > 2) {
      const rows = Math.min(3, Math.ceil(years.length / 3));
      const columns = Math.ceil(years.length / rows);
      const size = rows === 3 ? 34 : 49;
      for (let i = 0; i < rows; i++) {
        const row = years.slice(i * columns, (i + 1) * columns).join(" · ");
        const baseline = 95 + size * (0.35 + 1.23 * (i - (rows - 1) / 2));
        text(ctx, row, 0, baseline, size, navy, 500, 0, 414);
      }
    } else {
      const single = /^\d{4}$/.test(stats.title);
      text(ctx, stats.title, -5, single ? 146 : 130, single ? 158 : 85, navy, 500, 0, 414);
    }
    line(ctx, 2, 177, 400, 177, "#6d98b1bf");
    const columns = [
      [0, stats.flights, tr("Flights", "航班数"), 85],
      [122, stats.codes.size, tr("Airports", "机场数"), 83],
      [245, stats.distance, stats.estimated ? tr("Estimated km", "预估里程 · km") : tr("Total km", "总里程 · km"), 188]
    ];
    for (const [x, value, title, max] of columns) {
      text(ctx, value, x, 240, 46, navy, 500, 0, max);
      text(ctx, title, x + 1, 273, 16.5, slate, 500, 0, max);
    }
    for (const x of [92, 211]) line(ctx, x, 206, x, 271, "#42678459", 0.8);
    ctx.restore();
  }

  function drawCompass(ctx) {
    ctx.save();
    ctx.translate(2064, 1172);
    ctx.globalAlpha = 0.85;
    ctx.textAlign = "center";
    for (let i = 0; i < 72; i++) {
      line(ctx, 0, -48, 0, i % 9 === 0 ? -36 : i % 3 === 0 ? -40 : -44, slate, i % 9 === 0 ? 1.4 : 0.7);
      ctx.rotate(Math.PI / 36);
    }
    for (const radius of [34, 52]) {
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    line(ctx, -45, 0, 45, 0, slate, 0.6);
    const needle = new Path2D("M0 -45 L9 0 L0 45 L-9 0Z");
    ctx.fillStyle = "#f5fcff";
    ctx.fill(needle);
    ctx.stroke(needle);
    ctx.fillStyle = "#24577f";
    ctx.fill(new Path2D("M0 -45 L9 0 H0 V45 L-9 0 H0Z"));
    text(ctx, "N", 0, -62, 15, navy, 600);
    text(ctx, "S", 0, 72, 12, slate);
    text(ctx, "E", 67, 4, 12, slate);
    text(ctx, "W", -67, 4, 12, slate);
    ctx.restore();
  }

  function drawAtlas(ctx, scene) {
    ctx.drawImage(scene.background, 0, 0, width, height);
    ctx.lineWidth = 0.73;
    ctx.strokeStyle = "#668998a6";
    ctx.lineJoin = "round";
    for (const polygon of scene.land) ctx.stroke(polygon);
    const { view } = scene;
    const world = 256 * 2 ** view.zoom;
    const major = world < 3400 ? 30 : world < 11000 ? 15 : world < 30000 ? 5 : 2;
    const grid = "#4377992e";
    const ticks = "#42678499";
    ctx.save();
    ctx.textAlign = "center";
    for (let n = 0; n <= 360 * 10 / major; n++) {
      const lon = n * major / 10 - 180;
      const x = n * major / 10 / 360 * world - view.originX;
      const mark = n % 10 === 0;
      const len = mark ? 10 : n % 5 === 0 ? 6 : 3;
      for (let left = x + Math.ceil((40 - x) / world) * world; left < width - 40 && lon < 180; left += world) {
        if (mark) {
          line(ctx, left, 28, left, height - 28, grid, 0.7);
          const suffix = lon === -180 || !lon ? "" : lon < 0 ? "W" : "E";
          text(ctx, Math.abs(lon) + "°" + suffix, left, 1310, 10, slate, 400, 1);
        }
        line(ctx, left, 28, left, 28 + len, ticks, 0.7);
        line(ctx, left, 1292, left, 1292 - len, ticks, 0.7);
      }
    }
    for (let n = -Math.floor(850 / major); n <= 850 / major; n++) {
      const lat = n * major / 10;
      const y = project(lat, 0, view).y;
      if (y < 43 || y > height - 43) continue;
      const mark = n % 10 === 0;
      const len = mark ? 10 : n % 5 === 0 ? 6 : 3;
      if (mark) {
        line(ctx, 28, y, 2172, y, grid, 0.7);
        ctx.save();
        ctx.translate(2189, y);
        ctx.rotate(Math.PI / 2);
        text(ctx, Math.abs(lat) + "°" + (!lat ? "" : lat < 0 ? "S" : "N"), 0, 0, 10, slate, 400, 1);
        ctx.restore();
      }
      line(ctx, 28, y, 28 + len, y, ticks, 0.7);
      line(ctx, 2172, y, 2172 - len, y, ticks, 0.7);
    }
    const wash = ctx.createRadialGradient(232, 165, 210, 232, 165, 430);
    wash.addColorStop(0, "#fafbf9fa");
    wash.addColorStop(0.58, "#fafbf9e6");
    wash.addColorStop(1, "#fafbf900");
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, 680, 610);
    ctx.strokeStyle = "#3b698899";
    ctx.lineWidth = 1;
    ctx.strokeRect(28, 28, 2144, 1264);
    if (scene.oceanLabel) {
      ctx.fillStyle = "#3479a178";
      ctx.letterSpacing = "13px";
      ctx.font = "30px Baskerville, Georgia, serif";
      ctx.fillText(tr("PACIFIC OCEAN", "太平洋"), scene.oceanLabel.x, scene.oceanLabel.y);
    }
    ctx.restore();
    text(ctx, "Natural Earth  /  OurAirports", 66, 1259, 12.2, slate, 400, 1);
  }

  function drawFlights(ctx, { paths, directions, points }) {
    ctx.lineCap = "round";
    for (const { curve } of paths) {
      ctx.strokeStyle = "#ffffff99";
      ctx.lineWidth = 3.9;
      ctx.stroke(curve);
      ctx.strokeStyle = blue;
      ctx.lineWidth = 2.05;
      ctx.stroke(curve);
    }
    for (const { x, y, angle } of directions) drawPlane(ctx, x, y, angle, blue, true);
    for (const { x, y, label, radius } of points) {
      const dx = label.x - x;
      const dy = label.y - y;
      const fraction = 1 - Math.min(22 / Math.abs(dx), 11 / Math.abs(dy));
      if (Math.hypot(dx, dy) * fraction <= radius + 4) continue;
      line(ctx, x, y, x + dx * fraction, y + dy * fraction, "#ffffffde", 2.4);
      line(ctx, x, y, x + dx * fraction, y + dy * fraction, "#456a84de", 1.02);
    }
    ctx.textAlign = "center";
    ctx.font = `700 16.5px ${face}`;
    ctx.letterSpacing = "0px";
    for (const { code, x, y, label, radius } of points) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = "#0a355a";
      ctx.fill();
      ctx.strokeStyle = "white";
      ctx.lineWidth = radius < 4 ? 0.8 : 1.9;
      ctx.stroke();
      ctx.strokeStyle = "#fafdffee";
      ctx.lineWidth = 4;
      ctx.strokeText(code, label.x, label.y + 6);
      ctx.fillStyle = "#102f4c";
      ctx.fillText(code, label.x, label.y + 6);
    }
  }

  function paint(canvas, scene) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    ctx.save();
    ctx.scale(canvas.width / width, canvas.height / height);
    drawAtlas(ctx, scene);
    drawTitle(ctx, scene.stats);
    drawCompass(ctx);
    drawFlights(ctx, scene);
    ctx.restore();
  }

  return { summarize, loadAssets, compose, paint };
})();
