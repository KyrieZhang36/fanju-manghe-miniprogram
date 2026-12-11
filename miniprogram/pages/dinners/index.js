// 饭局列表 - 对应原型饭局页
// 原型缺陷：时间/价格 chips 未接线；这里全部接线，真正过滤。
const api = require('../../utils/api.js');
const app = getApp();
Page({
  data: {
    city: '上海',
    timeFilter: '',
    priceFilter: '',
    dinners: [],
    times: [{ key: '', label: '全部时间' }, { key: 'tonight', label: '今晚' }, { key: 'friday', label: '周五' }, { key: 'weekend', label: '周末' }],
    prices: [{ key: '', label: '全部价格' }, { key: '150', label: '¥150内' }]
  },
  onShow() {
    this.setData({ city: app.globalData.city });
    this.load();
  },
  load() {
    api.getDinners({ city: this.data.city, time: this.data.timeFilter, maxPrice: this.data.priceFilter }).then((res) => {
      this.setData({ dinners: res.data || [] });
    });
  },
  onTimeTap(e) { this.setData({ timeFilter: e.currentTarget.dataset.key }); this.load(); },
  onPriceTap(e) { this.setData({ priceFilter: e.currentTarget.dataset.key }); this.load(); },
  goDetail(e) { wx.navigateTo({ url: '/pages/dinner-detail/index?id=' + e.currentTarget.dataset.id }); }
});
