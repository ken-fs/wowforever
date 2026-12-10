/**
 * 传承系统（Legacy System）：读取 talentsforever.com 公开导出（CC BY 4.0）中的
 * 3 棵传承树（每级真实数值、前置门槛、16 点角色投入上限）与 65 个账号挑战。
 */
import { DatabaseSync } from "node:sqlite";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ensureIcon } from "./racials.mjs";

export async function deriveLegacy({ foreverDb, tfPath, root }) {
  const iconDir = resolve(root, "public/icons/talents");
  mkdirSync(iconDir, { recursive: true });
  const w = new DatabaseSync(foreverDb);

  w.exec(`
    DROP TABLE IF EXISTS legacy_perk;
    CREATE TABLE legacy_perk (
      tree_id INTEGER NOT NULL,
      tree_name TEXT NOT NULL,
      tree_order INTEGER NOT NULL,
      tree_icon TEXT,
      ord INTEGER NOT NULL,
      name TEXT NOT NULL,
      row INTEGER NOT NULL,
      col INTEGER NOT NULL,
      max_ranks INTEGER NOT NULL,
      ranks TEXT NOT NULL,
      gate INTEGER NOT NULL,
      req TEXT,
      placeholder INTEGER NOT NULL,
      icon TEXT
    );
    DROP TABLE IF EXISTS legacy_challenge;
    CREATE TABLE legacy_challenge (
      ord INTEGER NOT NULL,
      category TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      points INTEGER NOT NULL
    );
  `);

  if (!tfPath || !existsSync(tfPath)) {
    w.close();
    return { perks: 0, challenges: 0, skipped: true };
  }

  const tf = JSON.parse(readFileSync(tfPath, "utf8"));
  const leg = tf.legacy ?? {};
  const cap = Number(leg.points) || 16;

  const perkRows = [];
  const trees = leg.trees ?? [];
  for (let ti = 0; ti < trees.length; ti++) {
    const tr = trees[ti];
    const treeIcon = await ensureIcon(tr.icon, iconDir);
    const perks = tr.perks ?? [];
    for (let pi = 0; pi < perks.length; pi++) {
      const p = perks[pi];
      const icon = p.placeholder ? null : await ensureIcon(p.icon, iconDir);
      perkRows.push([
        Number(tr.id) || ti + 1,
        tr.name,
        ti,
        treeIcon,
        pi + 1,
        p.name,
        Number(p.row) || 1,
        Number(p.col) || 1,
        Number(p.max) || 1,
        JSON.stringify(p.ranks ?? []),
        Number(p.gate) || 0,
        p.req ?? null,
        p.placeholder ? 1 : 0,
        icon,
      ]);
    }
  }

  const challengeRows = (leg.challenges ?? []).map((c, idx) => [
    idx + 1,
    c.group || "General",
    c.name,
    c.desc || "",
    Number(c.points) || 1,
  ]);

  const insPerk = w.prepare(`INSERT INTO legacy_perk VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  const insChal = w.prepare(`INSERT INTO legacy_challenge VALUES (?, ?, ?, ?, ?)`);
  const insMeta = w.prepare(`INSERT OR REPLACE INTO meta VALUES (?, ?)`);

  w.exec("BEGIN");
  insMeta.run("legacy_cap", String(cap));
  for (const r of perkRows) insPerk.run(...r);
  for (const r of challengeRows) insChal.run(...r);
  w.exec("COMMIT");
  w.close();

  return { cap, perks: perkRows.length, challenges: challengeRows.length };
}
