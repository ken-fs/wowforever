/**
 * 种族天赋（含牧师专属种族技能）：读取 talentsforever.com 公开导出（CC BY 4.0），
 * 映射回客户端 ChrRaces 的种族名，并把 56px 官方图标缓存到 public/icons/talents/。
 */
import { DatabaseSync } from "node:sqlite";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const UA = "Mozilla/5.0";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const RACE_MAP = {
  "Skyborne (Windshaper)": "Windshaper Skyborne",
  "Skyborne (High Order)": "High Order Skyborne",
};

export async function ensureIcon(iconRaw, iconDir) {
  if (!iconRaw) return null;
  const name = String(iconRaw).trim().toLowerCase().replace(/\.jpg$|\.blp$/i, "");
  if (!name) return null;
  const dest = resolve(iconDir, `${name}.jpg`);
  if (existsSync(dest)) return name;
  try {
    const res = await fetch(`https://render.worldofwarcraft.com/us/icons/56/${name}.jpg`, {
      headers: { "User-Agent": UA },
    });
    const buf = Buffer.from(await res.arrayBuffer());
    if (res.ok && buf[0] === 0xff && buf[1] === 0xd8) {
      writeFileSync(dest, buf);
      await sleep(80);
      return name;
    }
  } catch {
    // 图标拉不到就退回首字母兜底，不中断构建
  }
  return null;
}

export async function deriveRacials({ foreverDb, tfPath, root }) {
  const iconDir = resolve(root, "public/icons/talents");
  mkdirSync(iconDir, { recursive: true });
  const w = new DatabaseSync(foreverDb);

  w.exec(`
    DROP TABLE IF EXISTS racial;
    CREATE TABLE racial (
      race TEXT NOT NULL,
      faction TEXT NOT NULL,
      ord INTEGER NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      is_active INTEGER NOT NULL,
      icon TEXT
    );
    DROP TABLE IF EXISTS class_racial;
    CREATE TABLE class_racial (
      class TEXT NOT NULL,
      race TEXT NOT NULL,
      ord INTEGER NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      icon TEXT
    );
  `);

  if (!tfPath || !existsSync(tfPath)) {
    w.close();
    return { racials: 0, classRacials: 0, skipped: true };
  }

  const tf = JSON.parse(readFileSync(tfPath, "utf8"));
  const insRacial = w.prepare(`INSERT INTO racial VALUES (?, ?, ?, ?, ?, ?, ?)`);
  const insClassRacial = w.prepare(`INSERT INTO class_racial VALUES (?, ?, ?, ?, ?, ?)`);

  let racialCount = 0;
  let classRacialCount = 0;

  const racialRows = [];
  for (const [faction, list] of Object.entries(tf.racials ?? {})) {
    for (const r of list) {
      const raceName = RACE_MAP[r.race] ?? r.race;
      for (let i = 0; i < (r.abilities ?? []).length; i++) {
        const [name, desc, rawIcon] = r.abilities[i];
        const icon = await ensureIcon(rawIcon, iconDir);
        const isActive = /\b(?:cooldown|instant|channeled|sec cast)\b/i.test(desc) ? 1 : 0;
        racialRows.push([raceName, faction, i + 1, name, desc, isActive, icon]);
      }
    }
  }

  const classRacialRows = [];
  for (const [cls, info] of Object.entries(tf.class_racials ?? {})) {
    for (const [rawRace, abilities] of Object.entries(info.races ?? {})) {
      const raceName = RACE_MAP[rawRace] ?? rawRace;
      for (let i = 0; i < abilities.length; i++) {
        const [name, desc, rawIcon] = abilities[i];
        const icon = await ensureIcon(rawIcon, iconDir);
        classRacialRows.push([cls, raceName, i + 1, name, desc, icon]);
      }
    }
  }

  w.exec("BEGIN");
  for (const row of racialRows) {
    insRacial.run(...row);
    racialCount++;
  }
  for (const row of classRacialRows) {
    insClassRacial.run(...row);
    classRacialCount++;
  }
  w.exec("COMMIT");
  w.close();

  return { racials: racialCount, classRacials: classRacialCount };
}
