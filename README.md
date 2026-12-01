# First Light Technologies website

A static landing page: plain HTML, CSS and JavaScript with no build step and no dependencies.

## Files
- `index.html`: the page
- `styles.css`: styles and animations
- `assets/`: project screenshots (WebP)
- `script.js`: mobile menu, FAQ accordion, contact form, and a scroll-animation fallback for Safari and Firefox
- `design-source/`: the original Claude design canvas files, kept for reference. The live site does not use them.

## Run locally
Open `index.html` in a browser, or serve the folder:

    npx serve .

## Deploy
Push the folder to any static host, such as GitHub Pages, Netlify, Vercel or your own server.

## To customise
- Projects: edit the `#work` section in `index.html`; screenshots live in `assets/`.
- Brand colour: change `--accent` at the top of `styles.css`.
- Placeholders: search `index.html` for `[`. These are your stats, about-us story, FAQ terms and social links.
- Contact form: it currently shows a thank-you message only. Connect it to your email service or backend in `script.js`, where a comment marks the spot.
