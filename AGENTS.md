# 项目维护约束

## 修改前

依次阅读 `PROJECT_INTRODUCTION.md`、本文件、`README.md` 和 `log.md`，再检查 Git 状态。以当前仓库文件为准，不根据旧聊天猜测实现状态。

## 不可破坏的行为

- 保留有向航线语义和每一次重复飞行。
- 保留用户输入顺序。
- 经停机场不自动写入航线。
- 中美航线按北太平洋方向绘制。
- 关闭机场继续可用。
- 热力图按当前筛选后的出发与到达次数计算。
- 同城热区仅在高频且视觉重叠时聚合，不能永久合并机场数据。

## 数据文件

`airports-data.js` 与 `country-data.js` 是运行时必需的生成资产，需要提交到 Git。只能通过 `scripts/build-airports-data.mjs` 和 `scripts/build-map-data.mjs` 更新。`vendor/topojson-client.min.js` 同样由地图数据脚本维护。

## 验证要求

每次修改至少执行全部 JavaScript 语法检查。涉及地图、热力图、布局、动画或导出时，还要通过本地 HTTP 预览完成桌面和移动端浏览器检查；测试结束后关闭临时服务器。

## 文档边界

- `README.md` 只写使用、更新和验证方法。
- `PROJECT_INTRODUCTION.md` 只写产品边界、架构和长期规则。
- `log.md` 只追加已完成变更，不记录临时计划。
- `THIRD_PARTY_NOTICES.md` 只记录第三方来源和许可信息。
