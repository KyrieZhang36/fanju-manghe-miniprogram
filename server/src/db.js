// JSON 文件存储（MVP 用，正式可换 SQLite / CloudBase）
// 数据文件 server/data/db.json 已在 .gitignore 中，不进仓库。
const fs = require('fs');
const path = require('path');
const { seedDinners } = require('./seed');

const DB_PATH = path.join(__dirname, '..', 'data', 'db.json');

function load() {
  try {
    if (fs.existsSync(DB_PATH)) return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  } catch (e) { /* 损坏则重建 */ }
  const fresh = { users: [], dinners: seedDinners(), bookings: [], reviews: [] };
  save(fresh);
  return fresh;
}
function save(db) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}
// 对外暴露的场次：未到揭晓时间时删掉真实地址，只给脱敏文案
function publicDinner(d, now) {
  const out = Object.assign({}, d);
  delete out.restaurant;
  const revealTime = new Date(d.revealAt).getTime();
  if (now && now >= revealTime) {
    out.address = d.restaurant;
  } else {
    out.addressMasked = '当天 12:00 揭晓';
  }
  return out;
}
module.exports = { load, save, publicDinner, DB_PATH };
