# Noël Card Studio

A personalised Christmas greeting card maker built with HTML, CSS, JavaScript and original SVG illustrations. The design draws on the reference’s burgundy, gold linework and flowing script.

## Features

- Three illustrated templates with distinct starting palettes
- Five colour palettes and custom background and ink colours
- Editable opening, title, closing line, message and signature
- Toggle parcel, tree, stars, snowflakes and Santa illustrations
- Live preview, optional shimmer and reduced-motion support
- Local autosave, reset and undo reset
- Download a 1200 × 1680 PNG
- Responsive desktop and mobile layout

## Run locally

Open the project folder in VS Code and open its integrated terminal. On Windows run

~~~powershell
py -m http.server 8000
~~~

Open http://localhost:8000 in your browser. If that port is already in use, run the command with 8001 and open http://localhost:8001 instead. The terminal must be in this repository’s root folder.

## Publish

For GitHub Pages, open the repository’s Settings → Pages and select Deploy from a branch, main, /(root). The site uses relative paths and needs no build step.

## Project files

- index.html contains the studio interface.
- styles.css contains the responsive layout and visual styling.
- app.js handles the editor, preview, local storage and PNG export.
- art.js contains the original SVG illustrations.
- fonts/ contains Mrs Saint Delafield and its SIL Open Font License.

## Typography

The reference uses a flowing signature-style script. Mrs Saint Delafield is an open-source visual match, distributed through Google Fonts under the SIL Open Font License. The exact reference font was not identified.

