export const languages = {
  zh: '中文',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'zh';

export const ui = {
  zh: {
    siteTitle: '张坤鹏 · 个人主页',
    siteDesc: '张坤鹏的个人网站：作物基因组与生物信息学，比较基因组、转录组分析与可复现流程。',
    nav: {
      about: '关于',
      cv: '简历',
      research: '成果',
      blog: '博客',
      contact: '联系',
    },
    status: '2026 届硕士 · 求职中',
    latestPosts: '最新博客',
    selectedWork: '代表性工作',
    allPosts: '全部文章',
    allResearch: '全部成果',
    viewAll: '查看全部',
    noPosts: '还没有文章。写好的 Markdown 放进 src/content/blog/zh/ 就会出现在这里。',
    noResearch: '还没有成果条目。',
    readMore: '阅读',
    publishedOn: '发布于',
    updatedOn: '更新于',
    tags: '标签',
    backToBlog: '返回博客',
    backToResearch: '返回成果',
    toc: '目录',
    notFoundTitle: '页面不存在',
    notFoundBody: '这个地址没有内容，可能已经移动了。',
    notFoundCta: '回到首页',
    footerBuilt: '用 Astro 构建，托管于 GitHub Pages',
    contactTitle: '联系',
    contactIntro: '欢迎交流科研合作、生信分析或工作机会。',
    email: '邮箱',
    cvDownload: '下载简历 PDF',
    cvNote: '本页为网页版简历，PDF 版含更多细节。',
    period: '时间',
    skills: '技能',
    education: '教育经历',
    experience: '项目经历',
    langName: 'EN',
    langSwitchLabel: 'Switch to English',
    themeToggle: '切换深浅色',
  },
  en: {
    siteTitle: 'Kunpeng Zhang · Personal site',
    siteDesc:
      'Personal site of Kunpeng Zhang — crop genomics and bioinformatics: comparative genomics, transcriptomics and reproducible pipelines.',
    nav: {
      about: 'About',
      cv: 'CV',
      research: 'Research',
      blog: 'Blog',
      contact: 'Contact',
    },
    status: 'M.S. 2026 · Open to opportunities',
    latestPosts: 'Latest writing',
    selectedWork: 'Selected work',
    allPosts: 'All posts',
    allResearch: 'All research',
    viewAll: 'View all',
    noPosts: 'No posts yet. Drop a Markdown file into src/content/blog/en/ and it shows up here.',
    noResearch: 'No research entries yet.',
    readMore: 'Read',
    publishedOn: 'Published',
    updatedOn: 'Updated',
    tags: 'Tags',
    backToBlog: 'Back to blog',
    backToResearch: 'Back to research',
    toc: 'Contents',
    notFoundTitle: 'Page not found',
    notFoundBody: 'Nothing lives at this address — it may have moved.',
    notFoundCta: 'Back home',
    footerBuilt: 'Built with Astro, hosted on GitHub Pages',
    contactTitle: 'Contact',
    contactIntro: 'Happy to talk about research collaboration, bioinformatics work, or job opportunities.',
    email: 'Email',
    cvDownload: 'Download CV (PDF)',
    cvNote: 'This is the web version of my CV. A PDF version has more detail.',
    period: 'Period',
    skills: 'Skills',
    education: 'Education',
    experience: 'Projects',
    langName: '中文',
    langSwitchLabel: '切换到中文',
    themeToggle: 'Toggle color theme',
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'zh' ? 'en' : 'zh';
}
