# Unknown.xyz v3

## Deploy to Railway

1. Push to GitHub:
```bash
git init && git add . && git commit -m "init" && git push
```

2. Go to railway.app → New Project → Deploy from GitHub → select repo → Generate Domain

Done. No env vars needed — Railway injects PORT automatically.

## Local
```bash
npm install && npm start
# → localhost:3000
```

## Customise
- **Discord link** → search `discord.gg/unknown` → replace with your invite
- **Download links** → in the `PRODUCTS` object in `index.html`, update the `url` fields
- **Counter seed** → `server.js` line 1: `let base = 4812`
