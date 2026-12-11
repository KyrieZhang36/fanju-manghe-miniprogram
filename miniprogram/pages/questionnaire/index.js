// 问卷页 - 原型 3 题，修复两处缺陷：
// 1) Q2 按文案强制单选；2) 每题必答才能下一题；3) 答案存入本地并同步服务端，
//    真正用于匹配（Q1 氛围 -> 菜系），不再只存不用。
const api = require('../../utils/api.js');
const util = require('../../utils/util.js');
const app = getApp();
const QUESTIONS = [
  { key: 'mood', title: 'Q1 今晚想吃哪种氛围？', single: false, options: ['热闹火锅', '安静小酒馆', '居酒屋小酌', '精致西餐'] },
  { key: 'style', title: 'Q2 你的社交风格？', single: true, options: ['外向主动聊', '慢热但能聊', '倾听型', '只想好好吃饭'] },
  { key: 'topic', title: 'Q3 最想聊什么？', single: false, options: ['工作与创业', '旅行见闻', '美食探店', '随便聊聊'] }
];
Page({
  data: { questions: QUESTIONS, step: 0, dinnerId: '', selected: {}, currentOptions: [], genderPref: 'balanced', ageRange: '25-35', budget: '100-200' },
  onLoad(options) { this.setData({ dinnerId: options.dinnerId || '' }); this.refreshOptions(); },
  refreshOptions() {
    const q = QUESTIONS[this.data.step];
    const arr = this.data.selected[q.key] || [];
    this.setData({ currentOptions: q.options.map(function (v) { return { value: v, selected: arr.indexOf(v) >= 0 }; }) });
  },
  toggle(e) {
    const q = QUESTIONS[this.data.step];
    const v = e.currentTarget.dataset.value;
    const sel = Object.assign({}, this.data.selected);
    if (q.single) {
      sel[q.key] = [v];
    } else {
      const arr = sel[q.key] || [];
      const i = arr.indexOf(v);
      if (i >= 0) arr.splice(i, 1); else arr.push(v);
      sel[q.key] = arr;
    }
    this.setData({ selected: sel });
    this.refreshOptions();
  },
  next() {
    const q = QUESTIONS[this.data.step];
    const arr = this.data.selected[q.key] || [];
    if (!arr.length) { wx.showToast({ title: '这题先选一下', icon: 'none' }); return; }
    if (this.data.step < QUESTIONS.length - 1) this.setData({ step: this.data.step + 1 }, function () { this.refreshOptions(); }.bind(this));
    else this.submit();
  },
  submit() {
    const s = this.data.selected;
    const profile = {
      userId: app.globalData.userId,
      city: app.globalData.city,
      mood: (s.mood || [])[0] || '',
      style: (s.style || [])[0] || '',
      topic: s.topic || [],
      cat: util.MOOD_TO_CAT[(s.mood || [])[0]] || '',
      genderPref: this.data.genderPref,
      ageRange: this.data.ageRange,
      budget: this.data.budget
    };
    wx.setStorageSync('questionnaire', profile);
    api.saveQuestionnaire(profile).then(() => {
      if (this.data.dinnerId) {
        api.signup(this.data.dinnerId, profile).then((res) => {
          wx.showToast({ title: '报名成功', icon: 'success' });
          setTimeout(() => wx.switchTab({ url: '/pages/my/index' }), 650);
        });
      } else {
        wx.showToast({ title: '问卷已保存', icon: 'success' });
        setTimeout(() => wx.switchTab({ url: '/pages/blindbox/index' }), 650);
      }
    });
  }
});
