# CW-06: JavaScript - React

Components: `HelloWorld`, `Counter` (state, starts at 5), `List` (props + `map()`), `FilteredList` (search AND type dropdown), integrated in `App.js`.

## Run locally
```bash
npm install
npm start
```

## Deploy to GitHub Pages
`package.json` uses `"homepage": "."` (relative asset paths), so the build works from any repository subpath.
```bash
git init && git add . && git commit -m "CW-06"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
npm run deploy          # builds and publishes the build/ folder to the gh-pages branch
```
Then in GitHub: **Settings → Pages → Source: Deploy from a branch → `gh-pages` / root**.
Your live URL will be `https://<your-username>.github.io/<your-repo>/`.

## Submission checklist
- Live URL (paste into the i-college submission)
- `src/HelloWorld.jsx`, `Counter.jsx`, `List.jsx`, `FilteredList.jsx`, `App.js`
- `REFLECTIONS.md` (five responses)
- `src/App.css` (custom styling)
# CW6-JS-REACT
# CW6-JS-REACT
