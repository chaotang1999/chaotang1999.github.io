# Chao Tang (唐超) — Academic Homepage

Personal academic website hosted on GitHub Pages: **[https://chaotang1999.github.io](https://chaotang1999.github.io)**

## Structure

- `index.html` — Page structure and layout
- `styles.css` — Academic editorial styling (Light / Dark mode + Print CV support)
- `data.js` — **All content** (profile, links, research interests, news, publications, patents, honors, education)
- `app.js` — Rendering, publication filters, keyword search, and one-click BibTeX copy
- `.nojekyll` — Disables Jekyll preprocessing for instant static deployment

## How to Update Content (后续维护方式)

You can edit `data.js` directly on GitHub.com (click `data.js` → pencil icon ✏️ → Commit changes):

1. **Add Email / Google Scholar / ORCID / CV PDF**: Fill in the `links` fields inside `profile` in `data.js`. Empty fields are hidden automatically.
2. **Replace Avatar**: Upload your headshot (e.g., `avatar.jpg`) to this repository and change `profile.avatar` in `data.js` to `"avatar.jpg"`.
3. **Add New Papers or News**: Add a new object to the top of `publications` or `news` in `data.js`.
