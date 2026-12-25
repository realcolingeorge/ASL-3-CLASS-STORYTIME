# Love Language: The Last Week of ASL

Double-click `index.html` to play. No install, no internet needed. It saves by itself.

Keys: Space or click = next, 1-9 = pick an option, A = auto, S = skip, L = log, Esc = menu.

## Changing the story

The whole script is plain text in `js/story/`, one file per day. The cheat sheet is at the top of `js/engine.js`.

- **Change a joke:** find the line, edit it, refresh.
- **Add a random event for Colin:** copy any scene in `chaos.js`, name it `chaos_something`, and add its title to `chaos` in `data.js`.
- **Add a new man for Alyssa:** give him a look in `js/cast.js` (copy `squash`), a scouting report in `data.js`, and a scene. Then add his id next to `'barry'` in the two lists in `js/engine.js` (`active` and `starters`), his name in `MAN`, and an option in `fri_alyssa`.

## Checking your changes

- `node tools/test.mjs` plays thousands of random games and lists anything broken.
- `tools/gallery.html` shows the art. Add `?m=signs`, `?m=expr&c=colton`, `?m=fits`, `?m=bg` or `?m=all`.

## Putting it online

Upload everything except `INSPO Photos`. The game never uses the photos, so they don't need to be public.

Font: Rounded M+ 1c (SIL Open Font License).
