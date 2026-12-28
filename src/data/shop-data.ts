// Selling prices in NPR. Never put cost prices in this repo: it is public.
// Every node and product below gets its own page; the URL is the slugs joined together.
// A product without a price shows "Price coming soon" and cannot be ordered. Stock is set in the admin, by product id.
// `robux` is how many Robux a pack holds: all packs sell from one Robux total.
export type Product = { id: string; slug: string; name: string; art?: string; group?: string; price?: number; robux?: number };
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
          { id: "robux-web-55", slug: "55-robux", name: "55 Robux", price: 109, robux: 55 },
          { id: "robux-web-110", slug: "110-robux", name: "110 Robux", price: 218, robux: 110 },
          { id: "robux-web-166", slug: "166-robux", name: "166 Robux", price: 329, robux: 166 },
          { id: "robux-web-221", slug: "221-robux", name: "221 Robux", price: 438, robux: 221 },
          { id: "robux-web-277", slug: "277-robux", name: "277 Robux", price: 548, robux: 277 },
          { id: "robux-web-332", slug: "332-robux", name: "332 Robux", price: 657, robux: 332 },
          { id: "robux-web-388", slug: "388-robux", name: "388 Robux", price: 768, robux: 388 },
          { id: "robux-web-443", slug: "443-robux", name: "443 Robux", price: 877, robux: 443 },
          { id: "robux-web-499", slug: "499-robux", name: "499 Robux", price: 988, robux: 499 },
          { id: "robux-web-555", slug: "555-robux", name: "555 Robux", price: 1099, robux: 555 },
          { id: "robux-web-721", slug: "721-robux", name: "721 Robux", price: 1428, robux: 721 },
          { id: "robux-web-832", slug: "832-robux", name: "832 Robux", price: 1647, robux: 832 },
          { id: "robux-web-999", slug: "999-robux", name: "999 Robux", price: 1978, robux: 999 },
          { id: "robux-web-1-110", slug: "1110-robux", name: "1,110 Robux", price: 2198, robux: 1110 },
          { id: "robux-web-1-388", slug: "1388-robux", name: "1,388 Robux", price: 2748, robux: 1388 },
          { id: "robux-web-1-666", slug: "1666-robux", name: "1,666 Robux", price: 3299, robux: 1666 },
          { id: "robux-web-2-000", slug: "2000-robux", name: "2,000 Robux", price: 3960, robux: 2000 },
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
              { id: "perm-dragon", slug: "dragon", name: "Dragon", art: "fruit-dragon", group: "Mythical", price: 5630 },
              { id: "perm-control", slug: "control", name: "Control", art: "fruit-control", group: "Mythical", price: 4180 },
              { id: "perm-kitsune", slug: "kitsune", name: "Kitsune", art: "fruit-kitsune", group: "Mythical", price: 3630 },
              { id: "perm-magnet", slug: "magnet", name: "Magnet", art: "fruit-magnet", group: "Mythical", price: 3070 },
              { id: "perm-yeti", slug: "yeti", name: "Yeti", art: "fruit-yeti", group: "Mythical", price: 3590 },
              { id: "perm-tiger", slug: "tiger", name: "Tiger", art: "fruit-tiger", group: "Mythical", price: 3430 },
              { id: "perm-spirit", slug: "spirit", name: "Spirit", art: "fruit-spirit", group: "Mythical", price: 3280 },
              { id: "perm-gas", slug: "gas", name: "Gas", art: "fruit-gas", group: "Mythical", price: 3160 },
              { id: "perm-venom", slug: "venom", name: "Venom", art: "fruit-venom", group: "Mythical", price: 3080 },
              { id: "perm-shadow", slug: "shadow", name: "Shadow", art: "fruit-shadow", group: "Mythical", price: 3020 },
              { id: "perm-dough", slug: "dough", name: "Dough", art: "fruit-dough", group: "Mythical", price: 2990 },
              { id: "perm-t-rex", slug: "t-rex", name: "T-Rex", art: "fruit-t-rex", group: "Mythical", price: 2980 },
              { id: "perm-mammoth", slug: "mammoth", name: "Mammoth", art: "fruit-mammoth", group: "Mythical", price: 2960 },
              { id: "perm-gravity", slug: "gravity", name: "Gravity", art: "fruit-gravity", group: "Mythical", price: 2800 },
              { id: "perm-blizzard", slug: "blizzard", name: "Blizzard", art: "fruit-blizzard", group: "Legendary", price: 2750 },
              { id: "perm-pain", slug: "pain", name: "Pain", art: "fruit-pain", group: "Legendary", price: 2650 },
              { id: "perm-lightning", slug: "lightning", name: "Lightning", art: "fruit-lightning", group: "Legendary", price: 2550 },
              { id: "perm-portal", slug: "portal", name: "Portal", art: "fruit-portal", group: "Legendary", price: 2310 },
              { id: "perm-phoenix", slug: "phoenix", name: "Phoenix", art: "fruit-phoenix", group: "Legendary", price: 2450 },
              { id: "perm-sound", slug: "sound", name: "Sound", art: "fruit-sound", group: "Legendary", price: 2380 },
              { id: "perm-spider", slug: "spider", name: "Spider", art: "fruit-spider", group: "Legendary", price: 2340 },
              { id: "perm-creation", slug: "creation", name: "Creation", art: "fruit-creation", group: "Legendary", price: 1610 },
              { id: "perm-love", slug: "love", name: "Love", art: "fruit-love", group: "Legendary", price: 2180 },
              { id: "perm-buddha", slug: "buddha", name: "Buddha", art: "fruit-buddha", group: "Legendary", price: 2135 },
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
              { id: "gamepass-fruit-notifier", slug: "fruit-notifier", name: "Fruit Notifier", art: "pass-fruit-notifier", price: 2700 },
              { id: "gamepass-dark-blade", slug: "dark-blade", name: "Dark Blade", art: "pass-dark-blade", price: 1450 },
              { id: "gamepass-2x-money", slug: "2x-money", name: "2x Money", art: "pass-2x-money", price: 620 },
              { id: "gamepass-2x-mastery", slug: "2x-mastery", name: "2x Mastery", art: "pass-2x-mastery", price: 620 },
              { id: "gamepass-fruit-storage", slug: "fruit-storage", name: "Fruit Storage", art: "pass-fruit-storage", price: 580 },
              { id: "gamepass-2x-drop-chance", slug: "2x-drop-chance", name: "2x Drop Chance", art: "pass-2x-drop-chance", price: 540 },
              { id: "gamepass-fast-boats", slug: "fast-boats", name: "Fast Boats", art: "pass-fast-boats", price: 540 },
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
              { id: "physical-2x-mochi", slug: "2x-mochi", name: "2x Mochi", art: "fruit-dough", price: 270 },
              { id: "physical-2x-lightning", slug: "2x-lightning", name: "2x Lightning", art: "fruit-lightning", price: 250 },
              { id: "physical-2x-portal", slug: "2x-portal", name: "2x Portal", art: "fruit-portal", price: 250 },
            ],
          },
          {
            slug: "skins",
            name: "Skins",
            art: "skin-divine-portal",
            blurb: "Limited looks for fruits you own.",
            products: [
              { id: "skin-ember-dragon", slug: "ember-dragon", name: "Ember Dragon", art: "skin-ember-dragon", price: 6050 },
              { id: "skin-arcsteel-magnet", slug: "arcsteel-magnet", name: "Arcsteel Magnet", art: "skin-arcsteel-magnet", price: 3250 },
              { id: "skin-east-west-dragon", slug: "east-west-dragon", name: "East / West Dragon", art: "skin-east-west-dragon", price: 2850 },
              { id: "skin-divine-portal", slug: "divine-portal", name: "Divine Portal", art: "skin-divine-portal", price: 2250 },
              { id: "skin-werewolf", slug: "werewolf", name: "Werewolf", art: "skin-werewolf", price: 1500 },
              { id: "skin-fiend-yeti", slug: "fiend-yeti", name: "Fiend Yeti", art: "skin-fiend-yeti", price: 1500 },
              { id: "skin-hellfire-gas", slug: "hellfire-gas", name: "Hellfire Gas", art: "skin-hellfire-gas", price: 450 },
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
    slug: "spotify",
    name: "Spotify",
    art: "spotify",
    blurb: "Premium for your own account.",
    idLabel: "Spotify account email",
    children: [
      {
        slug: "premium",
        name: "Premium",
        art: "spotify",
        blurb: "Pick how many months you want.",
        products: [
          { id: "spotify-premium-1m", slug: "1-month", name: "Spotify Premium, 1 month" },
          { id: "spotify-premium-3m", slug: "3-months", name: "Spotify Premium, 3 months" },
          { id: "spotify-premium-6m", slug: "6-months", name: "Spotify Premium, 6 months" },
          { id: "spotify-premium-12m", slug: "12-months", name: "Spotify Premium, 12 months" },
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
