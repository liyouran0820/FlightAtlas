(() => {
  const app = document.querySelector(".app");
  const sidebarToggle = document.getElementById("sidebarToggle");
  const appearanceTab = document.getElementById("appearanceTab");
  const panes = { manifest: "manifestPanel", routes: "routesPane", appearance: "appearancePane" };
  const flightGuide = document.getElementById("flightGuide");
  const routeActions = document.getElementById("routeActions");
  const mobileButtons = [...document.querySelectorAll(".mobile-nav button")];
  const exportDialog = document.getElementById("exportDialog");
  const mobileViewport = window.matchMedia("(max-width: 760px)");

  function setSidebarHidden(hidden) {
    app.classList.toggle("is-sidebar-hidden", hidden);
    sidebarToggle.setAttribute("aria-expanded", String(!hidden));
    sidebarToggle.title = hidden ? tr("Show sidebar", "展开左侧面板") : tr("Hide sidebar", "收起左侧面板");
    sidebarToggle.setAttribute("aria-label", sidebarToggle.title);
    appearanceTab.setAttribute("aria-expanded", String(!hidden && !document.getElementById("appearancePane").hidden));
  }

  function showView(view) {
    const onMobile = mobileViewport.matches;
    const pane = view === "map" ? "manifest" : view;
    for (const [name, id] of Object.entries(panes)) {
      document.getElementById(id).hidden = name !== pane;
    }
    // Keep one draft and its selection when switching between the empty log and Edit.
    const inputHost = pane === "routes" ? document.getElementById("routesPane") : flightGuide;
    if (routeInput.parentElement !== inputHost) inputHost.append(routeInput, routeActions);
    if (view !== "map") setSidebarHidden(false);
    app.dataset.mobileView = onMobile ? view : "map";
    mobileButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.mobileView === view)));
    document.querySelector(".map-shell").inert = onMobile && view !== "map";
    appearanceTab.setAttribute("aria-expanded", String(view === "appearance"));
  }

  sidebarToggle.addEventListener("click", () => setSidebarHidden(!app.classList.contains("is-sidebar-hidden")));
  function openFlightEditor() {
    showView("routes");
    routeInput.focus();
  }
  document.getElementById("routesTab").addEventListener("click", openFlightEditor);
  appearanceTab.addEventListener("click", () => showView(appearanceTab.getAttribute("aria-expanded") === "true" ? "manifest" : "appearance"));
  document.querySelectorAll(".close-pane").forEach((button) => button.addEventListener("click", () => showView("manifest")));
  mobileButtons.forEach((button) => button.addEventListener("click", () => showView(button.dataset.mobileView)));
  mobileViewport.addEventListener("change", () => showView("map"));
  document.getElementById("routeList").addEventListener("click", (event) => {
    const row = event.target.closest(".flight-row");
    if (!row) return;
    if (mobileViewport.matches) showView("map");
    focusFlight(Number(row.dataset.index));
  });
  playAnimationBtn.addEventListener("click", () => {
    if (mobileViewport.matches && visibleRoutes.length) showView("map");
  });
  document.getElementById("renderBtn").addEventListener("click", () => {
    // A partial result would hide the inline editor before errors could be fixed.
    if (flightGuide.contains(routeInput)) {
      const { errors } = parseRoutes(routeInput.value);
      if (errors.length) {
        routeInput.setCustomValidity(errors[0]);
        routeInput.reportValidity();
        routeInput.setCustomValidity("");
        return;
      }
    }
    render(false);
    if (!routeInputErrors.length) showView("map");
  });
  routeInput.addEventListener("input", () => {
    document.getElementById("inputCount").textContent = flightCountText(parseRoutes(routeInput.value).routes.length);
  });

  document.getElementById("routeModeBtn").addEventListener("click", () => {
    if (heatmapToggle.disabled) return;
    heatmapToggle.checked = false;
    heatmapToggle.dispatchEvent(new Event("change"));
  });
  document.getElementById("stopAnimationBtn").addEventListener("click", redrawMap);
  const mapTab = document.getElementById("mapExportTab");
  const posterTab = document.getElementById("posterExportTab");
  const mapPanel = document.getElementById("mapExportPanel");
  const posterPanel = document.getElementById("posterPanel");
  const filterActions = document.getElementById("filterActions");
  const applyFilter = document.getElementById("applyMapFilter");
  const closeDialog = document.getElementById("closeExportBtn");
  const svgButton = document.getElementById("downloadSvgBtn");
  const pngButton = document.getElementById("downloadPngBtn");
  const resolution = document.getElementById("posterResolution");
  const preview = document.getElementById("posterPreview");
  const message = document.getElementById("posterMessage");
  const summary = document.getElementById("posterSummary");
  const status = document.getElementById("posterStatus");
  const jpg = document.getElementById("posterJpg");
  const png = document.getElementById("posterPng");
  let scene = null;
  let revision = 0;
  let imageUrl = null;
  let selection;
  let previewTimer;
  const flightScope = createFlightScope(updateSelection);

  function clearPosterDownload() {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    imageUrl = null;
    status.classList.remove("is-error");
    status.replaceChildren();
  }

  document.getElementById("languageSelect").addEventListener("change", () => {
    setSidebarHidden(app.classList.contains("is-sidebar-hidden"));
    refreshLanguage();
    clearPosterDownload();
    summary.textContent = message.textContent = "";
    preview.setAttribute("aria-label", tr("Poster preview", "纪念海报预览"));
  });

  function showExportPanel(poster) {
    for (const tab of [mapTab, posterTab]) {
      const selected = poster === (tab === posterTab);
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-pressed", String(selected));
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
    }
    exportDialog.scrollTop = 0;
    updateSelection(selection);
  }

  function updateSelection(next) {
    selection = next;
    const version = ++revision;
    clearTimeout(previewTimer);
    const { routes, title, errors } = selection;
    const empty = routes.length === 0 || errors.length > 0;
    applyFilter.disabled = empty;
    svgButton.disabled = pngButton.disabled = empty;
    downloadVideoBtn.disabled = empty || heatmapToggle.checked || downloadVideoBtn.hasAttribute("aria-busy");
    scene = null;
    jpg.disabled = png.disabled = true;
    clearPosterDownload();
    summary.classList.toggle("is-error", errors.length > 0);
    if (empty) {
      summary.textContent = errors[0] || tr("No flights match this selection.", "所选范围内暂无航线");
      message.textContent = tr("No preview", "暂无预览");
      return;
    }
    const stats = flightPoster.summarize(routes, title);
    const count = stats.future ? `${stats.flights} 段（含 ${stats.future} 段未来行程）` : `${stats.flights} 段`;
    const enCount = flightCountText(stats.flights) + (stats.future ? ` (${stats.future} future)` : "");
    summary.textContent = tr(
      `${enCount} · ${stats.codes.size} airports · ${stats.estimated ? "≈ " : ""}${stats.distance} km`,
      `${count} · ${stats.codes.size} 座机场 · ${stats.estimated ? "约 " : ""}${stats.distance} km`
    );
    if (posterPanel.hidden) return;
    message.textContent = tr("Creating preview…", "正在生成预览…");
    previewTimer = setTimeout(() => refreshPoster(version, routes, stats), 100);
  }

  async function refreshPoster(version, routes, stats) {
    try {
      const data = await flightPoster.loadAssets();
      if (version !== revision) return;
      scene = flightPoster.compose(data, routes, stats);
      flightPoster.paint(preview, scene);
      preview.setAttribute("aria-label", stats.title + tr(" poster, ", " 纪念海报，") + summary.textContent);
      message.textContent = "";
      jpg.disabled = png.disabled = false;
    } catch (error) {
      if (version !== revision) return;
      console.error(error);
      message.textContent = tr("Preview unavailable. Check the poster data file.", "无法生成预览，请检查海报数据文件是否完整");
    }
  }

  async function savePoster(format) {
    const version = revision;
    const canvas = document.createElement("canvas");
    const controls = [jpg, png, flightScope.fieldset, resolution, mapTab, posterTab];
    for (const control of controls) control.disabled = true;
    clearPosterDownload();
    status.textContent = tr("Rendering poster…", "正在生成高清海报…");
    try {
      await nextFrame();
      if (revision !== version) return;
      canvas.width = Number(resolution.value);
      canvas.height = canvas.width * largeExportMapSize.height / largeExportMapSize.width;
      flightPoster.paint(canvas, scene);
      const mime = format === "jpg" ? "image/jpeg" : "image/png";
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, mime, 0.95));
      if (revision !== version) return;
      if (!blob || blob.type !== mime) throw new Error("Image encoding failed");
      const period = /^\d{4}$/.test(selection.title) && locale.zh
        ? selection.fileLabel.replace(selection.title, selection.title + "年") : selection.fileLabel;
      downloadBlob(blob, tr(`FlightAtlas-${period}-Glacier-Blue.${format}`, `${period}飞行足迹-冰川蓝纪念版.${format}`));
      status.textContent = tr("Ready: ", "已生成 ") + `${canvas.width} × ${canvas.height} · ${(blob.size / 1048576).toFixed(1)} MB`;
      imageUrl = URL.createObjectURL(blob);
      const original = document.createElement("a");
      original.href = imageUrl;
      original.target = "_blank";
      original.rel = "noopener";
      original.textContent = tr("Open image", "打开原图");
      status.append("  ", original);
    } catch (error) {
      console.error(error);
      status.classList.add("is-error");
      status.textContent = tr("Export failed. Try a lower resolution.", "导出失败，请降低分辨率后重试");
    } finally {
      canvas.width = 0;
      if (version === revision) {
        for (const control of controls) control.disabled = false;
      }
    }
  }

  mapTab.addEventListener("click", () => showExportPanel(false));
  posterTab.addEventListener("click", () => showExportPanel(true));
  svgButton.addEventListener("click", () => downloadSvg(selection.routes));
  pngButton.addEventListener("click", () => {
    const size = getPngExportSize();
    downloadPng(size, `route-map-${size.width}x${size.height}.png`, selection.routes);
  });
  downloadVideoBtn.addEventListener("click", async () => {
    flightScope.fieldset.disabled = true;
    try {
      await downloadRouteVideo(selection.routes);
    } finally {
      flightScope.fieldset.disabled = false;
      downloadVideoBtn.disabled = heatmapToggle.checked || !selection.routes.length || selection.errors.length > 0;
    }
  });
  resolution.addEventListener("change", clearPosterDownload);
  jpg.addEventListener("click", () => savePoster("jpg"));
  png.addEventListener("click", () => savePoster("png"));
  function openFlightDialog(mode) {
    const filtering = mode !== undefined;
    const title = filtering ? tr("Filter flights", "航线筛选") : tr("Export map", "导出地图");
    const label = filtering ? tr("Map range", "显示范围") : tr("Export range", "导出范围");
    document.getElementById("exportTitle").textContent = title;
    document.getElementById("scopeLabel").textContent = label;
    flightScope.fieldset.setAttribute("aria-label", label);
    closeDialog.setAttribute("aria-label", filtering ? tr("Close filters", "关闭筛选") : tr("Close export settings", "关闭导出设置"));
    exportDialog.querySelector(".export-types").hidden = filtering;
    filterActions.hidden = !filtering;
    selection = flightScope.open(mode);
    if (filtering) {
      mapPanel.hidden = posterPanel.hidden = true;
      updateSelection(selection);
    } else {
      showExportPanel(false);
    }
    exportDialog.showModal();
    exportDialog.scrollTop = 0;
  }

  function applyMapScope(scope, status) {
    mapScope = scope;
    updateYearOptions(allRoutes);
    setRouteFilter(status);
  }

  yearFilter.addEventListener("change", () => {
    const mode = yearFilter.value;
    if (isAdvancedScope(mode)) {
      // Leave the current label and map intact until the draft is applied.
      yearFilter.value = isAdvancedScope(mapScope.mode) ? "current" : mapScope.mode;
      openFlightDialog(mode);
    } else {
      applyMapScope({ mode }, activeFilter);
    }
  });
  applyFilter.addEventListener("click", () => {
    applyMapScope(selection.draft, selection.status);
    exportDialog.close();
  });
  document.getElementById("resetMapFilter").addEventListener("click", () => {
    applyMapScope({ mode: "all" }, "all");
    exportDialog.close();
  });
  document.getElementById("openExportBtn").addEventListener("click", () => openFlightDialog());
  exportDialog.addEventListener("close", () => {
    revision++;
    clearTimeout(previewTimer);
    scene = null;
    clearPosterDownload();
    for (const control of [flightScope.fieldset, resolution, mapTab, posterTab]) control.disabled = false;
  });
  closeDialog.addEventListener("click", () => exportDialog.close());
  exportDialog.addEventListener("click", (event) => {
    const bounds = exportDialog.getBoundingClientRect();
    if (event.target === exportDialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) exportDialog.close();
  });

  function updateExportPresets() {
    exportPresetButtons.forEach((button) => {
      const selected = button.dataset.size === `${pngWidthInput.value}x${pngHeightInput.value}`;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }
  exportPresetButtons.forEach((button) => button.addEventListener("click", updateExportPresets));
  [pngWidthInput, pngHeightInput].forEach((input) => input.addEventListener("input", updateExportPresets));
  largeCanvasToggle.addEventListener("change", () => { exportZoomOutInput.disabled = !largeCanvasToggle.checked; });

  // Match the SVG viewBox to the panel so pan coordinates and export geometry agree.
  const frame = document.querySelector(".map-frame");
  function resizeMapCanvas() {
    const rect = frame.getBoundingClientRect();
    if (!rect.width || !rect.height || downloadVideoBtn.getAttribute("aria-busy") === "true") return;
    const width = Math.max(480, Math.round(rect.width));
    const height = Math.round(width * rect.height / rect.width);
    if (Math.abs(mapSize.width - width) < 1 && Math.abs(mapSize.height - height) < 1) return;
    const previousSize = { ...mapSize };
    setMapSize({ width, height });
    if (mapView?.fitted) return fitMap();
    if (mapView) {
      mapView.originX += (previousSize.width - width) / 2;
      mapView.originY += (previousSize.height - height) / 2;
    }
    redrawMap();
  }
  new ResizeObserver(resizeMapCanvas).observe(frame);
  new MutationObserver(resizeMapCanvas).observe(downloadVideoBtn, { attributes: true, attributeFilter: ["aria-busy"] });
  resizeMapCanvas();
  showView("map");
  updateExportPresets();
  window.lucide?.createIcons({ attrs: { "aria-hidden": "true" } });
})();
