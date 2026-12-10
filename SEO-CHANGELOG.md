# SEO Changelog — wowforever.one

## 2026-12-10 — 全站去 Beta 化 + JSON-LD + 精修主力落地页 + 新增传承模拟器 / 种族总表 / 热修页

- **为什么改（GSC 28 天基线 2026-11-11 ～ 12-08）**：
  - 全站日曝光从 ~800 涨到 2,000–2,800（90 天 5.31 万曝光、602 点击），但 CTR 仅 1.1%（近 28 天 ~0.7%）：
    - `/classes/mage/portals/`：13,753 曝光、66 点击、CTR 0.48%、排名 9.2（摘要仍写 `From the beta client`，无 `AdBreak`，无 `FAQPage` JSON-LD）
    - `/screenshots/`：2,957 曝光、45 点击、CTR 1.52%、排名 7.4
    - `/tools/xp-calculator/`：968 曝光、6 点击、CTR 0.62%、排名 8.6（摘要写 `beta client`，无 `AdBreak`）
    - `/professions/blacksmithing/`：645 曝光、0 点击、排名 13.0（其中 `blacksmithing guide` 458 曝光、排名 6.4、0 点击，标题仅写 `all 507 recipes`）
    - 56 个 `/race-class/*` 组合页：大量词排在 6–10 名但 CTR < 1%，标题写 `race count, and what it means`，正文缺少种族天赋与是否新增组合，且与 `/guides/undead-mage/`、`/guides/dwarf-paladin/` 互抢关键词
  - Google 联想词高需求空白：`wow forever hotfixes / patch notes`、`wow forever legacy talent calculator / legacy tree / legacy points`、`wow forever priest racials / skyborne racials`。
- **做了什么**：
  1. **数据管线扩展（`pipeline/{racials,legacy,hotfixes,enrich}.mjs` + `data/site.db`）**：导入 `racial`（40 条 + 官方图标）、`class_racial`（12 条牧师种族法术）、`legacy_perk`（27 节点含每级数值与前置）、`legacy_challenge`（65 个挑战）、`hotfix`（暴雪官方蓝帖 18 个热修日，最新至 2026-12-09），并同步在线热修后的 463 个天赋描述。
  2. **全站去 Beta 化 + 结构化数据 + 有效广告位**：
     - 清理首页、`portals`、`spells`、`talent-changes`、`classes`、`mounts`、`xp-calculator`、`release-date` 等页面的过期 `beta client` / `launches 4 Nov` / `It's still the beta` 文案；
     - `Base.astro` 全局输出 `BreadcrumbList` JSON-LD 及按页 `FAQPage` JSON-LD；
     - 给 `/classes/mage/portals/`、`/tools/xp-calculator/`、`/mounts/`、`/races/[race]/` 及 3 个新页首屏下补齐 `<AdBreak />`，并将 `index`、`spells`、`talent-changes`、`classes` 的 `<AdBreak />` 前移到首屏下有效视口区（≤1250px）。
  3. **升级现有主力页**：
     - `/classes/mage/portals/`：重写 Title / Description / 首屏直答卡片（20/30 传送、40/50 开门、50 级个人 `Teleport: Dalaran` 无团队门、主城 Portal Trainer 学习规则、符文单价）+ 5 条 FAQ；
     - 56 个 `/race-class/[combo]/` 与 10 个 `/races/[race]/`：接入 `race_class_new`（标记 16 个新增组合）、完整 4 个种族天赋（牧师额外展示 2 个专属种族法术）、职业新增训练师技能与代表新天赋 + FAQ；同时修正 `/guides/dwarf-paladin/` 过期的 `Mace Specialization` 为正式服 `Artisan's Precision`（+1% 命中），并将 3 篇重合攻略改为玩法/冲级角度以消除互抢；
     - 12 个 `/professions/[profession]/`：顶部新增被动加成、营地效果、最佳搭配、前 100 点最省材料起步表、实时配方/材料搜索框 + FAQ。
  4. **新增 3 个高需求落地页**（并接入顶部导航、页脚、首页与 `/tools/`）：
     - `https://wowforever.one/racials/`（10 种族 40 天赋 + 6 族 12 个牧师专属种族法术，支持按职业筛选）
     - `https://wowforever.one/tools/legacy-calculator/`（16 点三系传承树加点模拟器 + 分享链接 + 预设 + 65 挑战筛选表）
     - `https://wowforever.one/hotfixes/`（暴雪官方热修追踪页，支持按 9 职业与系统筛选）
- **预期效果**：
  - `/classes/mage/portals/`、`/race-class/*`、`/professions/blacksmithing/` 在排名相近或上升的情况下 CTR 提升至 1.5%–3%+；
  - 3 个新页面在 2 周内被 Google / Bing 收录并产出 `legacy`、`racials`、`hotfixes` 相关搜索词展示与点击；
  - Adsterra 真实有效展示随头号流量页补齐广告位明显上升。
- **复查日期与指标**：`2026-12-24`
  - 查 GSC（12-11 ～ 12-24 vs 11-25 ～ 12-08）：总点击、总曝光、全站 CTR；`/classes/mage/portals/`、`/professions/blacksmithing/`、`/race-class/*` 的 CTR 与排名；`/racials/`、`/tools/legacy-calculator/`、`/hotfixes/` 的收录状态与展示/点击。
- **复查结果**：待填（📅 2026-12-24）
