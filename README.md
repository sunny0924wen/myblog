# Kanso — AI 会员代充站前端

纯 HTML / CSS / JavaScript，没有构建步骤，也没有第三方依赖。

## 本地预览

```
node dev-server.mjs
```

然后打开 <http://127.0.0.1:5178/>。

页面用了 ES 模块，必须通过 http 访问，直接双击 html 文件打不开。换成任意静态服务器也可以（Nginx、宝塔等），把站点根目录指向本目录。站内引用全部是相对路径，放在域名下的任意子目录里都能正常工作。

## 部署

部署到 GitHub Pages 的步骤见 [DEPLOY.md](DEPLOY.md)。部署前可以运行 `node scripts/check-paths.mjs`，确认站内没有以 `/` 开头的引用、文件名大小写一致。

## 页面

| 文件 | 说明 | 地址参数 |
| --- | --- | --- |
| `index.html` | 品牌落地页 | — |
| `checkout.html` | 下单页 | `sku` 商品编号，`coupon` 预填的优惠码 |
| `order.html` | 订单页；不带参数时是订单查询 | `no` 订单号 + `email` 下单邮箱，或 `no` + `t` 订单令牌 |

## 目录

```
index.html  checkout.html  order.html
css/styles.css      全部样式，配色变量集中在文件开头
js/config.js        品牌名、优惠码、接口开关
js/api/index.js     接口统一入口，页面只用这里导出的 api
js/api/http.js      真实后端适配器（fetch）
js/api/mock.js      本地模拟适配器（订单存在浏览器里）
js/api/mock-data.js 模拟的商品和优惠码
js/core/            DOM、格式化、动效、表单控件、导航
js/pages/           首页、下单页、订单页的脚本
assets/             logo、favicon、分享图
dev-server.mjs      本地预览服务器；第二个参数可以指定根目录，用来模拟子目录部署
scripts/            check-paths.mjs 部署前自检
```

## 接口

页面不直接发请求，全部经过 `js/api/index.js`。在 `js/config.js` 里切换 `api.mode`：

- `'mock'`（默认）：数据来自 `mock-data.js`，订单存在浏览器的 localStorage。下单页的「模拟付款成功」按钮只在这种模式下出现，可以完整走通「下单 → 付款 → 提交信息 → 开通」。
- `'http'`：请求发到 `api.baseUrl`（默认 `/api`）。后端需要实现的接口和数据结构见 [API.md](API.md)。

## 上线前要替换的内容

- `js/config.js`：优惠码。
- `js/api/mock-data.js`：商品、价格、买家须知（接入后端后由接口返回）。
- `index.html`：服务数据（标了「占位数据」）、用户评价（标了「示例内容」）、常见问题、页脚的公司信息。
- `index.html`：`og:image` 换成带域名的完整地址。

## logo

`assets/` 里的图标都是从原始 logo 裁出来的：`logo-64.png` 用在导航栏，`logo-256.png` 用在需要大图的地方，`favicon-32.png`、`apple-touch-icon.png` 是站点图标，`og-logo.png` 是分享图。要换 logo 时替换这几个文件即可，保持文件名和尺寸比例不变。
