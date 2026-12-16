# spot-difference-twin-scene

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jayhai/spot-difference-twin-scene/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jayhai/spot-difference-twin-scene/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twinlight Atelier** — an original spot-the-difference game. Four hand-painted
(by code) scenes hang in pairs: a harbor at first light, a glasshouse, a lantern
market and an observatory in the snow. Each twin hides 7–9 quiet lies. Find them
all before the light fades: streaks build combo score, wrong guesses cost five
seconds, and three lamp-hints per scene glow near a hidden difference. Keyboard
lens (arrows + Enter), pause, star ratings and a campaign score are included.
Every pixel is drawn with Canvas and every sound is synthesized with WebAudio —
no image or audio files, no network requests, fully offline.

## Run it

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
python3 -m http.server 8080 --directory game
# then visit http://localhost:8080
```

Hand-in program (Node 22.18+): copies `game/` and `screenshots/` to the output
directory and writes `dossier.json` with the kit library.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
