// Only send per-airport totals to the wall. The flight list and map view stay here.
(() => {
  const button = document.getElementById("openWallBtn");
  const dialog = document.getElementById("wallDialog");

  function wallData() {
    const entries = new Map();
    const initial =
      activeFilter === "future" || isAdvancedScope(mapScope.mode) ? "selection" : mapScope.mode || "undated";
    const selection = initial === "selection" ? tr("Map selection", "地图筛选") : "";
    function collect(routes, period) {
      for (const { from, to, year, future } of routes) {
        if (future) continue;
        const key = period || year || "undated";
        for (const code of [from, to]) {
          if (!entries.has(code)) {
            const airport = airports[code];
            const name = airportDisplayName(code);
            const short =
              locale.zh && /机场$/.test(name) ? name.replace(/(?:国际)?机场$/, "") : airportCityEnglish(code);
            entries.set(code, { code, name, short: short || name, country: airport.country, counts: {} });
          }
          const { counts } = entries.get(code);
          counts[key] = (counts[key] || 0) + 1;
        }
      }
    }
    collect(allRoutes);
    if (selection) collect(visibleRoutes, "selection");
    return { entries: [...entries.values()], initial, selection, zh: locale.zh };
  }

  button.addEventListener("click", () => {
    if (dialog.open) return;
    if (playAnimationBtn.hidden) redrawMap();
    const frame = document.createElement("iframe");
    frame.title = button.title;
    const controller = new AbortController();
    let port;
    window.addEventListener(
      "message",
      (event) => {
        const fromLocalFile = location.protocol === "file:" && event.origin === "null";
        if (
          port ||
          event.source !== frame.contentWindow ||
          (!fromLocalFile && event.origin !== location.origin) ||
          event.data !== "flightatlas-wall" ||
          !event.ports.length
        )
          return;
        port = event.ports[0];
        port.onmessage = ({ data }) => {
          if (data === "close") dialog.close();
        };
        port.postMessage(wallData());
      },
      { signal: controller.signal }
    );
    dialog.addEventListener(
      "close",
      () => {
        controller.abort();
        port?.close();
        frame.remove();
      },
      { once: true }
    );
    frame.src = "airport-wall.html?v=20270101.3";
    dialog.append(frame);
    dialog.showModal();
    frame.focus();
  });
})();
