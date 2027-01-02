const flightCards = (() => {
  const el = id => document.getElementById(id);
  const panel = el("flightCard"), editor = el("passEditor"), viewer = el("passViewer"), details = el("passDetails");
  const canvas = el("passCanvas"), media = el("passMedia"), form = el("passForm"), file = el("passFile");
  const printCanvas = document.createElement("canvas");
  const input = name => form.elements.namedItem(name);
  const layouts = [...el("passLayouts").children];
  const themes = [...el("passThemes").children];
  const cache = new Map(), temporary = new WeakMap();
  const normalize = value => value.toUpperCase().replaceAll("-", "");
  const cleanSerial = value => value.trim().toUpperCase().replace(/^MSN[:：\s-]*/, "").replace(/^0+(?=\d)/, "");
  function modelName(code) {
    const model = code.replace("-MAX-", " MAX ").replace("(ER)", "ER");
    return (/^A\d{3}/.test(model) ? "Airbus " : /^7\d7/.test(model) ? "Boeing " : "") + model;
  }

  let current, database, draft;
  let layout = "portrait";
  try { if (localStorage.getItem("FlightAtlas.cardLayout") === "landscape") layout = "landscape"; } catch {}
  let theme = "blue";
  try { if (localStorage.getItem("FlightAtlas.cardStyle") === "white") theme = "white"; } catch {}

  // Use the full log to distinguish repeats. Filtering never changes a card's identity.
  function signature(route) {
    return [route.from + "-" + route.to, route.year, route.registration, cleanSerial(route.serial || ""), route.aircraft].join("/");
  }
  function identity(route) {
    if (!allRoutes.includes(route)) return null;
    const id = signature(route);
    const occurrence = allRoutes.slice(0, route.ordinal).filter(r => !r.future && signature(r) === id).length;
    return occurrence === 1 ? id : id + "/" + occurrence;
  }
  function initial(route) {
    return {
      number: "", airline: "", date: "", departure: "", arrival: "", first: "", delivery: "", serial: route.serial || "",
      model: modelName(route.aircraft), registration: route.registration, distance: route.distanceKm || "",
      photo: null, caption: "", credit: ""
    };
  }

  // Only explicit edits and reusable photo matches are saved locally.
  async function store(key, value) {
    if (!database) database = new Promise((resolve, reject) => {
      const req = indexedDB.open("FlightAtlas.cards", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("cards");
      req.onsuccess = () => resolve(req.result);
      req.onerror = req.onblocked = () => reject(new Error("Storage unavailable"));
    });
    const db = await database;
    return new Promise((resolve, reject) => {
      const tx = db.transaction("cards", value ? "readwrite" : "readonly");
      const cards = tx.objectStore("cards");
      const req = value ? cards.put(value, key) : cards.get(key);
      tx.oncomplete = () => resolve(req.result);
      tx.onabort = () => reject(tx.error);
    });
  }

  // The card and its editor never consume a result from a previous selection.
  let search, pendingTimer, suggestion;
  function stopLookup() {
    clearTimeout(pendingTimer);
    search?.abort();
    search = null;
    suggestion = null;
  }
  function searchable(data) {
    const serial = cleanSerial(data.serial);
    return /^\d{1,9}$/.test(serial);
  }
  function previewBlob(photo, registration) {
    const thumb = new Image();
    const url = URL.createObjectURL(photo);
    thumb.onload = thumb.onerror = () => URL.revokeObjectURL(url);
    thumb.alt = registration;
    thumb.src = url;
    matchBox.prepend(thumb);
  }
  function requestPhoto(data, status, editing) {
    const serial = cleanSerial(data.serial);
    const card = current;
    const controller = search = new AbortController();
    const {signal} = controller;
    const id = ["commons-v1", serial, normalize(data.registration), data.model.toUpperCase()].join("/");
    const busy = tr("Looking for a photo on Wikimedia Commons…", "正在 Wikimedia Commons 查找实拍照片…");
    status.textContent = busy;
    const button = (label, onClick) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.onclick = onClick;
      status.append(b);
    };
    pendingTimer = setTimeout(async () => {
      const timeout = setTimeout(() => controller.abort("timeout"), 22000);
      try {
        const saved = await store(id).catch(() => null);
        if (signal.aborted) return;
        const result = saved ? {state: "found", data: saved} :
          await aircraftPhotos.lookup({serial, registration: data.registration, model: data.model}, signal);
        if (signal.aborted || current !== card) return;
        if (result.state === "found") {
          const match = result.data;
          const image = await loadPhoto(match.photo);
          if (signal.aborted || current !== card) return;
          if (!saved) store(id, match).catch(() => {});
          if (editing) {
            suggestion = match;
            previewBlob(match.photo, match.registration);
            status.replaceChildren(match.registration + " · " + match.model, document.createElement("br"), match.credit);
            for (const name of ["caption", "credit", "registration", "model"]) {
              if (name === "credit" || name === "caption") input(name).value = match[name];
              else input(name).placeholder = match[name];
            }
            el("passRemove").hidden = false;
          } else {
            Object.assign(card.data, match);
            card.image = image;
            paint();
            message();
          }
        } else if (result.state === "ambiguous") {
          status.textContent = tr("Several matches. Select your aircraft.", "同一序列号匹配到多架飞机，请选择。");
          status.append(document.createElement("br"));
          for (const c of result.candidates) button(c.registration + " · " + c.model, () => {
            if (!editing) edit();
            input("registration").value = c.registration;
            if (!input("model").value) input("model").value = c.model;
            showMatch();
            matchBox.scrollIntoView({block: "nearest"});
          });
        } else if (result.state === "conflict") {
          status.textContent = tr("MSN does not match the registration or model. Check the details.",
            "查询结果与机号或机型不符，请核对资料。");
        } else if (result.state === "unavailable") {
          const a = document.createElement("a");
          a.href = result.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = tr("No suitable photo. View the Commons category.", "暂无可用照片，查看 Commons 原始分类。");
          status.replaceChildren(a);
        } else {
          status.textContent = tr("No verified photo for this MSN. You can add your own.", "未找到能核实序列号的照片，可添加本地照片。");
        }
      } catch {
        if (search !== controller || current !== card) return;
        status.textContent = tr("Photo lookup failed. ", "联网查找失败。");
        button(tr("Retry", "重试"), () => editing ? showMatch() : lookupCard());
      } finally {
        clearTimeout(timeout);
      }
    }, editing ? 550 : 0);
  }
  function lookupCard() {
    stopLookup();
    const data = current.data;
    message();
    if (!data.photo && !data.noAutoPhoto && searchable(data)) requestPhoto(data, el("passMessage"), false);
  }

  async function loadPhoto(photo) {
    if (!photo) return null;
    const src = URL.createObjectURL(photo);
    const image = new Image();
    image.src = src;
    try { await image.decode(); } finally { URL.revokeObjectURL(image.src); }
    return image;
  }

  function button(route, withLabel = false) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "pass-entry";
    item.title = tr("View flight card", "查看纪念卡") + " · #" + route.ordinal + " " + route.from + " → " + route.to;
    item.setAttribute("aria-label", item.title);
    item.setAttribute("aria-haspopup", "dialog");
    if (withLabel) item.textContent = tr("Flight card", "查看纪念卡");
    else {
      const icon = document.createElement("i");
      icon.dataset.lucide = "ticket";
      item.append(icon);
    }
    item.onclick = () => open(route);
    return item;
  }

  // Downsample once at the actual display density to keep fine type readable.
  function resizePreview() {
    const width = Math.round(canvas.clientWidth * window.devicePixelRatio);
    if (!width || !current?.ready) return;
    canvas.width = width;
    canvas.height = Math.round(printCanvas.height * width / printCanvas.width);
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(printCanvas, 0, 0, canvas.width, canvas.height);
  }
  new ResizeObserver(resizePreview).observe(canvas.parentElement);
  function paint() {
    panel.dataset.layout = layout;
    for (const b of layouts) {
      b.classList.toggle("is-active", b.dataset.layout === layout);
      b.setAttribute("aria-pressed", String(b.dataset.layout === layout));
    }
    for (const b of themes) {
      b.classList.toggle("is-active", b.dataset.theme === theme);
      b.setAttribute("aria-pressed", String(b.dataset.theme === theme));
    }
    if (!current?.ready) return;
    const { route, data, image } = current;
    const bounds = flightCardRenderer.draw(printCanvas, route, data, image, theme, layout);
    canvas.setAttribute("aria-label", printCanvas.getAttribute("aria-label"));
    resizePreview();
    media.dataset.corner = bounds.photoCorner;
    media.querySelector("span").hidden = Boolean(image);
    media.style.width = bounds.width * 100 + "%";
    media.style.top = bounds.top * 100 + "%";
    media.style.height = bounds.height * 100 + "%";
    media.title = image ? tr("View full photo", "查看原图") : tr("Add aircraft photo", "添加飞机照片");
    media.setAttribute("aria-label", media.title);
    media.style.cursor = image ? "zoom-in" : "pointer";
  }

  async function open(route) {
    if (route.future || panel.open) return;
    const key = identity(route);
    const card = current = { key, route, ready: false };
    el("passMessage").textContent = tr("Loading…", "正在载入…");
    canvas.parentElement.hidden = true;
    for (const b of panel.querySelectorAll("footer button")) b.disabled = true;
    paint();
    panel.showModal();
    let patch = key ? cache.get(key) : temporary.get(route);
    if (key && !patch) {
      try {
        patch = await store(key);
      } catch { card.sessionOnly = true; }
    }
    card.data = { ...initial(route), ...patch };
    try { card.image = await loadPhoto(card.data.photo); }
    catch { card.photoError = true; }
    if (current !== card || !panel.open) return;
    card.ready = true;
    canvas.parentElement.hidden = false;
    paint();
    panel.querySelector(".pass-body").scrollTop = 0;
    for (const b of panel.querySelectorAll("footer button")) b.disabled = false;
    lookupCard();
  }
  function message() {
    const { photoError, sessionOnly, key } = current;
    el("passMessage").textContent = photoError ? tr("Photo unavailable. Showing the route map.", "照片未能载入，已显示航线图。")
      : !key ? tr("Temporary flight. Edits last for this selection only.", "临时航段，修改仅在本次选择中保留。")
      : sessionOnly ? tr("Browser storage unavailable. Edits last until reload.", "浏览器存储不可用，修改仅保留至刷新页面。") : "";
  }
  for (const b of layouts) b.onclick = () => {
    layout = b.dataset.layout;
    try { localStorage.setItem("FlightAtlas.cardLayout", layout); } catch {}
    paint();
    panel.querySelector(".pass-body").scrollTop = 0;
  };
  for (const b of themes) b.onclick = () => {
    theme = b.dataset.theme;
    try { localStorage.setItem("FlightAtlas.cardStyle", theme); } catch {}
    paint();
  };
  for (const dialog of [panel, editor, viewer, details]) {
    dialog.querySelector(".icon-button").onclick = () => dialog.close();
  }
  panel.onclose = () => { if (!panel.open) { stopLookup(); current = null; } };
  editor.onclose = () => { if (current?.ready && panel.open && !editor.open) lookupCard(); };
  viewer.onclose = () => {
    const full = viewer.querySelector("img");
    if (full.src.startsWith("blob:")) URL.revokeObjectURL(full.src);
    full.removeAttribute("src");
  };
  media.onclick = () => {
    const { image, data } = current;
    if (!image) return edit();
    const full = viewer.querySelector("img");
    full.src = URL.createObjectURL(data.photo);
    full.alt = [data.model, data.registration].filter(Boolean).join(" ");
    viewer.querySelector("p").textContent = [full.alt, data.caption, data.credit].filter(Boolean).join(" · ");
    viewer.showModal();
  };

  const fields = [
    ["airline", "Airline", "航空公司", 44], ["number", "Flight number", "航班号", 20],
    ["date", "Flight date", "乘坐日期", "date"], ["distance", "Distance (km)", "里程（km）", "number"],
    ["departure", "Departure terminal", "出发航站楼", 32], ["arrival", "Arrival terminal", "到达航站楼", 32],
    ["model", "Aircraft type", "机型", 36], ["registration", "Registration", "机号", 16],
    ["first", "First flight", "首飞日期", "date"], ["delivery", "Delivery date", "交付日期", "date"],
    ["serial", "Serial number (MSN)", "序列号（MSN）", 20],
    ["caption", "Photo location & date", "拍摄地与日期（英文）", 36],
    ["credit", "Photo credit & license", "照片署名及许可（英文）", 65]
  ];
  const matchBox = document.createElement("div");
  matchBox.id = "passMatch";
  matchBox.setAttribute("role", "status");
  const readFields = () => Object.fromEntries(fields.map(([name]) => [name, input(name).value.trim()]));
  function photoMatch() {
    const values = readFields();
    const changed = normalize(values.registration) !== normalize(draft.registration)
      || cleanSerial(values.serial) !== cleanSerial(draft.serial);
    const custom = file.files.length || (draft.photo instanceof Blob && !draft.online);
    const keepOnline = draft.online && !changed && draft.model === values.model && !custom;
    return {changed, custom, removed: input("remove").checked, values, keepOnline};
  }
  function showMatch() {
    stopLookup();
    const {custom, removed, values, keepOnline, changed} = photoMatch();
    el("passError").textContent = "";
    for (const name of ["credit", "caption"]) {
      input(name).readOnly = !custom;
      input(name).disabled = removed || (!custom && !keepOnline);
      if (!custom) input(name).value = keepOnline ? draft[name] : "";
    }
    for (const name of ["model", "registration"]) input(name).placeholder = "";
    const status = document.createElement("span");
    matchBox.replaceChildren(status);
    status.textContent = tr("Enter an MSN to find a photo on Wikimedia Commons.", "填写序列号后自动在 Wikimedia Commons 查找实拍照片。");
    if (removed) status.append(tr(" · Route map selected", " · 已选用航线图"));
    else if (draft.noAutoPhoto && !changed && !custom && searchable(values)) {
      status.replaceChildren();
      const find = document.createElement("button");
      find.type = "button";
      find.textContent = tr("Find a photo again", "重新联网找图");
      find.onclick = () => {
        draft = {...draft, noAutoPhoto: false};
        showMatch();
      };
      status.append(find);
    }
    else if (custom) status.append(tr(" · Keeping your photo", " · 保留自选照片"));
    else if (keepOnline) {
      status.textContent = draft.registration + " · Wikimedia Commons";
      if (current.image && current.data.photo === draft.photo) {
        previewBlob(draft.photo, draft.registration);
      }
    } else if (searchable(values) && (changed || !draft.noAutoPhoto)) {
      requestPhoto(values, status, true);
    }
    const query = values.registration || (values.serial && [values.model, "MSN", cleanSerial(values.serial)].join(" "));
    el("passSearch").hidden = !query;
    el("passSearch").href = "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=" + encodeURIComponent(query);
    el("passSearch").textContent = values.registration ? tr("Find photos by registration", "搜索机号照片") : tr("Search by MSN", "搜索序列号照片");
    el("passRemove").hidden = !draft.photo;
  }
  function edit(reset = false) {
    const { route, key } = current;
    draft = reset ? initial(route) : current.data;
    form.reset();
    el("passError").textContent = "";
    const pair = "#" + route.ordinal + "  " + route.from + " → " + route.to;
    el("passScope").textContent = pair + " · " + (!key ? tr("Temporary card", "临时纪念卡")
      : tr("Only this card changes. Saved in this browser.", "仅修改本张纪念卡，保存在当前浏览器。"));
    el("passFields").replaceChildren();
    for (const [name, en, zh, type] of fields) {
      const label = document.createElement("label");
      label.textContent = tr(en, zh);
      const control = document.createElement("input");
      control.name = name;
      control.type = typeof type === "number" ? "text" : type;
      if (control.type === "text") control.maxLength = type;
      if (control.type === "date") { control.min = "1000-01-01"; control.max = "9999-12-31"; }
      if (type === "number") { control.min = "0.01"; control.step = "any"; control.max = "99999"; }
      control.value = draft[name];
      label.append(control);
      el("passFields").append(label);
    }
    input("serial").placeholder = tr("e.g. 36748", "例如 36748");
    input("serial").setAttribute("aria-describedby", matchBox.id);
    input("caption").parentElement.after(matchBox);
    for (const field of ["registration", "serial", "model", "date"]) input(field).oninput = showMatch;
    showMatch();
    if (!editor.open) editor.showModal();
    editor.scrollTop = 0;
  }
  el("passEdit").onclick = () => edit();
  el("passRestore").onclick = () => edit(true);
  el("passCancel").onclick = () => editor.close();
  file.onchange = () => {
    input("remove").checked = false;
    for (const key of ["caption", "credit"]) input(key).value = file.files.length ? "" : draft[key];
    showMatch();
  };
  input("remove").onchange = () => {
    file.value = "";
    for (const key of ["caption", "credit"]) input(key).value = draft[key];
    showMatch();
  };
  form.onsubmit = async event => {
    event.preventDefault();
    const card = current;
    const {changed, values, keepOnline} = photoMatch();
    const data = { ...draft, ...values };
    const error = el("passError");
    error.textContent = "";
    function warn(text) { error.textContent = text; error.scrollIntoView({block: "center"}); }
    if (draft.online && (!keepOnline || input("remove").checked)) {
      data.photo = null;
      data.online = null;
    }
    data.noAutoPhoto = input("remove").checked || Boolean(draft.noAutoPhoto && !changed && !file.files.length);
    if (suggestion && !data.noAutoPhoto && !file.files.length) {
      Object.assign(data, suggestion);
    }
    if (data.first && data.date && data.first > data.date) return warn(tr("First flight must precede or match the flight date.", "首飞日期不能晚于乘坐日期。"));
    if (data.first && data.delivery && data.first > data.delivery) return warn(tr("Delivery cannot precede the first flight.", "交付日期不能早于首飞日期。"));
    if (data.delivery && data.date && data.delivery > data.date) return warn(tr("Delivery cannot follow the flight date.", "交付日期不能晚于乘坐日期。"));
    if (input("remove").checked) {
      data.photo = null;
      data.credit = data.caption = "";
    } else if (file.files.length) {
      data.photo = file.files[0];
      if (!["image/jpeg", "image/png", "image/webp"].includes(data.photo.type)) return warn(tr("Choose a JPEG, PNG or WebP.", "请选择 JPEG、PNG 或 WebP 照片。"));
    }
    if (data.photo && !data.online && /[\u3400-\u9fff]/.test(data.caption + data.credit)) return warn(tr("Use English for the photo credit and caption.", "请使用英文填写照片署名、拍摄地与日期。"));
    let image = card.image;
    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    try {
      if (data.photo !== card.data.photo) image = await loadPhoto(data.photo);
      if (current !== card || !editor.open) return;
      const base = initial(card.route);
      const patch = Object.fromEntries(Object.entries(data).filter(([k,v]) => String(base[k]) !== String(v) || v instanceof Blob));
      if (card.key) {
        cache.set(card.key, patch);
        try { await store(card.key, patch); card.sessionOnly = false; } catch { card.sessionOnly = true; }
      } else temporary.set(card.route, patch);
      if (current !== card) return;
      Object.assign(card, { data, image, photoError: Boolean(data.photo && !image) });
      paint();
      stopLookup();
      editor.close();
    } catch {
      warn(tr("Cannot open this photo. Try a different file.", "无法打开这张照片，请换一个文件。"));
    } finally {
      submit.disabled = false;
    }
  };

  el("passInfo").onclick = () => {
    const { route, data, image } = current;
    const box = el("passDescription");
    box.replaceChildren();
    function paragraph(...parts) {
      const p = document.createElement("p");
      p.append(...parts);
      box.append(p);
    }
    function link(name, href) {
      const a = document.createElement("a");
      a.textContent = name;
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      return a;
    }
    paragraph("#" + route.ordinal + " · " + canvas.getAttribute("aria-label"));
    paragraph(tr("Age is calculated from the first flight to the travel date. Missing dates are left blank.",
      "机龄从首飞日算到乘坐日，缺少完整日期时不显示机龄。"));
    if (!Number(data.distance)) paragraph(tr("≈ marks a great-circle estimate.", "≈ 表示按大圆距离估算的里程。"));
    if (!image) paragraph(tr("Select the route map to add a photo.", "点击卡片上的航线图可添加飞机照片。"));
    if (data.online && data.photo) {
      const p = data.online;
      paragraph(link("MSN " + data.serial + " · " + p.registration, p.evidence), " · Wikimedia Commons");
      paragraph(link(p.author, p.url), " · ", link(p.license, p.licenseUrl),
        " Cropped and credited on this card. Photo date may differ from the flight date.");
    }
    details.showModal();
  };

  el("passSave").onclick = () => {
    const { route, data } = current;
    const name = [data.number, route.from, route.to, data.date || route.year, route.ordinal, layout, theme].filter(Boolean).join("-");
    printCanvas.toBlob(blob => {
      if (!blob) {
        el("passMessage").textContent = tr("PNG export failed. Please retry.", "PNG 导出失败，请重试。");
        return;
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = name.replace(/[^a-z0-9_-]/gi, "_") + ".png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    });
  };
  window.addEventListener("DOMContentLoaded", () => {
    const match = location.hash.match(/^#flight-card-(\d+)$/);
    const route = match && allRoutes[Number(match[1]) - 1];
    if (route) open(route);
  });
  return { button };
})();
