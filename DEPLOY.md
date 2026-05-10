# Deployment

The site is a static Vite SPA. Three deploy paths are pre-configured.
Pick whichever you want; they each produce a working public URL.

---

## Option 1 — Firebase Hosting (matches Navig8 stack)

This is the **recommended** path because it matches how Navig8 currently
runs in production.

### One-time setup

```bash
cd /Users/alexanderherbold/reclaim-party-site

# 1. Log in to Firebase (browser will open).
npx firebase login

# 2. Create a new Firebase project at:
#    https://console.firebase.google.com/
#
#    Suggested project ID: reclaim-party
#    (must be globally unique — try reclaim-party,
#     thereclaimparty, reclaim-party-site, etc.)

# 3. Tell the local repo which project to use.
#    If your project ID is exactly "reclaim-party",
#    .firebaserc is already correct — skip to step 4.
#    Otherwise, run:
npx firebase use --add
#    Pick the project, alias it as "default".
```

### Deploy

```bash
npm run deploy
```

Output prints two URLs that look like:

- `https://reclaim-party.web.app`
- `https://reclaim-party.firebaseapp.com`

Both are live the moment the command finishes. They're publicly accessible
on the open internet, no auth wall.

### Custom domain

In the Firebase Console → Hosting → "Add custom domain". Firebase walks
you through the DNS records (A record + TXT verification). Free SSL
auto-provisions in 24h.

---

## Option 2 — Vercel (fastest first deploy)

```bash
cd /Users/alexanderherbold/reclaim-party-site

# Install + log in (one time). Sign in via GitHub, GitLab, Bitbucket,
# or email — no Google account required.
npx vercel login

# Deploy
npm run deploy:vercel
```

First run asks a few yes/no questions (link to existing project? scope?).
Accept the defaults. Subsequent deploys are one command.

You'll get a URL like `https://reclaim-party-site.vercel.app`.

---

## Option 3 — Netlify

```bash
cd /Users/alexanderherbold/reclaim-party-site

npx netlify login
npm run deploy:netlify
```

URL like `https://reclaim-party-site.netlify.app`.

---

## What's pre-configured

| File           | Purpose                                                     |
| -------------- | ----------------------------------------------------------- |
| `firebase.json` | SPA rewrites + asset cache headers for Firebase Hosting    |
| `.firebaserc`   | Default project alias (`reclaim-party`)                    |
| `vercel.json`   | SPA rewrites + asset cache headers for Vercel              |
| `package.json`  | `deploy`, `deploy:firebase`, `deploy:vercel`, `deploy:netlify` scripts |
| `.gitignore`    | Excludes `dist/`, `.firebase/`, `.vercel`, `.netlify`      |

---

## Continuous deploy (optional, later)

If you want pushes to `main` to auto-deploy (the way Navig8 does), add a
GitHub Actions workflow. The pattern Navig8 uses lives at
`/Users/alexanderherbold/navig8-app/.github/workflows/ci.yml` — copy the
`deploy-production` job, swap the project ID, and add a `FIREBASE_TOKEN`
secret to the repo.

---

## Local preview before deploying

```bash
npm run build
npm run preview     # serves dist/ on localhost:4173

# Or, if Firebase Hosting headers matter:
npm run firebase:serve  # emulates firebase.json behavior
```
