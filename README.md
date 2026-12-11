# 饭局盲盒微信小程序 + 服务端

6 个陌生人，一桌好饭。参考 Table for Six 与薯岛盲盒饭局做的 MVP。

> 声明：这是基础版可运行代码，不是原型里的静态演示。原型里的演示数字（12,480 / 4.9 / 68%）未在此处使用；开盒结果不再是固定脚本，而是按问卷实时匹配；城市切换、时间/价格筛选、报名同步全部真实接线。

## 参考玩法

| | Table for Six | 薯岛盲盒饭局 | 本项目（你的版本） |
|---|---|---|---|
| 人数 | 6 人一桌 | 5-6 人一桌 | 6 人成局，保底 4 人 |
| 费用 | 饭局 58 元，餐费 AA；酒局周一至周四 88 元，周五至周日 118 元 | 餐费 AA，人工匹配 | 同左：饭局 58 元 / 酒局 88 / 118 元 |
| 匹配 | AI 按问卷匹配 | 人工按地区/价位/性别/年龄/兴趣匹配 | 规则版 v1：硬过滤 + 打分（见下） |
| 揭晓 | 提前约 24 小时告知餐厅和同桌 | 提前 2 小时解锁地点 | 两段揭晓：当天 12:00 揭晓餐厅，成局后揭晓同桌 |
| 现场 | 话题卡破冰 | 经典局 / 主题局 | 话题卡 + 饭后互评，互认后解锁联系方式 |

## 6 步核心流程

1. 做 3 题问卷（氛围 / 社交风格 / 想聊什么）
2. 选场次，或直接开盲盒
3. 支付报名费（当前为占位，未真实扣款）
4. 规则算法组局，满 6 人成桌，未满显示等待
5. 当天 12:00 揭晓餐厅地址
6. 饭后互评，互认后解锁联系方式

## 目录结构

```
fanju-manghe-miniprogram/
├── README.md
├── miniprogram/                 # 原生微信小程序
│   ├── app.json                 # 9 页：index / dinners / dinner-detail / blindbox / questionnaire / my / pay / reveal / review
│   ├── app.js / app.wxss
│   ├── project.config.json      # AppID 占位 touristappid，见下
│   ├── utils/api.js             # 调服务端，失败用 utils/mock.js 兜底
│   ├── utils/mock.js            # 本地兜底场次（无真实地址）
│   ├── components/dinner-card/  # 饭局卡片
│   ├── components/countdown/    # 揭晓倒计时
│   └── pages/                   # 9 个页面
└── server/                      # Node.js + Express 服务端
    ├── package.json
    ├── .env.example
    └── src/
        ├── index.js             # 入口，端口 3000
        ├── db.js                # JSON 文件存储
        ├── seed.js              # 10 个场次种子数据
        ├── match.js             # 规则版匹配
        └── routes/              # dinners / bookings / questionnaire / pay
```

## 小程序：如何导入

1. 安装微信开发者工具，打开“导入项目”，选择 `miniprogram/` 目录。
2. `project.config.json` 里默认是 `touristappid`（游客模式，仅本地预览）。
   正式开发时：在微信公众平台注册小程序拿到 AppID，把 `project.config.json` 里的 `appid` 改成你的 AppID，并在开发者工具里重新导入。
3. 本地调试：`app.js` 里的 `apiBase` 默认 `http://localhost:3000`。
   真机调试时改成电脑局域网 IP，例如 `http://192.168.1.10:3000`，并在开发者工具里勾选“不校验合法域名”。
   上线时改成 `https` 域名，并在小程序后台配置 request 合法域名。
4. 注意：餐厅真实地址绝不进前端包，服务端只在揭晓时间到后才返回。

## 服务端：如何启动

```bash
cd server
npm install
npm run dev
# 看到 listening on http://localhost:3000 即启动成功
```

端口默认 3000，可用 `PORT=4000 npm run dev` 改端口。
数据存在 `server/data/db.json`（首次启动自动按 `src/seed.js` 生成，已在 `.gitignore` 中，不进仓库）。

### API 列表

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | /health | 健康检查 |
| GET | /api/dinners?city=上海&cat=hotpot&type=dinner&time=friday&maxPrice=150 | 场次列表（城市/分类/类型/时间/价格真实过滤） |
| GET | /api/dinners/:id | 场次详情（未到揭晓时间只返回脱敏地址） |
| POST | /api/dinners/:id/signup | 报名一局，body: { userId, mood, style, topic, cat } |
| POST | /api/questionnaire | 保存 3 题问卷 |
| POST | /api/match/open | 开盲盒，按问卷实时匹配，body: { userId, city, mood, style, topic, cat, genderPref } |
| GET | /api/my/:userId | 我的报名 |
| POST | /api/bookings/:id/cancel | 取消报名（退款为占位） |
| POST | /api/reviews | 饭后互评 |
| POST | /api/pay/create | 支付占位（mock，未真实扣款） |
| POST | /api/pay/refund | 退款占位 |

## 数据模型

- users：userId, city, mood, style, topic[], cat, genderPref, ageRange, budget
- dinners：id, title, city, area, date, weekday, time, type（dinner/drinks）, cat（hotpot/izakaya/bistro）, fee, pricePerPerson, minPeople, maxPeople, joined, genderPref（balanced/women-only）, theme（经典局/主题局）, tags[], restaurant（服务端专用）, revealAt
- bookings：id, dinnerId, title, date, time, city, area, userId, fee, status（waiting/matched/cancelled）, tableId
- reviews：id, bookingId, stars, comment

## 匹配逻辑（规则版 v1）

硬过滤：同城市、未满员、性别偏好兼容。
打分：Q1 氛围对应菜系 +30，兴趣重叠每个 +10，主题偏好 +10。
满 6 人成桌，未满显示等待状态；保底 4 人可成局。

## 原型缺陷修复清单

- 城市切换：原型只轮换标签不筛选；本版真正按城市过滤。
- 问卷：原型 Q2 标单选但未强制、答题不校验、答案存了不用；本版 Q2 强制单选、每题必答、Q1 氛围真正影响匹配。
- 开盒：原型结果固定为周五火锅局；本版调服务端实时匹配。
- 报名：原型仅内存同步，刷新丢失；本版持久化到服务端，我的报名刷新不丢。
- 饭局页筛选：原型时间/价格 chips 未接线；本版全部接线。
- 移动端代码块：原型两段 `<pre>` 横向溢出；本版 README 不用大段代码块，改用表格和列表。

## 没做的事

- 真实微信支付：只有占位接口，需张哥提供商户号、APIv3 密钥和证书后接入。
- 真实 AppID 配置：当前为 touristappid，需张哥提供小程序 AppID。
- 云部署：服务端目前是本地 Express + JSON 文件，未部署到云服务器 / CloudBase；正式上线建议换 SQLite / 云数据库。
- 微信开发者工具真机测试：未做，只做了本地自测（见下）。

## 本地自测（本次已跑）

- `node --check` 检查主要 JS 文件
- `python -m json.tool` 校验 JSON 文件
- 启动 server 后用 curl 测场次列表、报名、我的报名，返回 200（具体结果见提交说明）

下一步需要张哥提供：小程序 AppID、是否要接真实微信支付（商户号）、首批上线的城市和餐厅名单。
