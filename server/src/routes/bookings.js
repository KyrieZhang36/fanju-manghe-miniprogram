const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/my/:userId - 我的报名（持久化，刷新不丢）
router.get('/my/:userId', (req, res) => {
  const store = db.load();
  const list = store.bookings.filter((b) => b.userId === req.params.userId);
  res.json({ ok: true, data: list });
});

// POST /api/bookings/:id/cancel - 取消 / 退款占位
// 规则：开局前 28 小时可全额退报名费；真实退款需接微信支付退款接口，这里只改状态。
router.post('/bookings/:id/cancel', (req, res) => {
  const store = db.load();
  const b = store.bookings.find((x) => x.id === req.params.id);
  if (!b) return res.status(404).json({ ok: false, error: 'booking not found' });
  b.status = 'cancelled';
  b.refund = { status: 'pending', note: '占位：未调用真实微信支付退款，需人工 / 正式接入后处理' };
  const d = store.dinners.find((x) => x.id === b.dinnerId);
  if (d && d.joined > 0) { d.joined -= 1; if (d.status === 'full') d.status = 'open'; }
  db.save(store);
  res.json({ ok: true, data: b });
});

// POST /api/reviews - 饭后互评
router.post('/reviews', (req, res) => {
  const store = db.load();
  const r = { id: 'r_' + Date.now().toString(36), bookingId: req.body.bookingId, stars: req.body.stars || 5, comment: req.body.comment || '', createdAt: new Date().toISOString() };
  store.reviews.push(r);
  db.save(store);
  res.json({ ok: true, data: r });
});

module.exports = router;
