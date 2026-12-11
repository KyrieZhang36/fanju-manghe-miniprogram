// utils/mock.js - 服务端不可达时的本地兜底数据
// 注意：这里只有演示场次，没有任何餐厅真实地址。
// 原型演示数据（12,480 / 4.9 / 68%）不在此处使用，不可包装为真实运营数据。
const DINNERS = [
  { id: 'd1', title: '周五川味火锅局', city: '北京', area: '朝阳', date: '2026-12-11', weekday: '周五', time: '19:00', type: 'dinner', cat: 'hotpot', fee: 58, pricePerPerson: 138, minPeople: 4, maxPeople: 6, joined: 4, genderPref: 'balanced', theme: '经典局', tags: ['火锅', '热闹'], addressMasked: '当天 12:00 揭晓', status: 'open' },
  { id: 'd2', title: '周六居酒屋小酌局', city: '北京', area: '东城', date: '2026-12-12', weekday: '周六', time: '19:30', type: 'drinks', cat: 'izakaya', fee: 118, pricePerPerson: 168, minPeople: 5, maxPeople: 6, joined: 5, genderPref: 'balanced', theme: '经典局', tags: ['居酒屋', '小酌'], addressMasked: '当天 12:00 揭晓', status: 'open' },
  { id: 'd3', title: '周日法式小酒馆局', city: '上海', area: '静安', date: '2026-12-13', weekday: '周日', time: '18:30', type: 'drinks', cat: 'bistro', fee: 118, pricePerPerson: 198, minPeople: 3, maxPeople: 6, joined: 3, genderPref: 'women-only', theme: '主题局', tags: ['小酒馆', '精致'], addressMasked: '当天 12:00 揭晓', status: 'open' },
  { id: 'd4', title: '下周三火锅局', city: '上海', area: '静安', date: '2026-12-16', weekday: '周三', time: '19:00', type: 'dinner', cat: 'hotpot', fee: 58, pricePerPerson: 118, minPeople: 2, maxPeople: 6, joined: 2, genderPref: 'balanced', theme: '经典局', tags: ['火锅'], addressMasked: '当天 12:00 揭晓', status: 'open' }
];

function fallback(path, method, data) {
  if (path.indexOf('/api/dinners/') === 0 && method === 'GET') {
    const id = path.split('/').pop().split('?')[0];
    const d = DINNERS.find((x) => x.id === id);
    return { ok: true, data: d || null, mock: true };
  }
  if (path.indexOf('/api/dinners') === 0 && method === 'GET') {
    return { ok: true, data: DINNERS, total: DINNERS.length, mock: true };
  }
  if (path.indexOf('/api/my/') === 0) {
    return { ok: true, data: [{ id: 'b_demo', dinnerId: 'd1', title: '周五川味火锅局', date: '2026-12-11', time: '19:00', status: 'waiting' }], mock: true };
  }
  if (method === 'POST') return { ok: true, mock: true, data: data || {} };
  return { ok: true, mock: true, data: [] };
}

module.exports = { DINNERS, fallback };
