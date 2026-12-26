---
title: "WoW Forever Macros Guide: essential tank, healer, Hunter & QoL macros"
description: "Copy-paste WoW Forever macros for every role: one-click Skull marking, mouseover healing and cleanses, Hunter Summon Hawk & pet control, and stopcasting interrupts."
facts:
  - k: "roles covered"
    v: "All 9 classes"
  - k: "command style"
    v: "Classic 1.15+"
  - k: "keybinds saved"
    v: "5–10 slots"
  - k: "updated for"
    v: "Build 1.60.2"
updated: 2026-12-26
build: "1.60.2.71567"
sources:
  - label: "WoW Forever live client spellbook & hotfixes (build 1.60.2.71567)"
  - label: "Standard World of Warcraft Classic macro syntax reference"
---

WoW Forever runs on the modern Classic client API (`1.60.2`), meaning `@mouseover`, `mod:shift`, `/startattack`, `/stopcasting`, and raid-target marking macros all work cleanly out of the box without any addons.

> **Check exact spell names:** Always match your rank or spell name to your class's live [Spells by Level](/classes/) table, and plan talent synergies in our [27 Spec Builds](/builds/).

## 1. Universal Dungeon & Tank Marking Macros

### One-click Mark Skull (focus target for every pull)

Works on your hovered target first, falling back to your current target — indispensable in new 5-player dungeons like [City of Dalaran](/dungeons/city-of-dalaran/) and [The Shaper's Terrace](/dungeons/the-shapers-terrace/):

```text
/run local u=UnitExists("mouseover") and "mouseover" or "target"; if UnitExists(u) then SetRaidTarget(u, 8) end
```

*(Change `8` to `7` for Cross, `6` for Square, `5` for Moon/Sheep, `4` for Triangle, `1` for Star.)*

### Instant Stopcasting Interrupt (Kick / Counterspell / Pummel / Earth Shock)

Cancels your current cast immediately so you never miss a dangerous dungeon caster spell:

```text
#showtooltip Counterspell
/stopcasting
/cast [@mouseover,harm,nodead][] Counterspell
```

*(Swap `Counterspell` for `Kick`, `Pummel`, `Shield Bash`, or `Earth Shock(Rank 1)`.)*

### Melee Startattack Opener (Warrior / Paladin / Rogue / Enhancement)

Prevents standing idle with zero rage/energy when switching targets:

```text
#showtooltip Heroic Strike
/startattack
/cast Heroic Strike
```

## 2. Healer & Cleanse Mouseover Macros

Critical for disease-heavy Forever dungeons like [Excavation Site: Wetlands](/dungeons/excavation-site-wetlands/) (*Muculent Rot*, *Highland Venom*) and [Ruins of Lordaeron](/dungeons/ruins-of-lordaeron/) (*Ghoul Plague*):

### Mouseover Cleanse / Cure Disease / Dispel

Casts on whoever your cursor hovers over (unit frame or 3D model), otherwise your current friendly target, otherwise yourself:

```text
#showtooltip Cure Disease
/cast [@mouseover,help,nodead][help,nodead][@player] Cure Disease
```

*(Swap `Cure Disease` for `Purify`, `Cleanse`, `Dispel Magic`, `Remove Curse`, or `Abolish Poison`.)*

### Priest Penance (Hybrid Heal / Damage Mouseover)

Since Forever gives Priests **Penance**, this single button heals a friendly mouseover/target or damages a hostile target:

```text
#showtooltip Penance
/cast [@mouseover,help,nodead][help,nodead][harm,nodead][@player] Penance
```

### Paladin / Shaman / Druid Mouseover Direct Heal

```text
#showtooltip Flash of Light
/cast [@mouseover,help,nodead][help,nodead][@player] Flash of Light
```

## 3. Hunter Pet & Summon Hawk Macros

Tailored to Forever's **Summon Hawk** (baseline Lv 36/48/60) and Nov 25 pet fixes (see our [Hunter Pets Guide](/guides/hunter-pets/)):

### Hunter's Mark + Send Pet

```text
#showtooltip Hunter's Mark
/cast Hunter's Mark
/petattack
```

### Summon Hawk Opener (Works Even With Pet on Passive)

Remember the Nov 25 hotfix: **Summon Hawk** attacks the cast target even when your main pet is on Passive in tight dungeons:

```text
#showtooltip Summon Hawk
/cast [@mouseover,harm,nodead][] Summon Hawk
```

### Emergency Feign Death + Recall Pet (Hardcore Essential)

```text
#showtooltip Feign Death
/stopcasting
/petfollow
/petpassive
/cast Feign Death
```

### One-Button Feed Pet (Put Food in Bag 4, Slot 1)

```text
#showtooltip Feed Pet
/cast Feed Pet
/use 4 1
```

## 4. Quick Quality-of-Life Macros

### Stop Casting + Defensive Emergency (Ice Block / Divine Shield / Dispersion)

```text
#showtooltip Ice Block
/stopcasting
/cast Ice Block
```

### Quick Bandage Yourself (No Target Switch)

With the Dec 1 **+25% bandage healing buff**, self-bandaging without dropping your enemy target saves Hardcore lives:

```text
#showtooltip Heavy Runecloth Bandage
/use [@player] Heavy Runecloth Bandage
```

### Troubleshooting: Why is my macro not working?

1. **Remove `(Rank X)` unless downranking intentionally:** Omitting the rank automatically casts your highest learned rank as you level up.
2. **Check trailing spaces or smart quotes:** Copy straight plain text (`"` not `“`).
3. **Macros on action bars are per-character or general:** Put universal macros (Mark Skull, Bandage) in the **General** tab (18 shared slots) and class-specific macros in your character tab.
