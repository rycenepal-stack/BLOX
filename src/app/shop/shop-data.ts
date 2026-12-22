// Selling prices in NPR. Never put cost prices in this repo: it is public.
// A product without a price shows "Price soon" and cannot be ordered.
// To open a new game: add an entry to `games`. Give it a `parent` to list it inside another game.
export type Product = { id: string; name: string; icon?: string; price?: number; soldOut?: boolean };
export type Section = { id: string; title: string; layout: 'pack' | 'tile' | 'row'; products: Product[] };
export type Game = {
  slug: string;
  name: string;
  theme: string; // colours live in theme.css
  blurb: string;
  parent?: string;
  icon?: string;
  idLabel?: string; // what checkout asks for; children use their parent's
  sections: Section[];
};

export const games: Game[] = [
  {
    slug: "roblox",
    name: "Roblox",
    theme: "roblox",
    idLabel: "Roblox username",
    blurb: "Robux packs, plus fruits, passes and skins for the games inside.",
    sections: [
      {
        id: "robux-web",
        title: "Robux by website or gift card",
        layout: "pack",
        products: [
          { id: "robux-web-270", name: "270 Robux", price: 690 },
          { id: "robux-web-500", name: "500 Robux", price: 1050 },
          { id: "robux-web-1-000", name: "1,000 Robux", price: 1950 },
          { id: "robux-web-1-500", name: "1,500 Robux", price: 2850 },
          { id: "robux-web-2-000", name: "2,000 Robux", price: 3750 },
          { id: "robux-web-3-625", name: "3,625 Robux", price: 6460 },
          { id: "robux-web-5-250", name: "5,250 Robux", price: 9160 },
          { id: "robux-web-11-000", name: "11,000 Robux", price: 18160 },
          { id: "robux-web-24-000", name: "24,000 Robux", price: 36160 },
        ],
      },
      {
        id: "robux-app",
        title: "Robux by mobile app",
        layout: "pack",
        products: [
          { id: "robux-app-40", name: "40 Robux", price: 240 },
          { id: "robux-app-80", name: "80 Robux", price: 330 },
          { id: "robux-app-240", name: "240 Robux", price: 690 },
          { id: "robux-app-400", name: "400 Robux", price: 1050 },
          { id: "robux-app-800", name: "800 Robux", price: 1950 },
          { id: "robux-app-1-200", name: "1,200 Robux", price: 2850 },
          { id: "robux-app-1-700", name: "1,700 Robux", price: 3750 },
          { id: "robux-app-3-150", name: "3,150 Robux", price: 6460 },
          { id: "robux-app-4-500", name: "4,500 Robux", price: 9160 },
          { id: "robux-app-10-000", name: "10,000 Robux", price: 18160 },
          { id: "robux-app-22-500", name: "22,500 Robux", price: 36160 },
        ],
      },
    ],
  },
  {
    slug: "pubg",
    name: "PUBG Mobile",
    theme: "pubg",
    idLabel: "PUBG character ID",
    blurb: "UC sent to your character ID.",
    sections: [
      {
        id: "uc",
        title: "UC packs",
        layout: "pack",
        products: [
          { id: "uc-60", name: "60 UC" },
          { id: "uc-325", name: "325 UC" },
          { id: "uc-660", name: "660 UC" },
          { id: "uc-1800", name: "1,800 UC" },
          { id: "uc-3850", name: "3,850 UC" },
          { id: "uc-8100", name: "8,100 UC" },
        ],
      },
    ],
  },
  {
    slug: "mlbb",
    name: "Mobile Legends",
    theme: "mlbb",
    idLabel: "MLBB user ID and zone ID",
    blurb: "Diamonds and weekly passes for your account.",
    sections: [
      {
        id: "mlbb-diamonds",
        title: "Diamond packs",
        layout: "pack",
        products: [
          { id: "mlbb-86", name: "86 Diamonds" },
          { id: "mlbb-172", name: "172 Diamonds" },
          { id: "mlbb-257", name: "257 Diamonds" },
          { id: "mlbb-706", name: "706 Diamonds" },
          { id: "mlbb-2195", name: "2,195 Diamonds" },
        ],
      },
      {
        id: "mlbb-passes",
        title: "Passes",
        layout: "row",
        products: [
          { id: "mlbb-weekly-diamond-pass", name: "Weekly Diamond Pass" },
          { id: "mlbb-twilight-pass", name: "Twilight Pass" },
        ],
      },
    ],
  },
  {
    slug: "free-fire",
    name: "Free Fire",
    theme: "ff",
    idLabel: "Free Fire UID",
    blurb: "Diamonds and memberships sent to your UID.",
    sections: [
      {
        id: "ff-diamonds",
        title: "Diamond packs",
        layout: "pack",
        products: [
          { id: "ff-115", name: "115 Diamonds" },
          { id: "ff-240", name: "240 Diamonds" },
          { id: "ff-610", name: "610 Diamonds" },
          { id: "ff-1240", name: "1,240 Diamonds" },
          { id: "ff-2530", name: "2,530 Diamonds" },
        ],
      },
      {
        id: "ff-members",
        title: "Memberships",
        layout: "row",
        products: [
          { id: "ff-weekly-membership", name: "Weekly Membership" },
          { id: "ff-monthly-membership", name: "Monthly Membership" },
        ],
      },
    ],
  },
  {
    slug: "blox-fruits",
    name: "Blox Fruits",
    parent: "roblox",
    theme: "fruits",
    icon: "🐉",
    blurb: "Permanent fruits, gamepasses, physical fruits and skins.",
    sections: [
      {
        id: "perm-mythical",
        title: "Mythical perms",
        layout: "tile",
        products: [
          { id: "perm-dragon", name: "Dragon", icon: "🐉", price: 4350 },
          { id: "perm-control", name: "Control", icon: "🎮", price: 3510 },
          { id: "perm-kitsune", name: "Kitsune", icon: "🦊", price: 3510 },
          { id: "perm-magnet", name: "Magnet", icon: "🧲", price: 3070 },
          { id: "perm-yeti", name: "Yeti", icon: "❄️", price: 2670 },
          { id: "perm-tiger", name: "Tiger", icon: "🐯", price: 2670 },
          { id: "perm-spirit", name: "Spirit", icon: "👻", price: 2290 },
          { id: "perm-gas", name: "Gas", icon: "💨", price: 2230 },
          { id: "perm-venom", name: "Venom", icon: "☠️", price: 2190 },
          { id: "perm-shadow", name: "Shadow", icon: "🌑", price: 2170 },
          { id: "perm-dough", name: "Dough", icon: "🍞", price: 2150 },
          { id: "perm-t-rex", name: "T-Rex", icon: "🦖", price: 2110 },
          { id: "perm-mammoth", name: "Mammoth", icon: "🦣", price: 2110 },
          { id: "perm-gravity", name: "Gravity", icon: "🪐", price: 2070 },
        ],
      },
      {
        id: "perm-legendary",
        title: "Legendary perms",
        layout: "tile",
        products: [
          { id: "perm-blizzard", name: "Blizzard", icon: "🌨️", price: 2030 },
          { id: "perm-pain", name: "Pain", icon: "💢", price: 1980 },
          { id: "perm-lightning", name: "Lightning", icon: "⚡", price: 1900 },
          { id: "perm-portal", name: "Portal", icon: "🌀", price: 1810 },
          { id: "perm-phoenix", name: "Phoenix", icon: "🔥", price: 1810 },
          { id: "perm-sound", name: "Sound", icon: "🎵", price: 1730 },
          { id: "perm-spider", name: "Spider", icon: "🕷️", price: 1650 },
          { id: "perm-creation", name: "Creation", icon: "🪄", price: 1610 },
          { id: "perm-love", name: "Love", icon: "💖", price: 1570 },
          { id: "perm-buddha", name: "Buddha", icon: "🧘", price: 1530 },
          { id: "perm-quake", name: "Quake", icon: "💥", price: 1400 },
        ],
      },
      {
        id: "perm-rare",
        title: "Rare perms",
        layout: "tile",
        products: [
          { id: "perm-magma", name: "Magma", icon: "🌋", price: 1230 },
          { id: "perm-ghost", name: "Ghost", icon: "💊", price: 1210 },
          { id: "perm-rubber", name: "Rubber", icon: "🪃", price: 1150 },
          { id: "perm-light", name: "Light", icon: "✨", price: 1070 },
          { id: "perm-diamond", name: "Diamond", icon: "💎", price: 980 },
          { id: "perm-falcon", name: "Falcon", icon: "🦅", price: 960 },
          { id: "perm-dark", name: "Dark", icon: "🌙", price: 940 },
        ],
      },
      {
        id: "perm-uncommon",
        title: "Uncommon perms",
        layout: "tile",
        products: [
          { id: "perm-barrier", name: "Barrier", icon: "🛡️", price: 880 },
          { id: "perm-sand", name: "Sand", icon: "🏜️", price: 860 },
          { id: "perm-ice", name: "Ice", icon: "🧊", price: 780 },
          { id: "perm-flame", name: "Flame", icon: "🔥", price: 610 },
          { id: "perm-spike", name: "Spike", icon: "🕸️", price: 470 },
          { id: "perm-smoke", name: "Smoke", icon: "🌫️", price: 360 },
        ],
      },
      {
        id: "perm-common",
        title: "Common perms",
        layout: "tile",
        products: [
          { id: "perm-bomb", name: "Bomb", icon: "💣", price: 330 },
          { id: "perm-spring", name: "Spring", icon: "🌀", price: 300 },
          { id: "perm-blade", name: "Blade", icon: "🪓", price: 240 },
          { id: "perm-spin", name: "Spin", icon: "🌪️", price: 210 },
          { id: "perm-rocket", name: "Rocket", icon: "🚀", price: 200 },
        ],
      },
      {
        id: "gamepasses",
        title: "Gamepasses",
        layout: "row",
        products: [
          { id: "gamepass-fruit-notifier", name: "Fruit Notifier", price: 2400 },
          { id: "gamepass-dark-blade", name: "Dark Blade", price: 1150 },
          { id: "gamepass-2x-money", name: "2x Money", price: 530 },
          { id: "gamepass-2x-mastery", name: "2x Mastery", price: 530 },
          { id: "gamepass-fruit-storage", name: "Fruit Storage", price: 490 },
          { id: "gamepass-2x-drop-chance", name: "2x Drop Chance", price: 440 },
          { id: "gamepass-fast-boats", name: "Fast Boats", price: 440 },
        ],
      },
      {
        id: "physical",
        title: "Physical fruits",
        layout: "tile",
        products: [
          { id: "physical-kitsune", name: "Kitsune", icon: "🦊", price: 700 },
          { id: "physical-magnet", name: "Magnet", icon: "🧲", price: 680 },
          { id: "physical-venom", name: "Venom", icon: "☠️", price: 350 },
          { id: "physical-yeti", name: "Yeti", icon: "❄️", price: 340 },
          { id: "physical-control", name: "Control", icon: "🎮", price: 330 },
          { id: "physical-tiger", name: "Tiger", icon: "🐯", price: 330 },
          { id: "physical-gas", name: "Gas", icon: "💨", price: 300 },
          { id: "physical-2x-mochi", name: "2x Mochi", icon: "🍡", price: 270, soldOut: true },
          { id: "physical-2x-lightning", name: "2x Lightning", icon: "⚡", price: 250, soldOut: true },
          { id: "physical-2x-portal", name: "2x Portal", icon: "🌀", price: 250, soldOut: true },
        ],
      },
      {
        id: "skins",
        title: "Skins",
        layout: "tile",
        products: [
          { id: "skin-ember-dragon", name: "Ember Dragon", icon: "🐉", price: 5750 },
          { id: "skin-arcsteel-magnet", name: "Arcsteel Magnet", icon: "🧲", price: 2950 },
          { id: "skin-east-west-dragon", name: "East / West Dragon", icon: "🐲", price: 2550 },
          { id: "skin-divine-portal", name: "Divine Portal", icon: "🌀", price: 1950 },
          { id: "skin-werewolf", name: "Werewolf", icon: "🐺", price: 1200 },
          { id: "skin-fiend-yeti", name: "Fiend Yeti", icon: "❄️", price: 1200 },
          { id: "skin-hellfire-gas", name: "Hellfire Gas", icon: "💨", price: 350 },
        ],
      },
    ],
  },
  {
    slug: "grow-a-garden",
    name: "Grow a Garden",
    parent: "roblox",
    theme: "roblox",
    icon: "🌱",
    blurb: "Not on sale yet.",
    sections: [
      {
        id: "grow-a-garden-passes",
        title: "Gamepasses",
        layout: "row",
        products: [],
      },
      {
        id: "grow-a-garden-items",
        title: "Pets and seeds",
        layout: "tile",
        products: [],
      },
    ],
  },
  {
    slug: "steal-a-brainrot",
    name: "Steal a Brainrot",
    parent: "roblox",
    theme: "roblox",
    icon: "🧠",
    blurb: "Not on sale yet.",
    sections: [
      {
        id: "steal-a-brainrot-passes",
        title: "Gamepasses",
        layout: "row",
        products: [],
      },
      {
        id: "steal-a-brainrot-items",
        title: "Brainrots",
        layout: "tile",
        products: [],
      },
    ],
  },
  {
    slug: "adopt-me",
    name: "Adopt Me",
    parent: "roblox",
    theme: "roblox",
    icon: "🐶",
    blurb: "Not on sale yet.",
    sections: [
      {
        id: "adopt-me-passes",
        title: "Gamepasses",
        layout: "row",
        products: [],
      },
      {
        id: "adopt-me-items",
        title: "Pets",
        layout: "tile",
        products: [],
      },
    ],
  },
  {
    slug: "blade-ball",
    name: "Blade Ball",
    parent: "roblox",
    theme: "roblox",
    icon: "⚔️",
    blurb: "Not on sale yet.",
    sections: [
      {
        id: "blade-ball-passes",
        title: "Gamepasses",
        layout: "row",
        products: [],
      },
      {
        id: "blade-ball-items",
        title: "Swords",
        layout: "tile",
        products: [],
      },
    ],
  },
];

export const mainGames = games.filter((g) => !g.parent);
export const childrenOf = (slug: string) => games.filter((g) => g.parent === slug);
export const isOpen = (g: Game) => g.sections.some((s) => s.products.some((p) => p.price));

export const allProducts = games.flatMap((game) =>
  game.sections.flatMap((section) => section.products.map((p) => ({ ...p, game, section: section.title })))
);

export const rs = (n: number) => `Rs ${n.toLocaleString('en-IN')}`;
