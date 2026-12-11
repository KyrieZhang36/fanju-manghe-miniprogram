function formatDate(d) {
  const p = (n) => (n < 10 ? '0' + n : '' + n);
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
// Q1 氛围 -> 菜系映射：问卷答案要真正影响匹配，不能像原型那样只存不用
const MOOD_TO_CAT = {
  '热闹火锅': 'hotpot',
  '安静小酒馆': 'bistro',
  '居酒屋小酌': 'izakaya',
  '精致西餐': 'bistro'
};
module.exports = { formatDate, MOOD_TO_CAT };
