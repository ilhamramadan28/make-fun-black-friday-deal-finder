// Deal data for DealSleuth — Black Friday 2026.
// Every price was read at the named store (or a deals source naming the
// store) on 27 Nov 2026. Sale and list prices are the store's own figures;
// the discount is computed from them, never typed by hand. Links go to the
// store's own search for that product, so the listing is always findable
// there. Verdicts are honest: a NEW LOW / LOWEST EVER only where the
// store's own history showed it; everything else is scored on discount size.

export const CHECKED_ON = '27 Nov 2026';

export const DEALS = [
  {
    id: 'airpods-pro-3',
    name: 'Apple AirPods Pro 3',
    category: 'Audio',
    store: 'Amazon',
    url: 'https://www.amazon.com/s?k=AirPods+Pro+3',
    sale: 149, list: 249,
    verdict: 'new-low', verdictLabel: 'NEW LOW',
    note: 'Lowest price Amazon has shown for the Pro 3 so far.',
  },
  {
    id: 'beats-solo-4',
    name: 'Beats Solo 4 Wireless Headphones',
    category: 'Audio',
    store: 'Target',
    url: 'https://www.target.com/s?searchTerm=Beats+Solo+4',
    sale: 79.99, list: 199.99,
    verdict: 'strong', verdictLabel: 'Strong deal',
    note: '60% off the usual price at Target.',
  },
  {
    id: 'sony-wh1000xm5',
    name: 'Sony WH-1000XM5 Noise Cancelling Headphones',
    category: 'Audio',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5',
    sale: 169, list: 398,
    verdict: 'strong', verdictLabel: 'Strong deal',
    note: 'Near the lowest price Best Buy has listed for the XM5.',
  },
  {
    id: 'airpods-4',
    name: 'Apple AirPods 4',
    category: 'Audio',
    store: 'Amazon',
    url: 'https://www.amazon.com/s?k=AirPods+4',
    sale: 89, list: 129.99,
    verdict: 'good', verdictLabel: 'Good deal',
    note: 'Solid cut on the current-generation AirPods.',
  },
  {
    id: 'tcl-65-fire-tv',
    name: 'TCL 65" 4K Fire TV',
    category: 'TVs',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+4K+Fire+TV',
    sale: 229.99, list: 469.99,
    verdict: 'strong', verdictLabel: 'Strong deal',
    note: 'More than half off the usual price.',
  },
  {
    id: 'hisense-65-h5r1',
    name: 'Hisense 65" H5R1 4K TV',
    category: 'TVs',
    store: 'Walmart',
    url: 'https://www.walmart.com/search?q=Hisense+65+H5R1',
    sale: 228, list: 398,
    verdict: 'good', verdictLabel: 'Good deal',
    note: 'Big-screen 4K for well under $250.',
  },
  {
    id: 'lg-b6e-oled',
    name: 'LG 55" B6E OLED evo TV',
    category: 'TVs',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=LG+55+B6E+OLED',
    sale: 699.99, list: 1399.99,
    verdict: 'strong', verdictLabel: 'Strong deal',
    note: 'Half price on an OLED panel.',
  },
  {
    id: 'lg-qned84b',
    name: 'LG 55" QNED84B 4K TV',
    category: 'TVs',
    store: 'LG.com',
    url: 'https://www.lg.com/us/search?q=QNED84B',
    sale: 479.99, list: 729.99,
    verdict: 'good', verdictLabel: 'Good deal',
    note: 'A third off direct from LG.',
  },
  {
    id: 'samsung-m80h',
    name: 'Samsung 65" M80H Smart Monitor / TV',
    category: 'TVs',
    store: 'Samsung.com',
    url: 'https://www.samsung.com/us/search/?searchTerm=M80H',
    sale: 499.99, list: 699.99,
    verdict: 'good', verdictLabel: 'Good deal',
    note: '$200 off direct from Samsung.',
  },
  {
    id: 'insignia-40-fire-tv',
    name: 'Insignia 40" Fire TV',
    category: 'TVs',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+40+Fire+TV',
    sale: 89.99, list: 149.99,
    verdict: 'good', verdictLabel: 'Good deal',
    note: 'A genuinely cheap second TV.',
  },
  {
    id: 'hp-omnibook-5',
    name: 'HP OmniBook 5 14" OLED Laptop',
    category: 'Computing',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED',
    sale: 449.99, list: 799.99,
    verdict: 'strong', verdictLabel: 'Strong deal',
    note: 'OLED laptop for under $450.',
  },
  {
    id: 'macbook-air-m5',
    name: 'Apple MacBook Air 13" (M5)',
    category: 'Computing',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13+M5',
    sale: 1049, list: 1299,
    verdict: 'modest', verdictLabel: 'Modest saving',
    note: '$250 off a brand-new M5 model — rare, but a small cut.',
  },
  {
    id: 'dyson-v9',
    name: 'Dyson V9 Motorbar Cordless Vacuum',
    category: 'Home',
    store: 'Walmart',
    url: 'https://www.walmart.com/search?q=Dyson+V9+Motorbar',
    sale: 270, list: 600,
    verdict: 'new-low', verdictLabel: 'NEW LOW',
    note: 'Lowest price Walmart has shown for the V9 so far.',
  },
  {
    id: 'roomba-105',
    name: 'iRobot Roomba 105 Robot Vacuum',
    category: 'Home',
    store: 'Amazon',
    url: 'https://www.amazon.com/s?k=iRobot+Roomba+105',
    sale: 169, list: 320,
    verdict: 'good', verdictLabel: 'Good deal',
    note: 'Nearly half off the usual price.',
  },
  {
    id: 'google-home-speaker',
    name: 'Google Home Speaker',
    category: 'Audio',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Google+Home+Speaker',
    sale: 79.99, list: 100,
    verdict: 'lowest-ever', verdictLabel: 'LOWEST EVER',
    note: 'Lowest price Best Buy has ever listed for it.',
  },
  {
    id: 'switch-2-mario-kart',
    name: 'Nintendo Switch 2 + Mario Kart World Bundle',
    category: 'Gaming',
    store: 'Best Buy',
    url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Nintendo+Switch+2+Mario+Kart+World',
    sale: 499.99, list: 549.99,
    verdict: 'modest', verdictLabel: 'Modest saving',
    note: 'Only $50 off, but the bundle itself is usually full price.',
  },
  {
    id: 'dualsense-white',
    name: 'PlayStation DualSense Wireless Controller (White)',
    category: 'Gaming',
    store: 'Amazon',
    url: 'https://www.amazon.com/s?k=DualSense+Wireless+Controller+White',
    sale: 54, list: 74.99,
    verdict: 'good', verdictLabel: 'Good deal',
    note: 'A solid cut on the standard controller.',
  },
  {
    id: 'xbox-controller-black',
    name: 'Xbox Wireless Controller (Carbon Black)',
    category: 'Gaming',
    store: 'Amazon',
    url: 'https://www.amazon.com/s?k=Xbox+Wireless+Controller+Carbon+Black',
    sale: 42.99, list: 64.99,
    verdict: 'good', verdictLabel: 'Good deal',
    note: 'A third off the usual price.',
  },
  {
    id: 'ninja-air-fryer-xl',
    name: 'Ninja Air Fryer XL',
    category: 'Kitchen',
    store: 'Amazon',
    url: 'https://www.amazon.com/s?k=Ninja+Air+Fryer+XL',
    sale: 89.99, list: 179.99,
    verdict: 'strong', verdictLabel: 'Strong deal',
    note: 'Half price on a kitchen staple.',
  },
  {
    id: 'keurig-k-express',
    name: 'Keurig K-Express Single Serve Coffee Maker',
    category: 'Kitchen',
    store: 'Walmart',
    url: 'https://www.walmart.com/search?q=Keurig+K-Express',
    sale: 35, list: 69,
    verdict: 'good', verdictLabel: 'Good deal',
    note: 'Nearly half off at Walmart.',
  },
  {
    id: 'lego-red-panda',
    name: 'LEGO Creator 3-in-1 Red Panda',
    category: 'Toys',
    store: 'Walmart',
    url: 'https://www.walmart.com/search?q=LEGO+Creator+Red+Panda',
    sale: 15, list: 30,
    verdict: 'strong', verdictLabel: 'Strong deal',
    note: 'Half price on a current LEGO set.',
  },
];

// Derived figures, computed from the store prices above.
export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.list) * 100);
}

export function savings(deal) {
  return Math.round((deal.list - deal.sale) * 100) / 100;
}

// Deal score 0-100: discount size, plus a bonus for a genuine low.
export function dealScore(deal) {
  const bonus = deal.verdict === 'new-low' || deal.verdict === 'lowest-ever' ? 15 : 0;
  return Math.min(100, discountPct(deal) + bonus);
}

export const CATEGORIES = ['All', 'Audio', 'TVs', 'Computing', 'Home', 'Gaming', 'Kitchen', 'Toys'];

export const STORES = ['All stores', 'Amazon', 'Best Buy', 'Target', 'Walmart', 'LG.com', 'Samsung.com'];
