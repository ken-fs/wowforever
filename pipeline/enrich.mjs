/**
 * 轻量增量更新（不依赖 wago.tools）：
 * 直接在现有 data/site.db 上拉取最新的 talentsforever.com 公开导出（CC BY 4.0）
 * 与暴雪官方论坛热修蓝帖，刷新种族天赋、牧师种族技能、传承树/挑战、官方热修，
 * 并同步最新在线热修后的天赋每级描述。
 */
import { DatabaseSync } from "node:sqlite";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { deriveRacials } from "./racials.mjs";
import { deriveLegacy } from "./legacy.mjs";
import { deriveHotfixes } from "./hotfixes.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SITE_DB = resolve(ROOT, "data/site.db");
const TF_FILE = resolve(ROOT, "data/baseline/talentsforever.json");

if (!existsSync(SITE_DB)) {
  throw new Error(`找不到 ${SITE_DB}，请先运行 npm run data`);
}

let tfGenerated = null;
try {
  const res = await fetch("https://talentsforever.com/data.json", {
    headers: { "User-Agent": "Mozilla/5.0" },
    signal: AbortSignal.timeout(15000),
  });
  const body = await res.text();
  const parsed = JSON.parse(body);
  if (res.ok && parsed.license === "CC-BY-4.0") {
    mkdirSync(dirname(TF_FILE), { recursive: true });
    writeFileSync(TF_FILE, body);
    tfGenerated = parsed.generated;
    console.error(`talentsforever: ${tfGenerated}`);
  }
} catch (e) {
  console.error(`talentsforever: 拉取失败（${e.message}），使用本地缓存`);
}

// 同步在线热修后的天赋每级描述到 site.db 的 talent_node
if (existsSync(TF_FILE)) {
  const tf = JSON.parse(readFileSync(TF_FILE, "utf8"));
  const w = new DatabaseSync(SITE_DB);
  const upd = w.prepare(
    `UPDATE talent_node SET ranks = ?, text_source = 'talentsforever'
      WHERE class = ? AND name = ? AND max_ranks = ?`,
  );
  let updatedTalents = 0;
  w.exec("BEGIN");
  for (const [cls, v] of Object.entries(tf.talents ?? {})) {
    for (const tr of v.trees ?? []) {
      for (const t of tr.talents ?? []) {
        if (Array.isArray(t.desc) && t.desc.length === t.max) {
          const r = upd.run(JSON.stringify(t.desc), cls, t.name, t.max);
          updatedTalents += Number(r.changes || 0);
        }
      }
    }
  }
  if (tf.generated) {
    w.prepare(`INSERT OR REPLACE INTO meta VALUES ('talentsforever_generated', ?)`).run(String(tf.generated));
  }
  w.exec("COMMIT");
  w.close();
  console.error(`talent_node tooltips synced: ${updatedTalents}`);
}

console.error("racials:", await deriveRacials({ foreverDb: SITE_DB, tfPath: TF_FILE, root: ROOT }));
console.error("legacy:", await deriveLegacy({ foreverDb: SITE_DB, tfPath: TF_FILE, root: ROOT }));
console.error("hotfixes:", await deriveHotfixes({ foreverDb: SITE_DB, root: ROOT }));
