// The map keeps an applied scope. Both dialogs edit a draft, never the source log.
function isAdvancedScope(mode) {
  return mode === "range" || mode === "multiple" || mode === "custom";
}

function scopeOptions(routes) {
  const years = [...new Set(routes.map((route) => route.year))].sort().reverse();
  const options = [new Option(yearText("all"), "all")];
  if (years.some(Boolean)) options.push(new Option(tr("Year range", "年份区间"), "range"));
  if (years.length) options.push(new Option(tr("Select years", "多选年份"), "multiple"));
  options.push(new Option(tr("Custom flights", "自定义航线"), "custom"));
  const yearOptions = years.map((year) => new Option(yearText(year), year));
  return { options: [...options, ...yearOptions], yearOptions };
}

function scopeTitle(scope, compact = false) {
  switch (scope.mode) {
    case "range":
      if (scope.start === scope.end) return scope.start;
      return compact ? `${scope.start}–${scope.end}` : `${scope.start} – ${scope.end}`;
    case "multiple":
      if (compact && scope.years.length === 1) return yearText(scope.years[0]);
      if (compact && scope.years.length === 2 && scope.years.every(Boolean)) return scope.years.join(", ");
      if (compact) return tr(`${scope.years.length} years`, `${scope.years.length} 个年份`);
      return scope.years.map((year) => year || yearText("")).join(" · ");
    case "custom":
      if (compact) return scope.temporary ? tr("Temporary", "临时航线") : tr("Custom", "自选航线");
      return tr("Custom flights", "自选航线");
    default:
      return compact ? yearText(scope.mode) : scope.mode;
  }
}

function matchesFlightStatus(route, status) {
  return status === "all" || route.future === (status === "future");
}

function scopeRoutes(routes, scope, status) {
  const source = scope.temporary ? scope.temporary.routes : routes;
  return source.filter((route) => {
    if (!matchesFlightStatus(route, status)) return false;
    switch (scope.mode) {
      case "range": return route.year && route.year >= scope.start && route.year <= scope.end;
      case "multiple": return scope.years.includes(route.year);
      case "custom": return Boolean(scope.temporary) || scope.selected.has(route.ordinal);
      default: return scope.mode === "all" || route.year === scope.mode;
    }
  });
}

function createFlightScope(onChange) {
  const scope = document.getElementById("exportScope");
  const period = document.getElementById("posterYear");
  const status = document.getElementById("posterCategory");
  const range = document.getElementById("exportRange");
  const start = document.getElementById("exportStartYear");
  const end = document.getElementById("exportEndYear");
  const years = document.getElementById("exportYears");
  const custom = document.getElementById("exportCustom");
  const pick = document.getElementById("pickFlights");
  const type = document.getElementById("typeFlights");
  const search = document.getElementById("flightSearch");
  const choices = document.getElementById("flightChoices");
  const input = document.getElementById("customRoutes");
  const selectAll = document.getElementById("pickAll");
  const clear = document.getElementById("pickNone");
  const selected = new Set();
  let matches = [];

  function checkbox(value, checked) {
    const box = document.createElement("input");
    box.type = "checkbox";
    box.value = value;
    box.checked = checked;
    return box;
  }

  function setCustomTab(button) {
    for (const tab of [pick, type]) {
      const active = tab === button;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
    }
  }

  function renderChoices() {
    const query = search.value.trim().toUpperCase().replace(/[\s→-]/g, "");
    matches = allRoutes.filter((r) => {
      if (!matchesFlightStatus(r, status.value)) return false;
      if (!query) return true;
      if (/^#?\d+$/.test(query)) return query === r.year || Number(query.replace(/^#/, "")) === r.ordinal;
      const terms = [r.from + r.to, airportDisplayName(r.from), airportDisplayName(r.to)];
      return terms.some((s) => s.toUpperCase().replace(/[\s-]/g, "").includes(query));
    });
    const rows = matches.map((r) => {
      const label = document.createElement("label");
      const number = document.createElement("span");
      number.textContent = String(r.ordinal).padStart(2, "0");
      const pair = document.createElement("strong");
      pair.textContent = `${r.from} → ${r.to}`;
      const detail = document.createElement("span");
      detail.textContent = [yearText(r.year), r.future ? tr("Future", "未来") : ""].filter(Boolean).join(" · ");
      label.title = `${airportDisplayName(r.from)} → ${airportDisplayName(r.to)}`;
      label.append(checkbox(r.ordinal, selected.has(r.ordinal)), number, pair, detail);
      return label;
    });
    choices.replaceChildren(...rows);
    if (!rows.length) choices.textContent = tr("No matching flights", "没有匹配的航段");
    choices.scrollTop = 0;
    selectAll.disabled = !rows.length;
  }

  function read() {
    const draft = { mode: period.value };
    if (draft.mode === "range") {
      draft.start = start.value;
      draft.end = end.value;
    } else if (draft.mode === "multiple") {
      draft.years = [...years.querySelectorAll(":checked")].map((el) => el.value).sort();
    } else if (draft.mode === "custom") {
      if (input.hidden) draft.selected = new Set(selected);
      else {
        // Reuse the applied objects so an unchanged export preserves the map view.
        draft.temporary = mapScope.temporary?.text === input.value
          ? mapScope.temporary : { text: input.value, ...parseRoutes(input.value) };
      }
    }
    const routes = scopeRoutes(allRoutes, draft, status.value);
    const title = scopeTitle(draft);
    const label = draft.mode === "all" ? yearText("all") : title || yearText("");
    const fileLabel = label.length > 120 ? tr("Selected-years", "多选年份") :
      label.replace(/\s*[·–]\s*/g, "-").replace(/ /g, "-");
    const suffix = status.value === "all" ? "" : "-" + status.selectedOptions[0].text;
    return {
      draft, status: status.value, routes, title, errors: draft.temporary?.errors || [],
      fileLabel: fileLabel + suffix
    };
  }

  function showFields() {
    range.hidden = period.value !== "range";
    years.hidden = period.value !== "multiple";
    custom.hidden = period.value !== "custom";
    if (!custom.hidden && input.hidden) renderChoices();
  }

  function refresh() {
    showFields();
    onChange(read());
  }

  function open(mode = mapScope.mode) {
    const { options, yearOptions } = scopeOptions(allRoutes);
    const dated = yearOptions.filter((option) => option.value);
    period.replaceChildren(...options);
    period.value = mode;
    status.replaceChildren(new Option(tr("All", "全部"), "all"), new Option(tr("Flown", "已飞"), "flown"),
      new Option(tr("Future", "未来"), "future"));
    status.value = activeFilter;
    for (const control of [start, end]) {
      control.replaceChildren(...dated.map((o) => new Option(o.value, o.value)).reverse());
    }
    start.value = mapScope.start ?? dated.at(-1)?.value ?? "";
    end.value = mapScope.end ?? dated[0]?.value ?? "";
    const checkedYears = mapScope.years ?? [mapScope.mode];
    years.replaceChildren(...yearOptions.map((o) => {
      const label = document.createElement("label");
      label.append(checkbox(o.value, checkedYears.includes(o.value)), o.text);
      return label;
    }));
    selected.clear();
    for (const ordinal of mapScope.selected || []) selected.add(ordinal);
    search.value = "";
    input.value = mapScope.temporary?.text ?? "";
    pick.disabled = !allRoutes.length;
    setCustomTab(pick.disabled || mapScope.temporary ? type : pick);
    showFields();
    return read();
  }

  period.addEventListener("change", refresh);
  status.addEventListener("change", refresh);
  start.addEventListener("change", () => {
    if (end.value < start.value) end.value = start.value;
    onChange(read());
  });
  end.addEventListener("change", () => {
    if (start.value > end.value) start.value = end.value;
    onChange(read());
  });
  years.addEventListener("change", () => onChange(read()));
  for (const button of [pick, type]) {
    button.addEventListener("click", () => {
      setCustomTab(button);
      refresh();
    });
  }
  search.addEventListener("input", renderChoices);
  input.addEventListener("input", () => onChange(read()));
  choices.addEventListener("change", ({ target }) => {
    if (target.checked) selected.add(Number(target.value));
    else selected.delete(Number(target.value));
    onChange(read());
  });
  selectAll.addEventListener("click", () => {
    for (const r of matches) selected.add(r.ordinal);
    refresh();
  });
  clear.addEventListener("click", () => {
    selected.clear();
    refresh();
  });

  return { open, fieldset: scope };
}
