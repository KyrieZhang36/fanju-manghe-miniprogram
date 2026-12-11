// 我的 - 对应原型我的页：报名同步到这里，持久化在服务端（不再是内存，刷新不丢）
// 预置一条已完成记录：上周粤式早茶局 · 12/06 · 已评价 5 星（原型原样保留）
const api = require('../../utils/api.js');
const app = getApp();
Page({
  data: { bookings: [], done: [{ id: 'done1', title: '上周粤式早茶局', date: '12/06', status: 'done', stars: 5 }] },
  onShow() {
    api.getMy(app.globalData.userId).then((res) => this.setData({ bookings: res.data || [] }));
  },
  cancel(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '取消报名',
      content: '开局前 28 小时可全额退报名费，确定取消？',
      success: (r) => {
        if (!r.confirm) return;
        api.cancelBooking(id, app.globalData.userId).then(() => {
          wx.showToast({ title: '已取消', icon: 'none' });
          this.onShow();
        });
      }
    });
  },
  review(e) { wx.navigateTo({ url: '/pages/review/index?bookingId=' + e.currentTarget.dataset.id }); },
  toast(e) { wx.showToast({ title: e.currentTarget.dataset.msg || '敬请期待', icon: 'none' }); }
});
