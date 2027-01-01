// Selection is local to the export dialog. A route's ordinal distinguishes repeat trips.
function createExportScope(onChange) {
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

  function matchesStatus(route) {
    return status.value === "all" || route.future === (status.value === "future");
  }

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
      if (!matchesStatus(r)) return false;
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
    let routes = allRoutes;
    let title = period.value;
    let errors = [];
    if (period.value === "range") {
      routes = routes.filter((r) => r.year && r.year >= start.value && r.year <= end.value);
      title = start.value === end.value ? start.value : `${start.value} – ${end.value}`;
    } else if (period.value === "multiple") {
      const checked = [...years.querySelectorAll(":checked")].map((el) => el.value).sort();
      routes = routes.filter((r) => checked.includes(r.year));
      title = checked.map((year) => year || yearText("")).join(" · ");
    } else if (period.value === "custom") {
      if (input.hidden) {
        routes = routes.filter((r) => selected.has(r.ordinal));
      } else {
        ({ routes, errors } = parseRoutes(input.value));
      }
      title = tr("Custom flights", "自选航线");
    } else if (period.value !== "all") {
      routes = routes.filter((r) => r.year === period.value);
    }
    routes = routes.filter(matchesStatus);
    const label = period.value === "all" ? yearText("all") : title || yearText("");
    const fileLabel = label.length > 120 ? tr("Selected-years", "多选年份") :
      label.replace(/\s*[·–]\s*/g, "-").replace(/ /g, "-");
    const suffix = status.value === "all" ? "" : "-" + status.selectedOptions[0].text;
    return { routes, title, errors, fileLabel: fileLabel + suffix };
  }

  function refresh() {
    range.hidden = period.value !== "range";
    years.hidden = period.value !== "multiple";
    custom.hidden = period.value !== "custom";
    if (!custom.hidden && input.hidden) renderChoices();
    onChange(read());
  }

  function open() {
    const options = [...yearFilter.options].slice(1);
    const dated = options.filter((o) => o.value);
    period.replaceChildren(new Option(yearText("all"), "all"));
    if (dated.length) period.add(new Option(tr("Year range", "年份区间"), "range"));
    if (options.length) period.add(new Option(tr("Select years", "多选年份"), "multiple"));
    period.add(new Option(tr("Custom flights", "自定义航线"), "custom"));
    for (const option of options) period.add(new Option(option.text, option.value));
    period.value = yearFilter.value;
    status.replaceChildren(new Option(tr("All", "全部"), "all"), new Option(tr("Flown", "已飞"), "flown"),
      new Option(tr("Future", "未来"), "future"));
    status.value = activeFilter;
    for (const control of [start, end]) {
      control.replaceChildren(...dated.map((o) => new Option(o.value, o.value)).reverse());
    }
    end.value = dated[0]?.value || "";
    years.replaceChildren(...options.map((o) => {
      const label = document.createElement("label");
      label.append(checkbox(o.value, o.value === yearFilter.value), o.text);
      return label;
    }));
    selected.clear();
    search.value = "";
    input.value = "";
    pick.disabled = !allRoutes.length;
    setCustomTab(pick.disabled ? type : pick);
    range.hidden = years.hidden = custom.hidden = true;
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
