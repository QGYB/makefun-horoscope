# Funniest One-Line Programmer Horoscope

[![make.fun · u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/QGYB/makefun-horoscope/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/QGYB/makefun-horoscope/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

## The entry

> Sagittarius: someone from your past is thinking of you today. They have just opened your code, and they are thinking of you by name.

132 characters (limit 159). `main.ts` writes this line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`); `entry.txt` holds the same line.

## Why this line works

- The first sentence is a real horoscope line. "Someone from your past is thinking of you today" could be printed in any newspaper.
- The turn lands in the last two words. The line repeats "thinking of you" on purpose: the first time it is warm, and the second time "by name" turns the same phrase into swearing.
- The middle clause, "They have just opened your code", gives the game away to a developer a beat early, so the last words confirm a dread that is already building.
- It reads true from both sides. Every developer has opened an old file, found out who wrote it, and said that person's name out loud. Every developer also knows their own name is being said somewhere.
- It names no tool and explains nothing. No git blame, no legacy code, no jargon to unpack; a reader fills in the rest.
- The swearing is never written. The joke is an insult the reader supplies, so it stays clean and does not lean on shock.

## How the tournament picked it

- 48 candidates, written across distinct joke mechanisms, all 150 characters or fewer.
- Judge: the kit's judge brief, verbatim, plus one pair of lines per call. Each call was a fresh `claude --print` run on `claude-fable-5-2`. Every game was judged in both orders, and scored the way the house scores it (0.5 plus a tenth of the margin per call; a game is the mean of its two calls).
- Sanity check: 3 strong field lines against 3 deliberately clichéd lines, both orders. The strong line won 6 of 6 calls.
- Screen, 48 to 12: 12 shuffled groups of 4, round-robin, both orders, 144 judgments. This line won its group 3 games of 3 (6 of 6 calls).
- Semi, 12 to 4: full round-robin, both orders, 132 judgments. This line finished second: 5 games won of 11, 6.25 points, 14 of 22 calls. Many semi games were level because the two orders cancelled.
- Final, 4 to 1: full round-robin, both orders, 12 judgments. This line won 1 game, drew 2 and lost none (1.70 points of 3, 4 of 6 calls). The runner-up also won 1 game but lost to this line in both orders. Every final margin was 2 of 5, so the final four were close.
- Neighbour check: against 10 real lines from the public submissions list, both orders, 20 judgments. This line won 8 games of 10, drew 2 and lost none (18 of 20 calls, 7.40 points of 10).

### Caveats

- **The judge and the author are related.** The local judge comes from the same model family that wrote all 48 candidates. A model tends to like its own phrasing, so the wins against field lines written by others may be inflated.
- **The final was close.** Every one of the 12 final verdicts came in at margin 2 of 5, and the runner-up also won 1 game. The winner took the round on points and on beating the runner-up in both orders, not by a wide gap. Any of the final four could have come out on top in a re-run.
- **The neighbour result is a proxy, not a forecast.** Winning 8 of 10 games against real field lines shows this line holds up under the published brief as one model reads it. The house judge is z-ai/glm-5.3-flash, which was not available here and may weigh the same brief differently. These numbers do not predict the line's rank.
