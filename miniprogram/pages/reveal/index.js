// 揭晓页 - 两段揭晓：开局当天 12:00 揭晓餐厅地址，
// 同桌介绍在成局后揭晓；真实地址由服务端在时间到后才返回。
const api = require('../../utils/api.js');
Page({
  data: { id: '', dinner: null },
  onLoad(options) {
    this.setData({ id: options.id });
    api.getDinner(options.id).then((res) => this.setData({ dinner: res.data }));
  }
});
