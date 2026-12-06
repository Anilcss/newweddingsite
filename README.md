# Wedding invitation (Angular)

## Run it
Angular 22. Needs Node.js 22.22.3+, 24.15+ or 26+.

    npm install
    npm start        # http://localhost:4200
    npm run build    # production files in dist/wedding/browser

## Put in your details
Edit `src/app/wedding.config.ts` (names, date, events, venue, story captions).
Photos go in `public/`, then set `photo: 'file-name.jpg'` on a story entry.
The page title is in `src/index.html`.

## Music
`public/music.mp3` is an original instrumental made for this site (veena, flute, tambura,
nadaswaram, thavil, mridangam and temple cymbal sounds synthesised in code, raga Hamsadhwani). It starts when the doors are opened and
has an on/off button. To use your own song, replace the file and make sure you may use it.

## Layout
| Folder in src/app | What it is |
|---|---|
| gate | Palace door opening |
| save-date | Tassel scroll, countdown, calendar link |
| festivities, story, carousel | The two sliders |
| location | Map card, directions, copy address |
| closing | Final message and replay |
| flora | 3D flowers, vines, butterflies (canvas) |
| sky | Sparkles and falling petals |
| shower | Petal showers and fireworks |

Styles are global, in `src/styles.css`. Later rules override earlier ones.

## Publishing
Upload the contents of `dist/wedding/browser` to any static host.
For a sub-folder address, build with `npx ng build --base-href /folder-name/`.

## Before sharing
The tassel image in `public/tassel.webp` was cut from a reference design you shared.
Check that you have the right to use it, or replace it.
