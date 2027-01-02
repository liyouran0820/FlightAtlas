// Keep the recorded designation on each flight. Only group it for display.
(() => {
  const dialog = document.getElementById("aircraftDialog");
  const detail = document.getElementById("aircraftDetail");
  const year = document.getElementById("aircraftYear");
  const modes = document.querySelectorAll("#aircraftModes button");
  const cards = document.getElementById("aircraftCards");
  const missing = document.getElementById("aircraftMissing");
  const summary = document.getElementById("aircraftSummary");
  let by = "model";

  // Explicit aliases keep unrecognized models distinct instead of guessing their variant.
  const aliases = new Map();
  function group(name, variants) {
    for (const variant of variants.split(" ")) aliases.set(variant, name);
  }
  group("A320-200", "A320-214 A320-216 A320-232");
  group("A320neo", "A320-251N A320-271N A320NEO A20N");
  group("A321-200", "A321-211 A321-232");
  group("A321neo", "A321-251NX A321-271NX A321-251N A321-271N A321NEO A21N");
  group("A330-200", "A330-243 A332");
  group("A330-300", "A330-323 A330-343 A333");
  group("A350-900", "A350-941 A359");
  group("737-800", "B738 737-89L 737-85C 737-89P 737-8HX 737-86J 737-86N 737-82Y 737-8FZ 737-8HO 737-8GJ");
  group("737 MAX 8", "737-MAX-8 737-MAX8 737-8 B38M");
  group("737-900ER", "737-9B5(ER) 737-924(ER)");
  group("777-300ER", "777-367(ER) 777-39L(ER) B77W");
  group("787-9", "B789");

  function model(raw) {
    const code = raw.replace(/^B(?=7\d7-)/, "").replace(/\((SL|WL|X)\)$/, "");
    return aliases.get(code) || code;
  }

  function family(name) {
    if (/^A(318|319|320|321)/.test(name)) return "A320";
    return name.match(/^(A\d{3}|7\d7)(?=[ -]|$)/)?.[0] || name;
  }

  function key(route) {
    if (by === "tail") return route.registration;
    if (by === "variant") return route.aircraft.replace("-MAX-", " MAX ");
    const name = model(route.aircraft);
    return by === "family" ? family(name) : name;
  }

  function element(tag, text) {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
  }

  function showFlights(title, flights) {
    document.getElementById("aircraftDetailTitle").textContent = title;
    const list = detail.querySelector("ol");
    list.replaceChildren();
    for (const r of flights) {
      const row = document.createElement("li");
      row.append(element("small", "#" + r.ordinal), element("b", r.from + " → " + r.to),
        element("span", yearText(r.year)),
        element("span", [r.aircraft.replace("-MAX-", " MAX ") || tr("Unknown model", "机型待补"), r.registration].filter(Boolean).join(" · ")));
      row.append(flightCards.button(r, true));
      list.append(row);
    }
    detail.showModal();
    detail.scrollTop = 0;
  }

  function renderCards() {
    const source = year.value === "selection" ? visibleRoutes : allRoutes;
    const flights = source.filter(r => !r.future &&
      (year.value === "selection" || year.value === "all" || r.year === year.value));
    const groups = new Map();
    const unknown = [];
    for (const flight of flights) {
      const name = key(flight);
      if (!name) unknown.push(flight);
      else {
        if (!groups.has(name)) groups.set(name, []);
        groups.get(name).push(flight);
      }
    }
    for (const button of modes) {
      button.setAttribute("aria-pressed", String(button.dataset.by === by));
      button.classList.toggle("is-active", button.dataset.by === by);
    }
    const single = groups.size === 1;
    const unit = {
      model: tr(single ? "model" : "models", "种机型"),
      family: tr(single ? "family" : "families", "个系列"),
      variant: tr(single ? "variant" : "variants", "种原始型号"),
      tail: tr(single ? "registration" : "registrations", "个机号")
    }[by];
    const n = flights.length, known = n - unknown.length;
    summary.textContent = n ? tr(`${groups.size} ${unit} · ${known}/${n} flights logged`,
      `${groups.size} ${unit} · 已飞 ${n} 段，已记录 ${known} 段`) : tr("No completed flights in this view.", "当前范围暂无已飞行程");
    const sorted = [...groups].sort((a, b) => b[1].length - a[1].length);
    cards.replaceChildren();
    for (const [name, rows] of sorted) {
      const common = model(rows[0].aircraft);
      const series = family(common);
      const maker = /^A\d{3}$/.test(series) ? "Airbus" : /^7\d7$/.test(series) ? "Boeing" : "";
      const card = document.createElement("button");
      card.type = "button";
      card.dataset.maker = maker;
      card.setAttribute("aria-haspopup", "dialog");
      const count = rows.length;
      const caption = by === "tail" ? common || tr("Unknown model", "机型待补") : maker || tr("Aircraft", "机型");
      card.append(element("small", caption), element("strong", name),
        element("span", tr(flightCountText(count), count + " 次")));
      card.style.setProperty("--share", count / sorted[0][1].length);
      card.addEventListener("click", () => showFlights(name, rows));
      cards.append(card);
    }
    missing.hidden = !unknown.length;
    const label = by === "tail" ? tr("Missing registration", "机号待补") : tr("Missing model", "机型待补");
    missing.textContent = label + " · " + tr(flightCountText(unknown.length), unknown.length + " 段") + "  ›";
    missing.onclick = () => showFlights(label, unknown);
    dialog.scrollTop = 0;
  }

  document.getElementById("openAircraft").addEventListener("click", () => {
    const selection = activeFilter === "future" || isAdvancedScope(mapScope.mode);
    year.replaceChildren(new Option(yearText("all"), "all"));
    if (selection) year.add(new Option(tr("Map selection", "地图筛选"), "selection"));
    for (const y of [...new Set(allRoutes.map(r => r.year))].sort().reverse()) year.add(new Option(yearText(y), y));
    year.value = selection ? "selection" : mapScope.mode;
    renderCards();
    dialog.showModal();
  });
  year.onchange = renderCards;
  for (const button of modes) button.onclick = () => { by = button.dataset.by; renderCards(); };
  for (const panel of [dialog, detail]) panel.querySelector(".icon-button").onclick = () => panel.close();
})();
