// 饭局详情 - 对应原型详情底弹层，改为独立详情页
// 地址当天 12:00 揭晓；未到时间服务端只返回脱敏地址，前端不展示真实地址。
const api = require('../../utils/api.js');
const app = getApp();
Page({
  data: { id: '', dinner: null, joined: false },
  onLoad(options) {
    this.setData({ id: options.id });
    api.getDinner(options.id).then((res) => this.setData({ dinner: res.data }));
  },
  signup() {
    const d = this.data.dinner;
    if (!d) return;
    wx.showModal({
      title: '报名确认',
      content: d.title + '，报名费 ¥' + d.fee + '，餐费现场 AA，未成局全退。确定报名？',
      success: (r) => {
        if (!r.confirm) return;
        // 先去问卷（3 题），再报名；问卷答案会真正影响匹配
        wx.navigateTo({ url: '/pages/questionnaire/index?dinnerId=' + d.id });
      }
    });
  },
  goBlindbox() { wx.switchTab({ url: '/pages/blindbox/index' }); }
});
