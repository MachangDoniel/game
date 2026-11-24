# game

Static hosting for two browser games, both served from this one repo via GitHub Pages:

| Game | URL |
| --- | --- |
| Landing page | https://machangdoniel.github.io/game/ |
| VOLT vs TITAN | https://machangdoniel.github.io/game/volt-vs-titan/ |
| NOVA: Multiverse Convergence | https://machangdoniel.github.io/game/nova/ |

## This repo holds built output only

Nothing here is edited by hand. Both folders are Vite builds produced from their
source repos and pushed by `scripts/publish-games.sh` in the NOVA source repo:

- `volt-vs-titan/` — built from the `archive/volt-vs-titan` branch
- `nova/` — built from the NOVA source tree

To update either game, re-run that script from the source repo; it rebuilds both
and pushes the result here.
