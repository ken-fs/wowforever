/**
 * 暴雪官方热修（WoW: Forever Hotfixes）：
 * 直接拉取美服官方论坛置顶蓝帖 JSON（topic 2403040，Post #1 由社区经理 Kaivax 维护完整累计日志）。
 * 接口失败时回退到本地缓存或既有 site.db 数据，不阻塞离线构建。
 */
import { DatabaseSync } from "node:sqlite";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const TOPIC_ID = 2403040;
const TOPIC_JSON = `https://us.forums.blizzard.com/en/wow/t/${TOPIC_ID}.json`;
const TOPIC_URL = `https://us.forums.blizzard.com/en/wow/t/wow-forever-hotfixes/${TOPIC_ID}`;

const MONTHS = {
  January: "01", February: "02", March: "03", April: "04", May: "05", June: "06",
  July: "07", August: "08", September: "09", October: "10", November: "11", December: "12",
};

const TAG_PATTERNS = [
  ["Druid", /\bDruid\b/i],
  ["Hunter", /\bHunter\b/i],
  ["Mage", /\bMage\b/i],
  ["Paladin", /\bPaladin\b/i],
  ["Priest", /\bPriest\b/i],
  ["Rogue", /\bRogue\b/i],
  ["Shaman", /\bShaman\b/i],
  ["Warlock", /\bWarlock\b/i],
  ["Warrior", /\bWarrior\b/i],
  ["Dungeons", /\bDungeons?\b|\bStratholme\b|\bScholomance\b|\bDire Maul\b|\bBlackrock\b/i],
  ["Raids", /\bRaids?\b|\bOnyxia\b|\bMolten Core\b|\bBarrow Deeps\b|\bHyjal\b/i],
  ["Professions", /\bProfessions?\b|\bTradeskills?\b|\bCamping\b|\bCooking\b|\bFishing\b|\bBlacksmithing\b|\bAlchemy\b/i],
  ["PvP", /\bPvP\b|\bBattlegrounds?\b|\bWarsong\b|\bArathi\b|\bAlterac\b|\bHonor\b/i],
  ["Legacy", /\bLegacy\b/i],
  ["Items", /\bItems?\b|\bAuction House\b/i],
  ["Quests", /\bQuests?\b/i],
];

function toIsoDate(label) {
  const m = /^([A-Z][a-z]+)\s+(\d{1,2}),\s+(202\d)$/.exec(label.trim());
  if (!m || !MONTHS[m[1]]) return null;
  return `${m[3]}-${MONTHS[m[1]]}-${String(m[2]).padStart(2, "0")}`;
}

function cleanHtml(raw) {
  return raw
    // 去掉论坛标题里的空锚点 <a class="anchor" ...></a>
    .replace(/<a[^>]*class="anchor"[^>]*><\/a>/gi, "")
    // 去掉分隔线
    .replace(/<hr\s*\/?>/gi, "")
    // 外部链接统一加安全属性
    .replace(/<a\s+href=/gi, '<a rel="noopener nofollow" target="_blank" href=')
    .trim();
}

function parseCookedPost(cooked) {
  const re = /<p><strong>([A-Z][a-z]+\s+\d{1,2},\s+202\d)<\/strong><\/p>/g;
  const hits = [...cooked.matchAll(re)];
  const entries = [];

  for (let i = 0; i < hits.length; i++) {
    const label = hits[i][1].replace(/\s+/g, " ").trim();
    const iso = toIsoDate(label);
    if (!iso) continue;
    const start = hits[i].index + hits[i][0].length;
    const end = i + 1 < hits.length ? hits[i + 1].index : cooked.length;
    const html = cleanHtml(cooked.slice(start, end));
    if (!html) continue;

    // 统计实际改动条数：全部 </li> 减去包裹子列表的 </ul></li>
    const totalLi = (html.match(/<\/li>/gi) || []).length;
    const parentLi = (html.match(/<\/ul>\s*<\/li>/gi) || []).length;
    const leafBullets = Math.max(1, totalLi - parentLi);
    // 提取涉及的职业与系统标签（主要看粗体小标题和正文关键词）
    const strongText = [...html.matchAll(/<strong>([^<]+)<\/strong>/gi)].map((x) => x[1]).join(" · ");
    const plainText = html.replace(/<[^>]+>/g, " ");
    const tags = TAG_PATTERNS
      .filter(([, pat]) => pat.test(strongText) || pat.test(plainText))
      .map(([tag]) => tag);

    entries.push({
      date_iso: iso,
      date_label: label,
      tags: tags.join(","),
      bullet_count: leafBullets,
      html,
      source_url: TOPIC_URL,
    });
  }
  return entries;
}

export async function deriveHotfixes({ foreverDb, root }) {
  const cacheFile = resolve(root, "data/baseline/blizzard-hotfixes.json");
  const existingSiteDb = resolve(root, "data/site.db");

  let cooked = null;
  let updatedAt = null;
  try {
    const res = await fetch(TOPIC_JSON, {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(15000),
    });
    if (res.ok) {
      const json = await res.json();
      const first = json?.post_stream?.posts?.[0];
      if (first?.cooked && first.cooked.includes("<strong>")) {
        cooked = first.cooked;
        updatedAt = first.updated_at || json.bumped_at || new Date().toISOString();
        mkdirSync(dirname(cacheFile), { recursive: true });
        writeFileSync(cacheFile, JSON.stringify({ updatedAt, title: json.title, cooked }));
      }
    }
  } catch (e) {
    console.error(`hotfixes: 官方论坛拉取失败（${e.message}），尝试本地缓存`);
  }

  if (!cooked && existsSync(cacheFile)) {
    const cached = JSON.parse(readFileSync(cacheFile, "utf8"));
    cooked = cached.cooked;
    updatedAt = cached.updatedAt;
  }

  const w = new DatabaseSync(foreverDb);
  w.exec(`
    DROP TABLE IF EXISTS hotfix;
    CREATE TABLE hotfix (
      date_iso TEXT PRIMARY KEY,
      date_label TEXT NOT NULL,
      tags TEXT NOT NULL,
      bullet_count INTEGER NOT NULL,
      html TEXT NOT NULL,
      source_url TEXT NOT NULL
    );
  `);

  let entries = cooked ? parseCookedPost(cooked) : [];

  // 连缓存都没有时（例如干净机器断网跑），从旧 site.db 兜底
  if (!entries.length && existsSync(existingSiteDb)) {
    try {
      const old = new DatabaseSync(existingSiteDb, { readOnly: true });
      const has = old.prepare(`SELECT COUNT(*) n FROM sqlite_master WHERE type='table' AND name='hotfix'`).get().n;
      if (has) entries = old.prepare(`SELECT * FROM hotfix ORDER BY date_iso DESC`).all();
      old.close();
    } catch {
      // ignore
    }
  }

  const ins = w.prepare(`INSERT OR REPLACE INTO hotfix VALUES (?, ?, ?, ?, ?, ?)`);
  const insMeta = w.prepare(`INSERT OR REPLACE INTO meta VALUES (?, ?)`);
  w.exec("BEGIN");
  for (const e of entries) {
    ins.run(e.date_iso, e.date_label, e.tags, e.bullet_count, e.html, e.source_url);
  }
  if (updatedAt) insMeta.run("hotfixes_updated_at", updatedAt);
  w.exec("COMMIT");
  w.close();

  return { days: entries.length, latest: entries[0]?.date_iso ?? null };
}
