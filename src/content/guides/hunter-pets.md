---
title: "WoW Forever Hunter Pets: scaling, Summon Hawk & best setups"
description: "How Hunter pets work in WoW Forever: Dec 8 Ranged Hit inheritance, +25% pet HP & Mend Pet buffs, melee crit fix, Summon Hawk, and Lone Wolf trade-offs."
facts:
  - k: "pet base HP & scaling"
    v: "+25%"
  - k: "pet hit inheritance"
    v: "Ranged Hit"
  - k: "Summon Hawk unlocks"
    v: "Lv 36"
  - k: "Lone Wolf bonus"
    v: "+15% dmg"
updated: 2026-12-26
build: "1.60.2.71567"
sources:
  - label: "Blizzard — WoW: Forever Official Hotfixes (Nov 25, Dec 4, Dec 8, Dec 10, 2026)"
  - label: "Client spellbook & talent data for Hunter, build 1.60.2.71567"
---

Hunter pets in WoW Forever received substantial mechanical fixes and survivability upgrades across November and December 2026 — fixing classic pet scaling weaknesses while adding **Summon Hawk** and keeping **Lone Wolf** as an optional petless playstyle.

> **Interactive tools:** Plan your Beast Mastery, Marksmanship, or Survival tree in our [Hunter Class Page](/classes/hunter/), inspect [Beast Mastery](/builds/hunter-beast-mastery/) / [Marksmanship](/builds/hunter-marksmanship/) / [Survival](/builds/hunter-survival/) builds, or test points in the [Talent Calculator](/tools/talent-calculator/#hunter).

## Major pet mechanical changes in WoW Forever

All changes below come directly from Blizzard's live hotfixes and client spell tables:

| System | Forever live behavior | Official source |
|---|---|---|
| **Pet Hit Chance** | Pets inherit hit directly from your **Ranged Hit Chance** | Dec 8, 2026 hotfix |
| **Pet Health & Scaling** | All Pet Base Health **+25%** and Pet Health Scaling **+25%** (matching the Dec 1 Stamina overhaul) | Dec 8, 2026 hotfix |
| **Mend Pet** | Healing increased by **+25%** to keep pace with higher pet health pools | Dec 8, 2026 hotfix |
| **Pet Melee Crit** | Fixed launch bug where pets had **0% crit chance** on melee basic attacks | Nov 25, 2026 hotfix |
| **Pet Auto-Attack Tuning** | Reduced by 20% on Dec 8 to correct an unintended double-scaling bug | Dec 8, 2026 hotfix |
| **Hunter's Mark** | Max rank provides **90 Ranged Attack Power** (adjusted from 143 on Dec 4) | Dec 4, 2026 hotfix |
| **Lone Wolf (petless)** | Increases damage done with no active pet by **15%** (adjusted from 20% on Dec 4) | Dec 4, 2026 hotfix |

**Why Ranged Hit inheritance matters:** You no longer have to wonder whether gearing Ranged Hit leaves your pet missing raid bosses. Stacking Ranged Hit on your Hunter directly stabilizes pet damage, Focus generation, and Frenzy uptime in [Hyjal Summit](/dungeons/hyjal-summit/) and [The Barrow Deeps](/dungeons/the-barrow-deeps/).

## Summon Hawk: your new baseline beast ability

Client build `1.60.2.71567` adds **Summon Hawk** as a baseline trainer spell for all Hunters (not locked to a single talent tree):

| Rank | Level | Direct hit + duration | Notes |
|---|---:|---|---|
| Rank 1 | Lv 36 | `35 + 4% Ranged AP` Physical, then attacks for 18 sec | Up to **2 hawks active at once** |
| Rank 2 | Lv 48 | `64 + 4% Ranged AP` Physical, then attacks for 18 sec | Shares cooldown with **Arcane Shot** |
| Rank 3 | Lv 60 | `81 + 4% Ranged AP` Physical, then attacks for 18 sec | Scales with Ranged Attack Power |

**Two quality-of-life rules from the Nov 25 hotfix:**
- Summoned Hawks **automatically attack the target you cast them on**, even when your main pet is set to **Passive**.
- Casting **Dismiss Pet** dismisses active hawks too, and you can manually cancel a hawk anytime by **right-clicking its icon under your portrait** (useful before boss phase transitions or crowd-control pulls).

## Other new Hunter spells that pair with pet play

From the live Hunter spellbook in `1.60.2.71567`:
- **Counterattack (Lv 30):** Reactive strike after parrying — 50% weapon damage + 20 and immobilizes for 5 sec (cannot be blocked, dodged, or parried). Strong for melee weaving or solo survival.
- **Trueshot Aura (Lv 32):** Now baseline at level 32, granting **+30 Ranged Attack Power** to party/raid members within 45 yds.
- **Aspect of the Beast (Lv 40 / 50 / 60):** Untrackable + **70 / 90 / 110 Melee Attack Power** (key for Melee Survival builds).
- **Sniper Shot (Lv 48 / 58):** High-damage opener (+450 / +590 damage) that extends your next 3 shots by **+10 yards** for 10 sec.
- **Multi-Hunter Traps (Dec 10 hotfix):** Explosive Trap and Frost Trap from multiple Hunters can now be active on targets simultaneously.

## Choosing the right pet family for each role

Classic pet family roles still dictate your stable priorities, now backed by 25% larger health pools and proper melee crit:

| Content | Best families | Why they excel |
|---|---|---|
| **Solo leveling & Hardcore** | **Boar, Bear, Owl / Carrion Bird** | Boar Charge gives instant snap threat and eats anything; Owls & Carrion Birds bring **Screech** (AoE threat + enemy AP debuff) for safe multi-mob pulls. |
| **Dungeons & Raid DPS** | **Cat, Raptor, Wind Serpent** | Highest damage modifiers; Cat Claw/Bite scales cleanly with the Nov 25 melee crit fix and Dec 8 Ranged Hit inheritance. |
| **PvP & caster disruption** | **Cat (fast attack speed), Boar, Wolf** | Fast attack speeds push back caster spellbars; Boar Charge roots escaping targets; Wolf Furious Howl boosts burst windows. |
| **Raid cleave fights (pet-hostile)** | **Lone Wolf (+15% dmg)** | If a raid encounter repeatedly kills melee pets despite the +25% HP buff, running petless with Lone Wolf avoids downtime and resurrecting mid-fight. |

## Practical pet prep checklist

1. **Stack Ranged Hit first at 60:** It simultaneously caps your shots and your pet's attacks.
2. **Use `Mend Pet` proactively:** With +25% healing and +25% pet HP, rolling Mend Pet keeps a tanking pet alive through elite quests and dungeon off-tanking without pulling healer mana.
3. **Keybind Pet Passive + Hawk cancel:** Keep your main pet on Passive in tight dungeons like [City of Dalaran](/dungeons/city-of-dalaran/) or [The Barrow Deeps](/dungeons/the-barrow-deeps/) — remember Summon Hawk still attacks your cast target even while your main pet waits at your side.
4. **Camp before elites:** A 5-slot campfire with **Fishbowl (+8% stats)** and **Camping Chair (+2% crit)** boosts your Ranged AP, which directly boosts Summon Hawk's 4% RAP scaling.
