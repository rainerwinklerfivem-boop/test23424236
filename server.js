const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  next();
});

app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1d', etag: true }));

let base = 4812;
setInterval(() => {
  base += Math.floor(Math.random() * 9) - 4;
  if (base < 4200) base = 4200;
  if (base > 6000) base = 6000;
}, 7000);

app.get('/api/visitors', (req, res) => res.json({ count: base }));
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, '0.0.0.0', () => console.log(`Running on ${PORT}`));
