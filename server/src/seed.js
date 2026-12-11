// seed 数据：原型 4 个演示场次 + 上海/北京/深圳/广州/杭州/成都
// 报名费：饭局 58 元，酒局周一至周四 88 元、周五至周日 118 元（Table for Six 口径）
// 人均价是餐费预估，现场 AA；未成局全退。
// 注意：restaurant 是真实地址，只存在服务端，绝不直接发给前端，
// 前端只能在揭晓时间到后拿到 address 字段。
function seedDinners() {
  const base = [
    { id: 'd1', title: '周五川味火锅局', city: '北京', area: '朝阳', date: '2026-12-11', weekday: '周五', time: '19:00', type: 'dinner', cat: 'hotpot', fee: 58, pricePerPerson: 138, minPeople: 4, maxPeople: 6, joined: 4, genderPref: 'balanced', theme: '经典局', tags: ['火锅', '热闹'], restaurant: '朝阳区某川味火锅（演示地址）' },
    { id: 'd2', title: '周六居酒屋小酌局', city: '北京', area: '东城', date: '2026-12-12', weekday: '周六', time: '19:30', type: 'drinks', cat: 'izakaya', fee: 118, pricePerPerson: 168, minPeople: 5, maxPeople: 6, joined: 5, genderPref: 'balanced', theme: '经典局', tags: ['居酒屋', '小酌'], restaurant: '东城区某居酒屋（演示地址）' },
    { id: 'd3', title: '周日法式小酒馆局', city: '上海', area: '静安', date: '2026-12-13', weekday: '周日', time: '18:30', type: 'drinks', cat: 'bistro', fee: 118, pricePerPerson: 198, minPeople: 3, maxPeople: 6, joined: 3, genderPref: 'women-only', theme: '主题局', tags: ['小酒馆', '精致'], restaurant: '静安区某法式小酒馆（演示地址）' },
    { id: 'd4', title: '下周三火锅局', city: '上海', area: '静安', date: '2026-12-16', weekday: '周三', time: '19:00', type: 'dinner', cat: 'hotpot', fee: 58, pricePerPerson: 118, minPeople: 2, maxPeople: 6, joined: 2, genderPref: 'balanced', theme: '经典局', tags: ['火锅'], restaurant: '静安区某火锅店（演示地址）' },
    { id: 'd5', title: '上海周五粤菜局', city: '上海', area: '徐汇', date: '2026-12-11', weekday: '周五', time: '19:00', type: 'dinner', cat: 'hotpot', fee: 58, pricePerPerson: 128, minPeople: 4, maxPeople: 6, joined: 1, genderPref: 'balanced', theme: '经典局', tags: ['粤菜'], restaurant: '徐汇区某粤菜馆（演示地址）' },
    { id: 'd6', title: '深圳周六烧烤局', city: '深圳', area: '南山', date: '2026-12-12', weekday: '周六', time: '19:00', type: 'dinner', cat: 'hotpot', fee: 58, pricePerPerson: 98, minPeople: 4, maxPeople: 6, joined: 2, genderPref: 'balanced', theme: '经典局', tags: ['烧烤'], restaurant: '南山区某烧烤店（演示地址）' },
    { id: 'd7', title: '广州周日早茶局', city: '广州', area: '天河', date: '2026-12-13', weekday: '周日', time: '10:00', type: 'dinner', cat: 'bistro', fee: 58, pricePerPerson: 88, minPeople: 4, maxPeople: 6, joined: 3, genderPref: 'balanced', theme: '经典局', tags: ['早茶'], restaurant: '天河区某早茶店（演示地址）' },
    { id: 'd8', title: '北京周四酒局', city: '北京', area: '朝阳', date: '2026-12-10', weekday: '周四', time: '20:00', type: 'drinks', cat: 'izakaya', fee: 88, pricePerPerson: 128, minPeople: 4, maxPeople: 6, joined: 2, genderPref: 'balanced', theme: '经典局', tags: ['酒局'], restaurant: '朝阳区某酒吧（演示地址）' },
    { id: 'd9', title: '杭州周五小酒馆局', city: '杭州', area: '湖滨', date: '2026-12-11', weekday: '周五', time: '20:00', type: 'drinks', cat: 'bistro', fee: 118, pricePerPerson: 158, minPeople: 4, maxPeople: 6, joined: 1, genderPref: 'balanced', theme: '主题局', tags: ['小酒馆', '旅行见闻'], restaurant: '湖滨某小酒馆（演示地址）' },
    { id: 'd10', title: '成都周六火锅局', city: '成都', area: '玉林', date: '2026-12-12', weekday: '周六', time: '19:00', type: 'dinner', cat: 'hotpot', fee: 58, pricePerPerson: 108, minPeople: 4, maxPeople: 6, joined: 0, genderPref: 'balanced', theme: '经典局', tags: ['火锅', '热闹'], restaurant: '玉林某火锅店（演示地址）' }
  ];
  return base.map((d) => Object.assign({}, d, {
    status: d.joined >= d.maxPeople ? 'full' : 'open',
    addressMasked: '当天 12:00 揭晓',
    revealAt: d.date + 'T12:00:00+08:00'
  }));
}
module.exports = { seedDinners };
