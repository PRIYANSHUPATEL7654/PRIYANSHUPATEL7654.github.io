# Priyanshu Patel — Portfolio

Personal portfolio site. Plain HTML, CSS and JavaScript with a WebGL animated background, so there is no build step and nothing to install.

## Project structure

```
index.html            page layout and sections
css/style.css         all styling (dark/light themes, responsive, print)
js/data.js            ALL CONTENT: edit this file to change text, projects, skills
js/background.js      animated "video" background (WebGL shader)
js/main.js            interactions (filters, popups, chat, command menu, form…)
assets/               resume PDF and favicon
```

**To update content**, only edit `js/data.js`. For example, add an object to `projects` and a new card, filter, command-menu entry and chatbot answer appear automatically.

## Run it locally

Open `index.html` in a browser, or for a proper local server:

```powershell
python -m http.server 5500
```

Then visit http://localhost:5500

## Put it live on GitHub Pages (free, link works for anyone)

1. Create a GitHub repository named exactly **`PRIYANSHUPATEL7654.github.io`** (public).
2. In this folder run:

```powershell
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/PRIYANSHUPATEL7654/PRIYANSHUPATEL7654.github.io.git
git push -u origin main
```

3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. After 1–2 minutes the site is live at **https://priyanshupatel7654.github.io/**

To update later: edit files, then `git add .`, `git commit -m "update"`, `git push`. The site refreshes in about a minute.

### Alternatives

- **Cloudflare Pages / Netlify / Vercel**: connect the same GitHub repo, framework preset "None", output directory `/`. Each gives a free `*.pages.dev` / `*.netlify.app` / `*.vercel.app` link.
- **Custom domain** (optional, about ₹800–1,000 per year for a `.com`/`.in`): buy one, add it under Settings → Pages → Custom domain, and enable "Enforce HTTPS".

## After going live

- Add the link to your resume, LinkedIn (Contact info → Website, and the Featured section) and GitHub profile README.
- Test the link on your phone and in an incognito window.
- Optional: submit the URL in Google Search Console so it shows up in search.

## Accessibility built in

Skip link, keyboard navigation everywhere (Tab, Esc, Ctrl+K or `/` for the command menu), visible focus rings, screen-reader labels and live regions, a pause button for the moving background, `prefers-reduced-motion` support, light/dark theme, and a responsive layout from 320 px phones to large desktops.
