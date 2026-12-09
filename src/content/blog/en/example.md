---
title: 'Example post: how to write the first one'
description: This is a draft that shows the frontmatter. Flip draft to false and it appears in the blog list.
pubDate: 2026-12-01
tags: [Notes]
draft: true
---

This file lives in `src/content/blog/en/` and demonstrates the fields a post needs.

## Where files go

- Chinese: `src/content/blog/zh/filename.md`
- English: `src/content/blog/en/filename.md`

Keep the **filename identical** in both languages so the language switch finds the right counterpart.

## Frontmatter

```yaml
---
title: Title (required)
description: Summary shown on cards and in search results
pubDate: 2026-12-01        # required
updated: 2026-12-05        # optional
tags: [transcriptomics, R] # optional; the first tag becomes the card category
draft: true                # drafts are skipped at build time
---
```

A malformed field (a bad date, say) fails the build instead of silently producing an empty page.

## Body

Plain Markdown: headings, lists, quotes, code blocks, tables and images all work.

Put images in `public/` and reference them as `/image.png`.
