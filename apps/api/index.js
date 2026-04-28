require('dotenv').config();
const express = require('express');
const cors = require('cors');
const https = require('https');
const { rateLimit } = require('express-rate-limit');

function httpsPost(url, body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const u = new URL(url);
    const req = https.request({
      hostname: u.hostname,
      path: u.pathname,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) },
    }, res => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => { try { resolve(JSON.parse(raw)); } catch (e) { reject(e); } });
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}
const { getDebtorInfo } = require('./parser');

const app = express();
app.use(cors({
  origin: [
    'http://localhost:3001',
    'http://localhost:4321',
    'https://mediator248.kz',
    'https://app.mediator248.kz',
  ],
}));
app.use(express.json());

const PORT = process.env.PORT || 3000;
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_IDS = (process.env.TELEGRAM_CHAT_IDS || '').split(',').map(s => s.trim()).filter(Boolean);

const debtorLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
});

const leadLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
});

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function sendTelegram(text) {
  const results = await Promise.all(
    CHAT_IDS.map(chatId =>
      httpsPost(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        chat_id: chatId, text, parse_mode: 'HTML',
      })
    )
  );
  return results;
}

app.get('/debtor', debtorLimiter, async (req, res) => {
  const { iin, fio = '' } = req.query;

  if (!iin) {
    return res.status(400).json({ status: 'error', message: 'iin parameter is required' });
  }

  if (!/^\d{12}$/.test(iin)) {
    return res.status(400).json({ status: 'error', message: 'iin must be exactly 12 digits' });
  }

  res.set('Cache-Control', 'no-store');
  const result = await getDebtorInfo(iin, fio);
  if (result.status === 'error') return res.status(500).json(result);
  res.json(result);
});

app.post('/lead', leadLimiter, async (req, res) => {
  const { iin, fio, phone } = req.body;

  if (!iin && !fio && !phone) {
    return res.status(400).json({ status: 'error', message: 'At least one of iin, fio, phone is required' });
  }

  if (!BOT_TOKEN || CHAT_IDS.length === 0) {
    return res.status(500).json({ status: 'error', message: 'Telegram not configured' });
  }

  const now = new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Almaty', hour12: false });
  const lines = ['<b>Новая заявка</b>'];
  if (fio)   lines.push(`👤 ФИО: ${escapeHtml(fio)}`);
  if (iin)   lines.push(`🪪 ИИН: ${escapeHtml(iin)}`);
  if (phone) lines.push(`📞 Телефон: ${escapeHtml(phone)}`);
  lines.push(`🕐 Время: ${escapeHtml(now)} (Алматы)`);

  try {
    await sendTelegram(lines.join('\n'));
    res.json({ status: 'ok' });
  } catch (err) {
    console.error('Telegram send error:', err);
    res.status(500).json({ status: 'error', message: 'Notification service error' });
  }
});

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use((err, _req, res, _next) => {
  res.status(500).json({ status: 'error', message: err.message });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
