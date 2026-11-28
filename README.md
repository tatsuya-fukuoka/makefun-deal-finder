# Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/tatsuya-fukuoka/makefun-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/tatsuya-fukuoka/makefun-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

An entry for the make.fun `black-friday-deal-finder-01` bounty: a small static site that lists real Black Friday deals, each one checked by hand rather than copied from a roundup.

## What the site does

- Every deal shows its store link, sale price, usual price and the time it was checked.
- A verdict badge on each deal says whether it is actually a good price.
- Search and filters help you narrow the list, and the layout works on a phone.
- It is plain HTML, CSS and ES modules with no build step. Nothing loads over the network, and each deal links out to its store.

## Run it locally

Serve the `app/` folder with any static file server, or use the bundled one:

```sh
node serve.ts
# then open http://localhost:8080
```

To hand the site in, run `main.ts` with `MAKEFUN_OUTPUT_DIR` pointing at an output folder. It checks the deal data, copies `app/` and `screenshots/` there, and writes `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Needs Node 22 and uses only the standard library.

## Layout

- `app/`: the site (`index.html`, `data.js`, filters, views, styles)
- `screenshots/`: images of the site running
- `main.ts`: validates and hands in the site
- `vendor/`: the make.fun library (leave it as is)
