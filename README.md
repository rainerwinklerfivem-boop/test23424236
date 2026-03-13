# Unknown.xyz

> The Unknown Starts Here

## Deploy to Railway in 2 minutes

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "init"
git remote add origin https://github.com/YOUR_USER/unknown-xyz.git
git push -u origin main
```

### Step 2 — Deploy on Railway
1. Go to [railway.app](https://railway.app) → **New Project**
2. Click **Deploy from GitHub repo**
3. Select your repo
4. Railway auto-detects Node.js and runs `npm start`
5. Click **Generate Domain** → your site is live

That's it. No config needed — `railway.toml` handles everything.

---

## Local dev
```bash
npm install
npm start
# http://localhost:3000
```

## Project structure
```
unknown-xyz/
├── server.js        ← Express server (entry point)
├── package.json
├── railway.toml     ← Railway config
├── .gitignore
└── public/
    └── index.html   ← Full website
```

## Customise

| What | Where |
|------|-------|
| Discord link | Search `discord.gg/unknown` in `index.html` → replace with your invite |
| Download links | Search `href="#"` on `.cbtn` elements |
| Visitor counter seed | `server.js` line: `let visitorCount = 4217` |
| Tool names/descriptions | `.ctitle` and `.cdesc` in `index.html` |
