# Kanso 部署步骤（GitHub Pages）

这份说明写给执行部署的 agent。按顺序做，每一步后面都有「检查」；不通过就停下来问负责人，不要跳过，也不要改站点代码。

这个包里不含任何账号信息。部署到哪个仓库、用谁的 GitHub 账号，都由负责人在部署时告知。

## 这个包里有什么

解压后是一个 `kanso-site/` 目录：

```
index.html  checkout.html  order.html     三个页面
css/  js/  assets/                        样式、脚本、图片
dev-server.mjs                            本地预览用的小服务器（不需要联网，没有依赖）
scripts/check-paths.mjs                   部署前的路径自检脚本
MANIFEST.sha256                           全部文件的校验值
README.md  API.md                         项目说明、接口约定
DEPLOY.md                                 本文件
```

**要发布到线上的只有这 7 项，共 24 个文件：**

```
index.html  checkout.html  order.html
css/        styles.css
js/         main.js  config.js
            api/     errors.js  http.js  index.js  mock.js  mock-data.js
            core/    chrome.js  dom.js  format.js  forms.js  motion.js
            pages/   checkout.js  home.js  order.js
assets/     apple-touch-icon.png  favicon-32.png  logo-256.png  logo-64.png  og-logo.png
```

`dev-server.mjs`、`scripts/`、`MANIFEST.sha256`、三个 `.md` 文件是工具和文档，不要复制进仓库。

站点是纯静态页面（HTML、CSS、原生 ES 模块），没有依赖，没有构建步骤，不需要 GitHub Actions。

## 开始前要向负责人确认的事

1. **GitHub 登录。** 用 `gh auth status` 看这台设备登录的是谁的账号，必须是负责人本人的。没有登录就请负责人执行 `gh auth login`。不要代为注册，不要索要密码，不要自己创建访问令牌；如果负责人提供临时令牌，通过环境变量 `GH_TOKEN` 传入，不要写进任何文件、提交或报告。
2. **目标仓库**，写成 `所有者/仓库名`。
3. **提交署名。** 仓库如果是公开的，每次提交里的姓名和邮箱都会公开。提交前把 `git config user.name` 和 `git config user.email` 的值给负责人看一眼，确认可以公开；不想公开的话请负责人改成 GitHub 提供的匿名邮箱。
4. 放在仓库的哪个目录，按下面的规则决定，拿不准就问负责人。

## 决定放在仓库的哪个目录

- **仓库根目录已经有网站文件**（比如已有 `index.html`、`css/`）：放进一个子目录，目录名建议 `kanso`。不要碰已有文件。线上地址是 `<站点地址>/kanso/`。
- **仓库是空的，或只有说明文件**：可以直接放在根目录。线上地址就是 `<站点地址>/`。

两种方式站点都支持，站内引用全部是相对路径。

## 步骤

命令按 macOS / Linux 的终端写。Windows PowerShell 用户看文末「PowerShell 等价命令」。

### 1. 解压并核对文件

```bash
unzip kanso-site-package.zip
cd kanso-site
shasum -a 256 -c MANIFEST.sha256        # Linux 上用 sha256sum -c MANIFEST.sha256
```

检查：每个文件都是 `OK`，没有 `FAILED`。

### 2. 本地预览

需要 Node.js 18 或更新版本。

```bash
node dev-server.mjs                     # 默认地址 http://127.0.0.1:5178/
```

在浏览器里打开 <http://127.0.0.1:5178/>，确认三件事：

1. 首页显示 3 个套餐卡片，导航栏有 logo。
2. 点任意一个「立即充值」，进入下单页。
3. 填一个邮箱（如 `test@example.com`），勾选同意，点「提交订单」，进入订单页，显示「待付款」和一个二维码。

看完按 Ctrl+C 停掉服务。页面用了 ES 模块，必须通过 http 访问，直接双击 html 文件打不开。

### 3. 确认登录和仓库状态

把下面的 `<所有者/仓库名>` 换成负责人给的仓库。

```bash
gh auth status
git config user.name; git config user.email
gh repo view <所有者/仓库名> --json nameWithOwner,defaultBranchRef,isPrivate
gh api repos/<所有者/仓库名>/pages --jq '{html_url, build_type, source}'
```

检查并记录：

- `gh auth status` 显示已登录负责人本人的账号。
- 仓库的默认分支（`defaultBranchRef.name`）。
- `pages` 这条命令的输出：`html_url` 是站点地址，`source.branch` 是 Pages 发布用的分支，`source.path` 是发布目录。

如果 `pages` 返回 `404`，说明这个仓库还没开启 Pages。请负责人在仓库网页上开启：Settings → Pages → Source 选「Deploy from a branch」，分支选默认分支，目录选「/ (root)」。负责人同意由你来开启的话，也可以执行：

```bash
gh api -X POST repos/<所有者/仓库名>/pages \
  -f build_type=legacy -f "source[branch]=<默认分支>" -f "source[path]=/"
```

免费账户的 Pages 需要仓库是公开的；仓库是私有的而 Pages 用不了，同样停下来问负责人。

如果仓库根目录已经有网站，记下它现在的标题，最后用来确认没被改动：

```bash
curl -s "$(gh api repos/<所有者/仓库名>/pages --jq .html_url)" | grep -o "<title>[^<]*</title>"
```

### 4. 把仓库克隆到一个独立目录

```bash
gh repo clone <所有者/仓库名> deploy-work     # 没有 gh 就用：
# git clone https://github.com/<所有者/仓库名>.git deploy-work
cd deploy-work
git switch <Pages 分支>
git pull --ff-only
git status --short                       # 应该没有任何输出
git rev-parse HEAD                       # 回滚点，写进最后的报告
ls -a                                    # 看根目录有没有已有的网站文件
```

`deploy-work` 目录已经存在时，不要直接删除；确认它是这个仓库的干净克隆再用，否则换一个目录名。

### 5. 复制站点文件

`PKG` 是第 1 步解压出来的 `kanso-site` 目录。

**放根目录**（仓库是空的情况）：

```bash
PKG="$HOME/Downloads/kanso-site"         # 换成实际路径
cp -R "$PKG/index.html" "$PKG/checkout.html" "$PKG/order.html" "$PKG/css" "$PKG/js" "$PKG/assets" .
DEST="."
```

**放子目录**（根目录已有网站的情况）：

```bash
PKG="$HOME/Downloads/kanso-site"         # 换成实际路径
mkdir kanso
cp -R "$PKG/index.html" "$PKG/checkout.html" "$PKG/order.html" "$PKG/css" "$PKG/js" "$PKG/assets" kanso/
DEST="kanso"
```

检查：

```bash
git ls-files --others --exclude-standard | wc -l             # 24
git ls-files --others --ignored --exclude-standard -- "$DEST"  # 应该没有输出；有输出的话，里面不能出现这 24 个文件
git status --short                                           # 只有这 24 个新文件，没有任何别的改动
```

### 6. 提交前自检

```bash
node "$PKG/scripts/check-paths.mjs" "$PWD/$DEST"
```

检查：输出「没有问题」。它确认站内引用没有以 `/` 开头、文件名大小写一致。GitHub Pages 区分大小写，在 macOS、Windows 上本地看不出来。

再按上线后的目录结构预览一次：

```bash
node "$PKG/dev-server.mjs" 5179 "$PWD"
```

放子目录的，打开 <http://127.0.0.1:5179/kanso/>；放根目录的，打开 <http://127.0.0.1:5179/>。按第 2 步的三件事再确认一遍，然后 Ctrl+C 停掉。

### 7. 提交并推送

```bash
git add .                                # 放子目录的用：git add kanso
git commit -m "Add Kanso site"
git show --stat --oneline HEAD           # 列出的 24 个文件应全部是第 5 步复制进去的
git push origin <Pages 分支>
git rev-parse HEAD                       # 新提交号，写进报告
```

不要用 `git push --force`。

### 8. 等 Pages 构建完成

```bash
gh api repos/<所有者/仓库名>/pages/builds/latest --jq '{status, commit, error}'
```

每隔 20 秒左右执行一次，直到 `status` 变成 `built`，并且 `commit` 等于第 7 步的新提交号。一般 1 到 3 分钟。

- `queued` 或 `building`：继续等。超过 10 分钟还没变成 `built`，停下来报告。
- `errored`：把 `error` 的内容原样写进报告，停下来。

### 9. 线上验证

**地址和文件类型：**

```bash
PREFIX="/kanso"                          # 放根目录的写成 PREFIX=""
BASE="$(gh api repos/<所有者/仓库名>/pages --jq .html_url)"
BASE="${BASE%/}${PREFIX}"
for p in / /checkout.html /order.html /css/styles.css /js/main.js /js/pages/order.js /assets/logo-64.png; do
  curl -sS -o /dev/null -m 20 -w "%{http_code}  %{content_type}  $BASE$p\n" "$BASE$p"
done
```

检查：7 行全部是 `200`；`styles.css` 是 `text/css`；两个 `.js` 是 `text/javascript` 或 `application/javascript`；`logo-64.png` 是 `image/png`。

**已有的网站没被改动**（放子目录时）：把第 3 步记下的站点地址再打开一次，首页标题和原来一样。

**浏览器里走一遍：** 打开 `$BASE`（放子目录就是 `…/kanso/`），按第 2 步的三件事再做一次。

### 10. 报告

写清楚：

- 线上地址
- 新提交号和回滚点提交号
- 第 8 步的构建状态，第 9 步每一项的结果
- 哪些检查实际执行了，哪些没有执行、原因是什么

报告和日志里不要出现访问令牌、密码。

## 出问题时

| 现象 | 处理 |
| --- | --- |
| 推送时要求登录 | 用 gh 克隆的仓库执行 `gh auth setup-git` 后重试；仍然不行就请负责人登录。 |
| 推送被拒绝（`rejected`、`non-fast-forward`、受保护分支） | `git pull --rebase origin <Pages 分支>` 后再推一次；还被拒绝就停下来报告。 |
| 构建报错 `errored` | GitHub Pages 发布前会用 Jekyll 处理文件。Kanso 的文件里没有 Jekyll 会误读的 `{{ }}`、`{% %}` 写法。把错误信息写进报告，不要自己加 `.nojekyll`（它会改变这个仓库里其它页面的发布方式）。 |
| 构建成功但页面是 404 | 确认文件在分支上：`gh api "repos/<所有者/仓库名>/contents/<目录>?ref=<Pages 分支>" --jq '.[].name'`。放子目录的应列出 6 项。 |
| 页面打开了但排版乱、按钮没反应 | 多半是某个文件没传上去或大小写不对。回到第 5、6 步的检查。 |
| 更新后线上还是旧内容 | Pages 的缓存是 10 分钟，等一会儿再看。 |
| 这台设备打不开 `github.io` | 用第 8 步的接口结果确认构建成功，并在报告里说明线上页面没能打开。 |

### 回滚

```bash
git revert --no-edit <第 7 步的新提交号>
git push origin <Pages 分支>
```

然后按第 8 步等构建完成。不要用 `git reset --hard` 加强推的方式回滚。

## 以后更新站点

1. 在克隆目录里 `git switch <Pages 分支> && git pull --ff-only`，确认工作区干净。
2. 删掉上一次放进去的站点文件（例如 `git rm -r -q kanso`），再把新版本的 7 项复制过去，这样旧版本里已经删掉的文件不会残留。
3. 做第 5、6 步的检查。
4. 提交、推送，按第 8、9 步确认。改动过的文件最多要等 10 分钟缓存过期才更新。

## PowerShell 等价命令

| 步骤 | PowerShell |
| --- | --- |
| 1 校验文件 | `Get-Content MANIFEST.sha256 \| ForEach-Object { $h,$p = $_ -split '  '; if ((Get-FileHash $p).Hash -lower -ne $h) { "FAILED $p" } else { "OK $p" } }` |
| 5 设变量 | `$PKG = "$HOME\Downloads\kanso-site"`，`$DEST = "kanso"` 或 `"."` |
| 5 复制（子目录） | `New-Item -ItemType Directory kanso` 然后 `Copy-Item -Recurse index.html,checkout.html,order.html,css,js,assets -Destination kanso`（先 `cd $PKG`） |
| 5 计数 | `(git ls-files --others --exclude-standard \| Measure-Object).Count` |
| 6 自检 | `node "$PKG\scripts\check-paths.mjs" "$PWD\$DEST"` |
| 9 设地址 | `$BASE = (gh api repos/<所有者/仓库名>/pages --jq .html_url).TrimEnd('/') + '/kanso'`，然后 `foreach ($p in '/', '/checkout.html', …) { curl.exe -sS -o NUL -w "%{http_code}  $p\n" "$BASE$p" }` |

## 部署后仍然存在的情况（给站点负责人，不是部署 agent 的工作）

- **现在是演示模式。** 站点用的是本地模拟接口（`js/config.js` 里 `api.mode` 为 `'mock'`）：订单只存在访问者自己的浏览器里，二维码是假的，页面上有「模拟付款成功」按钮。它不能收真实订单，不要当成营业页面对外宣传。
- **内容有占位。** 商品和价格、优惠码、服务数据、用户评价都是示例，见 `README.md` 的「上线前要替换的内容」。`og:image` 还是相对地址，分享到社交平台时不会显示图片。
- **大陆访问稳定性。** `github.io` 在大陆各运营商网络下的可达性并不稳定，正式对外前建议多找几个网络和手机流量实测。
- **接入后端时**，`api.baseUrl` 现在是 `/api`，在 GitHub Pages 上会被解析到站点目录下面。要改成后端的完整地址（含 `https://`），并由后端允许跨域。接口约定见 `API.md`。
