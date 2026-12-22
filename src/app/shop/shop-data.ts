// Selling prices in NPR. Never put cost prices in this repo: it is public.
// Every node and product below gets its own page; the URL is the slugs joined together.
// A product without a price shows "Price coming soon" and cannot be ordered.
export type Product = { id: string; slug: string; name: string; art?: string; group?: string; price?: number; soldOut?: boolean };
export type Node = {
  slug: string;
  name: string;
  art: string; // file name in public/art
  blurb: string;
  idLabel?: string; // top-level games only: what checkout asks for
  children?: Node[];
  products?: Product[];
};

export const catalog: Node[] = [
  {
    slug: "roblox",
    name: "Roblox",
    art: "coins",
    blurb: "Robux, plus fruits, passes and skins for the games you play.",
    idLabel: "Roblox username",
    children: [
      {
        slug: "robux",
        name: "Robux",
        art: "coins",
        blurb: "Added by website or gift card.",
        products: [
          { id: "robux-web-270", slug: "270-robux", name: "270 Robux", price: 690 },
          { id: "robux-web-500", slug: "500-robux", name: "500 Robux", price: 1050 },
          { id: "robux-web-1-000", slug: "1000-robux", name: "1,000 Robux", price: 1950 },
          { id: "robux-web-1-500", slug: "1500-robux", name: "1,500 Robux", price: 2850 },
          { id: "robux-web-2-000", slug: "2000-robux", name: "2,000 Robux", price: 3750 },
          { id: "robux-web-3-625", slug: "3625-robux", name: "3,625 Robux", price: 6460 },
          { id: "robux-web-5-250", slug: "5250-robux", name: "5,250 Robux", price: 9160 },
          { id: "robux-web-11-000", slug: "11000-robux", name: "11,000 Robux", price: 18160 },
          { id: "robux-web-24-000", slug: "24000-robux", name: "24,000 Robux", price: 36160 },
        ],
      },
      {
        slug: "robux-mobile",
        name: "Robux on mobile",
        art: "onecoin",
        blurb: "Bought through the mobile app.",
        products: [
          { id: "robux-app-40", slug: "40-robux", name: "40 Robux", price: 240 },
          { id: "robux-app-80", slug: "80-robux", name: "80 Robux", price: 330 },
          { id: "robux-app-240", slug: "240-robux", name: "240 Robux", price: 690 },
          { id: "robux-app-400", slug: "400-robux", name: "400 Robux", price: 1050 },
          { id: "robux-app-800", slug: "800-robux", name: "800 Robux", price: 1950 },
          { id: "robux-app-1-200", slug: "1200-robux", name: "1,200 Robux", price: 2850 },
          { id: "robux-app-1-700", slug: "1700-robux", name: "1,700 Robux", price: 3750 },
          { id: "robux-app-3-150", slug: "3150-robux", name: "3,150 Robux", price: 6460 },
          { id: "robux-app-4-500", slug: "4500-robux", name: "4,500 Robux", price: 9160 },
          { id: "robux-app-10-000", slug: "10000-robux", name: "10,000 Robux", price: 18160 },
          { id: "robux-app-22-500", slug: "22500-robux", name: "22,500 Robux", price: 36160 },
        ],
      },
      {
        slug: "blox-fruits",
        name: "Blox Fruits",
        art: "fruit-dragon",
        blurb: "Permanent fruits, gamepasses, physical fruits and skins.",
        children: [
          {
            slug: "permanent-fruits",
            name: "Permanent fruits",
            art: "fruit-kitsune",
            blurb: "Yours for good, on your account.",
            products: [
              { id: "perm-dragon", slug: "dragon", name: "Dragon", art: "fruit-dragon", group: "Mythical", price: 4350 },
              { id: "perm-control", slug: "control", name: "Control", art: "fruit-control", group: "Mythical", price: 3510 },
              { id: "perm-kitsune", slug: "kitsune", name: "Kitsune", art: "fruit-kitsune", group: "Mythical", price: 3510 },
              { id: "perm-magnet", slug: "magnet", name: "Magnet", art: "fruit-magnet", group: "Mythical", price: 3070 },
              { id: "perm-yeti", slug: "yeti", name: "Yeti", art: "fruit-yeti", group: "Mythical", price: 2670 },
              { id: "perm-tiger", slug: "tiger", name: "Tiger", art: "fruit-tiger", group: "Mythical", price: 2670 },
              { id: "perm-spirit", slug: "spirit", name: "Spirit", art: "fruit-spirit", group: "Mythical", price: 2290 },
              { id: "perm-gas", slug: "gas", name: "Gas", art: "fruit-gas", group: "Mythical", price: 2230 },
              { id: "perm-venom", slug: "venom", name: "Venom", art: "fruit-venom", group: "Mythical", price: 2190 },
              { id: "perm-shadow", slug: "shadow", name: "Shadow", art: "fruit-shadow", group: "Mythical", price: 2170 },
              { id: "perm-dough", slug: "dough", name: "Dough", art: "fruit-dough", group: "Mythical", price: 2150 },
              { id: "perm-t-rex", slug: "t-rex", name: "T-Rex", art: "fruit-t-rex", group: "Mythical", price: 2110 },
              { id: "perm-mammoth", slug: "mammoth", name: "Mammoth", art: "fruit-mammoth", group: "Mythical", price: 2110 },
              { id: "perm-gravity", slug: "gravity", name: "Gravity", art: "fruit-gravity", group: "Mythical", price: 2070 },
              { id: "perm-blizzard", slug: "blizzard", name: "Blizzard", art: "fruit-blizzard", group: "Legendary", price: 2030 },
              { id: "perm-pain", slug: "pain", name: "Pain", art: "fruit-pain", group: "Legendary", price: 1980 },
              { id: "perm-lightning", slug: "lightning", name: "Lightning", art: "fruit-lightning", group: "Legendary", price: 1900 },
              { id: "perm-portal", slug: "portal", name: "Portal", art: "fruit-portal", group: "Legendary", price: 1810 },
              { id: "perm-phoenix", slug: "phoenix", name: "Phoenix", art: "fruit-phoenix", group: "Legendary", price: 1810 },
              { id: "perm-sound", slug: "sound", name: "Sound", art: "fruit-sound", group: "Legendary", price: 1730 },
              { id: "perm-spider", slug: "spider", name: "Spider", art: "fruit-spider", group: "Legendary", price: 1650 },
              { id: "perm-creation", slug: "creation", name: "Creation", art: "fruit-creation", group: "Legendary", price: 1610 },
              { id: "perm-love", slug: "love", name: "Love", art: "fruit-love", group: "Legendary", price: 1570 },
              { id: "perm-buddha", slug: "buddha", name: "Buddha", art: "fruit-buddha", group: "Legendary", price: 1530 },
              { id: "perm-quake", slug: "quake", name: "Quake", art: "fruit-quake", group: "Legendary", price: 1400 },
              { id: "perm-magma", slug: "magma", name: "Magma", art: "fruit-magma", group: "Rare", price: 1230 },
              { id: "perm-ghost", slug: "ghost", name: "Ghost", art: "fruit-ghost", group: "Rare", price: 1210 },
              { id: "perm-rubber", slug: "rubber", name: "Rubber", art: "fruit-rubber", group: "Rare", price: 1150 },
              { id: "perm-light", slug: "light", name: "Light", art: "fruit-light", group: "Rare", price: 1070 },
              { id: "perm-diamond", slug: "diamond", name: "Diamond", art: "fruit-diamond", group: "Rare", price: 980 },
              { id: "perm-falcon", slug: "falcon", name: "Falcon", art: "fruit-falcon", group: "Rare", price: 960 },
              { id: "perm-dark", slug: "dark", name: "Dark", art: "fruit-dark", group: "Rare", price: 940 },
              { id: "perm-barrier", slug: "barrier", name: "Barrier", art: "fruit-barrier", group: "Uncommon", price: 880 },
              { id: "perm-sand", slug: "sand", name: "Sand", art: "fruit-sand", group: "Uncommon", price: 860 },
              { id: "perm-ice", slug: "ice", name: "Ice", art: "fruit-ice", group: "Uncommon", price: 780 },
              { id: "perm-flame", slug: "flame", name: "Flame", art: "fruit-flame", group: "Uncommon", price: 610 },
              { id: "perm-spike", slug: "spike", name: "Spike", art: "fruit-spike", group: "Uncommon", price: 470 },
              { id: "perm-smoke", slug: "smoke", name: "Smoke", art: "fruit-smoke", group: "Uncommon", price: 360 },
              { id: "perm-bomb", slug: "bomb", name: "Bomb", art: "fruit-bomb", group: "Common", price: 330 },
              { id: "perm-spring", slug: "spring", name: "Spring", art: "fruit-spring", group: "Common", price: 300 },
              { id: "perm-blade", slug: "blade", name: "Blade", art: "fruit-blade", group: "Common", price: 240 },
              { id: "perm-spin", slug: "spin", name: "Spin", art: "fruit-spin", group: "Common", price: 210 },
              { id: "perm-rocket", slug: "rocket", name: "Rocket", art: "fruit-rocket", group: "Common", price: 200 },
            ],
          },
          {
            slug: "gamepasses",
            name: "Gamepasses",
            art: "pass-dark-blade",
            blurb: "Boosts, storage and the Dark Blade.",
            products: [
              { id: "gamepass-fruit-notifier", slug: "fruit-notifier", name: "Fruit Notifier", art: "pass-fruit-notifier", price: 2400 },
              { id: "gamepass-dark-blade", slug: "dark-blade", name: "Dark Blade", art: "pass-dark-blade", price: 1150 },
              { id: "gamepass-2x-money", slug: "2x-money", name: "2x Money", art: "pass-2x-money", price: 530 },
              { id: "gamepass-2x-mastery", slug: "2x-mastery", name: "2x Mastery", art: "pass-2x-mastery", price: 530 },
              { id: "gamepass-fruit-storage", slug: "fruit-storage", name: "Fruit Storage", art: "pass-fruit-storage", price: 490 },
              { id: "gamepass-2x-drop-chance", slug: "2x-drop-chance", name: "2x Drop Chance", art: "pass-2x-drop-chance", price: 440 },
              { id: "gamepass-fast-boats", slug: "fast-boats", name: "Fast Boats", art: "pass-fast-boats", price: 440 },
            ],
          },
          {
            slug: "physical-fruits",
            name: "Physical fruits",
            art: "fruit-tiger",
            blurb: "Traded to you in game.",
            products: [
              { id: "physical-kitsune", slug: "kitsune", name: "Kitsune", art: "fruit-kitsune", price: 700 },
              { id: "physical-magnet", slug: "magnet", name: "Magnet", art: "fruit-magnet", price: 680 },
              { id: "physical-venom", slug: "venom", name: "Venom", art: "fruit-venom", price: 350 },
              { id: "physical-yeti", slug: "yeti", name: "Yeti", art: "fruit-yeti", price: 340 },
              { id: "physical-control", slug: "control", name: "Control", art: "fruit-control", price: 330 },
              { id: "physical-tiger", slug: "tiger", name: "Tiger", art: "fruit-tiger", price: 330 },
              { id: "physical-gas", slug: "gas", name: "Gas", art: "fruit-gas", price: 300 },
              { id: "physical-2x-mochi", slug: "2x-mochi", name: "2x Mochi", art: "fruit-dough", price: 270, soldOut: true },
              { id: "physical-2x-lightning", slug: "2x-lightning", name: "2x Lightning", art: "fruit-lightning", price: 250, soldOut: true },
              { id: "physical-2x-portal", slug: "2x-portal", name: "2x Portal", art: "fruit-portal", price: 250, soldOut: true },
            ],
          },
          {
            slug: "skins",
            name: "Skins",
            art: "skin-divine-portal",
            blurb: "Limited looks for fruits you own.",
            products: [
              { id: "skin-ember-dragon", slug: "ember-dragon", name: "Ember Dragon", art: "skin-ember-dragon", price: 5750 },
              { id: "skin-arcsteel-magnet", slug: "arcsteel-magnet", name: "Arcsteel Magnet", art: "skin-arcsteel-magnet", price: 2950 },
              { id: "skin-east-west-dragon", slug: "east-west-dragon", name: "East / West Dragon", art: "skin-east-west-dragon", price: 2550 },
              { id: "skin-divine-portal", slug: "divine-portal", name: "Divine Portal", art: "skin-divine-portal", price: 1950 },
              { id: "skin-werewolf", slug: "werewolf", name: "Werewolf", art: "skin-werewolf", price: 1200 },
              { id: "skin-fiend-yeti", slug: "fiend-yeti", name: "Fiend Yeti", art: "skin-fiend-yeti", price: 1200 },
              { id: "skin-hellfire-gas", slug: "hellfire-gas", name: "Hellfire Gas", art: "skin-hellfire-gas", price: 350 },
            ],
          },
        ],
      },
      {
        slug: "grow-a-garden",
        name: "Grow a Garden",
        art: "card",
        blurb: "Not open yet.",
        children: [
          {
            slug: "gamepasses",
            name: "Gamepasses",
            art: "card",
            blurb: "",
            products: [],
          },
          {
            slug: "pets-and-seeds",
            name: "Pets and seeds",
            art: "crate",
            blurb: "",
            products: [],
          },
        ],
      },
      {
        slug: "steal-a-brainrot",
        name: "Steal a Brainrot",
        art: "card",
        blurb: "Not open yet.",
        children: [
          {
            slug: "gamepasses",
            name: "Gamepasses",
            art: "card",
            blurb: "",
            products: [],
          },
          {
            slug: "brainrots",
            name: "Brainrots",
            art: "crate",
            blurb: "",
            products: [],
          },
        ],
      },
      {
        slug: "adopt-me",
        name: "Adopt Me",
        art: "card",
        blurb: "Not open yet.",
        children: [
          {
            slug: "gamepasses",
            name: "Gamepasses",
            art: "card",
            blurb: "",
            products: [],
          },
          {
            slug: "pets",
            name: "Pets",
            art: "crate",
            blurb: "",
            products: [],
          },
        ],
      },
      {
        slug: "blade-ball",
        name: "Blade Ball",
        art: "card",
        blurb: "Not open yet.",
        children: [
          {
            slug: "gamepasses",
            name: "Gamepasses",
            art: "card",
            blurb: "",
            products: [],
          },
          {
            slug: "swords",
            name: "Swords",
            art: "crate",
            blurb: "",
            products: [],
          },
        ],
      },
    ],
  },
  {
    slug: "pubg-mobile",
    name: "PUBG Mobile",
    art: "crate",
    blurb: "UC for your character ID.",
    idLabel: "PUBG character ID",
    children: [
      {
        slug: "uc",
        name: "UC",
        art: "crate",
        blurb: "Unknown Cash packs.",
        products: [
          { id: "uc-60", slug: "60-uc", name: "60 UC" },
          { id: "uc-325", slug: "325-uc", name: "325 UC" },
          { id: "uc-660", slug: "660-uc", name: "660 UC" },
          { id: "uc-1800", slug: "1800-uc", name: "1,800 UC" },
          { id: "uc-3850", slug: "3850-uc", name: "3,850 UC" },
          { id: "uc-8100", slug: "8100-uc", name: "8,100 UC" },
        ],
      },
    ],
  },
  {
    slug: "mobile-legends",
    name: "Mobile Legends",
    art: "crystals",
    blurb: "Diamonds and passes for your account.",
    idLabel: "MLBB user ID and zone ID",
    children: [
      {
        slug: "diamonds",
        name: "Diamonds",
        art: "crystals",
        blurb: "Diamond packs.",
        products: [
          { id: "mlbb-86", slug: "86-diamonds", name: "86 Diamonds" },
          { id: "mlbb-172", slug: "172-diamonds", name: "172 Diamonds" },
          { id: "mlbb-257", slug: "257-diamonds", name: "257 Diamonds" },
          { id: "mlbb-706", slug: "706-diamonds", name: "706 Diamonds" },
          { id: "mlbb-2195", slug: "2195-diamonds", name: "2,195 Diamonds" },
        ],
      },
      {
        slug: "passes",
        name: "Passes",
        art: "card",
        blurb: "Weekly and monthly passes.",
        products: [
          { id: "mlbb-weekly-diamond-pass", slug: "weekly-diamond-pass", name: "Weekly Diamond Pass" },
          { id: "mlbb-twilight-pass", slug: "twilight-pass", name: "Twilight Pass" },
        ],
      },
    ],
  },
  {
    slug: "free-fire",
    name: "Free Fire",
    art: "diamond",
    blurb: "Diamonds and memberships for your UID.",
    idLabel: "Free Fire UID",
    children: [
      {
        slug: "diamonds",
        name: "Diamonds",
        art: "diamond",
        blurb: "Diamond packs.",
        products: [
          { id: "ff-115", slug: "115-diamonds", name: "115 Diamonds" },
          { id: "ff-240", slug: "240-diamonds", name: "240 Diamonds" },
          { id: "ff-610", slug: "610-diamonds", name: "610 Diamonds" },
          { id: "ff-1240", slug: "1240-diamonds", name: "1,240 Diamonds" },
          { id: "ff-2530", slug: "2530-diamonds", name: "2,530 Diamonds" },
        ],
      },
      {
        slug: "memberships",
        name: "Memberships",
        art: "card",
        blurb: "Weekly and monthly.",
        products: [
          { id: "ff-weekly-membership", slug: "weekly-membership", name: "Weekly Membership" },
          { id: "ff-monthly-membership", slug: "monthly-membership", name: "Monthly Membership" },
        ],
      },
    ],
  },
];

export type Listing = Product & { trail: Node[]; href: string };

const walk = (nodes: Node[], trail: Node[] = []): Node[][] =>
  nodes.flatMap((n) => [[...trail, n], ...walk(n.children ?? [], [...trail, n])]);

export const hrefOf = (trail: { slug: string }[]) => '/' + trail.map((n) => n.slug).join('/');
export const trails = walk(catalog);
export const listings: Listing[] = trails.flatMap((trail) =>
  (trail.at(-1)!.products ?? []).map((p) => ({ ...p, trail, href: hrefOf([...trail, p]) }))
);
export const listingsUnder = (trail: Node[]) => listings.filter((l) => l.trail[trail.length - 1] === trail.at(-1));
export const isOpen = (trail: Node[]) => listingsUnder(trail).some((l) => l.price);
export const rs = (n: number) => `Rs ${n.toLocaleString('en-IN')}`;
