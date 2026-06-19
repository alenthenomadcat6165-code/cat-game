const moneyText = document.getElementById("moneyText");
const perClickText = document.getElementById("perClickText");
const perSecondText = document.getElementById("perSecondText");
const multiplierText = document.getElementById("multiplierText");
const rebirthText = document.getElementById("rebirthText");
const critChanceText = document.getElementById("critChanceText");
const luckText = document.getElementById("luckText");
const eventNameText = document.getElementById("eventNameText");
const eventBonusText = document.getElementById("eventBonusText");
const eventCountdownText = document.getElementById("eventCountdownText");
const rankText = document.getElementById("rankText");
const goalText = document.getElementById("goalText");
const goalProgress = document.getElementById("goalProgress");
const messageText = document.getElementById("messageText");
const upgradeList = document.getElementById("upgradeList");
const skinList = document.getElementById("skinList");
const gamepassList = document.getElementById("gamepassList");
const achievementList = document.getElementById("achievementList");
const skinCountText = document.getElementById("skinCountText");
const achievementCountText = document.getElementById("achievementCountText");
const skinNameText = document.getElementById("skinNameText");
const fishCoinsText = document.getElementById("fishCoinsText");
const catButton = document.getElementById("catButton");
const catImage = document.getElementById("catImage");
const fishCoinButton = document.getElementById("fishCoinButton");
const rebirthButton = document.getElementById("rebirthButton");
const saveProgressButton = document.getElementById("saveProgressButton");
const deleteProgressButton = document.getElementById("deleteProgressButton");
const fishCoinsMenuButton = document.getElementById("fishCoinsMenuButton");
const skinsMenuButton = document.getElementById("skinsMenuButton");
const upgradesMenuButton = document.getElementById("upgradesMenuButton");
const gamepassesMenuButton = document.getElementById("gamepassesMenuButton");
const achievementsMenuButton = document.getElementById("achievementsMenuButton");
const testMenuButton = document.getElementById("testMenuButton");
const testCloseButton = document.getElementById("testCloseButton");
const fishCoinsPanel = document.getElementById("fishCoinsPanel");
const skinsPanel = document.getElementById("skinsPanel");
const upgradesPanel = document.getElementById("upgradesPanel");
const gamepassesPanel = document.getElementById("gamepassesPanel");
const achievementsPanel = document.getElementById("achievementsPanel");
const testPanel = document.getElementById("testPanel");
const testStatusText = document.getElementById("testStatusText");
const testLogin = document.getElementById("testLogin");
const testCodeInput = document.getElementById("testCodeInput");
const testUnlockButton = document.getElementById("testUnlockButton");
const testCommands = document.getElementById("testCommands");
const adminEventSelect = document.getElementById("adminEventSelect");
const adminEventButton = document.getElementById("adminEventButton");
const adminMoneyInput = document.getElementById("adminMoneyInput");
const adminMoneyButton = document.getElementById("adminMoneyButton");
const adminFishInput = document.getElementById("adminFishInput");
const adminFishButton = document.getElementById("adminFishButton");
const adminUpgradeSelect = document.getElementById("adminUpgradeSelect");
const adminUpgradeButton = document.getElementById("adminUpgradeButton");
const adminGamepassSelect = document.getElementById("adminGamepassSelect");
const adminGamepassButton = document.getElementById("adminGamepassButton");
const adminAchievementSelect = document.getElementById("adminAchievementSelect");
const adminAchievementButton = document.getElementById("adminAchievementButton");

const saveKey = "catCashClickerSaveV8";
const assetVersion = "old-centered-fish-coin-1";
const starterCatSrc = "assets/starter-cat.webp";
const panels = {
  fishCoins: null,
  skins: null,
  upgrades: null,
  gamepasses: null,
  achievements: null,
  test: null,
};
let openPanelOrder = [];
let adminUnlocked = false;
let forcedEventIndex = null;

const eventActiveMs = 2 * 60 * 1000;
const eventBreakMs = 10 * 60 * 1000;
const eventCycleMs = eventActiveMs + eventBreakMs;
const events = [
  {
    name: "Cash Rain",
    theme: "cash-rain",
    bonus: "x3 money and raining cash drops",
    clickMultiplier: 3,
    passiveMultiplier: 3,
    rain: true,
  },
  {
    name: "Candy Crazy",
    theme: "candy-crazy",
    bonus: "x2 fish coins and x5 lucky skin discoveries",
    fishMultiplier: 2,
    luckMultiplier: 5,
  },
  {
    name: "Infinity Dimension",
    theme: "infinity-dimension",
    bonus: "x10 money and x10 luck",
    clickMultiplier: 10,
    passiveMultiplier: 10,
    luckMultiplier: 10,
  },
  {
    name: "Golden Fish Rush",
    theme: "golden-fish-rush",
    bonus: "x5 fish coins and x2 money",
    clickMultiplier: 2,
    passiveMultiplier: 2,
    fishMultiplier: 5,
  },
  {
    name: "Critical Storm",
    theme: "critical-storm",
    bonus: "+20% crit chance and x2 crit power",
    critChanceBonus: 0.2,
    critPowerMultiplier: 2,
  },
  {
    name: "Factory Frenzy",
    theme: "factory-frenzy",
    bonus: "x8 auto and factory money",
    passiveMultiplier: 8,
  },
  {
    name: "Snow Storm",
    theme: "snow-storm",
    bonus: "x3 crit power and snowy buttons",
    critPowerMultiplier: 3,
  },
  {
    name: "Forest Fire",
    theme: "forest-fire",
    bonus: "x2 clicks, or x8 firecharged Maxwell clicks",
  },
];
const eventThemeClasses = events.map((event) => `event-${event.theme}`);

const ranks = [
  { name: "Alley Cat", goal: 500 },
  { name: "Snack Hunter", goal: 2500 },
  { name: "Shop Cat", goal: 10000 },
  { name: "Factory Boss", goal: 50000 },
  { name: "Cash Cat", goal: 250000 },
  { name: "Legend Cat", goal: 1000000 },
  { name: "Millionaire Mouser", goal: 10000000 },
  { name: "Gold Whisker", goal: 100000000 },
  { name: "Billionaire Cat", goal: 1000000000 },
  { name: "Cosmic Kitty", goal: 10000000000 },
  { name: "Galaxy Boss", goal: 100000000000 },
  { name: "Universe Cat", goal: 1000000000000 },
  { name: "Trillion Tail", goal: 10000000000000 },
  { name: "Mega Meow Mogul", goal: 100000000000000 },
  { name: "Quadrillion Kitty", goal: 1000000000000000 },
  { name: "Reality Scratcher", goal: 10000000000000000 },
  { name: "Quintillion Cat", goal: 1000000000000000000 },
  { name: "Solar Pawlord", goal: 10000000000000000000 },
  { name: "Cosmic Tuna King", goal: 100000000000000000000 },
  { name: "Sextillion Whisker", goal: 1e21 },
  { name: "Nebula Cat Emperor", goal: 1e22 },
  { name: "Septillion Scratch Boss", goal: 1e24 },
  { name: "Octillion Fish Baron", goal: 1e27 },
  { name: "Nonillion Cat Legend", goal: 1e30 },
  { name: "Decillion Meow Master", goal: 1e33 },
  { name: "Infinite Cat Overlord", goal: 1e36 },
  { name: "Undecillion Paw King", goal: 1e39 },
  { name: "Duodecillion Fur Lord", goal: 1e42 },
  { name: "Tredecillion Fish Emperor", goal: 1e45 },
  { name: "Quattuordecillion Cat Sage", goal: 1e48 },
  { name: "Quindecillion Scratch Titan", goal: 1e51 },
  { name: "Sexdecillion Tuna Monarch", goal: 1e54 },
  { name: "Septendecillion Meow Star", goal: 1e57 },
  { name: "Octodecillion Cat Nova", goal: 1e60 },
  { name: "Novemdecillion Whisker God", goal: 1e63 },
  { name: "Vigintillion Cat Infinity", goal: 1e66 },
  { name: "Supernova Paw", goal: 1e69 },
  { name: "Hypernova Whisker", goal: 1e72 },
  { name: "Reality Ending Cat", goal: 1e75 },
  { name: "Final Fish God", goal: 1e78 },
  { name: "The Biggest Cat", goal: 1e81 },
  { name: "Mega Infinity Cat", goal: 1e84 },
  { name: "Ultra Fish Emperor", goal: 1e87 },
  { name: "Ascended Paw Master", goal: 1e90 },
  { name: "Omni Meow King", goal: 1e93 },
  { name: "Beyond Numbers Cat", goal: 1e96 },
  { name: "Eternal Tuna God", goal: 1e99 },
  { name: "The Final Whisker", goal: 1e102 },
  { name: "Impossible Cat", goal: 1e105 },
  { name: "Everything Cat", goal: 1e108 },
  { name: "True Cat Infinity", goal: 1e111 },
];

const upgrades = [
  {
    id: "paw",
    name: "Soft Paw Clicker",
    type: "click",
    baseCost: 15,
    power: 1,
    description: "Adds $1 to every cat click before your multiplier.",
  },
  {
    id: "silver",
    name: "Silver Clicker",
    type: "click",
    baseCost: 90,
    power: 5,
    description: "A shinier clicker that adds $5 per click.",
  },
  {
    id: "gold",
    name: "Gold Clicker",
    type: "click",
    baseCost: 420,
    power: 20,
    description: "A fancy clicker that adds $20 per click.",
  },
  {
    id: "diamond",
    name: "Diamond Clicker",
    type: "click",
    baseCost: 2200,
    power: 95,
    description: "A serious clicker for big jumps in cash.",
  },
  {
    id: "ruby",
    name: "Ruby Clicker",
    type: "click",
    baseCost: 5500,
    power: 220,
    description: "A ruby clicker that adds $220 per click.",
  },
  {
    id: "god",
    name: "God Clicker",
    type: "click",
    baseCost: 12000,
    power: 520,
    description: "A mighty clicker that adds $520 per click.",
  },
  {
    id: "emerald",
    name: "Emerald Clicker",
    type: "click",
    baseCost: 35000,
    power: 1200,
    description: "A bright clicker that adds $1.2K per click.",
    icon: "assets/upgrades/emerald.svg",
  },
  {
    id: "moon",
    name: "Moon Clicker",
    type: "click",
    baseCost: 180000,
    power: 6200,
    description: "A moon-powered clicker that adds $6.2K per click.",
    icon: "assets/upgrades/moon.svg",
  },
  {
    id: "star",
    name: "Star Clicker",
    type: "click",
    baseCost: 900000,
    power: 32000,
    description: "A star clicker that adds $32K per click.",
    icon: "assets/upgrades/star.svg",
  },
  {
    id: "void",
    name: "Void Clicker",
    type: "click",
    baseCost: 6500000,
    power: 250000,
    description: "A deep-space clicker that adds $250K per click.",
    icon: "assets/upgrades/void.svg",
  },
  {
    id: "comet",
    name: "Comet Clicker",
    type: "click",
    baseCost: 50000000,
    power: 2200000,
    description: "A blazing clicker that adds $2.2M per click.",
    icon: "assets/upgrades/star.svg",
  },
  {
    id: "solar",
    name: "Solar Clicker",
    type: "click",
    baseCost: 400000000,
    power: 18000000,
    description: "A sun-powered clicker that adds $18M per click.",
    icon: "assets/upgrades/luck-10.svg",
  },
  {
    id: "galactic",
    name: "Galactic Clicker",
    type: "click",
    baseCost: 3500000000,
    power: 170000000,
    description: "A galactic clicker that adds $170M per click.",
    icon: "assets/upgrades/meownebula.svg",
  },
  {
    id: "quantum",
    name: "Quantum Clicker",
    type: "click",
    baseCost: 30000000000,
    power: 1600000000,
    description: "A quantum clicker that adds $1.6B per click.",
    icon: "assets/upgrades/timemachine.svg",
  },
  {
    id: "infiniteclick",
    name: "Infinite Clicker",
    type: "click",
    baseCost: 300000000000,
    power: 18000000000,
    description: "An infinite clicker that adds $18B per click.",
    icon: "assets/upgrades/infiniteempire.svg",
  },
  {
    id: "omega",
    name: "Omega Clicker",
    type: "click",
    baseCost: 4e12,
    power: 2.6e11,
    description: "An omega clicker that adds $260B per click.",
    icon: "assets/upgrades/multiverse.svg",
  },
  {
    id: "reality",
    name: "Reality Clicker",
    type: "click",
    baseCost: 6e13,
    power: 4e12,
    description: "A reality clicker that adds $4T per click.",
    icon: "assets/upgrades/timemachine.svg",
  },
  {
    id: "nebula",
    name: "Nebula Clicker",
    type: "click",
    baseCost: 9e14,
    power: 7e13,
    description: "A nebula clicker that adds $70T per click.",
    icon: "assets/upgrades/meownebula.svg",
  },
  {
    id: "dimension",
    name: "Dimension Clicker",
    type: "click",
    baseCost: 1.4e16,
    power: 1.2e15,
    description: "A dimension clicker that adds $1.2Qa per click.",
    icon: "assets/upgrades/tunadimension.svg",
  },
  {
    id: "eternal",
    name: "Eternal Clicker",
    type: "click",
    baseCost: 2.5e17,
    power: 2.4e16,
    description: "An eternal clicker that adds $24Qa per click.",
    icon: "assets/upgrades/infiniteempire.svg",
  },
  {
    id: "mythic",
    name: "Mythic Clicker",
    type: "click",
    baseCost: 5e18,
    power: 5.5e17,
    description: "A mythic clicker that adds $550Qa per click.",
    icon: "assets/upgrades/luck-100.svg",
  },
  {
    id: "celestial",
    name: "Celestial Clicker",
    type: "click",
    baseCost: 1.2e20,
    power: 1.5e19,
    description: "A celestial clicker that adds $15Qi per click.",
    icon: "assets/upgrades/star.svg",
  },
  {
    id: "absolute",
    name: "Absolute Clicker",
    type: "click",
    baseCost: 3e21,
    power: 4.2e20,
    description: "An absolute clicker that adds $420Qi per click.",
    icon: "assets/upgrades/void.svg",
  },
  {
    id: "supernova",
    name: "Supernova Clicker",
    type: "click",
    baseCost: 8e23,
    power: 1.4e23,
    description: "A supernova clicker that adds $140Sx per click.",
    icon: "assets/upgrades/star.svg",
  },
  {
    id: "hypernova",
    name: "Hypernova Clicker",
    type: "click",
    baseCost: 2.5e26,
    power: 5e25,
    description: "A hypernova clicker that adds $50Sp per click.",
    icon: "assets/upgrades/meownebula.svg",
  },
  {
    id: "omniverse",
    name: "Omniverse Clicker",
    type: "click",
    baseCost: 9e28,
    power: 2e28,
    description: "An omniverse clicker that adds $20Oc per click.",
    icon: "assets/upgrades/multiverse.svg",
  },
  {
    id: "paradox",
    name: "Paradox Clicker",
    type: "click",
    baseCost: 4e31,
    power: 1e31,
    description: "A paradox clicker that adds $10No per click.",
    icon: "assets/upgrades/timemachine.svg",
  },
  {
    id: "everythingclick",
    name: "Everything Clicker",
    type: "click",
    baseCost: 2e34,
    power: 6e33,
    description: "An everything clicker that adds $6Dc per click.",
    icon: "assets/upgrades/infiniteempire.svg",
  },
  {
    id: "luck2",
    name: "2x Luck",
    type: "luck",
    baseCost: 250000,
    power: 2,
    maxOwned: 1,
    description: "Doubles money discovered by lucky skin abilities.",
    icon: "assets/upgrades/luck-2.svg",
  },
  {
    id: "luck3",
    name: "3x Luck",
    type: "luck",
    baseCost: 1500000,
    power: 3,
    maxOwned: 1,
    description: "Triples money discovered by lucky skin abilities.",
    icon: "assets/upgrades/luck-3.svg",
  },
  {
    id: "luck4",
    name: "4x Luck",
    type: "luck",
    baseCost: 9000000,
    power: 4,
    maxOwned: 1,
    description: "Quadruples money discovered by lucky skin abilities.",
    icon: "assets/upgrades/luck-4.svg",
  },
  {
    id: "luck10",
    name: "10x Luck",
    type: "luck",
    baseCost: 60000000,
    power: 10,
    maxOwned: 1,
    description: "Makes lucky skin discoveries pay 10x money.",
    icon: "assets/upgrades/luck-10.svg",
  },
  {
    id: "luck20",
    name: "20x Luck",
    type: "luck",
    baseCost: 450000000,
    power: 20,
    maxOwned: 1,
    description: "Makes lucky skin discoveries pay 20x money.",
    icon: "assets/upgrades/luck-20.svg",
  },
  {
    id: "luck50",
    name: "50x Luck",
    type: "luck",
    baseCost: 3500000000,
    power: 50,
    maxOwned: 1,
    description: "Makes lucky skin discoveries pay 50x money.",
    icon: "assets/upgrades/luck-50.svg",
  },
  {
    id: "luck100",
    name: "100x Luck",
    type: "luck",
    baseCost: 25000000000,
    power: 100,
    maxOwned: 1,
    description: "Makes lucky skin discoveries pay 100x money.",
    icon: "assets/upgrades/luck-100.svg",
  },
  {
    id: "luck500",
    name: "500x Luck",
    type: "luck",
    baseCost: 2e14,
    power: 500,
    maxOwned: 1,
    description: "Makes lucky skin discoveries pay 500x money.",
    icon: "assets/upgrades/luck-50.svg",
  },
  {
    id: "luck1000",
    name: "1000x Luck",
    type: "luck",
    baseCost: 8e17,
    power: 1000,
    maxOwned: 1,
    description: "Makes lucky skin discoveries pay 1000x money.",
    icon: "assets/upgrades/luck-100.svg",
  },
  {
    id: "luck10000",
    name: "10000x Luck",
    type: "luck",
    baseCost: 3e22,
    power: 10000,
    maxOwned: 1,
    description: "Makes lucky skin discoveries pay 10000x money.",
    icon: "assets/upgrades/luck-100.svg",
  },
  {
    id: "critwhiskers",
    name: "Lucky Whiskers",
    type: "critChance",
    baseCost: 750000,
    power: 0.05,
    maxOwned: 1,
    description: "Adds +5% critical click chance.",
    icon: "assets/upgrades/luck-2.svg",
  },
  {
    id: "critbell",
    name: "Fortune Bell",
    type: "critChance",
    baseCost: 12000000,
    power: 0.1,
    maxOwned: 1,
    description: "Adds +10% critical click chance.",
    icon: "assets/upgrades/luck-4.svg",
  },
  {
    id: "critcharm",
    name: "Star Charm",
    type: "critChance",
    baseCost: 250000000,
    power: 0.15,
    maxOwned: 1,
    description: "Adds +15% critical click chance.",
    icon: "assets/upgrades/star.svg",
  },
  {
    id: "critcrown",
    name: "Crit Crown",
    type: "critChance",
    baseCost: 5000000000,
    power: 0.2,
    maxOwned: 1,
    description: "Adds +20% critical click chance.",
    icon: "assets/upgrades/kingdom.png",
  },
  {
    id: "sharpclaws",
    name: "Sharp Claws",
    type: "critPower",
    baseCost: 2500000,
    power: 1,
    maxOwned: 1,
    description: "Critical clicks hit +1x harder.",
    icon: "assets/upgrades/paw.png",
  },
  {
    id: "mythicclaws",
    name: "Mythic Claws",
    type: "critPower",
    baseCost: 100000000,
    power: 2,
    maxOwned: 1,
    description: "Critical clicks hit +2x harder.",
    icon: "assets/upgrades/void.svg",
  },
  {
    id: "cosmicclaws",
    name: "Cosmic Claws",
    type: "critPower",
    baseCost: 10000000000,
    power: 5,
    maxOwned: 1,
    description: "Critical clicks hit +5x harder.",
    icon: "assets/upgrades/meownebula.svg",
  },
  {
    id: "critgalaxy",
    name: "Galaxy Eyes",
    type: "critChance",
    baseCost: 2e13,
    power: 0.1,
    maxOwned: 1,
    description: "Adds +10% critical click chance.",
    icon: "assets/upgrades/galaxy.png",
  },
  {
    id: "critinfinity",
    name: "Infinity Luck",
    type: "critChance",
    baseCost: 9e17,
    power: 0.15,
    maxOwned: 1,
    description: "Adds +15% critical click chance.",
    icon: "assets/upgrades/infiniteempire.svg",
  },
  {
    id: "infinityclaws",
    name: "Infinity Claws",
    type: "critPower",
    baseCost: 6e15,
    power: 10,
    maxOwned: 1,
    description: "Critical clicks hit +10x harder.",
    icon: "assets/upgrades/infiniteempire.svg",
  },
  {
    id: "omegaclaws",
    name: "Omega Claws",
    type: "critPower",
    baseCost: 5e21,
    power: 25,
    maxOwned: 1,
    description: "Critical clicks hit +25x harder.",
    icon: "assets/upgrades/void.svg",
  },
  {
    id: "auto",
    name: "Auto Clicker",
    type: "auto",
    baseCost: 60,
    power: 1,
    description: "Clicks the cat for you once per second.",
  },
  {
    id: "silverauto",
    name: "Silver Auto Clicker",
    type: "auto",
    baseCost: 320,
    power: 7,
    description: "A silver auto clicker that earns $7 every second.",
  },
  {
    id: "goldauto",
    name: "Gold Auto Clicker",
    type: "auto",
    baseCost: 1400,
    power: 30,
    description: "A gold auto clicker that earns $30 every second.",
  },
  {
    id: "diamondauto",
    name: "Diamond Auto Clicker",
    type: "auto",
    baseCost: 6500,
    power: 155,
    description: "A diamond auto clicker that earns $155 every second.",
  },
  {
    id: "rubyauto",
    name: "Ruby Auto Clicker",
    type: "auto",
    baseCost: 26000,
    power: 760,
    description: "A ruby auto clicker that earns $760 every second.",
  },
  {
    id: "emeraldauto",
    name: "Emerald Auto Clicker",
    type: "auto",
    baseCost: 120000,
    power: 4200,
    description: "An emerald auto clicker that earns $4.2K every second.",
    icon: "assets/upgrades/emeraldauto.svg",
  },
  {
    id: "moonauto",
    name: "Moon Auto Clicker",
    type: "auto",
    baseCost: 650000,
    power: 24000,
    description: "A moon auto clicker that earns $24K every second.",
    icon: "assets/upgrades/moonauto.svg",
  },
  {
    id: "starauto",
    name: "Star Auto Clicker",
    type: "auto",
    baseCost: 3500000,
    power: 145000,
    description: "A star auto clicker that earns $145K every second.",
    icon: "assets/upgrades/starauto.svg",
  },
  {
    id: "voidauto",
    name: "Void Auto Clicker",
    type: "auto",
    baseCost: 24000000,
    power: 1100000,
    description: "A void auto clicker that earns $1.1M every second.",
    icon: "assets/upgrades/voidauto.svg",
  },
  {
    id: "cometauto",
    name: "Comet Auto Clicker",
    type: "auto",
    baseCost: 120000000,
    power: 6500000,
    description: "A comet auto clicker that earns $6.5M every second.",
    icon: "assets/upgrades/starauto.svg",
  },
  {
    id: "solarauto",
    name: "Solar Auto Clicker",
    type: "auto",
    baseCost: 950000000,
    power: 58000000,
    description: "A solar auto clicker that earns $58M every second.",
    icon: "assets/upgrades/luck-20.svg",
  },
  {
    id: "galacticauto",
    name: "Galactic Auto Clicker",
    type: "auto",
    baseCost: 8500000000,
    power: 560000000,
    description: "A galactic auto clicker that earns $560M every second.",
    icon: "assets/upgrades/meownebula.svg",
  },
  {
    id: "quantumauto",
    name: "Quantum Auto Clicker",
    type: "auto",
    baseCost: 80000000000,
    power: 6000000000,
    description: "A quantum auto clicker that earns $6B every second.",
    icon: "assets/upgrades/timemachine.svg",
  },
  {
    id: "infiniteauto",
    name: "Infinite Auto Clicker",
    type: "auto",
    baseCost: 850000000000,
    power: 72000000000,
    description: "An infinite auto clicker that earns $72B every second.",
    icon: "assets/upgrades/infiniteempire.svg",
  },
  {
    id: "omegaauto",
    name: "Omega Auto Clicker",
    type: "auto",
    baseCost: 1.1e13,
    power: 8.5e11,
    description: "An omega auto clicker that earns $850B every second.",
    icon: "assets/upgrades/multiverse.svg",
  },
  {
    id: "realityauto",
    name: "Reality Auto Clicker",
    type: "auto",
    baseCost: 1.7e14,
    power: 1.5e13,
    description: "A reality auto clicker that earns $15T every second.",
    icon: "assets/upgrades/timemachine.svg",
  },
  {
    id: "nebulaauto",
    name: "Nebula Auto Clicker",
    type: "auto",
    baseCost: 2.8e15,
    power: 2.7e14,
    description: "A nebula auto clicker that earns $270T every second.",
    icon: "assets/upgrades/meownebula.svg",
  },
  {
    id: "dimensionauto",
    name: "Dimension Auto Clicker",
    type: "auto",
    baseCost: 4.6e16,
    power: 5e15,
    description: "A dimension auto clicker that earns $5Qa every second.",
    icon: "assets/upgrades/tunadimension.svg",
  },
  {
    id: "eternalauto",
    name: "Eternal Auto Clicker",
    type: "auto",
    baseCost: 9e17,
    power: 1.1e17,
    description: "An eternal auto clicker that earns $110Qa every second.",
    icon: "assets/upgrades/infiniteempire.svg",
  },
  {
    id: "mythicauto",
    name: "Mythic Auto Clicker",
    type: "auto",
    baseCost: 2e19,
    power: 2.8e18,
    description: "A mythic auto clicker that earns $2.8Qi every second.",
    icon: "assets/upgrades/luck-100.svg",
  },
  {
    id: "celestialauto",
    name: "Celestial Auto Clicker",
    type: "auto",
    baseCost: 5e20,
    power: 8e19,
    description: "A celestial auto clicker that earns $80Qi every second.",
    icon: "assets/upgrades/starauto.svg",
  },
  {
    id: "absoluteauto",
    name: "Absolute Auto Clicker",
    type: "auto",
    baseCost: 1.4e22,
    power: 2.5e21,
    description: "An absolute auto clicker that earns $2.5Sx every second.",
    icon: "assets/upgrades/voidauto.svg",
  },
  {
    id: "supernovaauto",
    name: "Supernova Auto Clicker",
    type: "auto",
    baseCost: 2e24,
    power: 4.5e23,
    description: "A supernova auto clicker that earns $450Sx every second.",
    icon: "assets/upgrades/starauto.svg",
  },
  {
    id: "hypernovaauto",
    name: "Hypernova Auto Clicker",
    type: "auto",
    baseCost: 7e26,
    power: 1.7e26,
    description: "A hypernova auto clicker that earns $170Sp every second.",
    icon: "assets/upgrades/meownebula.svg",
  },
  {
    id: "omniverseauto",
    name: "Omniverse Auto Clicker",
    type: "auto",
    baseCost: 2.8e29,
    power: 7e28,
    description: "An omniverse auto clicker that earns $70Oc every second.",
    icon: "assets/upgrades/multiverse.svg",
  },
  {
    id: "paradoxauto",
    name: "Paradox Auto Clicker",
    type: "auto",
    baseCost: 1.3e32,
    power: 3.6e31,
    description: "A paradox auto clicker that earns $36No every second.",
    icon: "assets/upgrades/timemachine.svg",
  },
  {
    id: "everythingauto",
    name: "Everything Auto Clicker",
    type: "auto",
    baseCost: 8e34,
    power: 2.5e34,
    description: "An everything auto clicker that earns $25Dc every second.",
    icon: "assets/upgrades/infiniteempire.svg",
  },
  {
    id: "printer",
    name: "Coin Printer",
    type: "factory",
    baseCost: 250,
    power: 8,
    description: "Prints $8 every second before your multiplier.",
  },
  {
    id: "fishstand",
    name: "Fish Stand",
    type: "factory",
    baseCost: 900,
    power: 32,
    description: "Sells snacks and makes $32 every second.",
  },
  {
    id: "catbank",
    name: "Cat Bank",
    type: "factory",
    baseCost: 3600,
    power: 140,
    description: "A tiny bank that generates $140 every second.",
  },
  {
    id: "yarnmill",
    name: "Yarn Factory",
    type: "factory",
    baseCost: 15000,
    power: 720,
    description: "Turns yarn into serious money every second.",
  },
  {
    id: "catcorp",
    name: "Cat Corporation",
    type: "factory",
    baseCost: 85000,
    power: 4600,
    description: "A whole company dedicated to cat profit.",
  },
  {
    id: "military",
    name: "Cat Military Base",
    type: "factory",
    baseCost: 500000,
    power: 28500,
    description: "A fortified base generating $28.5K every second.",
  },
  {
    id: "kingdom",
    name: "Cat Kingdom",
    type: "factory",
    baseCost: 2500000,
    power: 150000,
    description: "A royal cat kingdom generating $150K every second.",
  },
  {
    id: "planet",
    name: "Kitty Planet",
    type: "factory",
    baseCost: 14000000,
    power: 900000,
    description: "A whole kitty planet generating $900K every second.",
  },
  {
    id: "galaxy",
    name: "Cat Galaxy",
    type: "factory",
    baseCost: 85000000,
    power: 6200000,
    description: "A galaxy of cats generating $6.2M every second.",
  },
  {
    id: "universe",
    name: "The Cat Universe",
    type: "factory",
    baseCost: 600000000,
    power: 52000000,
    description: "The entire cat universe generating $52M every second.",
  },
  {
    id: "moonmine",
    name: "Fish Moon Mine",
    type: "factory",
    baseCost: 3500000000,
    power: 320000000,
    description: "A moon mine that digs up $320M every second.",
    icon: "assets/upgrades/moonmine.svg",
  },
  {
    id: "tunadimension",
    name: "Tuna Dimension",
    type: "factory",
    baseCost: 22000000000,
    power: 2100000000,
    description: "A tuna dimension generating $2.1B every second.",
    icon: "assets/upgrades/tunadimension.svg",
  },
  {
    id: "meownebula",
    name: "Meow Nebula",
    type: "factory",
    baseCost: 150000000000,
    power: 16000000000,
    description: "A glowing nebula generating $16B every second.",
    icon: "assets/upgrades/meownebula.svg",
  },
  {
    id: "timemachine",
    name: "Cat Time Machine",
    type: "factory",
    baseCost: 1000000000000,
    power: 120000000000,
    description: "A time machine collecting $120B every second.",
    icon: "assets/upgrades/timemachine.svg",
  },
  {
    id: "multiverse",
    name: "Cat Multiverse",
    type: "factory",
    baseCost: 7500000000000,
    power: 950000000000,
    description: "Many cat worlds producing $950B every second.",
    icon: "assets/upgrades/multiverse.svg",
  },
  {
    id: "infiniteempire",
    name: "Infinite Cat Empire",
    type: "factory",
    baseCost: 60000000000000,
    power: 8500000000000,
    description: "An endless cat empire earning $8.5T every second.",
    icon: "assets/upgrades/infiniteempire.svg",
  },
  {
    id: "starforge",
    name: "Cat Star Forge",
    type: "factory",
    baseCost: 450000000000000,
    power: 70000000000000,
    description: "A star forge earning $70T every second.",
    icon: "assets/upgrades/star.svg",
  },
  {
    id: "realitybank",
    name: "Reality Cat Bank",
    type: "factory",
    baseCost: 3500000000000000,
    power: 650000000000000,
    description: "A reality-bending bank earning $650T every second.",
    icon: "assets/upgrades/catbank.png",
  },
  {
    id: "quantumcore",
    name: "Quantum Cat Core",
    type: "factory",
    baseCost: 30000000000000000,
    power: 6500000000000000,
    description: "A quantum core earning $6.5Qa every second.",
    icon: "assets/upgrades/timemachine.svg",
  },
  {
    id: "fishengine",
    name: "Endless Fish Engine",
    type: "factory",
    baseCost: 300000000000000000,
    power: 75000000000000000,
    description: "An endless engine earning $75Qa every second.",
    icon: "assets/upgrades/tunadimension.svg",
  },
  {
    id: "omegathrone",
    name: "Omega Cat Throne",
    type: "factory",
    baseCost: 3500000000000000000,
    power: 1000000000000000000,
    description: "The omega throne earning $1Qi every second.",
    icon: "assets/upgrades/multiverse.svg",
  },
  {
    id: "celestialfoundry",
    name: "Celestial Cat Foundry",
    type: "factory",
    baseCost: 5e19,
    power: 1.5e19,
    description: "A celestial foundry earning $15Qi every second.",
    icon: "assets/upgrades/star.svg",
  },
  {
    id: "nebulaforge",
    name: "Nebula Fish Forge",
    type: "factory",
    baseCost: 8e20,
    power: 2.8e20,
    description: "A nebula forge earning $280Qi every second.",
    icon: "assets/upgrades/meownebula.svg",
  },
  {
    id: "dimensionvault",
    name: "Cat Dimension Vault",
    type: "factory",
    baseCost: 1.4e22,
    power: 5.5e21,
    description: "A dimension vault earning $5.5Sx every second.",
    icon: "assets/upgrades/tunadimension.svg",
  },
  {
    id: "eternitytower",
    name: "Eternity Cat Tower",
    type: "factory",
    baseCost: 2.8e23,
    power: 1.25e23,
    description: "An eternity tower earning $125Sx every second.",
    icon: "assets/upgrades/infiniteempire.svg",
  },
  {
    id: "infinityengine",
    name: "Infinity Fish Engine",
    type: "factory",
    baseCost: 6e24,
    power: 3e24,
    description: "An infinity engine earning $3Sp every second.",
    icon: "assets/upgrades/timemachine.svg",
  },
  {
    id: "omnipawpalace",
    name: "Omnipaw Palace",
    type: "factory",
    baseCost: 1.5e26,
    power: 8e25,
    description: "A palace earning $80Sp every second.",
    icon: "assets/upgrades/kingdom.png",
  },
  {
    id: "hypergalaxy",
    name: "Hyper Cat Galaxy",
    type: "factory",
    baseCost: 4e27,
    power: 2.4e27,
    description: "A hyper galaxy earning $2.4Oc every second.",
    icon: "assets/upgrades/galaxy.png",
  },
  {
    id: "finalempire",
    name: "Final Cat Empire",
    type: "factory",
    baseCost: 1.2e29,
    power: 8e28,
    description: "The final empire earning $80Oc every second.",
    icon: "assets/upgrades/infiniteempire.svg",
  },
  {
    id: "numbercrusher",
    name: "Number Crusher Factory",
    type: "factory",
    baseCost: 4e30,
    power: 3e30,
    description: "A number crusher earning $3No every second.",
    icon: "assets/upgrades/void.svg",
  },
  {
    id: "bigbangbakery",
    name: "Big Bang Cat Bakery",
    type: "factory",
    baseCost: 1.6e32,
    power: 1.3e32,
    description: "A cosmic bakery earning $130No every second.",
    icon: "assets/upgrades/luck-50.svg",
  },
  {
    id: "supernovafactory",
    name: "Supernova Cat Factory",
    type: "factory",
    baseCost: 8e33,
    power: 7e33,
    description: "A supernova factory earning $7Dc every second.",
    icon: "assets/upgrades/star.svg",
  },
  {
    id: "paradoxvault",
    name: "Paradox Fish Vault",
    type: "factory",
    baseCost: 3e36,
    power: 3e36,
    description: "A paradox vault earning $3Ud every second.",
    icon: "assets/upgrades/timemachine.svg",
  },
  {
    id: "infinityplanet",
    name: "Infinity Cat Planet",
    type: "factory",
    baseCost: 1.4e39,
    power: 1.6e39,
    description: "An infinity planet earning $1.6Dd every second.",
    icon: "assets/upgrades/planet.png",
  },
  {
    id: "omnitunaforge",
    name: "Omni Tuna Forge",
    type: "factory",
    baseCost: 8e41,
    power: 1e42,
    description: "An omni forge earning $1Td every second.",
    icon: "assets/upgrades/tunadimension.svg",
  },
  {
    id: "beyondgalaxy",
    name: "Beyond Cat Galaxy",
    type: "factory",
    baseCost: 6e44,
    power: 8e44,
    description: "A beyond galaxy earning $800Td every second.",
    icon: "assets/upgrades/galaxy.png",
  },
  {
    id: "everythingengine",
    name: "Everything Engine",
    type: "factory",
    baseCost: 5e47,
    power: 8e47,
    description: "An everything engine earning $800Qad every second.",
    icon: "assets/upgrades/infiniteempire.svg",
  },
  {
    id: "trueinfinitycore",
    name: "True Infinity Core",
    type: "factory",
    baseCost: 5e50,
    power: 1e51,
    description: "A true infinity core earning $1Sxd every second.",
    icon: "assets/upgrades/void.svg",
  },
];

const skins = [
  { name: "spinning cat", cost: 1_000, src: "assets/skins/skin-1.gif" },
  { name: "maxwell cat", cost: 10_000, src: "assets/skins/skin-2.gif" },
  { name: "huh cat", cost: 100_000, src: "assets/skins/skin-3.gif" },
  { name: "happy cat", cost: 1_000_000, src: "assets/skins/skin-4.gif" },
  { name: "dancing cat", cost: 10_000_000, src: "assets/skins/skin-5.gif" },
  { name: "eating cat", cost: 100_000_000, src: "assets/skins/skin-6.gif" },
  { name: "screaming cat", cost: 1_000_000_000, src: "assets/skins/skin-7.gif" },
  { name: "hungry cat", cost: 10_000_000_000, src: "assets/skins/skin-8.gif" },
  { name: "disappearing cat", cost: 100_000_000_000, src: "assets/skins/skin-9.gif" },
];

const gamepasses = [
  {
    id: "unlockSkins",
    name: "Unlock all skins",
    cost: 1_000,
    description: "Unlock every cat skin for this rebirth run.",
  },
  {
    id: "doubleClicks",
    name: "2x cat clicks",
    cost: 25_000,
    permanent: true,
    description: "Double your normal cat click money forever.",
  },
  {
    id: "doublePassive",
    name: "2x auto money",
    cost: 75_000,
    permanent: true,
    description: "Double auto clicker and factory money forever.",
  },
  {
    id: "doubleFishCoins",
    name: "2x fish coins",
    cost: 150_000,
    permanent: true,
    description: "Fish coin clicks give 2 fish coins forever.",
  },
  {
    id: "billionMoney",
    name: "1 billion money",
    cost: 100_000,
    description: "Add $1B money instantly.",
  },
  {
    id: "quadrillionMoney",
    name: "1 quadrillion money",
    cost: 500_000,
    description: "Add $1Qa money instantly.",
  },
  {
    id: "maxRank",
    name: "Max rank",
    cost: 1_000_000,
    description: "Jump your total earned to the final rank goal.",
  },
  {
    id: "rebirthPower",
    name: "Super rebirths",
    cost: 1_500_000,
    permanent: true,
    description: "Each rebirth gives +1 multiplier instead of +0.5.",
  },
  {
    id: "achievementBoost",
    name: "2x achievement rewards",
    cost: 2_000_000,
    permanent: true,
    description: "Achievement claims give double fish coins forever.",
  },
  {
    id: "factoryBundle",
    name: "Factory starter bundle",
    cost: 2_500_000,
    description: "Instantly adds 1 of every factory upgrade.",
  },
  {
    id: "maxLuck",
    name: "Max luck upgrades",
    cost: 5_000_000,
    permanent: true,
    description: "Own every luck upgrade forever.",
  },
  {
    id: "critPack",
    name: "Max crit starter",
    cost: 10_000_000,
    permanent: true,
    description: "Own the first four critical chance upgrades forever.",
  },
  {
    id: "hugeMoney",
    name: "1 sextillion money",
    cost: 25_000_000,
    description: "Add $1Sx money instantly.",
  },
  {
    id: "megaFactoryBundle",
    name: "Mega factory bundle",
    cost: 75_000_000,
    description: "Instantly adds 3 of every factory upgrade.",
  },
  {
    id: "tripleClicks",
    name: "3x cat clicks",
    cost: 150_000_000,
    permanent: true,
    description: "Normal cat clicks are tripled forever.",
  },
  {
    id: "triplePassive",
    name: "3x auto money",
    cost: 250_000_000,
    permanent: true,
    description: "Auto clicker and factory money is tripled forever.",
  },
];

const achievements = [
  {
    id: "firstClicks",
    name: "Warm Paws",
    description: "Click the cat 100 times.",
    reward: 50,
    getProgress: () => state.totalClicks,
    goal: 100,
  },
  {
    id: "clickMachine",
    name: "Click Machine",
    description: "Click the cat 1,000 times.",
    reward: 250,
    getProgress: () => state.totalClicks,
    goal: 1000,
  },
  {
    id: "critStarter",
    name: "Critical Kitty",
    description: "Land 25 critical clicks.",
    reward: 750,
    getProgress: () => state.criticalClicks,
    goal: 25,
  },
  {
    id: "critMaster",
    name: "Crit Master",
    description: "Land 250 critical clicks.",
    reward: 10000,
    getProgress: () => state.criticalClicks,
    goal: 250,
  },
  {
    id: "millionCash",
    name: "Millionaire Meow",
    description: "Earn $1M total money.",
    reward: 500,
    getProgress: () => state.totalEarned,
    goal: 1000000,
  },
  {
    id: "billionCash",
    name: "Billionaire Cat",
    description: "Earn $1B total money.",
    reward: 2500,
    getProgress: () => state.totalEarned,
    goal: 1000000000,
  },
  {
    id: "trillionCash",
    name: "Trillion Tail",
    description: "Earn $1T total money.",
    reward: 10000,
    getProgress: () => state.totalEarned,
    goal: 1000000000000,
  },
  {
    id: "skinCollector",
    name: "Skin Collector",
    description: "Unlock all cat skins.",
    reward: 15000,
    getProgress: () => getUnlockedSkinCount(),
    goal: skins.length,
  },
  {
    id: "rebirthOne",
    name: "Fresh Start",
    description: "Rebirth 1 time.",
    reward: 1000,
    getProgress: () => state.rebirths,
    goal: 1,
  },
  {
    id: "rebirthFive",
    name: "Rebirth Master",
    description: "Rebirth 5 times.",
    reward: 20000,
    getProgress: () => state.rebirths,
    goal: 5,
  },
  {
    id: "upgradeCollector",
    name: "Upgrade Collector",
    description: "Own 25 total upgrades.",
    reward: 5000,
    getProgress: () => getOwnedUpgradeCount(),
    goal: 25,
  },
  {
    id: "factoryEmpire",
    name: "Factory Empire",
    description: "Own 20 factories.",
    reward: 25000,
    getProgress: () => getFactoryCount(),
    goal: 20,
  },
  {
    id: "luckStack",
    name: "Lucky Cat",
    description: "Own 4 luck upgrades.",
    reward: 40000,
    getProgress: () => getOwnedLuckCount(),
    goal: 4,
  },
  {
    id: "bigEmpire",
    name: "Big Update Boss",
    description: "Reach $1Qi total money.",
    reward: 100000,
    getProgress: () => state.totalEarned,
    goal: 1e18,
  },
  {
    id: "sextillionCash",
    name: "Sextillion Cat",
    description: "Reach $1Sx total money.",
    reward: 250000,
    getProgress: () => state.totalEarned,
    goal: 1e21,
  },
  {
    id: "septillionCash",
    name: "Septillion Scratcher",
    description: "Reach $1Sp total money.",
    reward: 750000,
    getProgress: () => state.totalEarned,
    goal: 1e24,
  },
  {
    id: "nonillionCash",
    name: "Nonillion Napper",
    description: "Reach $1No total money.",
    reward: 2000000,
    getProgress: () => state.totalEarned,
    goal: 1e30,
  },
  {
    id: "undecillionCash",
    name: "Undecillion Hunter",
    description: "Reach $1Ud total money.",
    reward: 5000000,
    getProgress: () => state.totalEarned,
    goal: 1e36,
  },
  {
    id: "megaFactoryEmpire",
    name: "Mega Factory Empire",
    description: "Own 100 factories.",
    reward: 1000000,
    getProgress: () => getFactoryCount(),
    goal: 100,
  },
  {
    id: "allLuck",
    name: "All The Luck",
    description: "Own every luck upgrade.",
    reward: 1500000,
    getProgress: () => getOwnedLuckCount(),
    goal: upgrades.filter((upgrade) => upgrade.type === "luck").length,
  },
  {
    id: "critLegend",
    name: "Crit Legend",
    description: "Land 1,000 critical clicks.",
    reward: 2500000,
    getProgress: () => state.criticalClicks,
    goal: 1000,
  },
  {
    id: "everythingPlayer",
    name: "Everything Player",
    description: "Own 250 total upgrades.",
    reward: 5000000,
    getProgress: () => getOwnedUpgradeCount(),
    goal: 250,
  },
  {
    id: "clickNovice",
    name: "Click Novice",
    description: "Click the cat 5,000 times.",
    reward: 50000,
    getProgress: () => state.totalClicks,
    goal: 5000,
  },
  {
    id: "clickChampion",
    name: "Click Champion",
    description: "Click the cat 25,000 times.",
    reward: 250000,
    getProgress: () => state.totalClicks,
    goal: 25000,
  },
  {
    id: "clickLegend",
    name: "Click Legend",
    description: "Click the cat 100,000 times.",
    reward: 1000000,
    getProgress: () => state.totalClicks,
    goal: 100000,
  },
  {
    id: "critStorm",
    name: "Crit Storm",
    description: "Land 5,000 critical clicks.",
    reward: 8000000,
    getProgress: () => state.criticalClicks,
    goal: 5000,
  },
  {
    id: "critUniverse",
    name: "Crit Universe",
    description: "Land 25,000 critical clicks.",
    reward: 25000000,
    getProgress: () => state.criticalClicks,
    goal: 25000,
  },
  {
    id: "rebirthTen",
    name: "Rebirth Expert",
    description: "Rebirth 10 times.",
    reward: 75000,
    getProgress: () => state.rebirths,
    goal: 10,
  },
  {
    id: "rebirthTwentyFive",
    name: "Rebirth Hero",
    description: "Rebirth 25 times.",
    reward: 750000,
    getProgress: () => state.rebirths,
    goal: 25,
  },
  {
    id: "rebirthHundred",
    name: "Rebirth Immortal",
    description: "Rebirth 100 times.",
    reward: 10000000,
    getProgress: () => state.rebirths,
    goal: 100,
  },
  {
    id: "perClickMillion",
    name: "Million Per Click",
    description: "Reach $1M per click.",
    reward: 100000,
    getProgress: () => getClickPreviewValue(),
    goal: 1000000,
  },
  {
    id: "perClickBillion",
    name: "Billion Per Click",
    description: "Reach $1B per click.",
    reward: 1000000,
    getProgress: () => getClickPreviewValue(),
    goal: 1000000000,
  },
  {
    id: "perClickSextillion",
    name: "Sextillion Per Click",
    description: "Reach $1Sx per click.",
    reward: 20000000,
    getProgress: () => getClickPreviewValue(),
    goal: 1e21,
  },
  {
    id: "passiveMillion",
    name: "Million Per Second",
    description: "Reach $1M per second.",
    reward: 100000,
    getProgress: () => getPerSecondValue(),
    goal: 1000000,
  },
  {
    id: "passiveBillion",
    name: "Billion Per Second",
    description: "Reach $1B per second.",
    reward: 1000000,
    getProgress: () => getPerSecondValue(),
    goal: 1000000000,
  },
  {
    id: "passiveSextillion",
    name: "Sextillion Per Second",
    description: "Reach $1Sx per second.",
    reward: 20000000,
    getProgress: () => getPerSecondValue(),
    goal: 1e21,
  },
  {
    id: "upgradeFifty",
    name: "Upgrade Hoarder",
    description: "Own 50 total upgrades.",
    reward: 100000,
    getProgress: () => getOwnedUpgradeCount(),
    goal: 50,
  },
  {
    id: "upgradeHundred",
    name: "Upgrade Tycoon",
    description: "Own 100 total upgrades.",
    reward: 750000,
    getProgress: () => getOwnedUpgradeCount(),
    goal: 100,
  },
  {
    id: "upgradeFiveHundred",
    name: "Upgrade Galaxy",
    description: "Own 500 total upgrades.",
    reward: 25000000,
    getProgress: () => getOwnedUpgradeCount(),
    goal: 500,
  },
  {
    id: "factoryFifty",
    name: "Factory City",
    description: "Own 50 factories.",
    reward: 250000,
    getProgress: () => getFactoryCount(),
    goal: 50,
  },
  {
    id: "factoryTwoHundred",
    name: "Factory Planet",
    description: "Own 200 factories.",
    reward: 10000000,
    getProgress: () => getFactoryCount(),
    goal: 200,
  },
  {
    id: "luckHalf",
    name: "Luck Builder",
    description: "Own 5 luck upgrades.",
    reward: 250000,
    getProgress: () => getOwnedLuckCount(),
    goal: 5,
  },
  {
    id: "critChanceHalf",
    name: "Crit Finder",
    description: "Reach 25% critical chance.",
    reward: 1000000,
    getProgress: () => getCritChance() * 100,
    goal: 25,
  },
  {
    id: "critChanceMax",
    name: "Crit Magnet",
    description: "Reach 40% critical chance during Critical Storm.",
    reward: 5000000,
    getProgress: () => getCritChance() * 100,
    goal: 40,
  },
  {
    id: "critPowerTen",
    name: "Huge Crits",
    description: "Reach x10 critical power.",
    reward: 1000000,
    getProgress: () => getCritMultiplier(),
    goal: 10,
  },
  {
    id: "critPowerForty",
    name: "Monster Crits",
    description: "Reach x40 critical power.",
    reward: 10000000,
    getProgress: () => getCritMultiplier(),
    goal: 40,
  },
  {
    id: "fishCoinSaver",
    name: "Fish Coin Saver",
    description: "Hold 10,000 fish coins.",
    reward: 100000,
    getProgress: () => state.fishCoins,
    goal: 10000,
  },
  {
    id: "fishCoinVault",
    name: "Fish Coin Vault",
    description: "Hold 1,000,000 fish coins.",
    reward: 5000000,
    getProgress: () => state.fishCoins,
    goal: 1000000,
  },
  {
    id: "duodecillionCash",
    name: "Duodecillion Cat",
    description: "Reach $1Td total money.",
    reward: 10000000,
    getProgress: () => state.totalEarned,
    goal: 1e42,
  },
  {
    id: "quindecillionCash",
    name: "Quindecillion Cat",
    description: "Reach $1Sxd total money.",
    reward: 50000000,
    getProgress: () => state.totalEarned,
    goal: 1e51,
  },
  {
    id: "vigintillionCash",
    name: "Vigintillion Cat",
    description: "Reach $1SxV total money.",
    reward: 150000000,
    getProgress: () => state.totalEarned,
    goal: 1e66,
  },
  {
    id: "trueInfinityCash",
    name: "True Infinity",
    description: "Reach $1Ug total money.",
    reward: 500000000,
    getProgress: () => state.totalEarned,
    goal: 1e111,
  },
];

const state = {
  money: 0,
  totalEarned: 0,
  fishCoins: 0,
  rebirths: 0,
  activeSkin: -1,
  highestSkinUnlocked: -1,
  totalClicks: 0,
  criticalClicks: 0,
  dancingClicks: 0,
  hungryClicks: 0,
  happyTimer: 0,
  eventDropTimer: 0,
  eventCoinTimer: 0,
  eventCandyTimer: 0,
  eventFishTimer: 0,
  dimensionTimer: 0,
  eventRenderTimer: 0,
  stormRainTimer: 0,
  lightningTimer: 0,
  snowTimer: 0,
  gamepasses: {
    unlockSkins: false,
  },
  achievements: {},
  owned: Object.fromEntries(upgrades.map((upgrade) => [upgrade.id, 0])),
  lastTick: performance.now(),
};

function getMultiplier() {
  return 1 + state.rebirths * (state.gamepasses.rebirthPower ? 1 : 0.5);
}

function getCurrentEventInfo(now = Date.now()) {
  if (forcedEventIndex !== null) {
    const event = events[forcedEventIndex] || events[0];
    return { event, nextEvent: event, remainingMs: eventActiveMs, isActive: true, forced: true };
  }

  const slot = Math.floor(now / eventCycleMs);
  const cycleProgress = now % eventCycleMs;
  const event = events[slot % events.length];
  const nextEvent = cycleProgress < eventActiveMs
    ? events[(slot + 1) % events.length]
    : event;
  const isActive = cycleProgress < eventActiveMs;
  const remainingMs = isActive
    ? eventActiveMs - cycleProgress
    : eventCycleMs - cycleProgress;
  return { event: isActive ? event : null, nextEvent, remainingMs, isActive };
}

function getEventValue(key, fallback = 1) {
  const { event } = getCurrentEventInfo();
  return event?.[key] || fallback;
}

function getClickBase() {
  return 1 + upgrades
    .filter((upgrade) => upgrade.type === "click")
    .reduce((total, upgrade) => total + state.owned[upgrade.id] * upgrade.power, 0);
}

function getActiveSkinName() {
  return state.activeSkin >= 0 ? skins[state.activeSkin].name : "default cat";
}

function getFactoryCount() {
  return upgrades
    .filter((upgrade) => upgrade.type === "factory")
    .reduce((total, upgrade) => total + state.owned[upgrade.id], 0);
}

function getOwnedUpgradeCount() {
  return Object.values(state.owned).reduce((total, amount) => total + amount, 0);
}

function getOwnedLuckCount() {
  return upgrades
    .filter((upgrade) => upgrade.type === "luck")
    .reduce((total, upgrade) => total + Math.min(state.owned[upgrade.id], 1), 0);
}

function getCritChance() {
  const chance = upgrades
    .filter((upgrade) => upgrade.type === "critChance")
    .reduce((total, upgrade) => total + state.owned[upgrade.id] * upgrade.power, 0.05);
  const eventBonus = getCurrentEventInfo().event?.critChanceBonus || 0;
  const cap = eventBonus > 0 ? 0.4 : 0.25;
  return Math.min(chance + eventBonus, cap);
}

function getCritMultiplier() {
  const base = upgrades
    .filter((upgrade) => upgrade.type === "critPower")
    .reduce((total, upgrade) => total + state.owned[upgrade.id] * upgrade.power, 3);
  return base * getEventValue("critPowerMultiplier");
}

function applyPermanentGamepassUpgrades() {
  if (state.gamepasses.maxLuck) {
    for (const upgrade of upgrades.filter((item) => item.type === "luck")) {
      state.owned[upgrade.id] = Math.max(state.owned[upgrade.id], 1);
    }
  }

  if (state.gamepasses.critPack) {
    for (const upgrade of upgrades.filter((item) => item.type === "critChance").slice(0, 4)) {
      state.owned[upgrade.id] = Math.max(state.owned[upgrade.id], 1);
    }
  }
}

function getAutoBase() {
  const baseAuto = upgrades
    .filter((upgrade) => upgrade.type === "auto" || upgrade.type === "factory")
    .reduce((total, upgrade) => total + state.owned[upgrade.id] * upgrade.power, 0);

  if (getActiveSkinName() === "huh cat") {
    return baseAuto + getFactoryCount() * 10;
  }

  return baseAuto;
}

function getClickValue() {
  const passMultiplier = state.gamepasses.tripleClicks ? 3 : state.gamepasses.doubleClicks ? 2 : 1;
  let eventMultiplier = getEventValue("clickMultiplier");
  const currentEvent = getCurrentEventInfo().event;

  if (currentEvent?.theme === "forest-fire") {
    eventMultiplier *= getActiveSkinName() === "maxwell cat" ? 8 : 2;
  }

  return getClickBase() * getMultiplier() * passMultiplier * eventMultiplier;
}

function getSkinClickBonus() {
  const activeSkin = getActiveSkinName();
  if (activeSkin === "spinning cat") return 3;
  if (activeSkin === "maxwell cat") return 10;
  if (activeSkin === "screaming cat") return 1000000;
  if (activeSkin === "disappearing cat") return 50000000000;
  return 0;
}

function getLuckMultiplier() {
  const baseLuck = upgrades
    .filter((upgrade) => upgrade.type === "luck")
    .reduce((total, upgrade) => {
      if (state.owned[upgrade.id] > 0) return total * upgrade.power;
      return total;
    }, 1);
  return baseLuck * getEventValue("luckMultiplier");
}

function getClickPreviewValue() {
  return getClickValue() + getSkinClickBonus();
}

function getPerSecondValue() {
  const passMultiplier = state.gamepasses.triplePassive ? 3 : state.gamepasses.doublePassive ? 2 : 1;
  return getAutoBase() * getMultiplier() * passMultiplier * getEventValue("passiveMultiplier");
}

function getCost(upgrade) {
  return upgrade.baseCost;
}

function getRebirthCost() {
  return Math.floor(10000 * Math.pow(2.15, state.rebirths));
}

function formatMoney(value) {
  if (value < 1000) return `$${Math.floor(value).toLocaleString()}`;

  const units = [
    { value: 1e120, suffix: "Qg" },
    { value: 1e117, suffix: "Tg" },
    { value: 1e114, suffix: "Dg" },
    { value: 1e111, suffix: "Ug" },
    { value: 1e108, suffix: "Ce" },
    { value: 1e105, suffix: "Nc" },
    { value: 1e102, suffix: "OcC" },
    { value: 1e99, suffix: "SpC" },
    { value: 1e96, suffix: "SxC" },
    { value: 1e93, suffix: "QiC" },
    { value: 1e90, suffix: "QaC" },
    { value: 1e87, suffix: "TgC" },
    { value: 1e84, suffix: "DgC" },
    { value: 1e81, suffix: "Utg" },
    { value: 1e78, suffix: "VgD" },
    { value: 1e75, suffix: "NvD" },
    { value: 1e72, suffix: "OvD" },
    { value: 1e69, suffix: "SpV" },
    { value: 1e66, suffix: "SxV" },
    { value: 1e63, suffix: "Vg" },
    { value: 1e60, suffix: "Nd" },
    { value: 1e57, suffix: "Od" },
    { value: 1e54, suffix: "Spd" },
    { value: 1e51, suffix: "Sxd" },
    { value: 1e48, suffix: "Qid" },
    { value: 1e45, suffix: "Qad" },
    { value: 1e42, suffix: "Td" },
    { value: 1e39, suffix: "Dd" },
    { value: 1e36, suffix: "Ud" },
    { value: 1e33, suffix: "Dc" },
    { value: 1e30, suffix: "No" },
    { value: 1e27, suffix: "Oc" },
    { value: 1e24, suffix: "Sp" },
    { value: 1e21, suffix: "Sx" },
    { value: 1e18, suffix: "Qi" },
    { value: 1e15, suffix: "Qa" },
    { value: 1_000_000_000_000, suffix: "T" },
    { value: 1_000_000_000, suffix: "B" },
    { value: 1_000_000, suffix: "M" },
    { value: 1_000, suffix: "K" },
  ];
  const unit = units.find((item) => value >= item.value);
  if (!unit) return `$${Number(value).toExponential(2)}`;
  return `$${(value / unit.value).toFixed(value >= unit.value * 100 ? 0 : 1)}${unit.suffix}`;
}

function formatNumber(value) {
  return Number.isInteger(value) ? value.toString() : value.toFixed(1);
}

function formatCountdown(ms) {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function parseAdminAmount(value) {
  const cleaned = String(value).trim().replace(/,/g, "");
  const amount = Number(cleaned);
  return Number.isFinite(amount) && amount > 0 ? amount : 0;
}

function addMoney(amount) {
  state.money += amount;
  state.totalEarned += amount;
  updateUnlockedSkins();
}

function resetSkinAbilityCounters() {
  state.dancingClicks = 0;
  state.hungryClicks = 0;
  state.happyTimer = 0;
  state.eventDropTimer = 0;
  state.eventCoinTimer = 0;
  state.eventCandyTimer = 0;
  state.eventFishTimer = 0;
  state.dimensionTimer = 0;
  state.eventRenderTimer = 0;
  state.stormRainTimer = 0;
  state.lightningTimer = 0;
  state.snowTimer = 0;
  document.body.classList.remove("lightning-strike");
}

function earnFishCoin(event) {
  const earned = (state.gamepasses.doubleFishCoins ? 2 : 1) * getEventValue("fishMultiplier");
  state.fishCoins += earned;
  fishCoinButton.classList.remove("pop");
  void fishCoinButton.offsetWidth;
  fishCoinButton.classList.add("pop");
  showFloatingMoney(event.clientX, event.clientY, earned, "fish");
  setMessage(`Earned ${earned} fish coin${earned === 1 ? "" : "s"}.`);
  render();
  saveGame();
}

function claimAchievement(achievementId) {
  const achievement = achievements.find((item) => item.id === achievementId);
  if (!achievement || state.achievements[achievement.id]) return;

  const progress = achievement.getProgress();
  if (progress < achievement.goal) {
    setMessage(`${achievement.name} is not ready yet.`);
    return;
  }

  state.achievements[achievement.id] = true;
  const reward = achievement.reward * (state.gamepasses.achievementBoost ? 2 : 1);
  state.fishCoins += reward;
  setMessage(`Claimed ${achievement.name} for ${reward.toLocaleString()} fish coins.`);
  render();
  saveGame();
}

function clickCat(event) {
  const activeSkin = getActiveSkinName();
  const normalEarned = getClickValue() + getSkinClickBonus();
  let earned = normalEarned;
  let message = `Cat clicked for ${formatMoney(normalEarned)}.`;

  state.totalClicks += 1;

  if (getCurrentEventInfo().event?.theme === "forest-fire") {
    if (activeSkin === "maxwell cat") {
      showFirechargedEffect(event.clientX, event.clientY);
      message = `Firecharged Maxwell click for ${formatMoney(earned)}.`;
    } else {
      showBurntEffect(event.clientX, event.clientY);
      message = `Forest Fire burnt click for ${formatMoney(earned)}.`;
    }
  } else if (activeSkin === "maxwell cat") {
    showBurntEffect(event.clientX, event.clientY);
    message = `Burnt click for ${formatMoney(earned)}.`;
  }

  if (activeSkin === "dancing cat") {
    state.dancingClicks += 1;
    if (state.dancingClicks >= 10) {
      state.dancingClicks = 0;
      if (Math.random() < 0.1) {
        const bonus = 1000000 * getLuckMultiplier();
        earned += bonus;
        message = `Dancing cat bonus hit for ${formatMoney(bonus)}.`;
      } else {
        message = "Dancing cat tried for a bonus.";
      }
    }
  }

  if (activeSkin === "eating cat" && Math.random() < 0.4) {
    const bonus = 5000 * getLuckMultiplier();
    earned += bonus;
    message = `Eating cat found ${formatMoney(bonus)} in a food bowl.`;
  }

  if (activeSkin === "hungry cat") {
    state.hungryClicks += 1;
    if (state.hungryClicks >= 100) {
      state.hungryClicks = 0;
      if (Math.random() < 0.03) {
        const bonus = 10000000000 * getLuckMultiplier();
        earned += bonus;
        message = `Hungry cat jackpot: ${formatMoney(bonus)}.`;
      } else {
        message = "Hungry cat is still hunting for the huge bonus.";
      }
    }
  }

  if (Math.random() < getCritChance()) {
    const critMultiplier = getCritMultiplier();
    const critBonus = normalEarned * (critMultiplier - 1);
    earned += critBonus;
    state.criticalClicks += 1;
    showCritEffect(event.clientX, event.clientY);
    message = `Cat clicked for ${formatMoney(normalEarned)} plus crit bonus ${formatMoney(critBonus)}.`;
  }

  addMoney(earned);
  catButton.classList.remove("pop");
  void catButton.offsetWidth;
  catButton.classList.add("pop");
  showClickEffect(event.clientX, event.clientY);
  showFloatingMoney(event.clientX, event.clientY, normalEarned, "money");
  if (earned > normalEarned) {
    showFloatingMoney(event.clientX + 34, event.clientY - 18, earned - normalEarned, "crit");
  }
  setMessage(message);
  render();
  saveGame();
}

function showFloatingMoney(x, y, amount, type = "money") {
  const label = document.createElement("span");
  label.className = type === "crit" ? "float-money crit-money" : "float-money";
  label.textContent = type === "fish" ? `+${Math.floor(amount)} fish coin` : `+${formatMoney(amount)}`;
  label.style.left = `${x}px`;
  label.style.top = `${y}px`;
  document.body.append(label);
  label.addEventListener("animationend", () => label.remove());
}

function showClickEffect(x, y) {
  const label = document.createElement("span");
  label.className = "click-burst";
  label.style.left = `${x}px`;
  label.style.top = `${y}px`;
  document.body.append(label);
  label.addEventListener("animationend", () => label.remove());
}

function showBurntEffect(x, y) {
  const label = document.createElement("span");
  label.className = "flame-burst";
  label.textContent = "burnt";
  label.style.left = `${x}px`;
  label.style.top = `${y}px`;
  document.body.append(label);
  label.addEventListener("animationend", () => label.remove());
}

function showFirechargedEffect(x, y) {
  const label = document.createElement("span");
  label.className = "flame-burst firecharged";
  label.textContent = "firecharged";
  label.style.left = `${x}px`;
  label.style.top = `${y}px`;
  document.body.append(label);
  label.addEventListener("animationend", () => label.remove());
}

function showCritEffect(x, y) {
  const label = document.createElement("span");
  label.className = "crit-burst";
  label.textContent = "CRIT";
  label.style.left = `${x}px`;
  label.style.top = `${y}px`;
  document.body.append(label);
  label.addEventListener("animationend", () => label.remove());
}

function showEventDrop(text) {
  const label = document.createElement("span");
  label.className = "event-drop";
  label.textContent = text;
  label.style.left = `${Math.random() * 86 + 7}vw`;
  label.style.top = `${Math.random() * 20 + 8}vh`;
  document.body.append(label);
  label.addEventListener("animationend", () => label.remove());
}

function showCashCoinDrop() {
  const coin = document.createElement("span");
  coin.className = "cash-coin-drop";
  coin.style.left = `${Math.random() * 92 + 4}vw`;
  coin.style.animationDuration = `${1.7 + Math.random() * 1.1}s`;
  document.body.append(coin);
  coin.addEventListener("animationend", () => coin.remove());
}

function showCandyDrop() {
  const candy = document.createElement("span");
  const colors = ["#df756b", "#73a9c9", "#73b889", "#f8de7c", "#d85c9b"];
  candy.className = "candy-drop";
  candy.style.left = `${Math.random() * 92 + 4}vw`;
  candy.style.setProperty("--candy-color", colors[Math.floor(Math.random() * colors.length)]);
  candy.style.animationDuration = `${2 + Math.random() * 1.2}s`;
  document.body.append(candy);
  candy.addEventListener("animationend", () => candy.remove());
}

function showGoldenFish() {
  const fish = document.createElement("span");
  fish.className = "golden-fish";
  fish.style.top = `${Math.random() * 6 + 64}vh`;
  fish.style.animationDuration = `${5.2 + Math.random() * 2.4}s`;
  document.body.append(fish);
  fish.addEventListener("animationend", () => fish.remove());
}

function showTimeMachine() {
  const machine = document.createElement("span");
  machine.className = Math.random() > 0.5 ? "time-machine-floater clock" : "time-machine-floater gear";
  machine.style.left = `${Math.random() * 84 + 8}vw`;
  machine.style.top = `${Math.random() * 70 + 10}vh`;
  machine.style.animationDuration = `${5 + Math.random() * 3}s`;
  document.body.append(machine);
  machine.addEventListener("animationend", () => machine.remove());
}

function showStormRain() {
  const drop = document.createElement("span");
  drop.className = "storm-rain-drop";
  drop.style.left = `${Math.random() * 100}vw`;
  drop.style.animationDuration = `${0.55 + Math.random() * 0.35}s`;
  document.body.append(drop);
  drop.addEventListener("animationend", () => drop.remove());
}

function showSnowDrop() {
  const flake = document.createElement("span");
  flake.className = "snow-drop";
  flake.style.left = `${Math.random() * 100}vw`;
  flake.style.width = `${Math.random() * 5 + 4}px`;
  flake.style.height = flake.style.width;
  flake.style.animationDuration = `${3.5 + Math.random() * 2.8}s`;
  document.body.append(flake);
  flake.addEventListener("animationend", () => flake.remove());
}

function triggerLightning() {
  document.body.classList.add("lightning-strike");
  showEventDrop("Lightning strike!");
  setTimeout(() => {
    document.body.classList.remove("lightning-strike");
  }, 650);
}

function buyUpgrade(upgradeId) {
  const upgrade = upgrades.find((item) => item.id === upgradeId);
  const cost = getCost(upgrade);

  if (upgrade.maxOwned && state.owned[upgrade.id] >= upgrade.maxOwned) {
    setMessage(`${upgrade.name} is already owned.`);
    return;
  }

  if (state.money < cost) {
    setMessage(`Need ${formatMoney(cost - state.money)} more for ${upgrade.name}.`);
    return;
  }

  state.money -= cost;
  state.owned[upgrade.id] += 1;
  setMessage(`Bought ${upgrade.name}.`);
  render();
  saveGame();
}

function rebirth() {
  const cost = getRebirthCost();

  if (state.money < cost) {
    setMessage(`Need ${formatMoney(cost - state.money)} more to rebirth.`);
    return;
  }

  state.money = 0;
  state.totalEarned = 0;
  state.rebirths += 1;
  state.activeSkin = -1;
  state.highestSkinUnlocked = -1;
  resetSkinAbilityCounters();
  state.gamepasses.unlockSkins = false;
  for (const upgrade of upgrades) {
    state.owned[upgrade.id] = 0;
  }
  applyPermanentGamepassUpgrades();
  setMessage(`Rebirth complete. Your multiplier is now x${formatNumber(getMultiplier())}.`);
  render();
  saveGame();
}

function resetState() {
  state.money = 0;
  state.totalEarned = 0;
  state.fishCoins = 0;
  state.rebirths = 0;
  state.activeSkin = -1;
  state.highestSkinUnlocked = -1;
  resetSkinAbilityCounters();
  state.totalClicks = 0;
  state.criticalClicks = 0;
  state.gamepasses = { unlockSkins: false };
  state.achievements = {};
  for (const upgrade of upgrades) {
    state.owned[upgrade.id] = 0;
  }
}

function deleteProgress() {
  const shouldDelete = window.confirm("Delete all Cat Cash Clicker progress?");
  if (!shouldDelete) return;

  resetState();
  localStorage.removeItem(saveKey);
  setMessage("Progress deleted. Click the cat to start earning again.");
  render();
}

function saveProgress() {
  saveGame();
  setMessage("Progress saved.");
  render();
}

function getUnlockedSkinCount() {
  if (state.gamepasses.unlockSkins) return skins.length;
  return skins.filter((skin) => state.totalEarned >= skin.cost).length;
}

function updateUnlockedSkins() {
  const unlockedCount = getUnlockedSkinCount();
  const newestUnlocked = unlockedCount - 1;

  if (newestUnlocked > state.highestSkinUnlocked) {
    state.highestSkinUnlocked = newestUnlocked;
    if (state.activeSkin === -1) {
      state.activeSkin = newestUnlocked;
    }
    setMessage(`Unlocked ${skins[newestUnlocked].name} skin.`);
  }
}

function chooseSkin(index) {
  if (index >= getUnlockedSkinCount()) {
    setMessage(`Earn ${formatMoney(skins[index].cost)} total money to unlock ${skins[index].name}.`);
    return;
  }

  state.activeSkin = index;
  state.happyTimer = 0;
  setMessage(`Equipped ${skins[index].name}.`);
  render();
  saveGame();
}

function buyGamepass(passId) {
  const pass = gamepasses.find((item) => item.id === passId);
  if (state.fishCoins < pass.cost) {
    setMessage(`Need ${(pass.cost - state.fishCoins).toLocaleString()} more fish coins for ${pass.name}.`);
    return;
  }

  if ((pass.permanent || pass.id === "unlockSkins") && state.gamepasses[pass.id]) {
    setMessage(`${pass.name} is already active.`);
    return;
  }

  state.fishCoins -= pass.cost;

  if (pass.id === "unlockSkins") {
    state.gamepasses.unlockSkins = true;
    state.highestSkinUnlocked = skins.length - 1;
    if (state.activeSkin === -1) state.activeSkin = 0;
    setMessage("All skins unlocked.");
  }

  if (pass.id === "doubleClicks") {
    state.gamepasses.doubleClicks = true;
    setMessage("Cat clicks are now doubled.");
  }

  if (pass.id === "doublePassive") {
    state.gamepasses.doublePassive = true;
    setMessage("Auto money is now doubled.");
  }

  if (pass.id === "doubleFishCoins") {
    state.gamepasses.doubleFishCoins = true;
    setMessage("Fish coin clicks now give 2 fish coins.");
  }

  if (pass.id === "billionMoney") {
    addMoney(1_000_000_000);
    setMessage("Added $1B money.");
  }

  if (pass.id === "quadrillionMoney") {
    addMoney(1_000_000_000_000_000);
    setMessage("Added $1Qa money.");
  }

  if (pass.id === "maxRank") {
    state.totalEarned = Math.max(state.totalEarned, ranks[ranks.length - 1].goal);
    updateUnlockedSkins();
    setMessage("Max rank unlocked.");
  }

  if (pass.id === "rebirthPower") {
    state.gamepasses.rebirthPower = true;
    setMessage("Super rebirths unlocked.");
  }

  if (pass.id === "achievementBoost") {
    state.gamepasses.achievementBoost = true;
    setMessage("Achievement rewards are now doubled.");
  }

  if (pass.id === "factoryBundle") {
    for (const upgrade of upgrades.filter((item) => item.type === "factory")) {
      state.owned[upgrade.id] += 1;
    }
    setMessage("Factory starter bundle added 1 of every factory.");
  }

  if (pass.id === "maxLuck") {
    state.gamepasses.maxLuck = true;
    applyPermanentGamepassUpgrades();
    setMessage("All luck upgrades unlocked.");
  }

  if (pass.id === "critPack") {
    state.gamepasses.critPack = true;
    applyPermanentGamepassUpgrades();
    setMessage("Crit starter upgrades unlocked.");
  }

  if (pass.id === "hugeMoney") {
    addMoney(1e21);
    setMessage("Added $1Sx money.");
  }

  if (pass.id === "megaFactoryBundle") {
    for (const upgrade of upgrades.filter((item) => item.type === "factory")) {
      state.owned[upgrade.id] += 3;
    }
    setMessage("Mega factory bundle added 3 of every factory.");
  }

  if (pass.id === "tripleClicks") {
    state.gamepasses.tripleClicks = true;
    setMessage("Cat clicks are now tripled.");
  }

  if (pass.id === "triplePassive") {
    state.gamepasses.triplePassive = true;
    setMessage("Auto money is now tripled.");
  }

  render();
  saveGame();
}

function getCurrentRank() {
  let current = ranks[0];
  let previousGoal = 0;

  for (const rank of ranks) {
    if (state.totalEarned >= rank.goal) {
      previousGoal = rank.goal;
      current = rank;
    } else {
      return { current, next: rank, previousGoal };
    }
  }

  return { current: ranks[ranks.length - 1], next: null, previousGoal };
}

function setMessage(message) {
  messageText.textContent = message;
}

function versionedSrc(src) {
  return `${src}?v=${assetVersion}`;
}

function setCatImage(src) {
  const nextSrc = versionedSrc(src);
  if (!catImage.src.endsWith(nextSrc)) {
    catImage.src = nextSrc;
  }
}

function getUpgradeIconSrc(upgrade) {
  return upgrade.icon || `assets/upgrades/${upgrade.id}.png`;
}

function togglePanel(panelName) {
  const panel = panels[panelName];
  if (!panel) return;

  const isOpening = panel.classList.contains("is-hidden");
  if (!isOpening && panelName === "test") {
    closeTestPanel();
    return;
  }

  panel.classList.toggle("is-hidden", !isOpening);

  if (isOpening) {
    openPanelOrder = openPanelOrder.filter((name) => name !== panelName);
    openPanelOrder.push(panelName);
  } else {
    openPanelOrder = openPanelOrder.filter((name) => name !== panelName);
  }

  updatePanelOrder();
}

function stopForcedTestEvent() {
  if (forcedEventIndex === null) return false;

  forcedEventIndex = null;
  resetSkinAbilityCounters();
  return true;
}

function closeTestPanel() {
  const stoppedEvent = stopForcedTestEvent();
  testPanel.classList.add("is-hidden");
  openPanelOrder = openPanelOrder.filter((name) => name !== "test");
  updatePanelOrder();
  setMessage(stoppedEvent ? "Test event stopped. Game is back to normal." : "Test panel closed.");
  render();
}

function updatePanelOrder() {
  const buttons = {
    fishCoins: fishCoinsMenuButton,
    skins: skinsMenuButton,
    upgrades: upgradesMenuButton,
    gamepasses: gamepassesMenuButton,
    achievements: achievementsMenuButton,
    test: testMenuButton,
  };

  Object.entries(panels).forEach(([name, panel]) => {
    const index = openPanelOrder.indexOf(name);
    panel.style.order = index === -1 ? "" : String(10 + index);
    buttons[name].classList.toggle("active", index !== -1);
  });
}

function render() {
  const rebirthCost = getRebirthCost();
  const rank = getCurrentRank();

  moneyText.textContent = formatMoney(state.money);
  fishCoinsText.textContent = Math.floor(state.fishCoins).toLocaleString();
  perClickText.textContent = formatMoney(getClickPreviewValue());
  perSecondText.textContent = `${formatMoney(getPerSecondValue())}/s`;
  multiplierText.textContent = `x${formatNumber(getMultiplier())}`;
  rebirthText.textContent = state.rebirths.toString();
  critChanceText.textContent = `${Math.round(getCritChance() * 100)}%`;
  luckText.textContent = `x${formatNumber(getLuckMultiplier())}`;
  const eventInfo = getCurrentEventInfo();
  eventNameText.textContent = eventInfo.event ? eventInfo.event.name : "No event";
  eventBonusText.textContent = eventInfo.event ? eventInfo.event.bonus : "Next event is getting ready";
  eventCountdownText.textContent = eventInfo.event
    ? `Ends in ${formatCountdown(eventInfo.remainingMs)}`
    : `Next: ${eventInfo.nextEvent.name} in ${formatCountdown(eventInfo.remainingMs)}`;
  document.body.classList.remove(...eventThemeClasses);
  if (eventInfo.event) {
    document.body.classList.add(`event-${eventInfo.event.theme}`);
  }
  rankText.textContent = `Rank: ${rank.current.name}`;
  skinCountText.textContent = `${getUnlockedSkinCount()} / ${skins.length}`;
  achievementCountText.textContent = `${getClaimedAchievementCount()} / ${achievements.length}`;
  document.body.classList.toggle("cat-food-mode", getActiveSkinName() === "eating cat");

  if (state.activeSkin >= 0) {
    setCatImage(skins[state.activeSkin].src);
    skinNameText.textContent = skins[state.activeSkin].name;
  } else {
    setCatImage(starterCatSrc);
    skinNameText.textContent = "Starter Cat";
  }

  if (rank.next) {
    const span = rank.next.goal - rank.previousGoal;
    const progress = Math.max(0, Math.min(1, (state.totalEarned - rank.previousGoal) / span));
    goalText.textContent = `${formatMoney(rank.next.goal)} goal`;
    goalProgress.style.width = `${progress * 100}%`;
  } else {
    goalText.textContent = "Final rank";
    goalProgress.style.width = "100%";
  }

  rebirthButton.textContent = `Rebirth for x${formatNumber(getMultiplier() + 0.5)} - ${formatMoney(rebirthCost)}`;
  rebirthButton.disabled = state.money < rebirthCost;

  for (const upgrade of upgrades) {
    const card = document.querySelector(`[data-upgrade="${upgrade.id}"]`);
    const cost = getCost(upgrade);
    card.querySelector(".owned").textContent = `Owned: ${state.owned[upgrade.id]}`;
    card.querySelector(".cost").textContent = `Cost: ${formatMoney(cost)}`;
    const maxed = Boolean(upgrade.maxOwned && state.owned[upgrade.id] >= upgrade.maxOwned);
    const button = card.querySelector(".buy-button");
    button.disabled = state.money < cost || maxed;
    button.textContent = maxed ? "Owned" : "Buy";
  }

  for (let index = 0; index < skins.length; index += 1) {
    const skin = skins[index];
    const card = document.querySelector(`[data-skin="${index}"]`);
    const unlocked = index < getUnlockedSkinCount();
    card.classList.toggle("active", state.activeSkin === index);
    card.querySelector(".skin-status").textContent = unlocked
      ? "Unlocked"
      : `Unlocks at ${formatMoney(skin.cost)}`;
    const button = card.querySelector(".skin-button");
    button.disabled = !unlocked || state.activeSkin === index;
    button.textContent = state.activeSkin === index ? "Equipped" : unlocked ? "Equip" : "Locked";
  }

  for (const pass of gamepasses) {
    const card = document.querySelector(`[data-gamepass="${pass.id}"]`);
    const isPermanentOwned = (pass.permanent || pass.id === "unlockSkins") && state.gamepasses[pass.id];
    const button = card.querySelector(".gamepass-button");
    button.disabled = state.fishCoins < pass.cost || isPermanentOwned;
    button.textContent = isPermanentOwned ? "Owned" : "Buy";
  }

  for (const achievement of achievements) {
    const card = document.querySelector(`[data-achievement="${achievement.id}"]`);
    const progress = achievement.getProgress();
    const done = progress >= achievement.goal;
    const claimed = Boolean(state.achievements[achievement.id]);
    const fill = Math.max(0, Math.min(1, progress / achievement.goal));
    const button = card.querySelector(".achievement-button");

    card.classList.toggle("ready", done && !claimed);
    card.classList.toggle("claimed", claimed);
    card.querySelector(".achievement-progress-fill").style.width = `${fill * 100}%`;
    card.querySelector(".achievement-progress-text").textContent =
      `${formatAchievementProgress(progress)} / ${formatAchievementProgress(achievement.goal)}`;
    button.disabled = !done || claimed;
    button.textContent = claimed ? "Claimed" : done ? "Claim" : "Locked";
  }
}

function buildShop() {
  upgradeList.innerHTML = "";

  for (const upgrade of upgrades) {
    const card = document.createElement("article");
    card.className = "upgrade-card";
    card.dataset.upgrade = upgrade.id;

    let gainLabel = `+${formatMoney(upgrade.power)}/s`;
    if (upgrade.type === "click") {
      gainLabel = `+${formatMoney(upgrade.power)} click`;
    }
    if (upgrade.type === "luck") {
      gainLabel = `x${upgrade.power} luck`;
    }
    if (upgrade.type === "critChance") {
      gainLabel = `+${Math.round(upgrade.power * 100)}% crit`;
    }
    if (upgrade.type === "critPower") {
      gainLabel = `+x${formatNumber(upgrade.power)} crit`;
    }

    card.innerHTML = `
      <img class="upgrade-thumb" src="${versionedSrc(getUpgradeIconSrc(upgrade))}" alt="">
      <div class="upgrade-details">
        <h3>${upgrade.name}</h3>
        <p>${upgrade.description}</p>
        <div class="upgrade-meta">
          <span>${upgrade.type === "luck" ? "Luck" : upgrade.type}</span>
          <span>${gainLabel}</span>
          <span class="owned">Owned: 0</span>
          <span class="cost">Cost: ${formatMoney(upgrade.baseCost)}</span>
        </div>
        <button class="buy-button" type="button">Buy</button>
      </div>
    `;

    card
      .querySelector(".buy-button")
      .addEventListener("click", () => buyUpgrade(upgrade.id));
    upgradeList.append(card);
  }
}

function buildSkinList() {
  skinList.innerHTML = "";

  skins.forEach((skin, index) => {
    const card = document.createElement("article");
    card.className = "skin-card";
    card.dataset.skin = index;
    card.innerHTML = `
      <img class="skin-thumb" src="${versionedSrc(skin.src)}" alt="">
      <div>
        <h3>${skin.name}</h3>
        <p class="skin-ability">${getSkinAbilityText(skin.name)}</p>
        <p class="skin-status">Unlocks at ${formatMoney(skin.cost)}</p>
        <button class="skin-button" type="button">Locked</button>
      </div>
    `;
    card
      .querySelector(".skin-button")
      .addEventListener("click", () => chooseSkin(index));
    skinList.append(card);
  });
}

function getSkinAbilityText(name) {
  const abilities = {
    "spinning cat": "+$3 every click.",
    "maxwell cat": "Burnt clicks with flames and +$10.",
    "huh cat": "+$10 per factory every second.",
    "happy cat": "+$1K every 5 seconds.",
    "dancing cat": "Every 10 clicks, 10% chance for $1M.",
    "eating cat": "Food bowl buttons and 40% chance for $5K each click.",
    "screaming cat": "+$1M every click.",
    "hungry cat": "Every 100 clicks, 3% chance for $10B.",
    "disappearing cat": "+$50B every click.",
  };

  return abilities[name] || "No extra ability.";
}

function buildGamepassList() {
  gamepassList.innerHTML = "";

  for (const pass of gamepasses) {
    const card = document.createElement("article");
    card.className = "gamepass-card";
    card.dataset.gamepass = pass.id;
    card.innerHTML = `
      <h3>${pass.name}</h3>
      <p>${pass.description}</p>
      <strong>${pass.cost.toLocaleString()} fish coins</strong>
      <button class="gamepass-button" type="button">Buy</button>
    `;
    card
      .querySelector(".gamepass-button")
      .addEventListener("click", () => buyGamepass(pass.id));
    gamepassList.append(card);
  }
}

function buildAchievementList() {
  achievementList.innerHTML = "";

  for (const achievement of achievements) {
    const card = document.createElement("article");
    card.className = "achievement-card";
    card.dataset.achievement = achievement.id;
    card.innerHTML = `
      <div>
        <h3>${achievement.name}</h3>
        <p>${achievement.description}</p>
        <strong>${achievement.reward.toLocaleString()} fish coins</strong>
        <div class="achievement-progress" aria-hidden="true">
          <span class="achievement-progress-fill"></span>
        </div>
        <span class="achievement-progress-text">0 / 0</span>
      </div>
      <button class="achievement-button" type="button">Locked</button>
    `;
    card
      .querySelector(".achievement-button")
      .addEventListener("click", () => claimAchievement(achievement.id));
    achievementList.append(card);
  }
}

function buildAdminControls() {
  adminEventSelect.innerHTML = events
    .map((event, index) => `<option value="${index}">${event.name}</option>`)
    .join("");
  adminUpgradeSelect.innerHTML = upgrades
    .map((upgrade) => `<option value="${upgrade.id}">${upgrade.name}</option>`)
    .join("");
  adminGamepassSelect.innerHTML = gamepasses
    .map((pass) => `<option value="${pass.id}">${pass.name}</option>`)
    .join("");
  adminAchievementSelect.innerHTML = achievements
    .map((achievement) => `<option value="${achievement.id}">${achievement.name}</option>`)
    .join("");
}

function unlockAdminCommands() {
  if (testCodeInput.value.trim() !== "dingus6165") {
    setMessage("Wrong test code.");
    return;
  }

  adminUnlocked = true;
  testStatusText.textContent = "Unlocked";
  testLogin.classList.add("is-hidden");
  testCommands.classList.remove("is-hidden");
  setMessage("Test admin commands unlocked.");
}

function requireAdmin() {
  if (adminUnlocked) return true;
  setMessage("Enter the test code first.");
  return false;
}

function adminActivateEvent() {
  if (!requireAdmin()) return;
  forcedEventIndex = Number(adminEventSelect.value) || 0;
  setMessage(`Activated ${events[forcedEventIndex].name}.`);
  render();
}

function adminGiveMoney() {
  if (!requireAdmin()) return;
  const amount = parseAdminAmount(adminMoneyInput.value);
  if (!amount) {
    setMessage("Enter a money amount first.");
    return;
  }
  addMoney(amount);
  setMessage(`Admin gave ${formatMoney(amount)}.`);
  render();
  saveGame();
}

function adminGiveFishCoins() {
  if (!requireAdmin()) return;
  const amount = parseAdminAmount(adminFishInput.value);
  if (!amount) {
    setMessage("Enter a fish coin amount first.");
    return;
  }
  state.fishCoins += amount;
  setMessage(`Admin gave ${Math.floor(amount).toLocaleString()} fish coins.`);
  render();
  saveGame();
}

function adminGiveUpgrade() {
  if (!requireAdmin()) return;
  const upgrade = upgrades.find((item) => item.id === adminUpgradeSelect.value);
  if (!upgrade) return;
  state.owned[upgrade.id] += 1;
  setMessage(`Admin gave ${upgrade.name}.`);
  render();
  saveGame();
}

function adminGiveGamepass() {
  if (!requireAdmin()) return;
  const pass = gamepasses.find((item) => item.id === adminGamepassSelect.value);
  if (!pass) return;
  if (pass.id === "unlockSkins") {
    state.gamepasses.unlockSkins = true;
    state.highestSkinUnlocked = skins.length - 1;
    if (state.activeSkin === -1) state.activeSkin = 0;
  } else if (pass.permanent) {
    state.gamepasses[pass.id] = true;
    applyPermanentGamepassUpgrades();
  } else if (pass.id === "billionMoney") {
    addMoney(1_000_000_000);
  } else if (pass.id === "quadrillionMoney") {
    addMoney(1_000_000_000_000_000);
  } else if (pass.id === "hugeMoney") {
    addMoney(1e21);
  } else if (pass.id === "factoryBundle") {
    upgrades.filter((item) => item.type === "factory").forEach((upgrade) => {
      state.owned[upgrade.id] += 1;
    });
  } else if (pass.id === "megaFactoryBundle") {
    upgrades.filter((item) => item.type === "factory").forEach((upgrade) => {
      state.owned[upgrade.id] += 3;
    });
  } else if (pass.id === "maxRank") {
    state.totalEarned = Math.max(state.totalEarned, ranks[ranks.length - 1].goal);
    updateUnlockedSkins();
  }
  setMessage(`Admin gave ${pass.name}.`);
  render();
  saveGame();
}

function adminGiveAchievement() {
  if (!requireAdmin()) return;
  const achievement = achievements.find((item) => item.id === adminAchievementSelect.value);
  if (!achievement) return;
  state.achievements[achievement.id] = true;
  setMessage(`Admin gave ${achievement.name}.`);
  render();
  saveGame();
}

function getClaimedAchievementCount() {
  return achievements.filter((achievement) => state.achievements[achievement.id]).length;
}

function formatAchievementProgress(value) {
  if (value >= 1000) return formatMoney(value).replace("$", "");
  return Math.floor(value).toLocaleString();
}

function saveGame() {
  localStorage.setItem(saveKey, JSON.stringify({
    money: state.money,
    totalEarned: state.totalEarned,
    fishCoins: state.fishCoins,
    rebirths: state.rebirths,
    activeSkin: state.activeSkin,
    highestSkinUnlocked: state.highestSkinUnlocked,
    totalClicks: state.totalClicks,
    criticalClicks: state.criticalClicks,
    dancingClicks: state.dancingClicks,
    hungryClicks: state.hungryClicks,
    happyTimer: state.happyTimer,
    gamepasses: state.gamepasses,
    achievements: state.achievements,
    owned: state.owned,
    savedAt: Date.now(),
  }));
}

function loadGame() {
  const saved = localStorage.getItem(saveKey);
  if (!saved) return;

  try {
    const parsed = JSON.parse(saved);
    state.money = Number(parsed.money) || 0;
    state.totalEarned = Number(parsed.totalEarned) || state.money;
    state.fishCoins = Number(parsed.fishCoins) || 0;
    state.rebirths = Number(parsed.rebirths) || 0;
    state.totalClicks = Number(parsed.totalClicks) || 0;
    state.criticalClicks = Number(parsed.criticalClicks) || 0;
    state.dancingClicks = Number(parsed.dancingClicks) || 0;
    state.hungryClicks = Number(parsed.hungryClicks) || 0;
    state.happyTimer = Number(parsed.happyTimer) || 0;
    state.eventDropTimer = 0;
    state.eventRenderTimer = 0;
    for (const pass of gamepasses) {
      if (pass.permanent || pass.id === "unlockSkins") {
        state.gamepasses[pass.id] = Boolean(parsed.gamepasses?.[pass.id]);
      }
    }
    state.achievements = parsed.achievements && typeof parsed.achievements === "object"
      ? parsed.achievements
      : {};
    state.activeSkin = Number.isInteger(parsed.activeSkin) ? parsed.activeSkin : -1;
    state.highestSkinUnlocked = Number.isInteger(parsed.highestSkinUnlocked)
      ? parsed.highestSkinUnlocked
      : getUnlockedSkinCount() - 1;
    if (state.activeSkin >= getUnlockedSkinCount()) {
      state.activeSkin = getUnlockedSkinCount() - 1;
    }
    for (const upgrade of upgrades) {
      state.owned[upgrade.id] = Number(parsed.owned?.[upgrade.id]) || 0;
    }
    applyPermanentGamepassUpgrades();
    setMessage("Saved game loaded.");
  } catch {
    localStorage.removeItem(saveKey);
  }
}

function gameLoop(now) {
  const seconds = Math.min((now - state.lastTick) / 1000, 0.25);
  state.lastTick = now;
  let shouldRender = false;

  const passiveIncome = getPerSecondValue() * seconds;
  if (passiveIncome > 0) {
    addMoney(passiveIncome);
    shouldRender = true;
  }

  state.eventRenderTimer += seconds;
  if (state.eventRenderTimer >= 1) {
    state.eventRenderTimer = 0;
    shouldRender = true;
  }

  const currentEvent = getCurrentEventInfo().event;
  if (currentEvent?.rain) {
    state.eventCoinTimer += seconds;
    if (state.eventCoinTimer >= 0.18) {
      state.eventCoinTimer = 0;
      showCashCoinDrop();
    }

    state.eventDropTimer += seconds;
    if (state.eventDropTimer >= 3) {
      state.eventDropTimer = 0;
      const rainMoney = Math.max(getClickPreviewValue() * 25, 1000);
      addMoney(rainMoney);
      showEventDrop(`+${formatMoney(rainMoney)}`);
      setMessage(`Cash Rain dropped ${formatMoney(rainMoney)}.`);
      shouldRender = true;
    }
  } else if (state.eventDropTimer !== 0) {
    state.eventDropTimer = 0;
    state.eventCoinTimer = 0;
  }

  if (currentEvent?.theme === "candy-crazy") {
    state.eventCandyTimer += seconds;
    if (state.eventCandyTimer >= 0.2) {
      state.eventCandyTimer = 0;
      showCandyDrop();
    }
  } else if (state.eventCandyTimer !== 0) {
    state.eventCandyTimer = 0;
  }

  if (currentEvent?.theme === "golden-fish-rush") {
    state.eventFishTimer += seconds;
    if (state.eventFishTimer >= 0.7) {
      state.eventFishTimer = 0;
      showGoldenFish();
    }
  } else if (state.eventFishTimer !== 0) {
    state.eventFishTimer = 0;
  }

  if (currentEvent?.theme === "infinity-dimension") {
    state.dimensionTimer += seconds;
    if (state.dimensionTimer >= 0.65) {
      state.dimensionTimer = 0;
      showTimeMachine();
    }
  } else if (state.dimensionTimer !== 0) {
    state.dimensionTimer = 0;
  }

  if (currentEvent?.theme === "critical-storm") {
    state.stormRainTimer += seconds;
    while (state.stormRainTimer >= 0.035) {
      state.stormRainTimer -= 0.035;
      showStormRain();
    }

    state.lightningTimer += seconds;
    if (state.lightningTimer >= 10) {
      state.lightningTimer = 0;
      triggerLightning();
    }
  } else if (state.stormRainTimer !== 0 || state.lightningTimer !== 0) {
    state.stormRainTimer = 0;
    state.lightningTimer = 0;
    document.body.classList.remove("lightning-strike");
  }

  if (currentEvent?.theme === "snow-storm") {
    state.snowTimer += seconds;
    while (state.snowTimer >= 0.08) {
      state.snowTimer -= 0.08;
      showSnowDrop();
    }
  } else if (state.snowTimer !== 0) {
    state.snowTimer = 0;
  }

  if (getActiveSkinName() === "happy cat") {
    state.happyTimer += seconds;
    if (state.happyTimer >= 5) {
      const payouts = Math.floor(state.happyTimer / 5);
      const happyIncome = payouts * 1000;
      state.happyTimer -= payouts * 5;
      addMoney(happyIncome);
      setMessage(`Happy cat gave ${formatMoney(happyIncome)}.`);
      shouldRender = true;
    }
  } else if (state.happyTimer !== 0) {
    state.happyTimer = 0;
  }

  if (shouldRender) {
    render();
  }

  requestAnimationFrame(gameLoop);
}

catButton.addEventListener("click", clickCat);
fishCoinButton.addEventListener("click", earnFishCoin);
rebirthButton.addEventListener("click", rebirth);
saveProgressButton.addEventListener("click", saveProgress);
deleteProgressButton.addEventListener("click", deleteProgress);
fishCoinsMenuButton.addEventListener("click", () => togglePanel("fishCoins"));
skinsMenuButton.addEventListener("click", () => togglePanel("skins"));
upgradesMenuButton.addEventListener("click", () => togglePanel("upgrades"));
gamepassesMenuButton.addEventListener("click", () => togglePanel("gamepasses"));
achievementsMenuButton.addEventListener("click", () => togglePanel("achievements"));
testMenuButton.addEventListener("click", () => togglePanel("test"));
testCloseButton.addEventListener("click", closeTestPanel);
testUnlockButton.addEventListener("click", unlockAdminCommands);
testCodeInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") unlockAdminCommands();
});
adminEventButton.addEventListener("click", adminActivateEvent);
adminMoneyButton.addEventListener("click", adminGiveMoney);
adminFishButton.addEventListener("click", adminGiveFishCoins);
adminUpgradeButton.addEventListener("click", adminGiveUpgrade);
adminGamepassButton.addEventListener("click", adminGiveGamepass);
adminAchievementButton.addEventListener("click", adminGiveAchievement);
setInterval(saveGame, 5000);

buildShop();
buildSkinList();
buildGamepassList();
buildAchievementList();
buildAdminControls();
panels.fishCoins = fishCoinsPanel;
panels.skins = skinsPanel;
panels.upgrades = upgradesPanel;
panels.gamepasses = gamepassesPanel;
panels.achievements = achievementsPanel;
panels.test = testPanel;
loadGame();
updateUnlockedSkins();
updatePanelOrder();
render();
requestAnimationFrame(gameLoop);
