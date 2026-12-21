# 学习教练 · 自考考研 PWA — 部署说明

## 这个文件夹里有什么

| 文件 | 作用 |
|---|---|
| index.html | 入口页面 |
| app.js | 逻辑：每日练题、错题本、遗忘曲线、统计、设置/备份 |
| data.js | **内容**：12 章笔记（7 个数学章 + 5 个 13015 章）＋ 81 道题 |
| style.css | 样式 |
| sw.js | Service Worker（离线缓存） |
| manifest.webmanifest | PWA 清单（名字、图标、全屏） |
| vendor/ | KaTeX（离线数学公式渲染） |
| icons/ | 图标（192、512） |
| zikao-pwa.zip | 打包好的整个站（可直接上传） |

## 部署到 GitHub Pages（3 步）

1. 登录 GitHub → New repository → 名字如 `zikao-pwa` → Public → Create。
2. 把本文件夹里的所有**文件和文件夹**上传到仓库根目录（Add file → Upload files，拖进去；或用 GitHub Desktop）。
3. 仓库 → Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: **main** / **（root）** → Save。
4. 等 1–2 分钟，访问：`https://<你的用户名>.github.io/zikao-pwa/`

## 装到手机上（一加 13T · Chrome）

1. 用 Chrome 打开上面的 https 网址；
2. 右上角 ⋮ → 「**安装应用**」或「**添加到主屏幕**」；
3. 打开桌面图标 → 全屏运行、离线可用。

> 首次打开需要联网（加载并缓存）；之后断网也能用。
> 如果通过局域网 http 打开，浏览器不会让你“安装”，建议用 GitHub Pages 的 https 地址。

## 数据与备份

- 所有学习数据存在**本机**的浏览器存储（localStorage / Service Worker 缓存）。
- 设置 → 导出备份（JSON 文件）；换机或重装前导出，新设备打开后「导入备份」。
- 清浏览器数据 / 卸载 Chrome 会清掉数据：**所以定期导出**。

## 功能

- 📘 **笔记**：12 章（00023：极限、导数、导数应用、不定积分、定积分、行列式、空间解析几何；13015：概述、数据表示、存储、指令系统、链接）
- ✏️ **练题**：每日 10 题（先到期复习、再新题）；可按章练习
- 🔁 **复习**：遗忘曲线（连对 → 1/3/7/15/30 天）；到期题；**错题本**（答错自动收录，连对 2 次移出）
- 📍 **记住上次位置**：首页「继续上次」
- 📊 **统计**：记忆率（答对率）、做题进度、笔记已读、已掌握、连续天数、近 14 天柱状图
- ⚙️ **设置**：每日题量、导出/导入备份、清空
- 📲 可安装到主屏幕、离线可用

## 想加内容怎么办

`data.js` 里：
- `NOTES` 数组：每章一个对象 `{id, sub:'math'|'pro', title, tag, body}`（body 是 HTML，可以写 `$...$` 数学公式）
- `QUESTIONS` 数组：每题 `{id, sub, ch, type:'choice'|'fill'|'judge', stem, options?, answer, expl}`

改完重新上传（或 `git push`），刷新即可。**注意 Service Worker 缓存名 `zikao-pwa-v1`——更新后如果没生效，把 sw.js 里的版本号改成 v2。**

## 本地预览

```powershell
cd D:\AIwork\pwa
python -m http.server 8080
# 浏览器打开 http://localhost:8080
```
（localhost 也被 Chrome 当作安全上下文，可以安装测试。）
