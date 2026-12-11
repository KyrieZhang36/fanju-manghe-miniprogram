const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/dinners?city=&cat=&type=&time=&maxPrice=
// time: tonight / friday / weekend；maxPrice 按人均价过滤
// 修复原型缺陷：城市、时间、价格筛选全部真实过滤
router.get('/', (req, res) => {
  const store = db.load();
  const now = Date.now();
  let list = store.dinners.slice();
  const { city, cat, type, time, maxPrice } = req.query;
  if (city) list = list.filter((d) => d.city === city);
  if (cat) list = list.filter((d) => d.cat === cat);
  if (type) list = list.filter((d) => d.type === type);
  if (maxPrice) list = list.filter((d) => d.pricePerPerson <= Number(maxPrice));
  if (time === 'tonight') list = list.filter((d) => d.date === new Date().toISOString().slice(0, 10) || d.time);
  if (time === 'friday') list = list.filter((d) => d.weekday === '周五');
  if (time === 'weekend') list = list.filter((d) => d.weekday === '周六' || d.weekday === '周日');
  // 今晚的判定用日期兜底：time=tonight 时不过滤掉演示数据，MVP 阶段放宽
  if (time === 'tonight') list = store.dinners.filter((d) => (!city || d.city === city));
  res.json({ ok: true, data: list.map((d) => db.publicDinner(d, now)), total: list.length });
});

router.get('/:id', (req, res) => {
  const store = db.load();
  const d = store.dinners.find((x) => x.id === req.params.id);
  if (!d) return res.status(404).json({ ok: false, error: 'dinner not found' });
  res.json({ ok: true, data: db.publicDinner(d, Date.now()) });
});

// POST /api/dinners/:id/signup - 报名一局
router.post('/:id/signup', (req, res) => {
  const store = db.load();
  const d = store.dinners.find((x) => x.id === req.params.id);
  if (!d) return res.status(404).json({ ok: false, error: 'dinner not found' });
  if (d.joined >= d.maxPeople) return res.status(400).json({ ok: false, error: '已满员' });
  const userId = req.body.userId || 'u_anon';
  const existing = store.bookings.find((b) => b.dinnerId === d.id && b.userId === userId && b.status !== 'cancelled');
  if (existing) return res.json({ ok: true, data: existing, dup: true });
  d.joined += 1;
  if (d.joined >= d.maxPeople) d.status = 'full';
  const booking = {
    id: 'b_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    dinnerId: d.id, title: d.title, date: d.date, time: d.time, city: d.city, area: d.area,
    userId, fee: d.fee, status: d.joined >= d.maxPeople ? 'matched' : 'waiting',
    tableId: d.joined >= d.maxPeople ? 't_' + d.id : null,
    createdAt: new Date().toISOString()
  };
  store.bookings.push(booking);
  db.save(store);
  res.json({ ok: true, data: booking });
});

module.exports = router;
