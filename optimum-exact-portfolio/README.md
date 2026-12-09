# Optimum Creator Portfolio

A responsive static portfolio site containing 11 linked builds and 29 curated artwork images.

## Run on Windows / PC
1. Extract this ZIP.
2. Open the `optimum-exact-portfolio` folder in VS Code.
3. Open `index.html` in your browser, or use VS Code's Live Server extension and choose **Open with Live Server**.

No Node.js, npm, database, or build command is required.

## Portfolio ordering
- Builds are displayed newest-first, reversing the order in the supplied spreadsheet. Each card opens its project link in a new tab.
- Artwork is curated by visual presentation and composition, not filename order. Click any artwork to open the gallery viewer; use arrow keys or the on-screen arrows to move between images.

## Updating content
The project data is stored near the top of `app.js` in the `builds` and `artworks` arrays. Each build has a name, category, link, and image path. Each artwork has an image path and alt text. Add the image file to `assets/builds/` or `assets/artworks/` and add its entry to the matching array.

## Main files
- `index.html` — page structure
- `styles.css` — design, layout, and responsive styling
- `app.js` — project data, galleries, navigation, and artwork lightbox
- `assets/` — official logo, mascot placements, build thumbnails, and art files

Social profile links remain placeholders (`#`) until the correct Discord, X, and GitHub URLs are supplied.
