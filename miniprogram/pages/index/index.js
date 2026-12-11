// 首页 - 对应原型首页：城市切换要真正过滤场次（修复原型缺陷）
// 原型缺陷：城市只轮换标签不筛选；这里 city 变化会重新调接口过滤。
const api = require('../../utils/api.js');
const app = getApp();
Page({
  data: {
    city: '上海',
    cities: [],
    cats: [{ key: '', label: '全部' }, { key: 'hotpot', label: '火锅' }, { key: 'izakaya', label: '居酒屋' }, { key: 'bistro', label: '小酒馆' }],
    cat: '',
    dinners: [],
    loading: true
  },
  onLoad() {
    this.setData({ city: app.globalData.city, cities: app.globalData.cities });
  },
  onShow() {
    this.setData({ city: app.globalData.city });
    this.load();
  },
  load() {
    this.setData({ loading: true });
    api.getDinners({ city: this.data.city, cat: this.data.cat }).then((res) => {
      this.setData({ dinners: res.data || [], loading: false });
    });
  },
  // 城市切换：wx.showActionSheet 选城市，真正过滤
  onCityTap() {
    wx.showActionSheet({
      itemList: this.data.cities,
      success: (r) => {
        const city = this.data.cities[r.tapIndex];
        app.setCity(city);
        this.setData({ city });
        this.load();
        wx.showToast({ title: '已切换到' + city, icon: 'none' });
      }
    });
  },
  onCatTap(e) {
    this.setData({ cat: e.currentTarget.dataset.cat });
    this.load();
  },
  goDetail(e) {
    wx.navigateTo({ url: '/pages/dinner-detail/index?id=' + e.currentTarget.dataset.id });
  },
  goBlindbox() { wx.switchTab({ url: '/pages/blindbox/index' }); }
});
