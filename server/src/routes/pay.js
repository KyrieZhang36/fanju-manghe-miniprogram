const express = require('express');
const router = express.Router();

// 微信支付只留占位接口，不放真实密钥、商户号、证书。
// 正式接入需：1) 在微信公众平台开通微信支付；2) 服务端用商户号 + APIv3 密钥
// 调统一下单接口拿 prepay_id，再返回给小程序 wx.requestPayment。
// 当前返回 mock: true，前端会提示“演示环境，未真实扣款”。
router.post('/pay/create', (req, res) => {
  res.json({ ok: true, data: { mock: true, bookingId: req.body.bookingId || '', note: '占位：未接入真实微信支付' } });
});

router.post('/pay/refund', (req, res) => {
  res.json({ ok: true, data: { mock: true, bookingId: req.body.bookingId || '', note: '占位：退款需人工 / 正式接入微信支付退款接口后处理' } });
});

module.exports = router;
