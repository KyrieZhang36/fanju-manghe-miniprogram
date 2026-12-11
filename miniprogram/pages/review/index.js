// 饭后互评页 - 饭后互评，双方互相认可后才解锁联系方式（参考 Table for Six）
const api = require('../../utils/api.js');
Page({
  data: { bookingId: '', stars: 5, comment: '', submitted: false },
  onLoad(options) { this.setData({ bookingId: options.bookingId || '' }); },
  setStars(e) { this.setData({ stars: Number(e.currentTarget.dataset.v) }); },
  onComment(e) { this.setData({ comment: e.detail.value }); },
  submit() {
    api.submitReview(this.data.bookingId, { stars: this.data.stars, comment: this.data.comment }).then(() => {
      this.setData({ submitted: true });
      wx.showToast({ title: '评价已提交', icon: 'success' });
    });
  }
});
