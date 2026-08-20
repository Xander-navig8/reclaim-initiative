# Deployment

The site is a static Vite SPA. Three deploy paths are pre-configured.
Pick whichever you want; they each produce a working public URL.

---

## Option 1 — Firebase Hosting (matches Navig8 stack)

This is the **recommended** path because it matches how Navig8 currently
runs in production.

### One-time setup

```bash
cd /Users/alexanderherbold/reclaim-initiative-site

# 1. Log in to Firebase (browser will open).
npx firebase login

# 2. Create the Firebase project (one time).
#    The "reclaim-initiative" ID is taken, so this repo uses "thereclaiminitiative".
npx firebase projects:create thereclaiminitiative --display-name "The Reclaim Initiative"

# 3. .firebaserc already points at "thereclaiminitiative" — no further config needed.
#    If you used a different ID, run `npx firebase use --add` and alias it as
#    "default", or hand-edit .firebaserc.
```

### Deploy

```bash
npm run deploy
```

Output prints two URLs that look like:

- `https://thereclaiminitiative.web.app`
- `https://thereclaiminitiative.firebaseapp.com`

Both are live the moment the command finishes. They're publicly accessible
on the open internet, no auth wall.

### Custom domain

In the Firebase Console → Hosting → "Add custom domain". Firebase walks
you through the DNS records (A record + TXT verification). Free SSL
auto-provisions in 24h.

---

## Option 2 — Vercel (fastest first deploy)

```bash
cd /Users/alexanderherbold/reclaim-initiative-site

# Install + log in (one time). Sign in via GitHub, GitLab, Bitbucket,
# or email — no Google account required.
npx vercel login

# Deploy
npm run deploy:vercel
```

First run asks a few yes/no questions (link to existing project? scope?).
Accept the defaults. Subsequent deploys are one command.

You'll get a URL like `https://reclaim-initiative-site.vercel.app`.

---

## Option 3 — Netlify

```bash
cd /Users/alexanderherbold/reclaim-initiative-site

npx netlify login
npm run deploy:netlify
```

URL like `https://reclaim-initiative-site.netlify.app`.

---

## What's pre-configured

| File           | Purpose                                                     |
| -------------- | ----------------------------------------------------------- |
| `firebase.json` | SPA rewrites + asset cache headers for Firebase Hosting    |
| `.firebaserc`   | Default project alias (`thereclaiminitiative`)                  |
| `vercel.json`   | SPA rewrites + asset cache headers for Vercel              |
| `package.json`  | `deploy`, `deploy:firebase`, `deploy:vercel`, `deploy:netlify` scripts |
| `.gitignore`    | Excludes `dist/`, `.firebase/`, `.vercel`, `.netlify`      |

---

## Continuous deploy via GitHub Actions

A workflow is already wired up at `.github/workflows/deploy.yml`. It does
two things automatically:

| Trigger | What happens |
| ------- | ------------ |
| Push to `main` | Builds and deploys to the live channel (`thereclaiminitiative.org`) |
| Open a pull request | Builds and deploys to a temporary preview URL that expires in 7 days |

### One-time setup

1. **Push the repo to GitHub** (if you haven't already):
   ```bash
   gh repo create reclaim-initiative-site --private --source=. --push
   # or, if you prefer manual:
   #   git remote add origin git@github.com:<you>/reclaim-initiative-site.git
   #   git push -u origin main
   ```

2. **Generate a Firebase service-account JSON.**

   In your terminal, with the Firebase CLI logged in:
   ```bash
   npx firebase init hosting:github
   ```
   It will:
   - Ask which Firebase project (pick the one you used).
   - Ask for the GitHub repo (e.g. `you/reclaim-initiative-site`).
   - Create a Google Cloud service account with Firebase Hosting Admin role.
   - Push the service account JSON to your GitHub repo as a secret named
     `FIREBASE_SERVICE_ACCOUNT_<PROJECT_ID>`.

   **Rename that secret to exactly `FIREBASE_SERVICE_ACCOUNT`** in your
   repo's *Settings → Secrets and variables → Actions* (or update the
   workflow to use the auto-generated name).

3. **Done.** Every push to `main` will now auto-deploy. PRs will get
   preview URLs in the PR comments.

### Why service-account, not `FIREBASE_TOKEN`

`firebase login:ci` (the old token-based approach Navig8 still uses) is
deprecated. Service accounts are the official Google-recommended path,
they don't expire silently, and they support PR preview channels.

---

## Local preview before deploying

```bash
npm run build
npm run preview     # serves dist/ on localhost:4173

# Or, if Firebase Hosting headers matter:
npm run firebase:serve  # emulates firebase.json behavior
```
