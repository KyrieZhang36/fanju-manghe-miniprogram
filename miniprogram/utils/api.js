// utils/api.js - 调服务端，失败时用本地 mock 兜底
// 安全约束（原型架构要求）：餐厅真实地址绝不进前端包，
// 服务端只在揭晓时间到后才返回真实地址，之前只返回脱敏地址。
const app = getApp();
const mock = require('./mock.js');

function request(path, method, data) {
  const base = (app && app.globalData && app.globalData.apiBase) || 'http://localhost:3000';
  return new Promise((resolve) => {
    wx.request({
      url: base + path,
      method: method || 'GET',
      data: data || {},
      header: { 'content-type': 'application/json' },
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) resolve(res.data);
        else resolve(mock.fallback(path, method, data));
      },
      fail() {
        resolve(mock.fallback(path, method, data));
      }
    });
  });
}

module.exports = {
  getDinners(params) {
    const q = Object.keys(params || {}).map((k) => k + '=' + encodeURIComponent(params[k])).join('&');
    return request('/api/dinners' + (q ? '?' + q : ''), 'GET');
  },
  getDinner(id) { return request('/api/dinners/' + id, 'GET'); },
  signup(dinnerId, profile) { return request('/api/dinners/' + dinnerId + '/signup', 'POST', profile); },
  saveQuestionnaire(profile) { return request('/api/questionnaire', 'POST', profile); },
  openBlindBox(profile) { return request('/api/match/open', 'POST', profile); },
  getMy(userId) { return request('/api/my/' + userId, 'GET'); },
  cancelBooking(id, userId) { return request('/api/bookings/' + id + '/cancel', 'POST', { userId }); },
  createPayOrder(bookingId) { return request('/api/pay/create', 'POST', { bookingId }); },
  submitReview(bookingId, data) { return request('/api/reviews', 'POST', Object.assign({ bookingId }, data)); }
};
