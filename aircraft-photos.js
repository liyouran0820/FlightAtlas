// Anonymous queries contain the construction number, then a public Commons category.
const aircraftPhotos = (() => {
  const compact = s => s.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const category = title => "https://commons.wikimedia.org/wiki/" + encodeURIComponent(title.replaceAll(" ", "_"));
  const headers = { credentials: "omit", referrerPolicy: "no-referrer" };
  const indexes = new Map();

  async function query(params, signal) {
    const search = new URLSearchParams({action: "query", format: "json", formatversion: 2, origin: "*", ...params});
    const response = await fetch("https://commons.wikimedia.org/w/api.php?" + search, {...headers, signal});
    if (!response.ok) throw new Error("Commons " + response.status);
    const json = await response.json();
    if (json.error) throw new Error(json.error.code);
    return json.query?.pages || [];
  }

  // A search hit alone is not evidence. Require the registration category to
  // belong directly to a category carrying this exact MSN, not a line number.
  async function registrations(serial, signal) {
    if (indexes.has(serial)) return indexes.get(serial);
    const variants = new Set([serial, serial.padStart(3, "0"), serial.padStart(4, "0")]);
    const terms = [...variants].flatMap(n => ['"c/n ' + n + '"', '"msn ' + n + '"']);
    const pages = await query({
      generator: "search", gsrnamespace: 14, gsrsearch: terms.join(" OR "), gsrprop: "",
      gsrlimit: 40, prop: "categories|categoryinfo", cllimit: "max"
    }, signal);
    const results = [];
    for (const page of pages) {
      const registration = page.title.match(/^Category:([A-Z0-9-]{3,12}) \(aircraft\)$/i)?.[1];
      if (!registration) continue;
      for (const parent of page.categories || []) {
        const parts = parent.title.match(/^Category:(.+?) \((?:msn|c\/n|cn)\s+0*(\d+)(?:,|\))/i);
        if (!parts || parts[2] !== serial || results.some(c => c.registration === registration && c.model === parts[1])) continue;
        results.push({registration, model: parts[1], title: page.title, evidence: category(parent.title)});
      }
    }
    if (results.length) indexes.set(serial, results);
    return results;
  }

  function compatible(model, found) {
    if (!model) return true;
    const code = value => compact(value).replace(/^(AIRBUS|BOEING|EMBRAER|BOMBARDIER|B(?=7\d7))/, "");
    const a = code(model), b = code(found);
    if (!a || !b) return false;
    if (a.startsWith(b) || b.startsWith(a)) return true;
    // Boeing customer codes replace the last two digits (e.g. 737-89L).
    return /^7\d7[1-9]/.test(b) && b.endsWith("00") && a.startsWith(b.slice(0, 4));
  }

  function plain(html) {
    const template = document.createElement("template");
    template.innerHTML = html || "";
    return template.content.textContent.replace(/\s+/g, " ").trim();
  }

  function picture(page, candidate) {
    const info = page.imageinfo?.[0];
    if (!info || info.mime !== "image/jpeg" || info.width < 600 || info.width < info.height) return;
    const title = page.title.replace(/^File:/, "");
    if (/cockpit|cabin|interior|seat|engine|winglet|detail|logo|model aircraft|wreck|simulator/i.test(title)) return;
    const meta = info.extmetadata;
    const license = meta?.LicenseShortName?.value;
    const licenseUrl = meta?.LicenseUrl?.value?.replace(/^http:/, "https:");
    if (!/^(CC BY(-SA)? [1-4]\.\d|CC0)$/.test(license) ||
        !/^https:\/\/creativecommons\.org\/(licenses\/by(-sa)?|publicdomain\/zero)\//.test(licenseUrl)) return;
    const author = plain(meta.Artist?.value);
    if (!author || author.length > 64 || /unknown author/i.test(author)) return;
    const caption = plain(meta.DateTimeOriginal?.value).match(/^\d{4}-\d{2}-\d{2}/)?.[0] || "";
    const credit = (license === "CC0" ? "Photo by " : "Photo © ") + author + " · " + license;
    const urls = [info.thumburl, info.size <= 10000000 && info.url]
      .filter(u => u && /^https:\/\/(thumb|upload)\.wikimedia\.org\//.test(u));
    if (!urls.length) return;
    const reg = candidate.registration.split("-").join("[- ]?");
    const named = new RegExp("(^|[^a-z0-9])" + reg + "([^a-z0-9]|$)", "i").test(title);
    const score = (named ? 10 : 0) + (/^[\x20-\x7e]+$/.test(author) ? 2 : 0)
      + Math.min(info.width / 1500, 1) - Math.abs(info.width / info.height - 1.8);
    return {score, urls, caption, credit, source: {author, license, licenseUrl, url: category(page.title),
      evidence: candidate.evidence, registration: candidate.registration, model: candidate.model}};
  }

  async function lookup({serial, registration, model}, signal) {
    const all = await registrations(serial, signal);
    if (!all.length) return {state: "missing"};
    const candidates = all.filter(c => (!registration || compact(c.registration) === compact(registration))
      && compatible(model, c.model));
    if (!candidates.length) return {state: "conflict", candidates: all};
    if (candidates.length > 1) return {state: "ambiguous", candidates};
    const candidate = candidates[0];
    const files = await query({
      generator: "categorymembers", gcmtitle: candidate.title, gcmtype: "file", gcmlimit: 12,
      prop: "imageinfo", iiprop: "url|extmetadata|size|mime", iiurlwidth: 1280,
      iiextmetadatafilter: "Artist|LicenseShortName|LicenseUrl|DateTimeOriginal"
    }, signal);
    const pictures = files.map(page => picture(page, candidate)).filter(Boolean).sort((a, b) => b.score - a.score);
    if (!pictures.length) return {state: "unavailable", url: category(candidate.title)};
    for (const pic of pictures.slice(0, 3)) {
      for (const url of pic.urls) {
        try {
          const response = await fetch(url, {...headers, signal});
          if (!response.ok || !/^image\/jpeg/i.test(response.headers.get("Content-Type"))) continue;
          const photo = await response.blob();
          if (!photo.size || photo.size > 10000000) continue;
          const {credit, caption, source} = pic;
          return {state: "found", data: {photo, credit, caption, online: source, serial,
            registration: candidate.registration, model: model || candidate.model}};
        } catch (error) {
          if (signal.aborted) throw error;
        }
      }
    }
    throw new Error("Photo unavailable");
  }
  return {lookup};
})();
