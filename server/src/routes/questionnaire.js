const express = require('express');
const router = express.Router();
const db = require('../db');
const { findBestDinner, teammatesLabel } = require('../match');

// POST /api/questionnaire - 保存 3 题问卷
router.post('/questionnaire', (req, res) => {
  const store = db.load();
  const p = req.body || {};
  const user = { userId: p.userId || 'u_anon', city: p.city || '', mood: p.mood || '', style: p.style || '', topic: p.topic || [], cat: p.cat || '', genderPref: p.genderPref || 'balanced', ageRange: p.ageRange || '', budget: p.budget || '', updatedAt: new Date().toISOString() };
  const i = store.users.findIndex((u) => u.userId === user.userId);
  if (i >= 0) store.users[i] = user; else store.users.push(user);
  db.save(store);
  res.json({ ok: true, data: user });
});

// POST /api/match/open - 开盲盒：按问卷实时匹配，不再是固定脚本
router.post('/match/open', (req, res) => {
  const store = db.load();
  const profile = req.body || {};
  const dinner = findBestDinner(store.dinners, profile);
  if (!dinner) return res.json({ ok: true, data: { matched: false, message: '暂无合适的场次，换个城市或氛围试试' } });
  // 直接报名这桌（与原型开盒后报名同步到“我的”一致）
  const userId = profile.userId || 'u_anon';
  let booking = store.bookings.find((b) => b.dinnerId === dinner.id && b.userId === userId && b.status !== 'cancelled');
  if (!booking) {
    dinner.joined += 1;
    if (dinner.joined >= dinner.maxPeople) dinner.status = 'full';
    booking = { id: 'b_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), dinnerId: dinner.id, title: dinner.title, date: dinner.date, time: dinner.time, city: dinner.city, area: dinner.area, userId, fee: dinner.fee, status: dinner.joined >= dinner.maxPeople ? 'matched' : 'waiting', tableId: dinner.joined >= dinner.maxPeople ? 't_' + dinner.id : null, createdAt: new Date().toISOString() };
    store.bookings.push(booking);
    db.save(store);
  }
  res.json({
    ok: true,
    data: {
      id: dinner.id, title: dinner.title, date: dinner.date, time: dinner.time, city: dinner.city, area: dinner.area,
      joined: dinner.joined, maxPeople: dinner.maxPeople, matched: dinner.joined >= dinner.maxPeople,
      teammates: teammatesLabel(dinner.joined, dinner.maxPeople),
      bookingId: booking.id, status: booking.status
    }
  });
});

module.exports = router;
