# game

Landing page for my browser games, served via GitHub Pages:

| Game | URL |
| --- | --- |
| Landing page | https://machangdoniel.github.io/game/ |
| VOLT vs TITAN | https://machangdoniel.github.io/game/volt-vs-titan/ |
| NOVA: Multiverse Convergence | https://machangdoniel.github.io/game/nova/ |
| ChessForge | https://machangdoniel.github.io/ChessForge/ (deployed from the [ChessForge](https://github.com/MachangDoniel/ChessForge) repo) |

## This repo holds built output only

Apart from the landing page, nothing here is edited by hand. ChessForge is only linked from the
landing page: it deploys itself to its own GitHub Pages site on every push to its `main`.
The two game folders are Vite builds produced from their
source repos and pushed by `scripts/publish-games.sh` in the NOVA source repo:

- `volt-vs-titan/` — built from the `archive/volt-vs-titan` branch
- `nova/` — built from the NOVA source tree

To update either game, re-run that script from the source repo; it rebuilds both
and pushes the result here.
