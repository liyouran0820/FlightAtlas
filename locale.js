// Bind only the original interface, before the app creates flight rows or SVG layers.
const locale = (() => {
  const select = document.getElementById("languageSelect");
  const code = document.getElementById("languageCode");
  const storageKey = "FlightAtlas.language";
  const chinese = {
    "Aircraft": "机型打卡",
    "Year": "年份",
    "Group by": "统计方式",
    "Model": "常用机型",
    "Family": "机型系列",
    "Variant": "原始型号",
    "Tail no.": "机号",
    "How are flights counted? How do I add an aircraft?": "如何统计和补录？",
    "Each completed flight counts once, including returns and repeats. Stops do not split a flight. Missing models are listed separately. Each registration counts as one aircraft.": "每条已飞记录计一次，往返和重复航段分别累计，经停不拆分。没有机型的航段列为待补，机号单独去重。",
    "Model groups variants but keeps neo and MAX versions separate. Family combines related models such as the A320 and A321. Select a card to view its flights.": "常用机型合并相近的子型号，保留 neo、MAX 等区别。机型系列把 A320 和 A321 等归在一起。点卡片可查看原始记录。",
    "In Edit, append @model and an optional #registration to a flight, then select Update map. Replace spaces in the model with hyphens.": "在「编辑」里给航段加上 @机型 和可选的 #机号，点击「更新地图」。机型中的空格用短横线代替。",
    "Add an MSN to find a photo on Wikimedia Commons when you open the flight card.": "也可以填写序列号。打开纪念卡时，会自动在 Wikimedia Commons 查找照片。",
    "Flight card": "飞行纪念卡",
    "Orientation": "卡片方向",
    "Portrait": "竖版",
    "Landscape": "横版",
    "Card style": "卡片样式",
    "Blue": "蓝底",
    "White": "白底",
    "Add photo": "添加照片",
    "Details": "详情",
    "Save PNG": "保存 PNG",
    "Edit flight card": "编辑纪念卡",
    "Aircraft photo": "飞机照片",
    "Find photos by registration": "搜索机号照片",
    "Remove photo and show route map": "移除照片，使用航线图",
    "Reset card": "恢复原始资料",
    "Cancel": "取消",
    "Save changes": "保存修改",
    "Card details": "纪念卡详情",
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
    "Edit flights": "编辑航线",
    "Back to flight log": "返回明细",
    "Flight list": "航线列表",
    "0 flights": "0 条",
    "One flight per line, departure first.\nJoin three-letter codes with a hyphen.\n\nPEK-PVG\nPVG-PEK 2027 1100km FUTURE\n\nYear and distance are optional. Use km for distance. Add FUTURE for planned flights.": "每行一个航段，出发机场在前。\n用短横线连接两个机场的三字码。\n\nPEK-PVG\nPVG-PEK 2027 1100km 未来\n\n年份和里程可选，里程后加 km。\n计划中的航段在行末加「未来」。",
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
