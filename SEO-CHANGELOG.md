# SEO Changelog — wowforever.one

## 2026-12-26（二）— 暴雪重制版暗石锻铁视觉体系 + 5 分类下拉导航 + 5 批高搜内页（+13 新页 + 12 专业 1–300 升级，全站 207 页）

- **为什么改**：结合用户视觉对标 `warcraft3.blizzard.com/zh-tw/`、顶栏分类优化、以及 25 组 `wow forever ...` Google Suggest 联想词（`attunements`、`world buffs`、`pvp honor`、`reputation`、`macros`、`leveling zones`、`pre bis`、`shapers terrace`、`karazhan crypts`、`enchanting past 225`、`alchemy trainers`），集中补齐剩余全部高搜缺口。
- **做了什么**：
  1. **全站暴雪暗石锻铁主题 + 5 分类下拉导航 + 黄金盾徽 Favicon**：切为暗黑风化火山石（`bg-blz-stone.webp`）+ 深夜飘火星带（`bg-blz-ember.webp`）+ 全宽铆钉锻铁横梁分隔（`.iron-divider`）+ 100vw 通栏原画页头；顶栏收敛为 **Tools / Classes / World / Guides / Hotfixes** 5 大分组下拉菜单；首屏 `Live Client Snapshot` 3 个数字直接可点跳转；全套 Favicon 同步黄金盾徽 `W`。
  2. **批次 1（5 篇高搜系统攻略）**：新增 `/guides/attunements/`、`/guides/world-buffs/`、`/guides/pvp-honor/`、`/guides/reputation/`、`/guides/macros/`，均基于 `site.db` 暴雪官方蓝帖热修实据。
  3. **批次 2（补齐剩余 6 个原创新副本/团本深度页）**：新增 `/dungeons/the-shapers-terrace/`、`/dungeons/karazhan-crypts/`、`/dungeons/blackmaw-hold/`、`/dungeons/the-drowned-city/`、`/dungeons/alcaz-prison/`、`/dungeons/scarlet-enclave/`，全站 Forever 独有副本深度页达 **12 个**，并同步接入 `/map/`、`/dungeons/`、首页与搜索索引。
  4. **批次 3 & 4（2 个综合大词页）**：新增 `/guides/leveling-zones/`（联盟/部落 1–60 分区升级表 + 高频交通路线）与 `/bis/`（9 职业可筛选 60 级 Pre-BiS 刷装路线图，结合 12-10 官推副本与 12-15 Tarnished Undermine Reals）。
  5. **批次 5（做厚存量 12 个 `/professions/[profession]/` 页）**：全部升级为 **1–300 四档位最省材料冲级路线 + 150/225+ 训练师突破指南**（含 `Enchanting past 225` Uldaman Annora 等高频搜索词答案）与新 FAQ。
- **复查日期与指标**：`2027-01-09`（同 12-26 第一批合并复查 GSC 14 天收录、展示、点击与 CTR）。
- **复查结果**：待填（📅 2027-01-09）

## 2026-12-26 — 扩充 4 大高价值内容模块（+40 新页：27 专精 Build + 164 套装库 + 5 篇硬核实用攻略 + 6 个新增副本/团本深度页）

- **为什么改**：在 12-25 完成视觉、工具和地图对标 `wowforever.gg/en/` 后，继续补齐玩家在 Google 搜索量最高、竞品已有或刚需但我们缺少独立落地页的 4 类内容：`spec leveling/raid builds`、`armor sets / tier sets`、`hardcore / crafting writs / hunter pets / transmog / fresh 60 raid prep`、`Forever 原创新副本与团本攻略`。
- **做了什么**：
  1. **模块 1：27 专精 Build 中心与详情页（28 页）**：新增 `/builds/` 总览与 27 个 `/builds/[spec]/` 动态页（9 职业 × 3 专精），提供 15→40 级互动加点路线按钮（点击实时更新 `#t=` 模拟器直达链接）、新天赋亮点、训练师技能时间线、属性/营地推荐、职业蓝帖热修与 `FAQPage` JSON-LD。
  2. **模块 2：副本 / 团本 / PvP 装备套装库（1 页）**：从客户端 `ItemSet` + `ItemSparse` 双向提取生成 `src/data/sets.json`（164 套完整套装，含 30+ 套 WoW Forever 新增套装及 ID ≥ 2112 新命名套装），上线 `/sets/`（支持 All / New in Forever / Raid / PvP / Dungeon / Crafted 筛选与实时搜索）。
  3. **模块 3：5 篇高搜索实用攻略（5 页）**：结合 `site.db` 暴雪官方蓝帖热修原文（11-17 至 12-18）新增 `/guides/hardcore/`（2027-02-04 硬核开服、单向 Legacy 规则、全部 12 点硬核专属 Legacy 成就）、`/guides/crafting-writs/`（12-08 改版一次任务、声望/金币倍率、Dokimi/Marcy Baker 7,000 声望双任务与黑莲花改动）、`/guides/hunter-pets/`（12-08 远程命中继承/+25% 血量与治疗、Summon Hawk 与 Lone Wolf）、`/guides/transmog/`（BoP/BoE 解锁规则与 Cosmetic 通用幻化）、`/guides/fresh-60-raids/`（满级前置副本、10人 Barrow Deeps vs 20人 Hyjal Summit、12-01 耐力与 12-18 营地 Buff 不被顶掉机制），并在 `assets.ts` 补齐官方原画配图。
  4. **模块 4：6 个 WoW Forever 原创新副本/团本深度页（6 页）**：拆分 `src/pages/dungeons/index.astro` + `src/pages/dungeons/[slug].astro` + `src/data/forever-dungeons.ts`，为 `hall-of-thanes`、`ruins-of-lordaeron`、`excavation-site-wetlands`、`city-of-dalaran`、`hyjal-summit`、`the-barrow-deeps` 上线独立深度攻略页（真实客户端 Boss 名单、坐标入口、双阵营任务拾取、机制与营地准备、关联新套装、按本精准提取的官方蓝帖热修与 FAQ），并在 `/dungeons/`、`/map/`、首页、`/tools/`、`/classes/[class]/`、`/tier-list/`、页脚与 `/search-index.json`（277 条）完成全站互链。
- **预期效果**：
  - 全站由 154 页扩展至 **194 页**，首页保持 100% 内容页直链覆盖；
  - 40 个新 URL 2 周内被 Google / Bing 收录，覆盖 27 专精 Build 词、Hardcore/Writs/Pets/Transmog/Fresh 60 攻略词以及 6 个 Forever 独有副本/团本名称词。
- **复查日期与指标**：`2027-01-09`（查 GSC 12-27 ～ 01-09：40 个新页收录率、`/builds/*`、`/sets/`、5 篇新攻略与 6 个新副本深度页的展示与点击）。
- **复查结果**：待填（📅 2027-01-09）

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
- **复查结果**：2026-12-25 实测 GSC（12-11 ～ 12-24 vs 11-27 ～ 12-10）：全站平均排名从 p14.95 大幅前移至 **p9.70**（+5.2 位），曝光 23,839 / 点击 98 / CTR 0.41%（前 14 天 26,535 / 123 / 0.46%）；`/classes/mage/portals/` 仍占半壁曝光（11,370 / 31 点击 / p9.0），`/race-class/*` 大面积进 p6–p8；3 个新页 `/hotfixes/`（p6.1）、`/tools/legacy-calculator/`（p14.9）、`/racials/`（p28.0）已初步收录出展示。下一步对照 `wowforever.gg/en/` 补齐工具缺口与交互体验。

## 2026-12-25 — 对标 wowforever.gg/en/ 全面升级（P0 + P1 + P2）

- **为什么改**：对比竞品 `wowforever.gg/en/`（216 英文页，已过 AdSense）和 Google Suggest 高频词，发现我们在 `talent calculator`、`crafting`、`dungeons`、`camping`、`tier list`、`which class should i play` 等大词上缺少独立交互工具与落地页，且 `site.db` 里的 2,503 条配方、403 个副本 Boss 与 36 个营地设施未充分释放；同时清理 `/tools/talent-calculator/` 残留 `beta client` 文案、全站 25+ 处空 `alt=""` 及 `/tools/` 页 `in progress` 未完成占位块。
- **做了什么**：
  1. **P0 核心体验与 SEO 清隐患**：
     - 升级 `TalentCalculator.astro`（新增单树 Reset、31 点专精 capstone 一键起手模板、`localStorage` 本地命名保存/读取 Build、全天赋图标 alt）；
     - 升级 9 个 `/classes/[class]/` 页（顶部新增 9 职业 + Legacy 一键切换条、底部嵌入该职业最近 3 次官方热修、补 `FAQPage` JSON-LD）；
     - 新增全站轻量即时搜索弹窗 `SiteSearch.astro` + `/search-index.json`（28 KB，原生 `<dialog closedby="any">` + `⌘K` / `/` 快捷键）；
     - 首页接入「Latest official hotfixes」3 条动态卡片 + 6 个交互工具直达网格 + 全量新页索引链接；
     - 清理 `/tools/talent-calculator/` 2 处残留 `beta client` 文案、补齐全站 25+ 处空 `alt=""`、跑 `npm run enrich` 同步 Talents Forever 至 `2026-12-21`。
  2. **P1 释放数据库存量（3 个新工具/数据库页）**：
     - 新增 `/tools/crafting-calculator/` + `/data/crafting-recipes.json`（2,499 条可制造配方、多配方批量购物清单合并、AH 单价本地记忆、总成本与利润实时计算）；
     - 新增 `/dungeons/`（46 个副本/团本与 403 个 Boss，含 13 个 WoW Forever 新增实例标记与实时筛选/搜索，取代 `/tools/` 的 `in progress` 占位块）；
     - 新增 `/tools/camping-planner/`（3/5/10 篝火槽位 + 12 专业营地 Buff 叠加规划 + 客户端材料清单 + 3 套一键预设，并更新 `/guides/camping/` 互链）。
  3. **P2 泛需求高流量入口（2 个新落地页）**：
     - 新增 `/tools/class-picker/`（4 维度互动职业与种族组合推荐器 + 九职业核心对比表，导流 56 个 `/race-class/*` 页）；
     - 新增 `/tier-list/`（Leveling / Dungeons / Raids / PvP 四视图无障碍 Tab 面板，结合实测热修日期与天赋重做数，直链职业与热修页）。
  4. **视觉游戏化重塑 & 薄页实质补厚**：
     - 全站换装艾泽拉斯暗夜烫金主题（`#100c08` + 铸金 `#dfb05c` + 离线 `Cinzel` 史诗衬线）、全导航暴雪游戏图标、通用原画横幅组件 `PageBanner.astro` 覆盖首页及 100+ 核心页；
     - 9 个 `/classes/[class]/` 加厚至 1,546–1,818 词（新增 3 专精大招与新天赋卡片、1–60 新技能时间线、实用专业/属性/营地搭配 + 精准提取的官方蓝帖职业热修原文）；
     - 10 个 `/races/[race]/` 从 192–344 词加厚至 460–617 词（PvE/PvP/Classic 差异、Top 3 推荐组合、FAQ JSON-LD）；
     - `/dungeons/` 加厚至 3,913 词（每个副本/团本内嵌官方蓝帖热修与进本须知）；`/tools/crafting-calculator/` 加厚至 808 词（3 套一键套装 + 16 条高频刚需制造品速查表）；`/professions/` 与 `/races/` 补全总表与 FAQ。
- **预期效果**：
  - 5 个新落地页 2 周内被 Google / Bing 收录，开始承接 `crafting calculator`、`dungeons`、`camping`、`tier list`、`which class` 相关词；
  - 站内停留时长与页面浏览深度提升，`/classes/[class]/` 与 `/tools/talent-calculator/` 排名从 p34 推进至前 15。
- **复查日期与指标**：`2027-01-08`（查 GSC 12-26 ～ 01-08 vs 12-11 ～ 12-24：全站点击/CTR、5 个新页收录与展示、职业与天赋模拟器页排名变化）。
- **复查结果**：待填（📅 2027-01-08）

## 2026-12-21 — 升级全 9 职业技能页 `/classes/[class]/spells/`（Title/Desc + 筛选器 + FAQ JSON-LD + Mage 传送门强内链）

- **为什么改（GSC 28 天 2026-11-22 ～ 12-19）**：
  - `/classes/druid/spells/`（1,170 曝光 / 5 点击 / p11.5）、`/classes/mage/spells/`（1,149 曝光 / 2 点击 / p10.8）、`/classes/shaman/spells/`（574 曝光 / 2 点击 / p13.1）、`/classes/warlock/spells/`（231 曝光 / 4 点击 / p14.5）合计 **3,124 曝光仅 13 点击**，卡在首页底部/第二页开头，且 `autopilot` 因动态模板权限限制无法修改该页。
- **做了什么**：
  1. 重写 Title / Description，加入具体技能数与新技能数，突出 `spells by level (1–60)`。
  2. 首屏补充「新技能首次学习等级」速查；`Mage` 页首屏加精准锚文本内链指向 `/classes/mage/portals/`（全站 42% 曝光页）。
  3. 新增纯前端零依赖筛选条（关键词、状态 `New/Changed`、学派 `School`），实时显示匹配条数。
  4. 新增按职业真实数据生成的 `FAQ` 区块与 `FAQPage` JSON-LD（保留原有 `talentsforever.com` CC BY 4.0 署名与 `<AdBreak />`）。
- **预期效果**：`druid/mage/shaman/warlock` 技能页从 p10.8–14.5 推进至前 7，CTR 从 ~0.4% 提升至 1.5%+。
- **复查日期与指标**：`2027-01-04`（对比 GSC 12-22 ～ 01-04 vs 12-08 ～ 12-21 这 4 个职业技能页的曝光、点击、CTR、排名）。
- **复查结果**：待填（📅 2027-01-04）
