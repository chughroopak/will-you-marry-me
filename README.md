# Will you marry me?

A playful wedding proposal one-page site: pink love theme, runaway “No” button, and a celebration when she says yes.

**Customize the name via the `name` query param:**  
`https://yoursite.com?name=Himu` shows “Will you marry me Himu?” and “Himu said yes!” on the celebration screen. Without the param, the question is “Will you marry me?” and the celebration says “She said yes!”

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview   # preview production build
```

## “Yes” sound

To play a chime when she clicks **Yes**, add an audio file:

- **Path:** `public/sounds/yes-chime.mp3`
- Short chime or celebration clip (e.g. from [freesound.org](https://freesound.org)). If the file is missing, the site still works with no sound.

## Hosting (deploy the site)

The app builds to static files in `dist/`. You can host it on any static host.

### Option 1: Vercel (recommended, free)

1. Push this folder to a GitHub repo (if you haven’t already).
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project**, import your repo.
4. Leave defaults: **Build Command** `npm run build`, **Output Directory** `dist`.
5. Click **Deploy**. You’ll get a URL like `https://your-project.vercel.app`.

A `vercel.json` is included so Vercel uses these settings automatically.

### Option 2: Netlify (free)

1. Push to GitHub, then go to [netlify.com](https://netlify.com) and sign in.
2. **Add new site → Import an existing project** → choose your repo.
3. **Build command:** `npm run build`  
   **Publish directory:** `dist`
4. Click **Deploy**. You’ll get a URL like `https://your-site.netlify.app`.

A `netlify.toml` is included so Netlify uses these settings automatically.

### Option 3: GitHub Pages

1. In `vite.config.ts`, set `base: '/your-repo-name/'` (replace with your GitHub repo name).
2. Build: `npm run build`.
3. In the repo go to **Settings → Pages**. Under **Build and deployment**, choose **GitHub Actions**.
4. Add a workflow that runs `npm ci && npm run build` and uploads the `dist` folder to the `gh-pages` branch (or use the “Deploy static content to Pages” action).

**Important:** Put your `yes-chime.mp3` in `public/sounds/` before building so it’s included in `dist` when you deploy.

---

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS (pink theme, Dancing Script font)
- Framer Motion (runaway button, celebration animation)
- canvas-confetti (celebration)
