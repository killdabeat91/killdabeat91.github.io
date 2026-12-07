# Hung Nguyen (`@killdabeat91`) — Builder Portfolio

Personal portfolio & open-source project showcase deployed at **https://killdabeat91.github.io/**.

- **Curated Featured Builds** with multi-screen Lightbox galleries (Hourglass, RWA Pulse, Vietnam 3D Traffic Sim, Genealogy Hub, TeaAppHub, Awesome Dota 2 Resources).
- **Live GitHub Repository Index** automatically synced from `https://api.github.com/users/killdabeat91/repos` with search and fork filtering.
- **Dark & Light Editorial Themes** built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## Updating Projects or Links
Edit [`src/data/projects.ts`](src/data/projects.ts):
- Update `PROFILE.xUrl` or `PROFILE.email` to display social/contact links in the footer.
- Add a new entry to `FEATURED_PROJECTS` (and drop any screenshot into `public/previews/`).
- Public GitHub repos appear automatically in the Open Source Index without touching code!

## Deploying to `https://killdabeat91.github.io/`
1. Create a public GitHub repo named **`killdabeat91.github.io`** under `@killdabeat91`.
2. Push this folder:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "feat: launch builder portfolio"
   git remote add origin https://github.com/killdabeat91/killdabeat91.github.io.git
   git push -u origin main
   ```
3. In GitHub repo **Settings → Pages → Source**, select **GitHub Actions** — your portfolio goes live automatically at `https://killdabeat91.github.io/` without affecting `https://killdabeat91.github.io/hourglass/`!
