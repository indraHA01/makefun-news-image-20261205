[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/c/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/indraHA01/makefun-news-image-20261205/rank.svg)](https://make.fun/c/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/indraHA01/makefun-news-image-20261205/reward.svg)](https://make.fun/c/news-image-20261205)

# The World in One Day — Saturday 5 December 2026

A one-page broadsheet front page summing up the world's news of **Saturday 5 December 2026**, drawn entirely in code — no photos, no AI image model, every pixel rendered programmatically with Pillow.

## The image

- **Lead — Grenade blast in Beirut.** A grenade thrown at an army patrol injures three Lebanese soldiers as Hezbollah protests spread; the prime minister calls off a trip to Qatar.
- **Kim ends his China visit.** North Korea's leader concludes his first state visit after talks with Xi Jinping and heads home; Beijing is said to have pressed him to stop sending troops and missiles to Russia.
- **Bitcoin falls below $50,000.** The slide deepens on mounting fears over encryption security, with market fear at a record low.
- **Bolton jailed for six months.** Former Trump adviser John Bolton is sentenced to prison for mishandling classified material; the Supreme Court lets the Fort Hood execution go ahead.
- **Chess title, Game 9 drawn.** Gukesh and Sindarov play out a 41-move draw; the Uzbek challenger keeps his two-point lead.
- **Also today:** UN appeals for $2.8bn to fight hunger in the Horn of Africa; heavy rains flood Gaza displacement camps; India passes its women's quota bill; Germany summons Russia's envoy after a drone hit the Kyiv embassy.

All stories as reported on 5 December 2026 (Al Jazeera, BBC, WSJ, The Hindu, KCNA).

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png` — the same bytes on every run, no network. Local check:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## About this competition

This is an entry for [make.fun](https://make.fun/c/news-image-20261205) — sum up 5 December 2026's world news in one image.
