/* 模拟数据：只在接口模式为 mock 时使用。
   接入真实后端后，下面这些内容全部由接口返回，结构见 API.md。
   商品、价格、文案都是占位内容，上线前替换。 */

export const products = [
  {
    sku: 'chatgpt-plus-1m',
    category: 'ChatGPT',
    name: 'ChatGPT Plus',
    shortName: 'Plus',
    period: '1 个月',
    officialPrice: '$20/月',
    priceCents: 15900,
    headline: '日常够用',
    summary: '聊天、写作、写代码，足够应付大多数日常场景。',
    featured: false,
    badge: '',
    inStock: true,
    sort: 1,
    /* 首屏卡片的主题色 */
    accent: { hi: '#c3cdb4', mid: '#80906f', lo: '#2b362a' },
    /* 下单前请确认 */
    notices: [
      '仅支持当前没有有效订阅的个人账号',
      '不能覆盖、叠加或提前续费',
      'iOS 订阅要等宽限期结束后再下单',
    ],
    buyerNotes: [
      '付款后按订单页提示提交开通信息，最快 1–2 分钟到账。',
      '已有订阅的账号请等到期后再下单。',
    ],
    afterSales: [
      '开通失败全额原路退款。',
      '开通成功后享有 30 天质保。',
    ],
    /* 付款后是否需要买家提交开通信息 */
    needsInfo: true,
    fulfillmentHint: '按订单页提示提交一次开通凭证。凭证只在本次开通中使用，用完即删。',
  },
  {
    sku: 'chatgpt-pro-5x-1m',
    category: 'ChatGPT',
    name: 'ChatGPT Pro 5x',
    shortName: 'Pro 5x',
    period: '1 个月',
    officialPrice: '$100/月',
    priceCents: 79900,
    headline: '重度使用',
    summary: '每天长时间写代码、做深度研究，Plus 的额度不够用时选它。',
    featured: true,
    badge: '最受欢迎',
    inStock: true,
    sort: 2,
    accent: { hi: '#dcdcae', mid: '#a6ad68', lo: '#41491f' },
    notices: [
      '个人免费账号可以直接开通',
      '已有 Plus 能否升级请先咨询客服',
      'USDT 付款不支持从已有订阅升级',
    ],
    buyerNotes: [
      '付款后按订单页提示提交开通信息，最快 1–2 分钟到账。',
      '已有订阅的账号下单前请先联系客服确认。',
    ],
    afterSales: [
      '开通失败全额原路退款。',
      '开通成功后享有 30 天质保。',
    ],
    needsInfo: true,
    fulfillmentHint: '按订单页提示提交一次开通凭证。凭证只在本次开通中使用，用完即删。',
  },
  {
    sku: 'chatgpt-pro-20x-1m',
    category: 'ChatGPT',
    name: 'ChatGPT Pro 20x',
    shortName: 'Pro 20x',
    period: '1 个月',
    officialPrice: '$200/月',
    priceCents: 158000,
    headline: '极限用量',
    summary: 'Agent、Codex 基本全天在跑，选它一步到位。',
    featured: false,
    badge: '',
    inStock: true,
    sort: 3,
    accent: { hi: '#a9cbbc', mid: '#55836f', lo: '#14281f' },
    notices: [
      '个人免费账号可以直接开通',
      '已有同档或更低档 Pro 不能重复开通',
      '低档 Pro 升级请先咨询客服',
    ],
    buyerNotes: [
      '付款后按订单页提示提交开通信息，最快 1–2 分钟到账。',
      '已有订阅的账号下单前请先联系客服确认。',
    ],
    afterSales: [
      '开通失败全额原路退款。',
      '开通成功后享有 30 天质保。',
    ],
    needsInfo: true,
    fulfillmentHint: '按订单页提示提交一次开通凭证。凭证只在本次开通中使用，用完即删。',
  },
];

export const coupons = {
  KANSO20: { code: 'KANSO20', label: '新客立减 ¥20', type: 'fixed', amountCents: 2000 },
};
