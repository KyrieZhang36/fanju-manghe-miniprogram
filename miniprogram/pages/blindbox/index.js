// 盲盒页 - 对应原型开盲盒：摇摆动画 1400ms 后揭晓
// 修复原型缺陷：揭晓结果不再是固定脚本，而是按问卷答案（Q1 氛围）
// 调服务端 /api/match/open 实时匹配；失败时才用本地兜底。
const api = require('../../utils/api.js');
const app = getApp();
Page({
  data: { shaking: false, revealed: null, profile: null, opening: false },
  onShow() {
    const profile = wx.getStorageSync('questionnaire') || null;
    this.setData({ profile });
  },
  goQuestionnaire() { wx.navigateTo({ url: '/pages/questionnaire/index' }); },
  openBox() {
    if (this.data.opening) return;
    if (!this.data.profile) {
      wx.showModal({ title: '先做 3 道题', content: '做完问卷，匹配才准。', success: () => this.goQuestionnaire() });
      return;
    }
    this.setData({ shaking: true, opening: true, revealed: null });
    // 摇摆动画 0.5s x 3 ≈ 1400ms，与原型一致
    setTimeout(() => {
      api.openBlindBox(Object.assign({ userId: app.globalData.userId, city: app.globalData.city }, this.data.profile)).then((res) => {
        this.setData({ shaking: false, opening: false, revealed: res.data || null });
        if (res.data && res.data.matched) wx.showToast({ title: '匹配成功！已成局', icon: 'none' });
      });
    }, 1400);
  },
  goMy() { wx.switchTab({ url: '/pages/my/index' }); }
});
