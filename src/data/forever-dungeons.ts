export interface ForeverDungeonGuide {
  slug: string;
  mapId: string;
  name: string;
  shortName: string;
  kind: "Dungeon" | "Raid";
  players: string;
  levelRange: string;
  zone: string;
  continent: "Eastern Kingdoms" | "Kalimdor";
  entrance: string;
  access: string;
  artKey: "stories" | "expanses" | "paths" | "power" | "ashenvale" | "darkshore" | "felwood";
  summary: string;
  allianceQuests: string[];
  hordeQuests: string[];
  prepTips: string[];
  relatedSets: string[];
  hotfixKeywords: string[];
  faq: { q: string; a: string }[];
}

export const FOREVER_DUNGEONS: ForeverDungeonGuide[] = [
  {
    slug: "hall-of-thanes",
    mapId: "3065",
    name: "The Hall of Thanes",
    shortName: "Hall of Thanes",
    kind: "Dungeon",
    players: "5-player",
    levelRange: "Lv 13–17",
    zone: "Dun Morogh / Ironforge area",
    continent: "Eastern Kingdoms",
    entrance: "Dwarven stronghold entrance in Dun Morogh — built as Alliance's early-level counterpart to Ragefire Chasm.",
    access: "No key or attunement required. Recommended tank level 17+ for the opening pull.",
    artKey: "stories",
    summary:
      "WoW Forever's brand-new Alliance intro dungeon in Dun Morogh, giving level 13–17 Alliance players a dedicated early 5-player dungeon with huge quest XP before Deadmines.",
    allianceQuests: [
      "Two dungeon quests wait right outside the Hall of Thanes entrance — pick both up before stepping through the portal.",
      "A third dungeon quest starts from Belden Steelgrill in Dun Morogh.",
      "Because WoW Forever moved leveling XP out of dungeon trash and into dungeon quests, completing all three quests in a single run is worth roughly a full level or more.",
    ],
    hordeQuests: [
      "Hall of Thanes is designed primarily as an Alliance early-level counterpart to Orgrimmar's Ragefire Chasm.",
      "Horde players leveling in the same 13–18 bracket should run Ragefire Chasm first, then move into Ruins of Lordaeron (Lv 16–23) inside Undercity.",
    ],
    prepTips: [
      "Bring a Level 17+ tank (or strong off-tank) for the very first pull — fresh level 13–14 groups frequently wipe on the opening pack.",
      "Drop a Basic Campfire Kit (3 slots) outside the entrance for 1 minute: Fishbowl (+8% stats), First Aid Kit (Stamina), and Sharpening Wheel / Incense Candle make low-level pulls noticeably smoother.",
      "With the Dec 1 Stamina overhaul (15 HP per Stamina above 20) and +25% bandage/potion healing, carrying Heavy Linen or Wool Bandages trivializes early dungeon damage.",
      "On Hardcore realms (launching Feb 4, 2027), remember Hall of Thanes carries a 24-hour lockout below level 60 — don't skip any quest pickups before entering.",
    ],
    relatedSets: [],
    hotfixKeywords: ["Hall of Thanes", "Anvilmar", "Dirgehammer"],
    faq: [
      {
        q: "What level should you run The Hall of Thanes in WoW Forever?",
        a: "The Hall of Thanes is tuned for levels 13–17 as Alliance's early intro dungeon. Bring a tank at level 17 or higher for the opening pull so your group clears all 4 bosses smoothly.",
      },
      {
        q: "Where do you pick up The Hall of Thanes dungeon quests?",
        a: "Two quests are offered right outside the dungeon entrance, and a third starts from Belden Steelgrill in Dun Morogh. Always grab all three before zoning in.",
      },
    ],
  },
  {
    slug: "ruins-of-lordaeron",
    mapId: "2999",
    name: "Ruins of Lordaeron",
    shortName: "Ruins of Lordaeron",
    kind: "Dungeon",
    players: "5-player",
    levelRange: "Lv 16–23",
    zone: "Tirisfal Glades / Undercity",
    continent: "Eastern Kingdoms",
    entrance: "Inside the entrance area of Undercity — turn left immediately after entering the city toward the Ruins of Lordaeron portal.",
    access: "No key or attunement required. Accessible to both Horde and Alliance (Alliance groups can travel through Silverpine/Tirisfal carefully).",
    artKey: "darkshore",
    summary:
      "A 7-boss early-to-mid leveling dungeon set inside the fallen capital of Lordaeron, packed with 4 Alliance quests, 6 Horde quests, and undead encounters including Witherfang and Rath'mael.",
    allianceQuests: [
      "Alliance players pick up all 4 dungeon quests directly inside the entrance of Ruins of Lordaeron — no detour through hostile Horde hubs required.",
      "Stack all 4 quests before clearing past the first wing so every boss kill advances your quest log in one run.",
    ],
    hordeQuests: [
      "Horde has 6 total dungeon quests for Ruins of Lordaeron: 2 inside the instance entrance, 2 inside Undercity (the Apothecarium and Sylvanas's room), 1 at the Brill caravan, and 1 along the approach.",
      "Completing all 6 Horde quests turns a single Ruins of Lordaeron clear into one of the fastest XP spikes between levels 16 and 23.",
    ],
    prepTips: [
      "Bring disease cleansing (Priest Cure Disease, Paladin Purify/Cleanse, or Shaman Cure Disease) — the Dec 10 hotfix reduced Ghoul Plague's potency, but undead debuffs still add up across 7 boss fights.",
      "Watch for the 7-boss length: Ruins of Lordaeron is longer than Deadmines or Wailing Caverns, so repair and empty bags before entering.",
      "Drop a Basic or Journeyman campfire outside the instance for Stamina, Spirit/Intellect, and Fishbowl (+8% all stats) before pulling Witherfang.",
      "Look for new Forever caster/healer set pieces linked to this instance family such as Rotmender's Raiment in our Armor Sets database.",
    ],
    relatedSets: ["Rotmender's Raiment"],
    hotfixKeywords: ["Ruins of Lordaeron", "Ghoul Plague", "Rath'mael"],
    faq: [
      {
        q: "Where is the Ruins of Lordaeron dungeon entrance in WoW Forever?",
        a: "The portal is located inside Undercity — take a left as you enter the city to reach the Ruins of Lordaeron instance portal.",
      },
      {
        q: "How many quests are in Ruins of Lordaeron for Horde and Alliance?",
        a: "Alliance receives 4 quests directly inside the entrance. Horde has 6 quests spread across the instance entrance (2), Undercity's Apothecarium and Sylvanas's room (2), the Brill caravan (1), and along the way (1).",
      },
    ],
  },
  {
    slug: "excavation-site-wetlands",
    mapId: "2998",
    name: "Excavation Site: Wetlands",
    shortName: "Excavation Site: Wetlands",
    kind: "Dungeon",
    players: "5-player",
    levelRange: "Lv 24–31",
    zone: "Wetlands",
    continent: "Eastern Kingdoms",
    entrance: "Wetlands at /way 47, 56 (Meeting Stone at /way 53, 65), inside the dwarven archaeological excavation site.",
    access: "No key or attunement required. 5-player mid-20s leveling instance.",
    artKey: "paths",
    summary:
      "A compact 4-boss mid-20s dungeon buried beneath the Wetlands excavation site, featuring Saltspine, Shadetooth, Highland Horror, and Relic Guardian alongside disease-heavy trash packs.",
    allianceQuests: [
      "Pick up Wetlands excavation and Ironforge-aligned quests around Menethil Harbor and the excavation camp before entering — Nov 23 hotfixes added Ironforge reputation rewards to Uncovering the Past and Gleaning Our Future and updated For Further Study.",
      "Because the instance only has 4 bosses, clearing it with all local quests active gives an unusually high XP-per-minute return in the mid-20s.",
    ],
    hordeQuests: [
      "Horde groups can reach Wetlands from Arathi Highlands across the Thandol Span or by boat/swim routes around Menethil.",
      "Check camp NPCs outside the excavation site and neutral quest givers before pulling the first tunnel pack.",
    ],
    prepTips: [
      "Bring a reliable Disease cleanse (Priest, Paladin, or Shaman): trash packs apply heavy diseases including Muculent Rot and Highland Venom. Even after the Dec 1 hotfix reduced Muculent Rot, leaving it uncleansed drains healer mana fast.",
      "Use the Meeting Stone at /way 53, 65 to summon party members traveling from Kalimdor or southern Eastern Kingdoms.",
      "Drop a 5-slot Journeyman Campfire outside the site before zoning in — Fishbowl (+8% stats) plus First Aid Kit (Stamina) counters the sustained disease tick damage.",
      "With only 4 bosses (Saltspine, Shadetooth, Highland Horror, Relic Guardian), this is one of the cleanest sub-30 dungeons to farm for mid-game upgrades.",
    ],
    relatedSets: [],
    hotfixKeywords: ["Excavation Site: Wetlands", "Muculet Rot", "Muculent Rot", "Wetlands"],
    faq: [
      {
        q: "Where is Excavation Site: Wetlands located?",
        a: "The entrance is in Wetlands at coordinates 47, 56, with the Meeting Stone nearby at 53, 65.",
      },
      {
        q: "What should your group bring to Excavation Site: Wetlands?",
        a: "Bring Disease removal (Priest, Paladin, or Shaman) to handle Muculent Rot and Highland Venom from trash packs, plus standard mid-20s potions and bandages.",
      },
    ],
  },
  {
    slug: "city-of-dalaran",
    mapId: "2959",
    name: "City of Dalaran",
    shortName: "City of Dalaran",
    kind: "Dungeon",
    players: "5-player",
    levelRange: "Lv 28–35",
    zone: "Alterac Mountains / Hillsbrad border",
    continent: "Eastern Kingdoms",
    entrance: "North wall sewer entrance of the Dalaran crater in Alterac Mountains near Lordamere Lake (pull the Sewer Grate lever to enter).",
    access: "Alliance starts via Image of Archmage Modera → Cantrips & Crows in the sewers; Horde requires the Dalaran Sewer Key from the quest Prison Break In (Magus Wordeen Voidglare in Tarren Mill).",
    artKey: "power",
    summary:
      "WoW Forever's centerpiece mid-level 9-boss dungeon set inside the arcane ruins of Dalaran, culminating against Lyn the Ignored, Atrexis the Grave Knight, and Shade of the Archmage.",
    allianceQuests: [
      "Speak with Image of Archmage Modera to start the Dalaran quest thread, leading into Cantrips & Crows down in the sewer approach.",
      "Collect all Dalaran quests before your first clear — with 9 boss encounters, a complete quest run delivers massive level 30–35 experience.",
    ],
    hordeQuests: [
      "Horde players must pick up Prison Break In from Magus Wordeen Voidglare in Tarren Mill to obtain the Dalaran Sewer Key needed for entry.",
      "Bring at least one key-holder in every Horde party so nobody gets locked outside the north-wall sewer grate.",
    ],
    prepTips: [
      "Sewer Grate lever note: Blizzard fixed an early bug (Dec 1 hotfix) where the Sewer Grate lever could become stuck inactive, and fixed Shade of the Archmage despawning on pull (Nov 19 hotfix).",
      "Mage travel note: In WoW Forever, Mages learn Teleport: Dalaran at level 50 as a self-only spell — there is no group Portal: Dalaran, so low-30s parties travel overland through Hillsbrad/Alterac.",
      "With 9 bosses (Arcane Anomaly through Shade of the Archmage), bring magic dispel/interrupts for arcane casters and plenty of water/mana potions.",
      "Check Violet Sorcerer's Vestments in our Armor Sets database for Dalaran-themed Forever caster gear.",
    ],
    relatedSets: ["Violet Sorcerer's Vestments"],
    hotfixKeywords: ["City of Dalaran", "Shade of the Archmage", "Sewer Grate"],
    faq: [
      {
        q: "How do Horde players get into City of Dalaran in WoW Forever?",
        a: "Horde players need the Dalaran Sewer Key from the quest Prison Break In, offered by Magus Wordeen Voidglare in Tarren Mill. Use the north-wall sewer entrance near Lordamere Lake.",
      },
      {
        q: "Can Mages open a group Portal to Dalaran in WoW Forever?",
        a: "No. Mages unlock Teleport: Dalaran at level 50 as a self-only spell — there is no group Portal: Dalaran in the current client.",
      },
    ],
  },
  {
    slug: "hyjal-summit",
    mapId: "2981",
    name: "Hyjal Summit",
    shortName: "Hyjal Summit",
    kind: "Raid",
    players: "20-player",
    levelRange: "Lv 60 Raid",
    zone: "Mount Hyjal",
    continent: "Kalimdor",
    entrance: "Mount Hyjal at /way 84.9, 33.2 — ride south from Everlook (Winterspring) through Darkwhisper Gorge; flight point at Summit of Eternity.",
    access: "No entry attunement required. Weekly raid lockout, 20-player raid size.",
    artKey: "ashenvale",
    summary:
      "WoW Forever's flagship 20-player Level 60 raid atop Mount Hyjal with 14 boss encounters from Bandalar and Council of Thorns to Nythus the Dreambound and The Wild King.",
    allianceQuests: [
      "Pick up Shroud of the Winter Wilds from Evie Whirlbrew while riding south from Everlook through Darkwhisper Gorge.",
      "The raid quest The Wild King Must Die received an official completion reward in the Dec 15 hotfix — players who finished it earlier can collect the reward from Lost and Found vendor Rix Xizzix in Booty Bay.",
    ],
    hordeQuests: [
      "Shared neutral Mount Hyjal progression — pick up Shroud of the Winter Wilds from Evie Whirlbrew and the raid quest The Wild King Must Die.",
      "Extra neutral guards were deployed at the Summit of Eternity flight point on Dec 14 to curb PvP brawling on raid nights.",
    ],
    prepTips: [
      "World Buffs drop on entering the raid (Nov 23 rule) — replace them with a coordinated 10-slot Expert Campfire Kit outside the portal (Fishbowl +8% stats, Camping Chair +2% crit, Cookie's Feast, primary stat objects). Since Dec 18, Camping buffs stay active underneath class buffs instead of being overwritten.",
      "Major December nerfs made Hyjal much friendlier to fresh 60 guilds: non-encounter trash HP was cut by 15% twice (Dec 15 & Dec 16), enemy melee damage was reduced by 25% (Dec 10) and another 10% (Dec 16), and Anara Chillwind's Singularity damage dropped 35% and became resistible (Dec 11).",
      "Encounter tip (Dec 17 hotfix): Healing Ala'ro via Elder Minderel now triggers the Restoration of Ala'ro encounter directly — make sure your healers are positioned before touching Ala'ro.",
      "Loot note (Dec 14 hotfix): Blizzard modestly buffed most raid gear rewards across Hyjal Summit, Barrow Deeps, and Onyxia's Lair.",
    ],
    relatedSets: [],
    hotfixKeywords: ["Hyjal Summit", "Ala’ro", "Ala'ro", "The Wild King", "Anara Chillwind"],
    faq: [
      {
        q: "Does Hyjal Summit require attunement in WoW Forever?",
        a: "No. Hyjal Summit is a 20-player Level 60 raid with no entry attunement and a weekly reset. Ride south from Everlook through Darkwhisper Gorge to Mount Hyjal (84.9, 33.2).",
      },
      {
        q: "How many bosses are in Hyjal Summit?",
        a: "Live client build 1.60.2.71567 indexes 14 encounter entries in Hyjal Summit, ending with Council of Thorns, Nythus the Dreambound, and The Wild King.",
      },
    ],
  },
  {
    slug: "the-barrow-deeps",
    mapId: "3052",
    name: "The Barrow Deeps",
    shortName: "The Barrow Deeps",
    kind: "Raid",
    players: "10-player",
    levelRange: "Lv 60 Raid",
    zone: "Beneath Mount Hyjal / Winterspring",
    continent: "Kalimdor",
    entrance: "Three entrances: Winterspring Ruins of Kel'Theril (/way 50.5, 53.9), Mount Hyjal Tainted Foothills (/way 69.0, 62.3), and the portal inside Blackmaw Hold.",
    access: "No entry attunement for the first 5 bosses. Opening the inner prison door requires the Brooch of the Wardens (assembled from fragments dropped by the first 5 bosses + The Watchers reputation).",
    artKey: "felwood",
    summary:
      "WoW Forever's approachable 10-player Level 60 raid beneath Mount Hyjal — 9 bosses split into 5 open outer encounters and an inner prison wing unlocked by the Brooch of the Wardens.",
    allianceQuests: [
      "Build reputation with The Watchers and collect fragments from the first 5 bosses (Chillhowl through Elder Tangleclaw) to unlock the Brooch of the Wardens for the inner prison wing.",
      "Completing Del'lynar Songwood and Sonya Darkhallow awards credit toward the Conquerer of the Deeps Legacy challenge (retroactive credit fixed Dec 17).",
    ],
    hordeQuests: [
      "Both factions share the exact same 3 entrances and The Watchers / Brooch of the Wardens inner-wing unlock.",
      "Because Barrow Deeps is a 10-player raid, it is the easiest first raid for fresh level 60s coming out of UBRS, Stratholme, Scholomance, and Shaper's Terrace.",
    ],
    prepTips: [
      "Fast corpse-run tip (Dec 17 hotfix): If you wipe inside Barrow Deeps and spawn near the Winterspring entrance, talk to the ghostly Fallen Warden in ghost form to teleport your spirit straight to the Mount Hyjal entrance.",
      "Significant Dec 10–16 nerfs lowered enemy melee damage (-25% then -10%), cut non-encounter trash HP by 15% twice, reduced Unstable Amethyst periodic damage by 25%, and fixed Sonya Darkhallow combat-stuck bugs (Dec 18).",
      "Coordinate a 10-slot Expert Campfire outside before pulling Chillhowl — every one of your 10 raiders can contribute one unique camp object to stack all major stats plus Fishbowl (+8% all stats) and Repair Bot.",
      "Check our Fresh Level 60 & Raid Prep Guide for recommended pre-raid dungeons and Dec 17 cheaper flask/Black Lotus farming.",
    ],
    relatedSets: [],
    hotfixKeywords: ["Barrow Deeps", "Sonya Darkhallow", "Well of Sorrow", "Conquerer of the Deeps", "Deepscar"],
    faq: [
      {
        q: "How do you unlock the inner bosses in The Barrow Deeps?",
        a: "There is no attunement to enter The Barrow Deeps — the first 5 bosses are open immediately. To open the inner prison door to the remaining 4 bosses, collect fragments from the first 5 bosses and build reputation with The Watchers for the Brooch of the Wardens.",
      },
      {
        q: "Where are the entrances to The Barrow Deeps?",
        a: "There are three entrances: Winterspring at the Ruins of Kel'Theril (50.5, 53.9), Mount Hyjal at Tainted Foothills (69.0, 62.3), and a portal inside Blackmaw Hold. Dead players near Winterspring can talk to the ghostly Fallen Warden to teleport their spirit to Mount Hyjal.",
      },
    ],
  },
  {
    slug: "the-shapers-terrace",
    mapId: "3001",
    name: "The Shaper's Terrace",
    shortName: "Shaper's Terrace",
    kind: "Dungeon",
    players: "5-player",
    levelRange: "Lv 58–60",
    zone: "Un'Goro Crater",
    continent: "Kalimdor",
    entrance: "Un'Goro Crater — tucked into the hills/pterodactyl ridge directly east of Marshal's Refuge (approx. /way 56, 12).",
    access: "No key or attunement required. 5-player Level 60 pre-raid dungeon.",
    artKey: "paths",
    summary:
      "WoW Forever's flagship 11-boss Level 60 pre-raid dungeon in Un'Goro Crater — named by Blizzard alongside UBRS, Stratholme, and Scholomance as a core stepping stone into raids, with 4 bosses dropping Tarnished Undermine Reals.",
    allianceQuests: [
      "Pick up Un'Goro Crater Marshal's Refuge quests and local endgame dungeon quests before entering — the portal sits just east of Marshal's Refuge.",
      "Farm Shaper's Terrace alongside UBRS, Stratholme, and Scholomance to build your Level 60 Pre-BiS gear before entering The Barrow Deeps (10p) and Hyjal Summit (20p).",
    ],
    hordeQuests: [
      "Marshal's Refuge is a neutral hub, so Horde groups share the same easy access east of the flight path (/way 56, 12).",
      "Coordinate a 5-slot Journeyman or 10-slot Expert campfire outside Marshal's Refuge before entering for Fishbowl (+8% stats) and Stamina/Crit coverage.",
    ],
    prepTips: [
      "Tarnished Undermine Real farm (Dec 15 hotfix): Snowtalon, Cinder, Bolt, and Vitrix inside The Shaper's Terrace all drop Tarnished Undermine Reals — do not skip optional wings if your group is farming Reals.",
      "Vitrix tuning (Nov 19 hotfix): Vitrix's Poison Shock damage was reduced, though bringing Poison cleansing (Shaman, Druid, or Paladin) still makes the fight much safer.",
      "With 11 boss encounters (Titanosaur through Nanaya), repair first, clear bag space, and bring plenty of water and Heavy Runecloth Bandages (boosted +25% since Dec 1).",
      "Check our Level 60 Pre-BiS Roadmap and Fresh 60 Raid Prep Guide to see how Shaper's Terrace fits into your raid readiness.",
    ],
    relatedSets: [],
    hotfixKeywords: ["Shaper’s Terrace", "Shaper's Terrace", "Vitrix", "Snowtalon", "Tarnished Undermine"],
    faq: [
      {
        q: "Where is The Shaper's Terrace entrance in WoW Forever?",
        a: "The Shaper's Terrace is located in Un'Goro Crater, tucked into the northern hills directly east of Marshal's Refuge (approximately /way 56, 12).",
      },
      {
        q: "Which bosses drop Tarnished Undermine Reals in The Shaper's Terrace?",
        a: "Per the December 15, 2026 official hotfix, Snowtalon, Cinder, Bolt, and Vitrix inside The Shaper's Terrace drop Tarnished Undermine Reals when defeated.",
      },
    ],
  },
  {
    slug: "karazhan-crypts",
    mapId: "2875",
    name: "Karazhan Crypts",
    shortName: "Karazhan Crypts",
    kind: "Dungeon",
    players: "5-player",
    levelRange: "Lv 60 Endgame",
    zone: "Deadwind Pass",
    continent: "Eastern Kingdoms",
    entrance: "Deadwind Pass — historically behind Karazhan tower in Morgan's Plot. Indexed in live client build 1.60.2.71567 with 11 boss encounters.",
    access: "Indexed in the live Forever client; check Official Hotfixes for active realm unlock/attunement status before forming a group.",
    artKey: "darkshore",
    summary:
      "An eerie 11-boss endgame dungeon indexed in live client build 1.60.2.71567 beneath Deadwind Pass, featuring Harbinger of Sin, Dark Rider, Kharon, Unk'omon, and the Maryla trio.",
    allianceQuests: [
      "Deadwind Pass borders Duskwood — Alliance players ride east from Darkshire into Deadwind Pass toward Karazhan.",
      "Verify active quest unlock requirements in Official Hotfixes or with guildmates on your realm before heading down.",
    ],
    hordeQuests: [
      "Horde players travel west from Stonard (Swamp of Sorrows) straight into Deadwind Pass.",
      "Stock shadow/undead consumables, bandages, and a campfire kit outside the Deadwind Pass approach.",
    ],
    prepTips: [
      "Client encounter roster confirms 11 bosses from Harbinger of Sin and Three Little Wolves through Dark Rider, Kharon, and Kaigy / Sairuh / Barian Maryla.",
      "Bring undead/curse/disease dispels (Priest, Paladin, Mage, Shaman) and light sources or clear tank marking macros (see our Macros Guide).",
      "Stack Stamina and a 5-slot or 10-slot campfire outside before pulling — Dec 1's 15 HP per Stamina above 20 gives tanks a much safer buffer in tight crypt corridors.",
    ],
    relatedSets: [],
    hotfixKeywords: ["Karazhan Crypts", "Karazhan", "Dark Rider", "Kharon"],
    faq: [
      {
        q: "How many bosses are in Karazhan Crypts in WoW Forever?",
        a: "Live client build 1.60.2.71567 indexes 11 boss encounters in Karazhan Crypts, including Harbinger of Sin, Creeping Malison, Three Little Wolves, Dark Rider, Kharon, Unk'omon, Hans and Greta, The Ugly Goblin, and the three Maryla bosses.",
      },
      {
        q: "Where is Karazhan Crypts located?",
        a: "Karazhan Crypts sits in Deadwind Pass behind Karazhan tower (between Duskwood and Swamp of Sorrows). Check our Official Hotfixes page for the latest unlock status on your realm.",
      },
    ],
  },
  {
    slug: "blackmaw-hold",
    mapId: "2974",
    name: "Blackmaw Hold",
    shortName: "Blackmaw Hold",
    kind: "Dungeon",
    players: "5-player",
    levelRange: "Lv 55–60",
    zone: "Azshara",
    continent: "Kalimdor",
    entrance: "Located in Azshara — late-50s furbolg/demon stronghold that also contains the third entrance portal into The Barrow Deeps.",
    access: "No key or attunement required. 5-player late-leveling & pre-raid dungeon.",
    artKey: "felwood",
    summary:
      "A 7-boss Level 55–60 dungeon in Azshara leading from Withermaw and Elder Shaman Bloodmane to Blackmaw Behemoth and Unbound Spirit — and doubling as the hidden third portal into The Barrow Deeps.",
    allianceQuests: [
      "Pick up The Reliquary of Tyr and Azshara/Hyjal-adjacent dungeon quests before zoning in — the Dec 18 hotfix made The Reliquary of Tyr quest item lootable by multiple players in the same party.",
      "Alliance players can reach Azshara quickly from Ashenvale (Astranaar / Forest Song road).",
    ],
    hordeQuests: [
      "Horde players have immediate access straight north from Orgrimmar / Valormok in Azshara.",
      "Take advantage of the Dec 18 multi-loot fix on The Reliquary of Tyr so all 5 party members finish the quest in a single clear.",
    ],
    prepTips: [
      "Major December nerfs made Blackmaw Hold far smoother: Blackmaw Totemics' Fire Nova damage was slashed by 45% (Dec 16), Elder Shaman Bloodmane's Purge can no longer dispel player buffs (Dec 4), and exterior mobs leash properly (Dec 1).",
      "Because Elder Bloodmane no longer purges buffs, your 5-slot or 10-slot campfire buffs (Fishbowl +8% stats, Stamina, Crit) stay safely on your whole party throughout the run.",
      "Watch for the portal inside Blackmaw Hold — it serves as one of the three official entrances to the 10-player Level 60 raid The Barrow Deeps.",
    ],
    relatedSets: [],
    hotfixKeywords: ["Blackmaw Hold", "Blackmaw", "Elder Bloodmane", "Reliquary of Tyr"],
    faq: [
      {
        q: "Where is Blackmaw Hold located and what level is it?",
        a: "Blackmaw Hold is a Level 55–60 5-player dungeon located in Azshara, with 7 boss encounters from Withermaw through Unbound Spirit.",
      },
      {
        q: "Can the whole party loot The Reliquary of Tyr in Blackmaw Hold?",
        a: "Yes. The December 18, 2026 official hotfix changed the quest item for The Reliquary of Tyr so multiple players in the same party can loot it in one run.",
      },
    ],
  },
  {
    slug: "the-drowned-city",
    mapId: "2970",
    name: "The Drowned City",
    shortName: "The Drowned City",
    kind: "Dungeon",
    players: "5-player",
    levelRange: "Lv 35–40",
    zone: "Stranglethorn Vale coast",
    continent: "Eastern Kingdoms",
    entrance: "Coastal/underwater ruin entrance off Stranglethorn Vale — bridges the mid-30s gap between City of Dalaran / Scarlet Monastery and Zul'Farrak.",
    access: "No key or attunement required. Bring water-breathing or mobility utility for the coastal approach.",
    artKey: "expanses",
    summary:
      "A 6-boss Level 35–40 coastal dungeon off Stranglethorn Vale featuring Zul'Alai, Captain Dreadrise, Primeval Elemental, and Min'loth the Serpent.",
    allianceQuests: [
      "Combine The Drowned City with your Stranglethorn Vale (Booty Bay / Rebel Camp) quest sweep between levels 35 and 40.",
      "Because WoW Forever shifted XP heavily into dungeon quests, running Drowned City once with full quests is a huge boost toward your Level 40 mount (only 20g in Forever).",
    ],
    hordeQuests: [
      "Use the Grom'gol Base Camp Zeppelin from Orgrimmar or Undercity to reach Stranglethorn Vale fast and pick up local quests before entering.",
      "Drop a Journeyman Campfire (5 slots) on shore before swimming in.",
    ],
    prepTips: [
      "Stun Captain Dreadrise: Blizzard patched Captain Dreadrise on Nov 16 so he is no longer immune to stun effects — Rogues, Paladins, and Warriors can lock down his dangerous casts.",
      "Slower trash respawns (Nov 13 hotfix): Non-boss enemies inside The Drowned City now respawn after 2 hours instead of 1 hour, removing time-crunch pressure on slower leveling groups.",
      "Bring Warlock Unending Breath, Elixir of Water Breathing, or Shaman Water Walking for convenient travel around the flooded ruins.",
    ],
    relatedSets: [],
    hotfixKeywords: ["The Drowned City", "Drowned City", "Captain Dreadrise"],
    faq: [
      {
        q: "What level range is The Drowned City in WoW Forever?",
        a: "The Drowned City is a Level 35–40 5-player dungeon off the Stranglethorn Vale coast with 6 boss encounters ending at Min'loth the Serpent.",
      },
      {
        q: "Can Captain Dreadrise be stunned in The Drowned City?",
        a: "Yes. The November 16, 2026 hotfix removed Captain Dreadrise's stun immunity, and an earlier Nov 13 hotfix extended non-boss trash respawn timers to 2 hours.",
      },
    ],
  },
  {
    slug: "alcaz-prison",
    mapId: "2994",
    name: "Alcaz Prison",
    shortName: "Alcaz Prison",
    kind: "Dungeon",
    players: "5-player",
    levelRange: "Lv 48–53",
    zone: "Alcaz Island (Dustwallow Marsh)",
    continent: "Kalimdor",
    entrance: "Alcaz Island off the northeastern coast of Dustwallow Marsh — swim or water-walk across from Theramore / northern Dustwallow shore.",
    access: "No key or attunement required. 5-player late-40s / early-50s dungeon.",
    artKey: "stories",
    summary:
      "A tight 5-boss Level 48–53 island prison dungeon off Dustwallow Marsh, progressing past Overseer Wrex, Tidemistress Ca'zass, Katerina the Cleaner, and The Questioner to Blazeroar.",
    allianceQuests: [
      "Theramore Isle sits just southwest of Alcaz Island, making Alliance access fast via the Menethil Harbor boat or Mage Teleport: Theramore.",
      "Do not miss The Man in the Iron Chains: free Mason Connery from his cell near the final boss (Blazeroar), then turn the quest in directly to Mason Connery at the dungeon entrance (fixed Dec 9).",
    ],
    hordeQuests: [
      "Horde players fly to Brackenwall Village in Dustwallow Marsh and ride northeast to the coast opposite Alcaz Island.",
      "Remember to free Mason Connery near the final boss before leaving the instance so you can hand in The Man in the Iron Chains at the entrance.",
    ],
    prepTips: [
      "Quest turn-in tip (Dec 9 hotfix): After freeing Mason Connery from his cell near Blazeroar, you can safely hand in The Man in the Iron Chains to him back at the Alcaz Prison entrance.",
      "Compact 5-boss layout: Alcaz Prison is fast to clear compared to Sunken Temple or Maraudon, making it an efficient Level 48–53 quest XP stop.",
      "Bring Shadow/Fire resistance or healing potions for Blazeroar and drop a 5-slot Journeyman campfire on the island before pulling.",
    ],
    relatedSets: [],
    hotfixKeywords: ["Alcaz Prison", "Mason Connery", "Iron Chains", "Alcaz"],
    faq: [
      {
        q: "Where do you turn in The Man in the Iron Chains in Alcaz Prison?",
        a: "Per the December 9, 2026 official hotfix, after freeing Mason Connery from his cell near the final boss (Blazeroar), you can hand in The Man in the Iron Chains directly to Mason Connery at the Alcaz Prison entrance.",
      },
      {
        q: "How many bosses are in Alcaz Prison and what level is it?",
        a: "Alcaz Prison is a Level 48–53 5-player dungeon on Alcaz Island (off northeast Dustwallow Marsh) featuring 5 bosses: Overseer Wrex, Tidemistress Ca'zass, Katerina the Cleaner, The Questioner, and Blazeroar.",
      },
    ],
  },
  {
    slug: "scarlet-enclave",
    mapId: "2856",
    name: "Scarlet Enclave",
    shortName: "Scarlet Enclave",
    kind: "Raid",
    players: "Lv 60 Raid",
    levelRange: "Lv 60 Raid",
    zone: "Eastern Plaguelands",
    continent: "Eastern Kingdoms",
    entrance: "Eastern Plaguelands — eastern Scarlet Crusade stronghold. Indexed in live client build 1.60.2.71567 as an 8-boss raid instance.",
    access: "Indexed in the live Forever client; check Official Hotfixes for active raid release phase and attunement requirements.",
    artKey: "power",
    summary:
      "An 8-boss Scarlet Crusade endgame raid indexed in live client build 1.60.2.71567, featuring Balnazzar, Beatrix, Solistrasza, Reborn Council, Lillian Voss, and Caldoran.",
    allianceQuests: [
      "Prepare your Eastern Plaguelands flight path (Light's Hope Chapel) and Argent Dawn reputation while gearing through Stratholme, Scholomance, The Barrow Deeps, and Hyjal Summit.",
      "Track live raid unlock announcements on our Official Hotfixes page.",
    ],
    hordeQuests: [
      "Shared neutral approach via Light's Hope Chapel in Eastern Plaguelands.",
      "Stock Fire/Shadow resistance consumables and raid herbs (remember Dec 17 added a 1–3% bonus Black Lotus chance on high-level herbs).",
    ],
    prepTips: [
      "Live client build 1.60.2.71567 lists all 8 raid encounters in order: Balnazzar, Beatrix, Beastmaster, Solistrasza, Mason, Reborn Council, Lillian Voss, and Caldoran.",
      "Because World Buffs drop on entering raid instances (Nov 23 rule), plan a 10-slot Expert Campfire outside the portal with Fishbowl (+8% stats), Camping Chair (+2% crit), and Cookie's Feast.",
      "Gear up first through The Barrow Deeps (10-player) and Hyjal Summit (20-player) — both are live with no entry attunement.",
    ],
    relatedSets: [],
    hotfixKeywords: ["Scarlet Enclave", "Balnazzar", "Lillian Voss", "Caldoran"],
    faq: [
      {
        q: "How many bosses are in Scarlet Enclave in the WoW Forever client?",
        a: "Live client build 1.60.2.71567 indexes 8 raid bosses in Scarlet Enclave: Balnazzar, Beatrix, Beastmaster, Solistrasza, Mason, Reborn Council, Lillian Voss, and Caldoran.",
      },
      {
        q: "Is Scarlet Enclave live alongside Hyjal Summit and Barrow Deeps?",
        a: "Scarlet Enclave's map and 8 encounters are shipped in live client build 1.60.2.71567. Currently active raid tuning in December covers Hyjal Summit, The Barrow Deeps, and Onyxia's Lair — check our Official Hotfixes page for the latest release phase updates.",
      },
    ],
  },
];

export const FOREVER_DUNGEON_BY_MAP_ID = new Map(
  FOREVER_DUNGEONS.map((d) => [d.mapId, d]),
);
