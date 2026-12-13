# Kanso 接口约定

前端只通过 `js/api/index.js` 访问数据。把 `js/config.js` 里的 `api.mode` 改成 `'http'`，请求就会发到 `api.baseUrl`（默认 `/api`）。后端按下文实现即可，页面代码不用改。

## 通用约定

- 请求体和响应体都是 JSON。金额单位是「分」，时间是毫秒时间戳。
- 响应统一包一层：`{ "code": 0, "message": "ok", "data": … }`。`code` 不为 0 表示出错，同时返回对应的 HTTP 状态码。
- 订单接口要校验归属：认 `email`（下单时填的邮箱）或 `token`（后端签发、随订单链接下发）之一，前端两种都已支持。生产环境建议用 `token`，订单链接形如 `order.html?no=订单号&t=令牌`。

## 接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/products` | 商品列表，返回 `Product[]` |
| GET | `/api/products/{sku}` | 商品详情，返回 `Product` |
| POST | `/api/coupons/validate` | 校验优惠码，请求 `{ code, sku, payChannel }`，返回 `CouponResult` |
| POST | `/api/orders` | 创建订单，请求 `CreateOrderInput`，返回 `Order` |
| GET | `/api/orders/{orderNo}` | 查询订单，请求带 `email` 或 `token`，返回 `Order` |
| POST | `/api/orders/{orderNo}/payments` | 发起付款，请求 `{ email 或 token, channel }`，返回 `PaymentTicket` |
| POST | `/api/orders/{orderNo}/fulfillment` | 买家提交开通信息，请求 `{ email 或 token, payload: { info } }`，返回 `Order` |

## 数据结构

### Product

```json
{
  "sku": "chatgpt-plus-1m",
  "category": "ChatGPT",
  "name": "ChatGPT Plus",
  "shortName": "Plus",
  "period": "1 个月",
  "officialPrice": "$20/月",
  "priceCents": 15900,
  "summary": "聊天、写作、写代码，足够应付大多数日常场景。",
  "featured": false,
  "badge": "",
  "inStock": true,
  "sort": 1,
  "accent": { "hi": "#c3cdb4", "mid": "#80906f", "lo": "#2b362a" },
  "notices": ["仅支持当前没有有效订阅的个人账号"],
  "buyerNotes": ["付款后按订单页提示提交开通信息"],
  "afterSales": ["开通失败全额原路退款。"],
  "needsInfo": true,
  "fulfillmentHint": "按订单页提示提交一次开通凭证。"
}
```

| 字段 | 说明 |
| --- | --- |
| `priceCents` | 售价，单位分 |
| `featured` / `badge` | 套餐卡是否高亮，以及角标文字 |
| `inStock` | 为 `false` 时下单按钮变成「暂时缺货」 |
| `sort` | 展示顺序，从小到大 |
| `accent` | 首屏卡片的主题色（高光 / 主色 / 暗部） |
| `notices` | 套餐卡的「下单前请确认」 |
| `buyerNotes` / `afterSales` | 下单页的买家须知 / 售后条款 |
| `needsInfo` | 付款后是否需要买家提交开通信息 |
| `fulfillmentHint` | 需要提交时，订单页给买家的提示 |

### CouponResult

```json
{ "valid": true, "reason": "", "code": "KANSO20", "label": "新客立减 ¥20", "discountCents": 2000, "payableCents": 13900 }
```

优惠码无效不算请求出错：返回 `valid: false`，在 `reason` 里说明原因。

### CreateOrderInput

```json
{ "sku": "chatgpt-plus-1m", "email": "name@example.com", "payChannel": "alipay", "couponCode": "KANSO20" }
```

### Order

```json
{
  "orderNo": "KS20261214ABCDEFGH",
  "status": "pending_payment",
  "nextAction": "pay",
  "closedReason": null,
  "product": { "sku": "chatgpt-plus-1m", "name": "ChatGPT Plus", "period": "1 个月", "category": "ChatGPT", "accent": {} },
  "amountCents": 15900,
  "discountCents": 2000,
  "payableCents": 13900,
  "couponCode": "KANSO20",
  "payChannel": "alipay",
  "email": "na***@example.com",
  "createdAt": 1797000000000,
  "expiresAt": 1797001200000,
  "paidAt": null,
  "processingAt": null,
  "estimatedDoneAt": null,
  "completedAt": null,
  "warrantyUntil": null,
  "fulfillmentHint": null
}
```

`email` 返回脱敏后的值。`expiresAt` 只在待付款时有值；`estimatedDoneAt` 只在开通中有值；`completedAt`、`warrantyUntil` 只在已开通后有值；`fulfillmentHint` 只在等待买家提交信息时有值。

### PaymentTicket

```json
{ "orderNo": "KS20261214ABCDEFGH", "channel": "alipay", "currency": "CNY", "amountCents": 13900, "qrImageUrl": null, "qrContent": "…", "expiresAt": 1797001200000 }
```

`qrImageUrl` 是收款码图片地址，优先使用；没有图片时前端根据 `qrContent` 生成占位图案。

## 订单状态与 nextAction

订单页只看 `nextAction` 决定显示哪一块，后台怎么开通都不影响页面：

| status | nextAction | 订单页显示 |
| --- | --- | --- |
| `pending_payment` | `pay` | 收款码和倒计时，前端每 5 秒轮询 |
| `paid` | `submit_info` | 开通信息表单（`needsInfo` 为真的商品） |
| `processing` | `wait` | 开通中，前端每 5 秒轮询直到完成 |
| `completed` | `none` | 已开通 |
| `closed` | `reorder` | 已关闭，`closedReason` 为 `expired` / `cancelled` / `refund` |

正常流转：`pending_payment` →（付款成功）→ `paid` →（买家提交信息）→ `processing` → `completed`。`needsInfo` 为假的商品付款后直接进入 `processing`。待付款超时则变为 `closed`。

## 错误码

| code | HTTP | 含义 |
| --- | --- | --- |
| `PRODUCT_NOT_FOUND` | 404 | 商品不存在或已下架 |
| `PRODUCT_UNAVAILABLE` | 409 | 商品缺货 |
| `INVALID_EMAIL` | 400 | 邮箱格式不正确 |
| `COUPON_INVALID` | 422 | 下单时带了无效的优惠码 |
| `ORDER_NOT_FOUND` | 404 | 订单不存在，或不属于当前邮箱 / 令牌 |
| `ORDER_TOKEN_INVALID` | 401 | 订单令牌无效或过期 |
| `ORDER_NOT_PAYABLE` | 409 | 订单当前状态不能付款 |
| `ORDER_NOT_AWAITING_INFO` | 409 | 订单当前不需要提交开通信息 |
| `EMPTY_INFO` | 400 | 开通信息为空 |
| `NETWORK_ERROR` | — | 前端自己产生：断网或请求超时 |
