export const sparSpring2027 = {
  // SPAR's January 13 end-of-day Anywhere on Earth cutoff is noon UTC on January 14.
  deadline: "2027-01-14T12:00:00Z",
  label: {
    zh: "2027 年春季 · 与中国或中文社群相关的项目",
    en: "Spring 2027 · Projects on China or for Chinese-speaking audiences",
  },
  projects: [
    {
      url: "https://sparai.org/projects/sp27/spar_project_01m9w2tvshedpa112yqzwccfb2/",
      zh: { name: "中文 AI 安全领域建设", note: "参与本社中文课程、研讨活动或双周刊，跟进这些活动如何帮助参与者进入 AI 安全领域。" },
      en: { name: "Chinese AI Safety Field-building", note: "Help run the community’s Chinese-language course, events, or newsletter, and assess how they help people get into AI safety." },
    },
    {
      url: "https://sparai.org/projects/sp27/spar_project_01m9w2syfteczsy6xn5avgkmb8/",
      zh: { name: "AI 安全验证领域建设", note: "参与设计中文短课或工作坊，用案例讲清如何复核模型评测结果、核验算力使用。" },
      en: { name: "AI Verification Fieldbuilding for Chinese-Speaking Audiences", note: "Develop Mandarin training or workshops around concrete examples of checking model evaluation results and claims about compute use." },
    },
    {
      url: "https://sparai.org/projects/sp27/spar_project_01m9w2t5aaeag9xczzencg9hfg/",
      zh: { name: "AI 安全学习手册", note: "为中文读者撰写 AI 安全入门章节，成果将免费公开。" },
      en: { name: "Chinese AI Safety Handbook", note: "Write chapters for a free, publicly available introduction to AI safety in Chinese." },
    },
    {
      url: "https://sparai.org/projects/sp27/spar_project_01mahebh9afrksvm24ch15h2mk/",
      zh: { name: "面向中文读者的 AI 安全科普", note: "在中文社交平台上解读 AI 安全研究与治理进展，并通过平台数据和读者反馈了解传播效果。" },
      en: { name: "AI Safety Explainers for Chinese-Speaking Audiences", note: "Publish explainers on AI safety research and governance, then assess how they reach and inform readers." },
    },
    {
      url: "https://sparai.org/projects/sp27/spar_project_01m9w30eqce2qvng04rbmxqjtm/",
      zh: { name: "中国 AI 政策资料库（Project Synesis）", note: "完善中国 AI 政策一手资料的归档、翻译与检索，让研究者更容易找到原文。" },
      en: { name: "Making Chinese AI Policy Signals Legible and Accessible", note: "Improve Project Synesis so researchers can find, read, and trace primary sources on Chinese AI policy." },
    },
  ],
};

export function isSparSpring2027Open(now: number) {
  return now < Date.parse(sparSpring2027.deadline);
}