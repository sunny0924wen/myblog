# 一个人的小站 · 折腾与日常

MUJI 风格的个人博客，纯 HTML + CSS + JavaScript，没有框架、没有后端、没有外部图片。

线上地址：https://sunny0924wen.github.io/myblog/

## 风格

按 Stringers design-md 的 MUJI 规范做的：

- 再生纸底色 `#F4F1EA`、吊牌白 `#FBFAF6`、炭灰文字 `#3A3936`
- 酒红 `#7F0019` 只做左上角一枚方形印章
- 方角、细线、无阴影、无渐变、无粗体
- 文章列表是 No. / 题目 / 日期三栏总览表，最新文章是带虚线撕线的横向吊牌

## 目录结构

```
├── index.html        # 页面结构
├── css/style.css     # MUJI 样式与动效
├── js/main.js        # 搜索、筛选、点开读文章、打字机、阅读进度
├── data/posts.json   # 12 篇文章数据（改文章只改这个文件）
└── README.md         # 本文件
```

`js/main.js` 会先读 `data/posts.json`；双击本地打开（file://）读不到时，会用 `main.js` 里内嵌的同份数据兜底，页面照常显示。

## 内容

12 篇文章，分三类：折腾记录 / 学习笔记 / 日常随想。关于页不写名字，不涉及任何隐私信息。

## 本地打开

直接双击 `index.html` 就能看；或在目录里跑个静态服务器再打开。
