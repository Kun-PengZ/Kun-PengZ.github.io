---
title: 示例文章：怎么写第一篇
description: 这是一篇草稿，演示 frontmatter 怎么写。把 draft 改成 false 就会出现在博客列表里。
pubDate: 2026-12-01
tags: [说明]
draft: true
---

这是 `src/content/blog/zh/` 下的示例文件，用来演示一篇文章需要哪些字段。

## 文件放哪

- 中文：`src/content/blog/zh/文件名.md`
- 英文：`src/content/blog/en/文件名.md`

两个文件的**文件名保持一致**，语言切换时才能对上同一篇文章。

## 头部字段（frontmatter）

```yaml
---
title: 标题（必填）
description: 摘要，会显示在列表卡片和搜索结果里
pubDate: 2026-12-01        # 必填
updated: 2026-12-05        # 可选，改过就填
tags: [转录组, R]          # 可选，第一个标签会显示成卡片上的分类
draft: true                # 草稿：true 时不构建、不出现在列表
---
```

字段写错（比如日期格式不对）构建会直接报错，不会出现"页面看起来正常但内容是空的"这种情况。

## 正文

正文就是普通 Markdown：标题、列表、引用、代码块、表格、图片都支持。

图片放在 `public/` 下，正文里用 `/图片名.png` 引用。
