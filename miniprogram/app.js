// 饭局盲盒 - App 入口
// 对应原型：首页 / 饭局 / 盲盒 / 我的 4 个 Tab
App({
  globalData: {
    // 服务端地址：本地开发用 http://localhost:3000
    // 真机调试时改成电脑局域网 IP，例如 http://192.168.1.10:3000
    // 上线后改成 https 域名，并在小程序后台配置 request 合法域名
    apiBase: 'http://localhost:3000',
    userInfo: null,
    userId: '',
    city: '上海',
    cities: ['上海', '北京', '深圳', '广州', '杭州', '成都', '长沙', '武汉', '重庆', '天津', '南京', '苏州']
  },

  onLaunch() {
    const userId = wx.getStorageSync('userId');
    if (userId) {
      this.globalData.userId = userId;
    } else {
      const id = 'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      wx.setStorageSync('userId', id);
      this.globalData.userId = id;
    }
    const city = wx.getStorageSync('city');
    if (city) this.globalData.city = city;
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) this.globalData.userInfo = userInfo;
  },

  setCity(city) {
    this.globalData.city = city;
    wx.setStorageSync('city', city);
  }
});
