# Daily Mixtape Beta

A daily music guessing game. You get the theme of a mixtape and four song titles as blanks. You have four guesses to name every track.

## Play it locally

Open `index.html` in a browser. There is nothing to install or build.

## How it works

- Each guess checks all four tracks. Letters in the right spot stay.
- Each guess also reveals a hint for the whole tape: years, then artists, then first letters.
- A track is worth 4 points on the first guess, then 3, 2 and 1. A perfect tape scores 16.
- Progress is saved in the player's browser.

## Files

- `index.html`: the game (layout, styles and logic)
- `tapes.js`: the themes and songs

## Add a tape

Add an entry to the end of the list in `tapes.js`:

```js
{id:'unique-id',theme:'Theme on the label',tracks:[['Song title','Artist',1999], /* four tracks in total */]}
```

One tape plays per day, in order, starting with December 29, 2026. After the last tape, the list starts over. Adding tapes before the list first runs out (January 21, 2027) keeps the schedule intact.

## Host it on GitHub Pages

In the repository, go to Settings > Pages, choose "Deploy from a branch", pick `main` and save.
