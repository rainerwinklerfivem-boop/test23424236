const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: '1d',
  etag: true,
}));

let visitorCount = 4217;
setInterval(() => {
  visitorCount += Math.floor(Math.random() * 7) - 3;
  if (visitorCount < 3800) visitorCount = 3800;
  if (visitorCount > 5500) visitorCount = 5500;
}, 8000);

app.get('/api/visitors', (req, res) => {
  res.json({ count: visitorCount });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Unknown.xyz running on port ${PORT}`);
});
