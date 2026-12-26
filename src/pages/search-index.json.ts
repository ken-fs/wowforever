import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { all, slug } from "../data/db.ts";
import { FOREVER_DUNGEONS, FOREVER_DUNGEON_BY_MAP_ID } from "../data/forever-dungeons.ts";

export const prerender = true;

interface SearchItem {
  t: string; // title
  u: string; // url
  c: string; // category
  k?: string; // extra keywords
}

export const GET: APIRoute = async () => {
  const items: SearchItem[] = [
    { t: "27 Specialization Builds Hub (Leveling & Raid)", u: "/builds/", c: "Data", k: "builds spec talent route leveling raid dps tank healer" },
    { t: "Armor Sets Database (164 Classic & Forever Sets)", u: "/sets/", c: "Data", k: "tier gear armor sets pvp raid dungeon transmog" },
    { t: "Level 60 Pre-BiS & Gearing Roadmap (All 9 Classes)", u: "/bis/", c: "Data", k: "pre bis prebis gear dungeon raid shapers terrace ubrs" },
    { t: "Interactive Azeroth Map & Level Ranges (1–60)", u: "/map/", c: "Tool", k: "world map atlas zones kalimdor eastern kingdoms zephras isle routes" },
    { t: "Talent Calculator (All 9 Classes)", u: "/tools/talent-calculator/", c: "Tool", k: "talents build planner 51 points" },
    { t: "Legacy Perk Calculator & 65 Challenges", u: "/tools/legacy-calculator/", c: "Tool", k: "legacy points adventure resourcefulness professions" },
    { t: "Crafting & Reagent Cost Calculator", u: "/tools/crafting-calculator/", c: "Tool", k: "recipes materials auction house gold profit" },
    { t: "Campsite Buff Planner", u: "/tools/camping-planner/", c: "Tool", k: "camping campfire slots buffs professions" },
    { t: "Class & Race Picker Quiz", u: "/tools/class-picker/", c: "Tool", k: "which class should i play race chooser" },
    { t: "XP & Leveling Buff Calculator (1–60)", u: "/tools/xp-calculator/", c: "Tool", k: "experience curve rested buffs" },
    { t: "WoW Forever Tier List & Role Matrix", u: "/tier-list/", c: "Data", k: "best class leveling raid dungeon pvp tank healer dps" },
    { t: "Dungeons, Raids & Boss List", u: "/dungeons/", c: "Data", k: "instances bosses new dungeons hyjal barrow deeps dalaran" },
    { t: "All Racials & 12 Priest Racial Spells", u: "/racials/", c: "Data", k: "race passives actives skyborne priest" },
    { t: "Race × Class Matrix (56 Combos)", u: "/race-class/", c: "Data", k: "combinations undead paladin dwarf shaman" },
    { t: "Official Live Hotfixes & Patch Notes", u: "/hotfixes/", c: "Updates", k: "blue posts balance tuning nerf buff" },
    { t: "What Changed vs Classic Era", u: "/changes/", c: "Data", k: "diff new spells reworked talents" },
    { t: "Mounts & Vendor Prices (20g / 200g)", u: "/mounts/", c: "Data", k: "riding level 40 60 swift speed" },
    { t: "Mage Portals & Teleport: Dalaran", u: "/classes/mage/portals/", c: "Class", k: "dalaran portal trainer rune teleportation" },
    { t: "Official Artwork & Screenshots", u: "/screenshots/", c: "Media", k: "wallpapers zone updates" },
    { t: "Official Videos & Trailers", u: "/videos/", c: "Media", k: "cinematic deep dive" },
  ];

  // Classes + subpages
  const classes = all(`SELECT DISTINCT class FROM race_class ORDER BY class`);
  for (const r of classes) {
    const s = slug(r.class);
    items.push({ t: `${r.class} — Talent Calculator & Overview`, u: `/classes/${s}/`, c: "Class", k: `${r.class} talents build` });
    items.push({ t: `${r.class} Spells by Level (1–60)`, u: `/classes/${s}/spells/`, c: "Class", k: `${r.class} trainer spells ranks` });
    items.push({ t: `${r.class} Talent Changes vs Classic`, u: `/classes/${s}/talent-changes/`, c: "Class", k: `${r.class} reworked new talents` });
  }

  // 27 Spec Builds
  const specs = all(`SELECT DISTINCT class, spec FROM talent_node ORDER BY class, spec_order`);
  for (const sp of specs) {
    items.push({
      t: `${sp.spec} ${sp.class} Build (Leveling & Raid)`,
      u: `/builds/${slug(sp.class)}-${slug(sp.spec)}/`,
      c: "Build",
      k: `${sp.class} ${sp.spec} talent build route leveling capstone`,
    });
  }

  // Professions
  const profs = all(`SELECT DISTINCT profession FROM recipe WHERE profession NOT LIKE '%[DNT]%' ORDER BY profession`);
  for (const p of profs) {
    items.push({
      t: `${p.profession} — Recipes, Passive & Camp Items`,
      u: `/professions/${slug(p.profession)}/`,
      c: "Profession",
      k: `${p.profession} leveling guide recipes`,
    });
  }

  // Races
  const races = all(`SELECT DISTINCT race FROM race_class ORDER BY race`);
  for (const r of races) {
    items.push({
      t: `${r.race} — Classes & Racials`,
      u: `/races/${slug(r.race)}/`,
      c: "Race",
      k: `${r.race} racial traits classes`,
    });
  }

  // Race x Class combos
  const combos = all(`SELECT race, class FROM race_class ORDER BY race, class`);
  for (const c of combos) {
    items.push({
      t: `${c.race} ${c.class}`,
      u: `/race-class/${slug(c.race)}-${slug(c.class)}/`,
      c: "Combo",
    });
  }

  // Guides
  const guides = await getCollection("guides");
  for (const g of guides) {
    items.push({
      t: g.data.title,
      u: `/guides/${g.id}/`,
      c: "Guide",
      k: g.data.description,
    });
  }

  // Dungeons & Raids from client Map + DungeonEncounter
  const dungeons = all(`
    SELECT m.ID, m.MapName_lang AS name, CAST(m.InstanceType AS INT) AS kind, COUNT(d.ID) AS bosses
    FROM Map m JOIN DungeonEncounter d ON d.MapID = m.ID
    WHERE CAST(m.InstanceType AS INT) IN (1, 2) AND m.ID NOT IN ('13', '2921')
    GROUP BY m.ID
    ORDER BY kind, m.MapName_lang
  `);
  for (const d of dungeons) {
    const label = d.kind === 2 ? "Raid" : "Dungeon";
    const deep = FOREVER_DUNGEON_BY_MAP_ID.get(String(d.ID));
    items.push({
      t: deep ? `${d.name} Guide (${d.bosses} bosses · ${deep.levelRange})` : `${d.name} (${d.bosses} bosses)`,
      u: deep ? `/dungeons/${deep.slug}/` : `/dungeons/#map-${d.ID}`,
      c: label,
      k: `${d.name} dungeon raid boss encounters ${deep ? `${deep.zone} quests entrance` : ""}`.trim(),
    });
  }

  // New Forever spells (distinct)
  const newSpells = all(`
    SELECT DISTINCT class, name, MIN(level) AS lvl
    FROM spellbook
    WHERE classic_status = 'new'
    GROUP BY class, name
    ORDER BY class, lvl, name
  `);
  for (const sp of newSpells) {
    items.push({
      t: `${sp.name} (${sp.class}, Lv ${sp.lvl})`,
      u: `/classes/${slug(sp.class)}/spells/`,
      c: "New Spell",
      k: `${sp.class} spell ${sp.name}`,
    });
  }

  // Hotfix dates
  const hotfixes = all(`SELECT date_iso, date_label, tags FROM hotfix ORDER BY date_iso DESC LIMIT 12`);
  for (const h of hotfixes) {
    items.push({
      t: `Hotfixes — ${h.date_label}`,
      u: `/hotfixes/#hotfix-${h.date_iso}`,
      c: "Hotfix",
      k: String(h.tags || ""),
    });
  }

  return new Response(JSON.stringify(items), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
