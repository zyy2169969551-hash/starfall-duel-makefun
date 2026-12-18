# starfall-duel-makefun

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/zyy2169969551-hash/starfall-duel-makefun/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/zyy2169969551-hash/starfall-duel-makefun/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

Starfall Duel: a card duel under falling stars. You face Noctis, the Owl Warden, with a deck of meteors, moonwalls, nebula mends and supernovae. Both duelists start at 60 HP; spend 3 star energy a turn, raise shields, heal, draw, and bring the owl down before he brings you down. Keyboard: 1-5 play cards, E ends the turn.

## Run it

```sh
node serve.ts   # or any static server over game/
# then open game/index.html in a desktop browser
```

The entry program copies `game/` and `screenshots/` to `/output` and writes the dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=b8fy8efe&utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
