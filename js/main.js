/* 入口：先初始化每个页面共用的部分，再按 <html data-page> 启动对应页面 */
import { initChrome } from './core/chrome.js';
import { initHome } from './pages/home.js';
import { initCheckout } from './pages/checkout.js';
import { initOrder } from './pages/order.js';

const pages = { home: initHome, checkout: initCheckout, order: initOrder };

initChrome();

const page = document.documentElement.dataset.page;
if (pages[page]) pages[page]();
