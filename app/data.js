// The deals. Every entry was read by the agent that built this site on 2026-11-28 (JST), in the store's own page or
// in the deals source named in `source`, which also says the date that source carries. `price` is the sale price,
// `was` the usual/list price the source printed (or, where `wasNote` says so, the price the store's own "% off"
// implies). Prices are US dollars. `verdict` is one of: new-low, strong, routine, inflated; `evidence` is the one
// line that backs it. Deals that share a `group` are the same product at different stores.

const S = {
  cnet: { name: 'CNET live blog', url: 'https://www.cnet.com/news-live/black-friday-deals-live-blog-2026-11-27', date: 'Nov 27' },
  bestbuy: { name: 'Best Buy Black Friday page', url: 'https://www.bestbuy.com/black-friday', date: 'live, Nov 28' },
  abcWalmart: { name: 'ABC News ShopGMA, Walmart deals', url: 'https://abcnews.com/GMA/Shop/walmart-black-friday-deals-2026/story?id=138083288', date: 'Nov 27' },
  abcTech: { name: 'ABC News ShopGMA, tech deals', url: 'https://abcnews.com/GMA/Shop/black-friday-tech-deals-2026/story?id=138323672', date: 'Nov 27' },
  nbcAmazon: { name: 'NBC Select, Amazon deals', url: 'https://www.nbcnews.com/select/shopping/amazon-black-friday-2026-deals-rcna611462', date: 'Nov 27-28' },
  nbcLive: { name: 'NBC Select live tracker', url: 'https://www.nbcnews.com/select/shopping/best-black-friday-deals-11-27-2026-rcna611358', date: 'Nov 27' },
  nbcKitchen: { name: 'NBC Select, kitchen deals', url: 'https://www.nbcnews.com/select/shopping/black-friday-kitchen-deals-2026-rcna611448', date: 'Nov 27' },
  verge: { name: 'The Verge', url: 'https://www.theverge.com/gadgets/1037790/sony-wh-1000xm5-black-friday-deal-sale', date: 'Nov 19' },
  skimwire: { name: 'Skimwire Thanksgiving re-check', url: 'https://www.skimwire.com/black-friday-2026-best-tech-gift-deals-roundup/', date: 'Nov 26' },
  gizmochina: { name: 'Gizmochina, prices checked on Amazon', url: 'https://www.gizmochina.com/2026/11/25/best-black-friday-headphone-earbud-deals-2026-airpods-sony-bose-and-more/', date: 'Nov 25' },
  toys9to5: { name: '9to5Toys weekly', url: 'https://9to5toys.com/2026/11/21/black-friday-edition-9to5toys-best-deals/', date: 'Nov 21' },
  vrorg: { name: 'VR.org price tracker', url: 'https://vr.org/black-friday-vr-deals', date: 'Nov 26' },
  wirecutter: { name: 'Wirecutter, Walmart deals', url: 'https://www.nytimes.com/wirecutter/money/walmart-black-friday-deals-2026/', date: 'Nov 23' },
  wired: { name: 'WIRED Dyson deals', url: 'https://www.wired.com/story/best-black-friday-dyson-vacuum-deals-11-27-2026', date: 'Nov 27' },
  dyson: { name: 'dyson.com product page', url: 'https://www.dyson.com/vacuum-cleaners/cordless/v10-konical/black-copper', date: 'live, Nov 28' },
  irobot: { name: 'iRobot Black Friday page', url: 'https://www.irobot.com/en_US/black-friday-deals.html', date: 'live, Nov 28' },
  wellbots: { name: 'Wellbots robot vacuum guide', url: 'https://www.wellbots.com/blogs/default-blog/what-is-the-best-black-friday-deal-on-robot-vacuums-in-2026', date: 'Nov 18' },
  kohls: { name: "Kohl's KitchenAid page", url: 'https://www.kohls.com/catalog/kitchenaid.jsp?CN=Brand%3AKitchenAid%20Assortment%3AKohls%20Black%20Friday', date: 'live, Nov 28' },
  popsci: { name: 'Popular Science, Amazon kitchen deals', url: 'https://www.popsci.com/gear/amazon-kitchen-black-friday-deals-2026', date: 'Nov 19' },
  wsj: { name: 'WSJ Buy Side, home and kitchen', url: 'https://www.wsj.com/buyside/shopping-holidays/deals-sales/best-black-friday-home-kitchen-deals-2026', date: 'Nov' },
  walmartKeurig: { name: 'walmart.com Keurig K-Express page', url: 'https://www.walmart.com/ip/Keurig-K-Express-Essentials-Black-Single-Serve-K-Cup-Pod-Coffee-Maker/12516374178', date: 'live, Nov 28' },
  gadgets: { name: 'Gadgets & Wearables tracker', url: 'https://gadgetsandwearables.com/2026/11/19/black-friday-week-2026-deals/', date: 'Nov 21' },
  abcBeauty: { name: 'ABC News ShopGMA, beauty deals', url: 'https://abcnews.com/GMA/Shop/black-friday-beauty-deals-2026/story?id=138216373', date: 'Nov 27' },
};

const CHECKED = '2026-11-28';

export const deals = [
  {
    id: 'airpods-pro-3', title: 'Apple AirPods Pro 3', store: 'Amazon', category: 'Audio', group: 'airpods-pro-3',
    price: 149, was: 249, url: 'https://www.amazon.com/dp/B0FQFB8FMG', checked: CHECKED, source: S.cnet,
    verdict: 'new-low', evidence: 'CNET calls $149 a record-low price for the AirPods Pro 3; Walmart and Best Buy match it.',
  },
  {
    id: 'airpods-pro-3-best-buy', title: 'Apple AirPods Pro 3', store: 'Best Buy', category: 'Audio', group: 'airpods-pro-3',
    price: 149.99, was: 249.99, url: 'https://www.bestbuy.com/product/apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F',
    checked: CHECKED, source: S.bestbuy, ends: 'Best Buy event ends Nov 28, 11:59 pm CT',
    verdict: 'new-low', evidence: 'Best Buy lists a $100 doorbuster saving; the price is 99 cents above Amazon and matches the record low CNET reports.',
  },
  {
    id: 'airpods-pro-3-walmart', title: 'Apple AirPods Pro 3', store: 'Walmart', category: 'Audio', group: 'airpods-pro-3',
    price: 149, was: 249, url: 'https://www.walmart.com/ip/AirPods-Pro-3/17835006350', checked: CHECKED, source: S.skimwire,
    verdict: 'new-low', evidence: 'Skimwire saw Walmart.com at $199 on Nov 4 and $149 on Nov 26: the price fell $50 in three weeks.',
  },
  {
    id: 'sony-wh-1000xm5', title: 'Sony WH-1000XM5 noise-cancelling headphones', store: 'Best Buy', category: 'Audio',
    price: 169.99, was: 399.99, url: 'https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727',
    checked: CHECKED, source: S.verge, ends: 'Best Buy event ends Nov 28, 11:59 pm CT',
    verdict: 'new-low', evidence: 'The Verge: lowest price ever; the model had only dropped to about $198 in earlier months. Previous-generation, so expect clearance pricing.',
  },
  {
    id: 'beats-studio-pro', title: 'Beats Studio Pro wireless headphones', store: 'Walmart', category: 'Audio',
    price: 99, was: 299, url: 'https://www.walmart.com/ip/Beats-Studio-Pro-Wireless-Headphones-White-Black/20630967817', checked: CHECKED, source: S.abcWalmart,
    verdict: 'strong', evidence: 'Gizmochina saw Amazon at $149 on Nov 25 and 9to5Toys cites 53% off at Beats; $99 undercuts both.',
  },
  {
    id: 'macbook-air-m5-13', title: 'Apple MacBook Air 13-inch, M5, 16 GB / 512 GB', store: 'Amazon', category: 'Computers',
    price: 1049, was: 1299, url: 'https://www.amazon.com/dp/B0GR19X8DC', checked: CHECKED, source: S.cnet,
    verdict: 'strong', evidence: '$250 off; 9to5Toys calls it the lowest price in months, not an all-time low.',
  },
  {
    id: 'insignia-55-f50', title: 'Insignia 55" F50 Series 4K Fire TV', store: 'Best Buy', category: 'TVs',
    price: 169.99, was: 349.99, url: 'https://www.bestbuy.com/product/insignia-55-class-f50-series-led-4k-uhd-smart-fire-tv/J2FPJKSV76/sku/6607832',
    checked: CHECKED, source: S.abcTech, ends: 'Best Buy event ends Nov 28, 11:59 pm CT',
    verdict: 'routine', evidence: '51% off a $349.99 house-brand list, but we saw no price history; doorbuster stock is limited and ends tonight.',
  },
  {
    id: 'insignia-55-qf-qled', title: 'Insignia 55" QF Series QLED 4K Fire TV', store: 'Best Buy', category: 'TVs',
    price: 169.99, was: 399.99, url: 'https://www.bestbuy.com/product/insignia-55-class-qf-series-qled-4k-uhd-smart-fire-tv/J2FPJK97F5/sku/6616640',
    checked: CHECKED, source: S.bestbuy, ends: 'Best Buy event ends Nov 28, 11:59 pm CT',
    verdict: 'inflated', evidence: "The plain F50 sits at the very same $169.99 against a $349.99 list, so the QLED's $230 'saving' leans on a soft $399.99 list.",
  },
  {
    id: 'tcl-qm8cg-55', title: 'TCL 55" QM8CG SQD-Mini LED 4K Google TV (2026)', store: 'Best Buy', category: 'TVs',
    price: 599.99, was: 1999.99, wasNote: "Implied by Best Buy's own '70% off' claim; the page prints the sale price and the percentage, not the list price.",
    url: 'https://www.bestbuy.com/product/tcl-55-class-qm8cg-series-4k-uhd-hdr-sqd-mini-led-smart-tv-with-google-tv-2026/J36QYTQW9K/sku/6687116',
    checked: CHECKED, source: S.bestbuy, ends: 'Best Buy event ends Nov 28, 11:59 pm CT',
    verdict: 'inflated', evidence: "A 70% cut implies a ~$2,000 list; CNET's 65-inch QM8L is likewise '60% off its $2,500 list'. Judge it on $599.99 alone.",
  },
  {
    id: 'ipad-a16-best-buy', title: 'Apple iPad 11-inch (A16), 128 GB Wi-Fi', store: 'Best Buy', category: 'Computers', group: 'ipad-a16',
    price: 399, was: 449, url: 'https://www.bestbuy.com/product/apple-11-inch-ipad-a16-chip-with-wi-fi-128gb-silver/JJGCQG39VG/sku/6578266',
    checked: CHECKED, source: S.abcTech, ends: 'Best Buy event ends Nov 28, 11:59 pm CT',
    verdict: 'routine', evidence: '$50 off a $449 list, and Walmart is $20 cheaper the same day: a normal holiday price.',
  },
  {
    id: 'ipad-a16-walmart', title: 'Apple iPad 11-inch (A16), 128 GB Wi-Fi', store: 'Walmart', category: 'Computers', group: 'ipad-a16',
    price: 379, was: 449, url: 'https://www.walmart.com/ip/Apple-iPad-11-inch-A16-Wi-Fi-128GB-Silver/15483805722', checked: CHECKED, source: S.abcWalmart,
    verdict: 'strong', evidence: '$20 under Best Buy for the identical iPad on the same day; the best of the two stores we read.',
  },
  {
    id: 'switch-2-mario-kart', title: 'Nintendo Switch 2 + Mario Kart World bundle', store: 'Walmart', category: 'Gaming',
    price: 499, was: 549.99, url: 'https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029', checked: CHECKED, source: S.abcWalmart,
    verdict: 'routine', evidence: 'Only 9% ($50.99) off; console bundles are barely marked down: Nintendo\'s own Switch Sports bundle is 5% off (GamingTrend).',
  },
  {
    id: 'quest-3s-128', title: 'Meta Quest 3S 128 GB VR headset', store: 'Walmart', category: 'Gaming',
    price: 297, was: 349.99, url: 'https://www.walmart.com/ip/Meta-Quest-3S-128GB-VR-Headset-Level-Double-Storage-2X-Graphical-Processing-Power-Virtual-Reality-Without-Wires-Access-40-Games-3-Month-Trial-Meta-Ho/17134772732',
    checked: CHECKED, source: S.vrorg,
    verdict: 'routine', evidence: 'Meta itself sells it at $296.99 and VR.org notes the same headset hit $250 on Black Friday 2025: not a low.',
  },
  {
    id: 'xbox-controller-black', title: 'Xbox Wireless Controller, Carbon Black', store: 'Walmart', category: 'Gaming',
    price: 49, was: 64, url: 'https://www.walmart.com/ip/XBOX-Wireless-Controller-Carbon-Black-for-XBOX-Series-X-S-XBOX-One-PCs-TVs-mobile-and-more/15060559533',
    checked: CHECKED, source: S.abcWalmart,
    verdict: 'routine', evidence: '23% off a $64 list is a $15 saving, in line with Xbox\'s own accessory sale running to Dec 2.',
  },
  {
    id: 'dyson-v10-konical', title: 'Dyson V10 Konical cordless vacuum', store: 'Dyson', category: 'Home & Kitchen',
    price: 349.99, was: 499.99, url: 'https://www.dyson.com/vacuum-cleaners/cordless/v10-konical/black-copper', checked: CHECKED, source: S.dyson,
    note: 'The page showed an out-of-stock notice for some options when read: check stock before relying on this.',
    verdict: 'inflated', evidence: "Wirecutter prices it $350 vs a $450 'regular' at Walmart, Dyson and Amazon, and WIRED has Amazon at $329: Dyson's $499.99 'was' overstates the cut.",
  },
  {
    id: 'shark-navigator-nv360', title: 'Shark Navigator Lift-Away Deluxe upright vacuum (NV360)', store: 'Walmart', category: 'Home & Kitchen',
    price: 124.99, was: 219.99, url: 'https://www.walmart.com/ip/Shark-Navigator-Lift-Away-Deluxe-Upright-Vacuum-Cleaner-Pet-Friendly-Large-Dust-Cup-Swivel-Steering-HEPA-Filter-NV360-Blue/38344354',
    checked: CHECKED, source: S.abcWalmart,
    verdict: 'strong', evidence: "NBC's tracker has the related Lift-Away at $139.99 on Amazon (list $199.99); $124.99 is lower still, though the $219.99 'was' is Walmart's own.",
  },
  {
    id: 'keurig-k-duo-amazon', title: 'Keurig K-Duo Hot & Iced single-serve + carafe maker', store: 'Amazon', category: 'Home & Kitchen', group: 'keurig-k-duo',
    price: 129.99, was: 219.99, url: 'https://www.amazon.com/dp/B0D8LXRHQ8', checked: CHECKED, source: S.nbcKitchen,
    verdict: 'inflated', evidence: "The same $129.99 sits against three different 'was' prices ($189.99 Target, $219.99 Amazon, $259.99 Kohl's): the real saving is nearer $60.",
  },
  {
    id: 'keurig-k-duo-target', title: 'Keurig K-Duo Hot & Iced single-serve + carafe maker', store: 'Target', category: 'Home & Kitchen', group: 'keurig-k-duo',
    price: 129.99, was: 189.99, url: 'https://www.target.com/p/keurig-k-duo-hot-38-iced-single-serve-38-carafe-coffee-maker-black/-/A-92038440', checked: CHECKED, source: S.nbcKitchen,
    verdict: 'routine', evidence: 'Same price at Amazon and Kohl\'s; Target\'s $189.99 is the most believable list of the three, giving a $60 (32%) saving.',
  },
  {
    id: 'kitchenaid-artisan-5qt', title: 'KitchenAid Artisan 5-qt tilt-head stand mixer', store: 'Walmart', category: 'Home & Kitchen',
    price: 349, was: 499.99, url: 'https://www.walmart.com/ip/KitchenAid-5-Quart-Artisan-Tilt-Head-Stand-Mixer-Porcelain-White/5157039466', checked: CHECKED, source: S.kohls,
    verdict: 'routine', evidence: 'Kohl\'s ($349.99) and Amazon ($349.95, Popular Science) sell it at the same $350 against the same $499.99 list.',
  },
  {
    id: 'ninja-crispi-4qt', title: 'Ninja Crispi 4-qt glass air fryer', store: 'Walmart', category: 'Home & Kitchen',
    price: 149.95, was: 179.99, url: 'https://www.walmart.com/ip/Ninja-Crispi-Glass-Air-Fryer-4-Qt-4-in-1-Air-Fry-Bake-Recrisp-Portable-Dishwasher-Safe-FN101GY-Cyberspace/14318556723',
    checked: CHECKED, source: S.abcWalmart,
    verdict: 'routine', evidence: 'WSJ Buy Side tracked Amazon and SharkNinja at $150 and $160 against the same $180 list: a $20-$30 saving.',
  },
  {
    id: 'keurig-k-express-bluebell', title: 'Keurig K-Express Essentials coffee maker, Bluebell', store: 'Walmart', category: 'Home & Kitchen',
    price: 35, was: 59, url: 'https://www.walmart.com/ip/Keurig-K-Express-Essentials-Bluebell-Single-Serve-K-Cup-Pod-Coffee-Maker/13883356007',
    checked: CHECKED, source: S.walmartKeurig, note: 'Price is for the Bluebell colour; other colours cost more.',
    verdict: 'strong', evidence: 'Walmart.com prices the same machine in other colours at $49.47, so $35 is $14 under its own sibling listings.',
  },
  {
    id: 'roomba-105-combo', title: 'iRobot Roomba 105 Combo robot vacuum + mop', store: 'iRobot', category: 'Home & Kitchen',
    price: 169.99, was: 319.99, url: 'https://www.irobot.com/en_US/roomba-105-combo-robot/Y314020.html', checked: CHECKED, source: S.irobot,
    ends: 'iRobot offers valid to Nov 28 per its page; Wellbots lists the promo through Dec 6',
    verdict: 'strong', evidence: "iRobot's page shows $150 off; Wellbots confirms $319.99 as the regular price and the vacuum-only Roomba 105 at $149.99 elsewhere.",
  },
  {
    id: 'la-roche-posay-toleriane', title: 'La Roche-Posay Toleriane Double Repair moisturizer, 3.38 fl oz', store: 'Walmart', category: 'Beauty',
    price: 18.73, was: 24.97, url: 'https://www.walmart.com/ip/La-Roche-Posay-Toleriane-Double-Repair-Moisturizer-3-38-fl-oz/355912434', checked: CHECKED, source: S.abcWalmart,
    verdict: 'routine', evidence: '25% off, a $6.24 saving; we saw no price history, so this reads as an ordinary holiday markdown.',
  },
  {
    id: 'olaplex-4-5-combo', title: 'Olaplex No. 4 shampoo + No. 5 conditioner, 8.5 oz combo', store: 'Walmart', category: 'Beauty',
    price: 41.99, was: 54.95, url: 'https://www.walmart.com/ip/Olaplex-No-4-Bond-Maintenance-Shampoo-8-5-oz-No-5-Conditioner-8-5-oz-Combo-Pack/843001761', checked: CHECKED, source: S.abcWalmart,
    verdict: 'routine', evidence: 'A 24% discount on a duo; the $13 saving is modest and we saw no price history to call it a low.',
  },
  {
    id: 'shark-flexstyle', title: 'Shark FlexStyle air styling & drying system', store: 'Walmart', category: 'Beauty',
    price: 199, was: 399.99, url: 'https://www.walmart.com/ip/Shark-FlexStyle-Air-Styling-Drying-System-Hair-Dryer-Multi-Styler-Auto-Wrap-Curlers-HD442JR-Ruby-Red/20109514490',
    checked: CHECKED, source: S.abcBeauty, note: 'Ruby Red colour.',
    verdict: 'routine', evidence: "ABC's beauty and Walmart roundups both cite 'under $200' as the going Shark price; we saw no history showing the $399.99 was ever charged.",
  },
  {
    id: 'oura-ring-5', title: 'Oura Ring 5 smart ring', store: 'Amazon', category: 'Fitness & Wearables',
    price: 399, was: 499, url: 'https://www.amazon.com/dp/B0GRK1JNHJ', checked: CHECKED, source: S.nbcAmazon,
    verdict: 'new-low', evidence: "NBC Select flags $399 as the Oura Ring 5's lowest price ever; Best Buy and Target match it.",
  },
  {
    id: 'fitbit-inspire-3', title: 'Fitbit Inspire 3 fitness tracker', store: 'Best Buy', category: 'Fitness & Wearables',
    price: 69.95, was: 99.95, url: 'https://www.bestbuy.com/product/google-fitbit-inspire-3-health-fitness-tracker-works-with-android-and-ios-lilac-bliss-2022/J3GWJ6S265/sku/6514040',
    checked: CHECKED, source: S.abcTech, ends: 'Best Buy event ends Nov 28, 11:59 pm CT',
    verdict: 'routine', evidence: 'A 2022 model on a $30 markdown; the tracker is long past launch, so this is ordinary clearance.',
  },
  {
    id: 'pixel-watch-5-41', title: 'Google Pixel Watch 5, 41 mm', store: 'Amazon', category: 'Fitness & Wearables',
    price: 299.99, was: 399.99, url: 'https://www.amazon.com/dp/B0H7X25DRT', checked: CHECKED, source: S.gadgets,
    verdict: 'routine', evidence: 'Gadgets & Wearables notes Pixel Watch pricing is compressed: this newest model costs about what Watch 3 and 4 do.',
  },
  {
    id: 'garmin-bounce-2', title: 'Garmin Bounce 2 kids smartwatch', store: 'Amazon', category: 'Fitness & Wearables',
    price: 235.99, was: 299.99, url: 'https://www.amazon.com/dp/B0FRG17Z9T', checked: CHECKED, source: S.gadgets,
    verdict: 'strong', evidence: "Garmin's own store is $249.99 for the same watch, so Amazon's $235.99 is $14 lower than the maker.",
  },
];
