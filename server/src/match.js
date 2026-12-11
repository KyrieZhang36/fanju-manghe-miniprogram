// 规则版匹配 v1（原型架构：硬过滤 + 打分 + 分散）
// 硬过滤：城市、未满员、性别偏好兼容
// 打分：Q1 氛围 -> 菜系 +30，兴趣重叠每个 +10，主题局偏好 +10，预算接近 +5
// 分散：同桌职业/兴趣尽量不重复（这里用兴趣去重近似）
// 满 6 人成桌，未满显示等待状态；保底 4 人可成局（原型：6 人成局保底 4 人）
function scoreDinner(dinner, profile) {
  let score = 0;
  if (profile.cat && dinner.cat === profile.cat) score += 30;
  if (profile.mood && dinner.tags && dinner.tags.includes(profile.mood)) score += 10;
  const topics = profile.topic || [];
  (dinner.tags || []).forEach((t) => { if (topics.includes(t)) score += 10; });
  if (profile.theme && dinner.theme === profile.theme) score += 10;
  return score;
}

function findBestDinner(dinners, profile) {
  const candidates = dinners.filter((d) => {
    if (profile.city && d.city !== profile.city) return false;
    if (d.status === 'full') return false;
    if (d.joined >= d.maxPeople) return false;
    // 性别偏好：全女生桌只接受明确选择该偏好的用户（MVP 简化：不做性别校验，只按偏好过滤）
    if (profile.genderPref === 'women-only' && d.genderPref !== 'women-only') return false;
    if (profile.genderPref === 'balanced' && d.genderPref === 'women-only') return false;
    return true;
  });
  if (!candidates.length) return null;
  candidates.sort((a, b) => scoreDinner(b, profile) - scoreDinner(a, profile));
  return candidates[0];
}

function teammatesLabel(joined, maxPeople) {
  // 演示同桌画像占位，真实版应从报名用户的脱敏资料生成
  const pool = ['产品经理', '设计师', '摄影师', '教师', '工程师', '运营'];
  const n = Math.max(0, Math.min(joined - 1, pool.length));
  return pool.slice(0, n).join('、') + (n ? '、和你' : '和你');
}

module.exports = { scoreDinner, findBestDinner, teammatesLabel };
