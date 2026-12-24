# Puzzle Calendar Solver

A solver for one kind of daily puzzle calendar: a board with a square for each month and each day from 1 to 31, and eight pieces (a 2 × 3 rectangle and seven shapes of five squares) to fit on it so only today's month and date are left showing.

1. Go here: https://bracketdash.github.io/puzzle-calendar/
2. It opens on today's date, with the pieces laid out.
3. Tap a covered month or day to solve for another date. A month keeps the day where it can, and otherwise moves to its last day (February goes up to the 29th); a day the month doesn't have is ignored.
4. Use the arrows to flip through the other solutions for that date. They wrap around at either end.

Nothing is saved: it always opens on today.

## How it works

Every solution for every date was found ahead of time, by trying each piece in each of its turns and flips in every place it fits, and stored in `ui/solutions.js`, so the page just looks them up. Some dates have about 10 solutions, others more than 200.

## Command line

The scripts that made the solutions still run from this folder, after `npm install` (for colored output):

- `node solve mar 12` searches for the first solution for a date.
- `node lookup mar 12` looks the date up in a "best path" through the year: a solution for each day, February 29 included, chosen so that the fewest squares change, in all, from one day to the next (about 14 of the 43 on average).

`generators/` holds the scripts that wrote the files in `generated/`.

## Built with

[Playset](https://bracketdash.github.io/playset/) draws the page: its stylesheet, the help window and the light / dark / system switch, loaded from jsDelivr. The page itself is `index.html` with `ui/app.js` (the page's code), `ui/solutions.js` (every solution) and `ui/styles.css`; the rest of the folder is the command line tools above. Open `index.html` straight from disk, or see it live.

Tests: `npm install`, then `npm test`. `tests/solutions.test.cjs` checks that every stored solution lays the eight pieces so only that day's month and date show, where each tap leads, and the best path. `tests/page.test.cjs` checks that `index.html` asks for the newest copy of each file. Run `npm run stamp` after changing one, so nobody's browser mixes the new page with an old file it had saved.
