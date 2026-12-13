/* 站点配置：品牌、优惠码、接口开关都集中在这里 */

export const siteConfig = {
  brand: {
    name: 'Kanso',
    tagline: 'AI 会员代充',
  },

  /* 落地页展示的优惠码（占位）。是否生效以后端的校验结果为准。 */
  promo: {
    code: 'KANSO20',
    label: '新客立减 ¥20',
  },

  /* 接口设置
     mode: 'mock' — 用本地模拟数据跑通完整流程，不需要后端
           'http' — 请求真实后端，接口约定见 API.md */
  api: {
    mode: 'mock',
    baseUrl: '/api',
    timeout: 10000,
  },

  /* 支付方式（展示用；最终可用的方式以后端返回为准） */
  payChannels: [
    { id: 'alipay', label: '支付宝', hint: '扫码支付，人民币结算' },
    { id: 'usdt', label: 'USDT', hint: 'TRC20 · Polygon · BEP20' },
  ],

  order: {
    payTtlMinutes: 20,
    pollIntervalMs: 5000,
  },
};
