export interface SeedProduct {
  name: string;
  description: string;
  price: number;
  category: string;
  stockCount: number;
}

export const SEED_PRODUCTS: SeedProduct[] = [
  // Electronics
  { name: "Nova X1 Wireless Headphones", description: "Over-ear noise-cancelling headphones with 30-hour battery life and USB-C fast charging.", price: 199.99, category: "Electronics", stockCount: 45 },
  { name: "PixelView 27\" 4K Monitor", description: "27-inch 4K UHD IPS monitor with 99% sRGB coverage and adjustable stand.", price: 329.99, category: "Electronics", stockCount: 20 },
  { name: "AeroBook 14 Laptop", description: "14-inch lightweight laptop, 16GB RAM, 512GB SSD, all-day battery.", price: 899.99, category: "Electronics", stockCount: 12 },
  { name: "BoltCharge 65W GaN Charger", description: "Compact 65W USB-C GaN wall charger with dual ports.", price: 39.99, category: "Electronics", stockCount: 150 },
  { name: "EchoSphere Smart Speaker", description: "Voice-controlled smart speaker with room-filling 360° sound.", price: 79.99, category: "Electronics", stockCount: 60 },
  { name: "KeyFlow Mechanical Keyboard", description: "Hot-swappable mechanical keyboard with RGB backlight and tactile switches.", price: 109.99, category: "Electronics", stockCount: 35 },
  // Home & Kitchen
  { name: "BrewMaster Pour-Over Coffee Set", description: "Complete pour-over kit: glass carafe, dripper, and reusable filter.", price: 49.99, category: "Home & Kitchen", stockCount: 80 },
  { name: "PureAir HEPA Air Purifier", description: "True HEPA air purifier for rooms up to 500 sq ft, whisper-quiet night mode.", price: 149.99, category: "Home & Kitchen", stockCount: 25 },
  { name: "ChefEdge 8\" Chef's Knife", description: "High-carbon stainless steel chef's knife with ergonomic pakkawood handle.", price: 69.99, category: "Home & Kitchen", stockCount: 55 },
  { name: "SteamPro Nonstick Cookware Set", description: "10-piece nonstick cookware set, oven-safe to 450°F, PFOA-free.", price: 189.99, category: "Home & Kitchen", stockCount: 18 },
  { name: "CozyCloud Weighted Blanket", description: "15 lb weighted blanket with breathable cotton cover, queen size.", price: 89.99, category: "Home & Kitchen", stockCount: 40 },
  { name: "FreshSeal Vacuum Food Storage", description: "Set of 8 vacuum-seal containers that keep food fresh 5x longer.", price: 59.99, category: "Home & Kitchen", stockCount: 70 },
  // Books
  { name: "The Silent Cartographer", description: "A bestselling mystery novel following a mapmaker who uncovers a hidden city.", price: 16.99, category: "Books", stockCount: 200 },
  { name: "Practical Systems Design", description: "A hands-on guide to designing reliable distributed systems, 2nd edition.", price: 44.99, category: "Books", stockCount: 90 },
  { name: "Cooking with Fire", description: "150 recipes for live-fire cooking, from weeknight grills to weekend feasts.", price: 29.99, category: "Books", stockCount: 110 },
  { name: "The Gardener's Almanac", description: "Month-by-month guide to vegetable and flower gardening in every climate.", price: 22.99, category: "Books", stockCount: 75 },
  { name: "Stars We Cannot See", description: "Award-winning literary fiction about two families across three generations.", price: 18.99, category: "Books", stockCount: 160 },
  { name: "Learn TypeScript in 30 Days", description: "Beginner-friendly TypeScript workbook with daily exercises and projects.", price: 34.99, category: "Books", stockCount: 85 },
  // Sports & Outdoors
  { name: "TrailBlazer 40L Hiking Backpack", description: "40-liter hiking pack with ventilated back panel and rain cover.", price: 119.99, category: "Sports & Outdoors", stockCount: 30 },
  { name: "SummitPeak 2-Person Tent", description: "Lightweight 2-person backpacking tent, 3-season, sets up in 5 minutes.", price: 159.99, category: "Sports & Outdoors", stockCount: 22 },
  { name: "HydraSteel Insulated Bottle 32oz", description: "Vacuum-insulated stainless steel bottle; keeps drinks cold 24h / hot 12h.", price: 27.99, category: "Sports & Outdoors", stockCount: 140 },
  { name: "FlexFit Yoga Mat Pro", description: "6mm non-slip yoga mat with alignment lines and carry strap.", price: 45.99, category: "Sports & Outdoors", stockCount: 65 },
  { name: "SpinRite Adjustable Dumbbells", description: "Pair of adjustable dumbbells, 5–52.5 lb each, quick-select dial.", price: 349.99, category: "Sports & Outdoors", stockCount: 10 },
  { name: "NightRide LED Bike Light Set", description: "USB-rechargeable front and rear bike lights, IPX6 waterproof.", price: 32.99, category: "Sports & Outdoors", stockCount: 95 },
  // Toys & Games
  { name: "BuildBlox 500-Piece Creative Set", description: "500-piece interlocking brick set, compatible with major brands.", price: 39.99, category: "Toys & Games", stockCount: 120 },
  { name: "Strategy Quest Board Game", description: "Award-winning strategy board game for 2–5 players, 90-minute sessions.", price: 54.99, category: "Toys & Games", stockCount: 48 },
  { name: "RoboPup Interactive Robot Dog", description: "Voice-responsive robot puppy with tricks, walks, and touch sensors.", price: 69.99, category: "Toys & Games", stockCount: 33 },
  { name: "PuzzleWorld 1000pc Mountain Vista", description: "1000-piece jigsaw puzzle of a hand-painted mountain landscape.", price: 19.99, category: "Toys & Games", stockCount: 88 },
  { name: "SkyRacer RC Drone", description: "Beginner-friendly RC drone with altitude hold and 720p camera.", price: 89.99, category: "Toys & Games", stockCount: 27 },
  { name: "CuddleSaurus Plush Dinosaur", description: "24-inch ultra-soft plush dinosaur, machine washable.", price: 24.99, category: "Toys & Games", stockCount: 105 },
];
