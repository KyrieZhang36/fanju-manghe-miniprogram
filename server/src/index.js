// 饭局盲盒服务端 - Node.js + Express
// 启动：npm install && npm run dev（默认端口 3000）
const express = require('express');
const cors = require('cors');
const db = require('./db');
const dinnersRouter = require('./routes/dinners');
const bookingsRouter = require('./routes/bookings');
const questionnaireRouter = require('./routes/questionnaire');
const payRouter = require('./routes/pay');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.json({ ok: true, service: 'fanju-manghe-server', version: '0.1.0' }));
app.use('/api/dinners', dinnersRouter);
app.use('/api', bookingsRouter);
app.use('/api', questionnaireRouter);
app.use('/api', payRouter);

// 初始化 seed 数据（首次启动写 data/db.json）
db.load();

app.listen(PORT, () => {
  console.log('fanju-manghe-server listening on http://localhost:' + PORT);
  console.log('health: GET /health');
  console.log('dinners: GET /api/dinners?city=上海');
});
