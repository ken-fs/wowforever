---
title: "Dungeons: the new ones, and where the quests are"
description: "Dungeon quests are now the best XP in the game, and quest pickups differ by faction. Levels and quest locations for the new instances."
facts:
  - k: "dungeon encounter maps"
    v: "42"
  - k: "leveling source"
    v: "quests"
  - k: "one dungeon"
    v: "up to 2 levels"
updated: 2026-12-22
build: "1.60.2.71567"
sources:
  - label: "Client data — DungeonEncounter and Map tables, build 1.60.2.71567"
  - label: "Creator dungeon walkthroughs: Ruins of Lordaeron, Hall of Thanes (~10,000 words)"
  - label: "Blizzard — Forever Deep Dive Panel Recap"
---

Dungeons aren't optional any more.

Blizzard moved the XP out of dungeon trash and into dungeon quests. So an hour in an instance beats an hour in the open world. That turns "where do I pick up the quests" into a routing question, not a completionist one.

## The two new early dungeons

| Dungeon | Level range | Bosses | Quests (Horde / Alliance) |
|---|---|---|---|
| **Hall of Thanes** | ~13–17 | 6 | 3 |
| **Ruins of Lordaeron** | 16–23 | 6 | 6 / 4 |

### Hall of Thanes

Alliance's answer to Ragefire Chasm. The intro dungeon for that side.

Mobs run **13 to 15**. One boss sits at **16**. It's tuned gently, but take a tank of **17 or higher**. Groups wipe on the first pull, not the last.

Three quests. **Two sit right outside the entrance.** The third comes from a side quest in Dun Morogh, from **Belden Steelgrill**. He wants you to check a campsite overlooking the Gol'Bolar Quarry.

### Ruins of Lordaeron

Level **16 to 23**. Six bosses. The quest counts split hard by faction:

- **Alliance: 4 quests, all inside the instance.** Grab them when you arrive.
- **Horde: 6 quests.** Two inside. Four scattered:
  - Two in **Undercity** — one in the Apothecarium, one in Sylvanas's room
  - One at the **caravan between Brill and the ruins**
  - One more on the way

Playing Horde? Do a pass through Undercity **before** you go, or you'll run the place twice.

The entrance is inside Undercity, on your left as you come in. Easy to walk straight past.

## Why the quests matter

This is the change that reshaped leveling.

- **Trash mobs in dungeons pay almost nothing**
- **Dungeon quests pay a fortune** — the reported ceiling is **two levels per dungeon**
- **Every dungeon has quests**, not just the new ones

Two tester reports told the exact same story:

- A warrior gained **two levels from one Ruins of Lordaeron quest run**
- A Horde character went **14 to 20** across Ragefire Chasm, Ruins of Lordaeron and Wailing Caverns. That was the whole route.

In Classic, speed levelers skipped dungeons. Grouping cost more than the instance gave back. That's backwards now.

## What it does to your leveling route

Classic routing was zone-chaining. Finish a zone, move to the next, skip instances unless a group was already waiting.

Forever routing is dungeon-threading. Pick a few zones. Use the dungeons between them as the backbone. You cover fewer zones for the same levels.

Three consequences:

- **Filling a group matters more than optimising a route.** A dungeon you can't fill isn't a route.
- **Tanks and healers are the bottleneck.** The XP change makes the tank shortage worse, not better.
- **Blueprints drop from dungeon bosses.** The runs that level you fastest also unlock your profession recipes. [Professions](/guides/professions/) and dungeons are the same activity now.

## Prep checklist before stepping inside

A five-minute setup before the first pull saves half an hour of wiped runs and town trips.

1. **Confirm everyone holds every quest.** One missing turn-in kills half the XP value of the run.
2. **Build a camp outside or at the start.** Camp buffs last **one hour**. A group that builds a camp first carries a pile of stats into the instance for free. See the [camping guide](/guides/camping/).
3. **Pack repair and reagent bots if you have Engineering.** They cover the two most common reasons players leave a run early.
4. **Pick a tank who matches the boss level.** Especially on Hall of Thanes, bring a level 17+ tank so the opening pull stays clean.

## Build synergy inside early groups

Group racials and utility matter more when every run carries big quest rewards.

- **Dwarf tanks** can press Stoneform on heavy Physical pulls or right after a Bleed lands. See [Dwarf Paladin Stoneform timing](/guides/dwarf-paladin/).
- **Undead casters** save drinking time on Humanoid and Undead trash with Cannibalize Mana recovery. See [Undead Mage Cannibalize timing](/guides/undead-mage/).
- **Mages** save the group travel time between hubs once capital portals unlock at levels 40 and 50. See [Mage portals and teleports](/classes/mage/portals/).

## Questions players ask

### Should I spam dungeon trash to level fast?

No. Trash XP is low in Forever. Run each dungeon with a full quest log for the massive quest turn-ins instead.

### How many new dungeons exist in total?

Creators report nine new dungeons across the game. The client carries 42 dungeon encounter maps total, and separating new maps from returning ones is ongoing work.

## What this page can't tell you

**Which quest gives what exact XP.** Quest text and rewards live on Blizzard's servers, not in the client. Check your [XP curve](/tools/xp-calculator/) to see how many total XP points each level takes.

**Complete boss loot tables.** Boss entries are in the client (`DungeonEncounter` has 403 rows now). Mapping every drop to its exact boss is still ongoing work. See the [gear guide](/guides/gear/) for what we know about rewritten dungeon drops.
