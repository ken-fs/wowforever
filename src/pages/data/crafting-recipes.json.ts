import type { APIRoute } from "astro";
import { all } from "../../data/db.ts";

export const prerender = true;

export const GET: APIRoute = () => {
  const reagents = all(`SELECT CAST(id AS INTEGER) AS id, name FROM reagent_name ORDER BY CAST(id AS INTEGER)`);
  const reagentMap: Record<number, string> = {};
  for (const r of reagents) reagentMap[r.id] = r.name;

  const recipeRows = all(`
    SELECT spell_id, profession, spell_name, CAST(trivial_at AS INTEGER) AS tier
    FROM recipe
    WHERE profession NOT LIKE '%[DNT]%'
    GROUP BY spell_id
    ORDER BY profession, tier, spell_name
  `);

  const matRows = all(`
    SELECT spell_id, reagent_id, SUM(count) AS count
    FROM recipe_reagent
    GROUP BY spell_id, reagent_id
    ORDER BY spell_id, MIN(slot)
  `);

  const matsBySpell = new Map<number, [number, number][]>();
  for (const m of matRows) {
    let arr = matsBySpell.get(m.spell_id);
    if (!arr) { arr = []; matsBySpell.set(m.spell_id, arr); }
    arr.push([m.reagent_id, m.count]);
  }

  // Compact payload: [spell_id, profession, spell_name, trivial_at, [[reagent_id, count], ...]]
  const recipes = recipeRows
    .map((r) => [r.spell_id, r.profession, r.spell_name, r.tier || 0, matsBySpell.get(r.spell_id) || []])
    .filter((x) => (x[4] as unknown[]).length > 0);

  return new Response(JSON.stringify({ reagents: reagentMap, recipes }), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
