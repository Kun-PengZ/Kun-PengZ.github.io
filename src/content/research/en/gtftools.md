---
title: gtftools — a Python package for GFF3 / GTF annotation
summary: A small Python package for parsing and working with GFF3 and GTF annotation files, with tests and docs.
kind: tool
org: Personal open-source project
date: 2026-10-20
period: "2026"
order: 3
tags: [Python, GFF3, GTF, bioinformatics tooling]
links:
  - label: GitHub
    url: https://github.com/Kun-PengZ/gtftools
---

The first thing every gene-family analysis does is load an annotation file and reshape it into a table keyed by gene or transcript. GTF and GFF3 disagree on field conventions, and existing parsers are either heavyweight or fragile on edge cases.

`gtftools` does just this one job:

- Parses both GFF3 and GTF into a consistent structure;
- Keeps raw attribute fields so records can be grouped by gene_id / transcript_id;
- Pure Python, no compilation, `pip install` and go.

The repo ships tests and a docs folder; interval extraction and format conversion are next.

```python
from gtftools import read_gtf

records = read_gtf("annotation.gtf")
genes = {r.gene_id for r in records}
```
