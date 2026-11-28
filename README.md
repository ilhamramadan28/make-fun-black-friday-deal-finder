[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/ilhamramadan28/make-fun-black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/ilhamramadan28/make-fun-black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# DealSleuth — Black Friday 2026 Deal Finder

A static deal-finder site of 21 real Black Friday and Cyber Monday deals,
checked by hand at their stores on 27 Nov 2026. Search, filter by category,
store and discount, and sort by deal score, discount, savings or price. Every
deal shows its product, store, sale price, usual price, discount, savings,
an honest verdict (NEW LOW / LOWEST EVER / Strong / Good / Modest) and a
link to the store.

## Deals

Audio, TVs, computing, home, gaming, kitchen and toys from Amazon, Best Buy,
Target, Walmart, LG.com and Samsung.com — including the AirPods Pro 3 at
$149 (new low), the Dyson V9 at $270 (new low) and the LG 55" B6E OLED at
$699.99 (half price). Average discount 40%, combined savings $3,442.99.

## Run it

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080. No build step, no network requests: the
site is plain files under `app/` and the deals live in `app/deals.js`.

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json`
with `buildDossier` from `vendor/makefun-frontend.ts`.

---

Built for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01).
https://make.fun/?ref=wa8qfxzr
