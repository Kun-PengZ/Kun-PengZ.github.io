import type { Lang } from '../i18n/ui';

export const site = {
  url: 'https://kun-pengz.github.io',
  email: 'kunpengz9@126.com',
  github: 'https://github.com/Kun-PengZ',
  scholar: '',
  orcid: '',
};

type Bilingual = Record<Lang, string>;

export const profile: {
  name: Bilingual;
  nameEn: string;
  role: Bilingual;
  affiliation: Bilingual;
  location: Bilingual;
  lede: Bilingual;
} = {
  name: { zh: '张坤鹏', en: 'Kunpeng Zhang' },
  nameEn: 'Kunpeng Zhang',
  role: { zh: '生物信息分析 · 作物基因组', en: 'Bioinformatics · Crop Genomics' },
  affiliation: {
    zh: '华中农业大学 · 农艺与种业（作物信息方向）',
    en: 'Huazhong Agricultural University · Agronomy (Crop Informatics)',
  },
  location: { zh: '武汉，中国', en: 'Wuhan, China' },
  lede: {
    zh: '在基因组与性状之间找线索。用比较基因组、转录组和可复现的分析流程，回答作物性状与发育中的具体问题。',
    en: 'Finding signals between genomes and traits — comparative genomics, transcriptomics and reproducible pipelines, applied to concrete questions in crop biology.',
  },
};

export const education = [
  {
    period: { zh: '2023.9 – 2026.6', en: 'Sep 2023 – Jun 2026' },
    school: { zh: '华中农业大学', en: 'Huazhong Agricultural University' },
    degree: { zh: '农艺与种业（作物信息方向）· 农业硕士', en: 'M.S. in Agronomy (Crop Informatics)' },
    note: {
      zh: '主修：植物基因组学、现代生物技术前沿、统计基础与数据分析',
      en: 'Coursework: plant genomics, frontiers of modern biotechnology, statistics and data analysis',
    },
  },
  {
    period: { zh: '2017.9 – 2021.6', en: 'Sep 2017 – Jun 2021' },
    school: { zh: '湖南农业大学', en: 'Hunan Agricultural University' },
    degree: { zh: '草业科学 · 农学学士', en: 'B.S. in Grassland Science' },
    note: {
      zh: '主修：作物育种学、分子生物学、生物化学、牧草及饲料作物栽培学',
      en: 'Coursework: crop breeding, molecular biology, biochemistry, forage crop cultivation',
    },
  },
];

export const projects = [
  {
    period: { zh: '2025.5 – 2026.6', en: 'May 2025 – Jun 2026' },
    title: {
      zh: '本氏烟嫁接愈合过程中蔗糖与纤维素代谢基因表达特征分析',
      en: 'Sucrose and cellulose metabolism during graft healing in Nicotiana benthamiana',
    },
    meta: { zh: '硕士课题 · 事业单位委托项目', en: 'M.S. thesis · commissioned project' },
    points: {
      zh: [
        '转录组分析：整理样本表达数据，筛选差异表达基因并做功能富集，锁定蔗糖与纤维素代谢通路。',
        '跨物种比较：基于 156 个植物基因组鉴定糖/纤维素代谢基因家族，构建系统发育关系并梳理进化特征。',
        '核心基因挖掘：结合差异表达与家族分析聚焦纤维素酶基因 NbCELB2（GH9 家族）及其下游调控，配合实验验证其功能。',
      ],
      en: [
        'Transcriptomics: processed sample expression data, called differentially expressed genes, ran functional enrichment, and narrowed down sucrose / cellulose pathways.',
        'Cross-species comparison: identified sucrose and cellulose gene families across 156 plant genomes, built phylogenies and characterised family evolution.',
        'Candidate discovery: combined differential expression and family analysis to focus on the cellulase gene NbCELB2 (GH9 family) and its downstream regulation, with experimental validation.',
      ],
    },
  },
  {
    period: { zh: '2023.9 – 2025.5', en: 'Sep 2023 – May 2025' },
    title: {
      zh: '芒果重要经济性状糖酸品质基因挖掘',
      en: 'Gene discovery for sugar–acid quality traits in mango',
    },
    meta: { zh: '中央级科研事业单位基本科研业务费专项', en: 'Basic research fund project' },
    points: {
      zh: [
        '数据集构建：收集整理 156 个植物基因组，统一物种信息、注释与蛋白序列格式。',
        '家族进化分析：完成基因家族鉴定、保守结构域与系统发育分析，比较成员数量与扩张规律。',
        '转录组整合：整合芒果果实不同发育阶段转录组，分析候选基因时序表达，缩小糖积累候选范围。',
      ],
      en: [
        'Dataset construction: curated 156 plant genomes, unified species metadata, annotations and protein sequences.',
        'Family evolution: identified family members, analysed conserved domains and phylogeny, compared copy-number expansion across species.',
        'Transcriptome integration: combined mango fruit developmental transcriptomes to resolve temporal expression of candidates and narrow the sugar-accumulation shortlist.',
      ],
    },
  },
];

export const skills = [
  {
    title: { zh: '编程与环境', en: 'Programming' },
    body: {
      zh: 'Linux、Shell、R、Python、Perl；Snakemake 流程编排；熟练使用 Codex、DeepSeek Harness 等 AI 工具辅助生信分析。',
      en: 'Linux, Shell, R, Python, Perl; workflow orchestration with Snakemake; fluent with AI-assisted analysis tooling.',
    },
  },
  {
    title: { zh: '组学分析', en: 'Omics analysis' },
    body: {
      zh: 'RNA-seq 分析、差异表达、GO/KEGG 功能富集、WGCNA 共表达分析、代谢组数据处理；scRNA-seq 质控、降维聚类、细胞注释与富集分析。',
      en: 'RNA-seq, differential expression, GO/KEGG enrichment, WGCNA co-expression, metabolomics data processing; scRNA-seq QC, clustering, cell annotation and enrichment.',
    },
  },
  {
    title: { zh: '比较基因组', en: 'Comparative genomics' },
    body: {
      zh: '基因家族鉴定、保守结构域分析、系统发育与家族进化分析，结合转录组数据开展候选基因筛选。',
      en: 'Gene family identification, conserved domain analysis, phylogenetics and family evolution; candidate gene prioritisation combined with transcriptome data.',
    },
  },
  {
    title: { zh: '科研与制图', en: 'Research & figures' },
    body: {
      zh: 'ggplot2、Adobe Illustrator 与 SCI 图表制作；DNA 提取、PCR、凝胶电泳等分子实验。',
      en: 'ggplot2, Adobe Illustrator and publication-quality figures; DNA extraction, PCR and gel electrophoresis.',
    },
  },
];
