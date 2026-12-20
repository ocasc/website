const links = {
  chineseVideo: "https://www.bilibili.com/video/BV1hLRDYTEyc/",
  rob: "https://www.youtube.com/c/RobertMilesAI/videos",
  context: "https://www.youtube.com/channel/UCwicfou4Ewu-koikmga-bEg",
  reportZh: "https://www.igcu.pku.edu.cn/info/1026/9513.htm",
  reportEn: "https://internationalaisafetyreport.org/publication/2026-report-executive-summary",
  incidents: "https://incidentdatabase.ai/",
};

export const publicResources = {
  zh: {
    navLabel: "资源分类",
    professional: "专业进阶",
    public: "公众入门",
    title: "认识 AI 安全",
    lede: "从一个问题开始：为什么 AI 拿到了高分，却没做对事？哪些风险已经发生，又有哪些还在研究？从短视频、案例和报告摘要入门。",
    groups: [
      {
        title: "先看一个视频",
        rows: [
          { name: "什么是对齐技术？", kind: "中文视频 · 哔哩哔哩", note: "面向青少年的中文公开课，也适合第一次听说 AI 对齐的读者。", url: links.chineseVideo },
          { name: "Robert Miles AI Safety", kind: "英文视频 · YouTube", note: "用游戏等例子讲解：为什么 AI 达到了评分指标，却没完成设计者真正想要的任务？", url: links.rob },
          { name: "AI In Context", kind: "英文视频 · YouTube", note: "从实际事件和行业变化讲起，了解先进 AI 带来的机会和风险。", url: links.context },
        ],
      },
      {
        title: "再看案例和证据",
        rows: [
          { name: "《2026 年国际人工智能安全报告》", kind: "中文选译 · 网页", note: "北京大学中外人文交流研究基地选译。了解哪些风险已有现实证据，哪些仍不确定，以及有哪些应对办法。", url: links.reportZh },
          { name: "AI 事件数据库", kind: "英文案例 · 网页", note: "查阅 AI 在实际使用中引发的事故与争议，并回看原始报道。", url: links.incidents },
        ],
      },
    ],
  },
  en: {
    navLabel: "Resource categories",
    professional: "Professional pathways",
    public: "Public introductions",
    title: "Understanding AI safety",
    lede: "Why can AI score well and still get the task wrong? Which risks have we already seen, and which are still being studied? Start with a video, a real case, or a short report.",
    groups: [
      {
        title: "Start with a video",
        rows: [
          { name: "Robert Miles AI Safety", kind: "English video · YouTube", note: "Games and other examples show how AI can hit a target while missing the point of the task.", url: links.rob },
          { name: "AI In Context", kind: "English video · YouTube", note: "Stories about real events and industry developments that put advanced AI’s benefits and risks in context.", url: links.context },
          { name: "What is AI alignment?", kind: "Chinese video · Bilibili", note: "A Chinese-language explainer made for young learners and accessible to newcomers of any age.", url: links.chineseVideo },
        ],
      },
      {
        title: "Look at cases and evidence",
        rows: [
          { name: "International AI Safety Report 2026", kind: "English summary · Web", note: "A short overview of the evidence on emerging risks, what remains uncertain, and ways to manage those risks.", url: links.reportEn },
          { name: "AI Incident Database", kind: "English case studies · Web", note: "Browse documented incidents and allegations involving AI in real-world use, with links to the original reporting.", url: links.incidents },
        ],
      },
    ],
  },
};
