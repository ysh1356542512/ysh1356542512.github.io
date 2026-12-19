# Shenghao Ye — Academic Homepage

Clean, minimalist two-column academic personal website for **Shenghao Ye** (University of Science and Technology of China), adapted from the classic `orderedlist/minimal` layout (inspired by Qiusi Zhan's homepage) with deep crimson (`#9B0000`) accents and zero-dependency GitHub Pages deployment.

## Structure

```text
.
├── .nojekyll                   # Bypass Jekyll build on GitHub Pages
├── index.html                  # Main homepage (Bio, News, Publications, Awards, Education)
└── assets/
    ├── css/style.css           # Clean 860px two-column layout & crimson accent styles
    ├── data/publications.js    # Grouped publications: first (4), cofirst (3), coauthor (11)
    ├── img/
    │   ├── avatar.jpg          # Circular profile photo
    │   └── favicon.svg         # Crimson SY monogram favicon
    └── js/main.js              # Authorship filtering, BibTeX expand/copy, co-author toggle
```

## Deploy to GitHub Pages (`https://ysh1356542512.github.io`)

```bash
git init
git add .
git commit -m "Initial academic homepage"
git branch -M main
git remote add origin https://github.com/ysh1356542512/ysh1356542512.github.io.git
git push -u origin main
```

Then confirm in **Repository Settings → Pages** that Source is set to **Deploy from a branch** (`main` / `/ (root)`).
