# 第三方来源

本文件记录项目提交的第三方代码与数据来源。更新对应生成脚本或来源版本时同步维护。

## OurAirports

- 用途：机场三字码、四字码、名称、城市、国家与坐标。
- 来源：`https://ourairports.com/data/`
- 生成文件：`airports-data.js`、`airport-codes.js`
- 说明：OurAirports 数据以公共领域方式提供；本项目保留现役和关闭机场，并对少量机场应用中文覆盖。

## Natural Earth / world-atlas

- 用途：国家轮廓。
- 来源：`https://www.naturalearthdata.com/`，通过 `world-atlas@2` 分发。
- 海报数据：`https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json`（国家轮廓）、`https://naturalearth.s3.amazonaws.com/50m_raster/GRAY_50M_SR_OB.zip`（Natural Earth Gray Earth 1:50m，陆地与海底地形）。
- 生成文件：`country-data.js`、`poster-data.js`
- 说明：Natural Earth 数据属于公共领域。

## topojson-client

- 用途：将 TopoJSON 国家轮廓转换为 GeoJSON。
- 来源：`https://github.com/topojson/topojson-client`
- 本地文件：`vendor/topojson-client.min.js`
- 版本：3.1.0
- 许可：ISC License；版权声明保留在本地压缩文件首行。

## Lucide

- 用途：界面操作与航线方向图标。
- 来源：`https://github.com/lucide-icons/lucide`，通过 `https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js` 获取固定版本。
- 本地文件：`vendor/lucide.min.js`
- 版本：0.468.0
- 许可：ISC License；完整声明见 `vendor/lucide-LICENSE`，压缩文件亦保留许可头。

## flag-icons

- 用途：机场打卡墙的 4:3 旗帜。
- 来源：`https://github.com/lipis/flag-icons`，npm `flag-icons@7.5.0`。
- 本地文件：`vendor/wall-flags.js`。
- 许可：MIT，版权及完整许可见 `vendor/flag-icons-LICENSE`。

## Aircraft photos

Flight cards query [Wikimedia Commons](https://commons.wikimedia.org/) through the [MediaWiki Action API](https://www.mediawiki.org/wiki/API:Imageinfo). The lookup selects JPEG files with CC BY, CC BY-SA or CC0 metadata. Each photo retains its own license. The card credits the photographer and identifies the license. The details view links to the source and license. Cropped photos retain the applicable license of the original.
