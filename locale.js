// Bind only the original interface, before the app creates flight rows or SVG layers.
const locale = (() => {
  const select = document.getElementById("languageSelect");
  const code = document.getElementById("languageCode");
  const storageKey = "FlightAtlas.language";
  const chinese = {
    "FlightAtlas · Flight map": "飞行足迹 · 航线图",
    "FlightAtlas": "飞行足迹",
    "Hide sidebar": "收起左侧面板",
    "Map mode": "地图模式",
    "Routes": "航线图",
    "Heatmap": "热力图",
    "Airport wall": "机场打卡墙",
    "Play animation": "播放动态",
    "Play": "播放",
    "Stop animation": "停止播放",
    "Stop": "停止",
    "Export": "导出",
    "Flight workspace": "航线工作区",
    "Flight log": "航线明细",
    "Edit": "编辑",
    "Filter flights": "航线筛选",
    "Flown": "已飞",
    "Reset filters": "重置筛选",
    "Apply": "应用",
    "All": "全部",
    "Future": "未来",
    "Flight details": "航线列表明细",
    "No flights": "暂无航线",
    "How to enter flights": "如何填写航段",
    "Use three-letter airport codes, departure first. Write each flight on a separate line.": "用短横线连接出发和到达机场的三字码。每行一个航段，往返分两行写。",
    "PEK-PVG 2026\nPVG-PEK 2027 FUTURE": "PEK-PVG 2026\nPVG-PEK 2027 未来",
    "Year is optional. Add FUTURE for planned flights. Select Update map when done.": "年份可省略。计划出行时，在行末加「未来」。填好后点击「更新地图」。",
    "Add flights": "填写航段",
    "Edit flights": "编辑航线",
    "Back to flight log": "返回明细",
    "Flight list": "航线列表",
    "0 flights": "0 条",
    "One per line, e.g. PEK-PVG 2025": "一行一条，例如：PEK-PVG 2025",
    "Clear flights": "清空航线",
    "Update map": "更新地图",
    "Map style": "地图外观",
    "Map colors": "地图配色",
    "Style settings": "样式设置",
    "Route color": "航线颜色",
    "Ocean": "海洋",
    "Land": "陆地",
    "Borders": "轮廓",
    "Markers": "机场点",
    "Lines and markers": "线条与标记",
    "Line width": "航线粗细",
    "Airport markers": "机场圆点",
    "Airport marker size": "机场圆点大小",
    "Code size": "三字码字号",
    "Border opacity": "轮廓浓度",
    "Reset style": "还原样式",
    "Statistics": "统计",
    "Flights": "飞行次数",
    "Unique routes": "有向航线",
    "Airports": "到访机场",
    "Map preview": "生成结果",
    "All years": "全部年份",
    "Style": "外观",
    "Codes": "三字码",
    "Show airport codes": "显示机场三字码",
    "North up": "正北朝上",
    "Flight map": "静态航线图",
    "Flight routes and airport activity.": "显示用户输入机场之间的有向航线或城市热力图。重复飞行会逐条计数，同城高频机场会合并热区。",
    "Map zoom": "地图缩放",
    "Fit all flights": "适应全部航线",
    "Zoom in": "放大",
    "Zoom in on the map": "放大地图",
    "Zoom out": "缩小",
    "Zoom out on the map": "缩小地图",
    "Workspace": "工作区",
    "Map": "地图",
    "Log": "明细",
    "Export map": "导出地图",
    "Close": "关闭",
    "Close export settings": "关闭导出设置",
    "Export type": "导出类型",
    "Export range": "导出范围",
    "Flight status": "航班状态",
    "Start year": "起始年份",
    "End year": "结束年份",
    "to": "至",
    "Select years": "多选年份",
    "Custom flights": "自定义航线",
    "Pick flights": "勾选航段",
    "Enter flights": "临时输入",
    "Search flights": "搜索航段",
    "Airport, year or #": "机场、年份或序号",
    "Select all": "全选",
    "Clear": "清空",
    "Choose flights": "选择航段",
    "Temporary flights": "临时航线",
    "One per line, e.g. LHR-CDG 2025": "每行一段，例如：LHR-CDG 2025",
    "Map & video": "地图与视频",
    "Poster": "纪念海报",
    "Image and video settings": "图片与视频导出设置",
    "Image size": "图像尺寸",
    "Width": "宽",
    "Height": "高",
    "Use large canvas": "大画布导出",
    "Zoom out by": "比例尺缩小",
    "None": "不缩小",
    "1 level": "缩小 1 级",
    "2 levels": "缩小 2 级",
    "Export PNG": "导出 PNG",
    "Export video": "导出视频",
    "Glacier Blue poster": "冰川蓝纪念海报",
    "Poster preview": "纪念海报预览",
    "Resolution": "分辨率",
    "Export JPG": "导出 JPG",
    "Language": "语言",
    "Map center": "地图中心"
  };
  const bindings = [];
  function bind(value, write) {
    const key = value.trim();
    if (Object.hasOwn(chinese, key)) {
      bindings.push((zh) => write(zh ? value.replace(key, chinese[key]) : value));
    }
  }
  const walker = document.createTreeWalker(document, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    bind(node.data, (value) => { node.data = value; });
  }
  for (const attr of ["title", "aria-label", "placeholder"]) {
    for (const element of document.querySelectorAll(`[${attr}]`)) {
      bind(element.getAttribute(attr), (value) => element.setAttribute(attr, value));
    }
  }

  function apply(language) {
    const zh = language === "zh-CN";
    document.documentElement.lang = zh ? "zh-CN" : "en";
    select.value = document.documentElement.lang;
    code.textContent = zh ? "中" : "EN";
    for (const update of bindings) update(zh);
  }
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch { /* Offline storage may be blocked. */ }
  apply(saved);
  select.addEventListener("change", () => {
    apply(select.value);
    try { localStorage.setItem(storageKey, select.value); } catch { /* Keep the session choice. */ }
  });
  return { get zh() { return document.documentElement.lang === "zh-CN"; } };
})();

function tr(english, chinese) {
  return locale.zh ? chinese : english;
}

function flightCountText(n) {
  return tr(`${n} flight${n === 1 ? "" : "s"}`, `${n} 条`);
}

function yearText(year) {
  if (year === "all") return tr("All years", "全部年份");
  return year ? tr(year, `${year} 年`) : tr("Undated", "年份待定");
}
