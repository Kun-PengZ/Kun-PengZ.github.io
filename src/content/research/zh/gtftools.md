---
title: gtftools — 解析 GFF3 / GTF 注释的 Python 包
summary: 一个轻量的 Python 包，用来解析和操作 GFF3 与 GTF 注释文件，附带测试与文档。
kind: tool
org: 个人开源项目
date: 2026-10-20
period: "2026"
order: 3
tags: [Python, GFF3, GTF, 生物信息工具]
links:
  - label: GitHub
    url: https://github.com/Kun-PengZ/gtftools
---

做基因家族分析时，反复要做的第一件事是把注释文件读进来、按基因或转录本整理成结构化的表。GTF 与 GFF3 两种格式的字段约定不同，社区里现成的解析器要么太重，要么对边界情况处理得不够稳妥。

`gtftools` 是一个只做这件事的小包：

- 统一解析 GFF3 与 GTF，输出一致的数据结构；
- 保留原始属性字段，便于后续按 gene_id / transcript_id 聚合；
- 纯 Python，无编译依赖，`pip install` 即用。

项目带测试与文档目录，后续会补充按区间提取、格式互转等常用功能。

```python
from gtftools import read_gtf

records = read_gtf("annotation.gtf")
genes = {r.gene_id for r in records}
```
