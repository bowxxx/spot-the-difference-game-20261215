# spot-the-difference-game-20261215

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bowxxx/spot-the-difference-game-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bowxxx/spot-the-difference-game-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Entry for the make.fun bounty
["Make the best spot the difference game"](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## THE MIRROR ARCHIVE

Five rooms. Two copies of each. Someone has been editing reality.

Every room in the archive exists twice: the **ORIGINAL**, as recorded, and
the **MIRROR COPY**, as someone quietly rewrote it. Find every planted edit
— click it on either picture and it is ringed in gold on both, while the
big counter ticks down how many differences still hide.

- **Five hand-painted rooms, forty differences** — a dawn harbor market
  (7), a clockmaker's workshop (8), a botanical glasshouse (8), a night
  train dining car (8) and a lighthouse observatory (9). Every picture is
  drawn live by the game's own canvas code; both copies come from the same
  painter, so they are identical everywhere except the planted edits.
- **Real stakes** — three hearts per room, three hints that pulse over a
  hiding place, streak and precision scoring, time and heart bonuses, and
  a 1–3 star rating remembered between visits.
- **A twin lens** — one magnifier that zooms the same spot on *both*
  pictures at once, so near-identical details can be compared honestly.
- **Keyboard play** — arrows/WASD move a crosshair, Enter marks, Tab
  switches picture, H hint, L lens, M mute.
- **Procedural sound** — chimes that climb with your streak, a wooden thud
  for mistakes, and a small fanfare when a room is restored. No audio
  files, no image files, no network: it plays offline from its own files.

## Play it

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
python3 -m http.server --directory game 8080
# then visit http://localhost:8080
```

Screenshot staging (real mid-game moments): `?shot=harbor`,
`?shot=workshop`, `?shot=glasshouse`, `?shot=train`, `?shot=observatory`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with
the vendored `vendor/makefun-game.ts` library, unchanged from the kit.

## License

MIT — see [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400).</sub>
