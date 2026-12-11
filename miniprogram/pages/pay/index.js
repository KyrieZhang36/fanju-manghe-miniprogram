// 支付页 - 占位：只调服务端 /api/pay/create 拿预支付参数，
// 不含任何真实密钥。正式上线前需在服务端配置微信支付商户号和证书，
// 并在小程序后台开通微信支付。
const api = require('../../utils/api.js');
Page({
  data: { bookingId: '', amount: 58, state: 'ready' },
  onLoad(options) { this.setData({ bookingId: options.bookingId || '', amount: Number(options.amount || 58) }); },
  pay() {
    this.setData({ state: 'paying' });
    api.createPayOrder(this.data.bookingId).then((res) => {
      if (res && res.data && res.data.mock) {
        wx.showToast({ title: '演示环境：支付为占位，未真实扣款', icon: 'none' });
        this.setData({ state: 'done' });
        return;
      }
      // 真实流程：wx.requestPayment(res.data.payParams)
      wx.showToast({ title: '已发起支付', icon: 'none' });
      this.setData({ state: 'done' });
    });
  }
});
