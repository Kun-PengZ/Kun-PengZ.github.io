# 张坤鹏 · 个人主页

个人学术/求职主页，中英双语，基于 [Astro](https://astro.build)，部署在 GitHub Pages。

线上地址：https://kun-pengz.github.io

## 技术栈

- **Astro 6**：静态站点生成，默认零 JS
- **Markdown + Content Collections**：文章与成果都是 `.md`，frontmatter 由 schema 校验，写错字段构建直接报错
- **Pagefind**：构建后生成静态搜索索引，博客页可全文检索（含中文分词）
- **GitHub Actions**：推送到 `main` 自动构建发布
- 设计：暖纸底 + 墨绿强调 + 衬线标题，跟随系统深浅色，带打印样式

## 本地开发

```bash
npm install        # 首次
npm run dev        # http://127.0.0.1:4321
npm run build      # 产出 dist/
npm run preview    # 预览构建结果
```

## 目录结构

```
src/
├── content/
│   ├── blog/zh/        # 中文博客（Markdown）
│   ├── blog/en/        # 英文博客
│   ├── research/zh/    # 中文成果条目（论文 / 项目 / 工具）
│   └── research/en/
├── data/site.ts        # 个人信息、教育、项目、技能（改这里就改简历页）
├── i18n/ui.ts          # 界面文案（中英）
├── pages/[lang]/       # 按语言生成的所有页面
├── components/         # 卡片等小组件
└── styles/global.css   # 设计令牌：颜色、字体、间距都在 :root
public/
├── avatar.jpg          # 首页头像
├── og-image.png        # 分享卡
└── figures/            # 论文插图
```

## 日常更新

### 发一篇博客

1. 在 Obsidian 里照常写，导出/复制成 Markdown。
2. 存成两个文件（文件名保持一致）：
   - `src/content/blog/zh/my-post.md`
   - `src/content/blog/en/my-post.md`
3. 头部字段：

```yaml
---
title: 标题
description: 一句话摘要
pubDate: 2026-12-09
tags: [转录组, R]
draft: false
---
```

4. 提交并推送，Actions 会自动重新构建。

### 加一条成果

论文详情页底部的「全部图表」由 `src/data/thesis-figures.ts` 驱动，图片放在 `public/figures/thesis/`。新增/替换插图时改那个文件即可，`gallery: true` 打开/关闭整块。

`src/content/research/zh/xxx.md`，`kind` 可选 `thesis` / `project` / `tool`，`order` 控制排序，`figures` 里写插图，`links` 里写 DOI、代码仓库等。

### 改个人信息 / 简历

- 简历页的教育、项目、技能：`src/data/site.ts`
- 首页一句话与研究兴趣：同文件里的 `profile`
- 头像：替换 `public/avatar.jpg`（建议 4:5 竖图，560×700）
- 界面文案：`src/i18n/ui.ts`

## 发布

推送到 `main` 即可。首次需要在仓库 Settings → Pages 里把 Source 设为 **GitHub Actions**。

```bash
git add .
git commit -m "post: 新文章标题"
git push
```

## 设计说明

配色、字体、版心都集中写在 `src/styles/global.css` 的 `:root` 里：改 `--accent` 换主色，改 `--font-serif` 换标题字体，改 `--maxw` 调版心宽度。
