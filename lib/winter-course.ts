import type { Metadata } from "next";
import type { Language } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

import { COURSE_PATH, COURSE_START, winterCourseBrief } from "@/lib/winter-course-brief";

export { COURSE_PATH, COURSE_START } from "@/lib/winter-course-brief";
export const COURSE_FORM = "https://wj.qq.com/s2/29060585/7ri2/";

// The two languages use one calendar, one set of approved portraits and one teaching plan.
// Talk topics and times are provisional. List guests before mentors within each session. Do not attach personal photos.
export const portraits = {
  jie: "ta-technical-01-cel",
  gavin: "ta-technical-02-cel",
  yilin: "ta-governance-01-cel",
  andy: "ta-governance-02-cel-v2",
  liem: "ta-governance-03-cel",
  vincent: "deepmind-cel",
  guanghui: "branematrix-2019-v3",
  tricia: "seed-rose-v5",
  pascal: "birmingham-cel",
  cynthia: "eth-cel",
  jiaxing: "guest-technical-06-cel",
  sarah: "ocasc-cel",
  yuxin: "tsinghua-cel",
  scott: null,
  adrian: "ta-governance-04-cel",
  long: "ta-technical-03-cel-v2",
  zeng: "fangcun-v3",
} as const;

export type Contributor = keyof typeof portraits;
export type Profile = { name: string; titles: readonly string[]; note?: string };

export const contributorRoles = {
  sarah: "lead",
  jie: "mentor",
  gavin: "mentor",
  yilin: "mentor",
  andy: "mentor",
  liem: "mentor",
  long: "mentor",
  adrian: "mentor",
  vincent: "speaker",
  guanghui: "speaker",
  tricia: "speaker",
  pascal: "speaker",
  cynthia: "speaker",
  jiaxing: "speaker",
  yuxin: "speaker",
  scott: "speaker",
  zeng: "speaker",
} as const satisfies Record<Contributor, "lead" | "mentor" | "speaker">;

export const schedule = [
  { date: COURSE_START, zh: "1 月 23 日", en: "23 January", technical: ["sarah", "gavin"], governance: ["sarah", "yilin"] },
  { date: "2027-01-30", zh: "1 月 30 日", en: "30 January", technical: ["tricia", "gavin"], governance: ["liem", "andy"] },
  { date: "2027-02-20", zh: "2 月 20 日白天", en: "20 February (daytime)", technical: ["guanghui", "cynthia", "jie"], governance: ["scott", "adrian"] },
  { date: "2027-02-27", zh: "2 月 27 日", en: "27 February", technical: ["jiaxing"], governance: ["yilin", "adrian"] },
  { date: "2027-03-06", zh: "3 月 6 日", en: "6 March", technical: ["vincent", "jie"], governance: ["zeng", "liem"] },
  { date: "2027-03-13", zh: "3 月 13 日", en: "13 March", technical: ["pascal", "long"], governance: ["yuxin"] },
  { date: "2027-03-20", zh: "3 月 20 日（暂定）", en: "20 March (tentative)", technical: [], governance: [] },
] as const satisfies ReadonlyArray<{
  date: string; zh: string; en: string;
  technical: readonly Contributor[]; governance: readonly Contributor[];
}>;

export const winterCourse = {
  zh: {
    startsLabel: "开课",
    tuitionTitle: "学费与全额奖学金",
    tuition: "本课程收取学费。结课后，教学团队将从每个方向各选出一名优秀学员，向他们全额返还学费。",
    feeContact: "邮件咨询学费与退费安排",
    examples: {
      technical: "研究计划示例：用同一组任务测试同一个模型。一组评审者能看操作记录，另一组只能看结果。两组各漏掉了哪些错误？",
      governance: "案例分析示例：一家企业承诺高风险操作须经人工批准。你会查哪些审批记录？怎样发现绕过审批的操作？",
    },
    title: winterCourseBrief.zh.title,
    intro: "读论文、讨论案例、做作业。学员轮流讲解材料，和导师一起核对证据，判断模型风险，找出值得研究的问题。",
    apply: "填写申请表",
    applyPlatform: "腾讯问卷 · 约 10 分钟",
    syllabusLink: "查看七周课纲",
    glance: "课程安排",
    starts: winterCourseBrief.zh.starts,
    choice: "技术安全与前沿治理，任选一个方向",
    formatLabel: "课程形式",
    format: "七个周六 · 中文线上研讨（北京时间）",
    placesLabel: "计划名额",
    places: "每方向约 20 人，共约 40 人",
    study: "七周课纲",
    studyIntro: "以下为暂定课表，讲题和具体时间待确认。",
    trackNavLabel: "比较学习方向",
    track: [
      {
        id: "track-technical",
        name: "技术安全",
        summary: "适合有机器学习、计算机或数学基础，希望从事 AI 安全研究或工程实践的学员。",
        stream: "technical",
        weeks: [
          ["AI 安全挑战", "智能体怎么学错了目标？"],
          ["安全训练", "人类反馈改变了模型的哪些行为？"],
          ["危险能力评测", "有能力就一定会用吗？"],
          ["模型内部机制", "模型为什么会给出这个答案？"],
          ["智能体约束", "智能体做哪些事需要人批准？"],
          ["核验技术", "零知识证明能核实什么？"],
          ["研究起步", "怎样把评测中的疑问写成一页研究计划？"],
        ],
      },
      {
        id: "track-governance",
        name: "前沿治理",
        summary: "适合关注前沿 AI 风险，尤其是有政策、法律、公共事务或投资背景的学员。",
        stream: "governance",
        weeks: [
          ["前沿 AI 进展", "模型卡里的结论，评测能支持吗？"],
          ["谁影响 AI 发展", "同一项安全要求，在中美欧分别由谁执行？"],
          ["治理工具", "合规要求怎么落实到产品里？"],
          ["研发提速与治理", "研发提速后，中美还能怎样合作？"],
          ["治理争议", "模型权重该不该开放？"],
          ["核验证据", "除了企业自测，还需要什么证据？"],
          ["中国的 AI 治理", "参与企业 AI 治理，可以从哪儿做起？"],
        ],
      },
    ],
    learning: "每周怎么上课？",
    weeklyLink: "每周怎么上课",
    breakNote: "春节期间拟于 2 月 6 日和 13 日停课，不安排必修研讨或作业截止日期，计划于 2 月 20 日白天复课。",
    roles: {
      lead: "课程负责人（Course Lead）",
      mentor: "课程导师",
      speaker: "嘉宾",
    },
    portraitLabel: "插画头像",
    placeholderLabel: "灰色头像占位，非本人照片",
    people: {
      long: {
        name: "衣龙",
        titles: [
          "在 SPAR 项目中研究硬件核验。",
          "曾在 Roblox 从事数据库开发，后联合创办一家获 Y Combinator 支持的公司并担任首席技术官。",
        ],
      },
      jie: {
        name: "张杰",
        titles: [
          "上海人工智能实验室课题负责人（PI）",
          "研究前沿 AI 风险，是 PACEbench 论文的共同第一作者。该基准用于评测大语言模型的网络攻击能力。",
        ],
      },
      gavin: {
        name: "Gavin Sun",
        titles: ["某金融集团 AI 安全工程师", "曾任职于华为"],
      },
      yilin: {
        name: "黄艺琳",
        titles: [
          "MATS Scholar，研究中美 AI 治理与协调。",
          "合著的 AI 评测报告规范论文入选 NeurIPS Spotlight，曾负责前沿 AI 治理课程的中文本土化并带领学员研讨。",
        ],
      },
      andy: {
        name: "Andy",
        titles: ["复旦大学博士", "曾在公共部门从事大模型监管与互联网治理工作，关注 AI 治理研究与实务。"],
      },
      liem: {
        name: "关静同（Liem Guan）",
        titles: [
          "巴黎政治学院 AI Safety Hub 主席",
          "曾任法国人工智能安全中心（CeSIA）Research Fellow",
          "参与欧盟《人工智能法》配套行为准则的合规追踪研究。",
        ],
      },
      vincent: {
        name: "Vincent",
        titles: ["Google DeepMind Staff Research Engineer"],
      },
      guanghui: {
        name: "李光辉",
        titles: ["布兰矩阵创始人兼 CEO", "曾任腾讯科恩实验室安全产品经理"],
      },
      tricia: {
        name: "Tricia",
        titles: ["前 ByteDance Seed 团队成员"],
      },
      pascal: {
        name: "Pascal Berrang",
        titles: ["伯明翰大学计算机安全副教授", "新加坡 AI 安全中心（SASH）AI 核验技术负责人"],
      },
      cynthia: {
        name: "Xin Cynthia Chen",
        titles: ["苏黎世联邦理工学院博士研究生", "Solaris Research 联合创始人"],
      },
      jiaxing: {
        name: "吴家兴",
        titles: ["复旦大学、上海创智学院博士生", "研究语言模型的机制可解释性，关注模型在预训练过程中如何形成概念。"],
      },
      sarah: {
        name: "Sarah Sun",
        titles: ["牛津大学马丁学院 AI 治理研究成员", "安澜奇点 CEO", "国际安全与伦理人工智能协会（IASEAI）成员机构活动工作组联合主席"],
      },
      yuxin: {
        name: "宋雨鑫",
        titles: ["清华大学人工智能国际治理研究院助理研究员", "清华大学公共管理学院博士后"],
      },
      scott: {
        name: "Scott",
        titles: ["大模型公司合规负责人"],
      },
      adrian: {
        name: "Adrian",
        titles: [
          "AI Safety Asia 全球事务幕僚长，香港大学未来媒体学院兼职讲师。",
          "获斯坦福大学法学院法学硕士学位，曾任该院 AI Initiative 首位 Fellow。",
        ],
      },
      zeng: {
        name: "曾承",
        titles: ["在方寸跃迁做 AI 安全解决方案。", "往期课程学员"],
      },
    } satisfies Record<Contributor, Profile>,
    weeklySteps: [
      { title: "课前 · 阅读材料", body: "阅读当周的论文和案例，准备讨论。" },
      { title: "课上 · 讲解与讨论", body: "学员轮流讲解材料，和课程导师一起核对证据、讨论不同观点。" },
      { title: "课后 · 完成作业", body: "通过作业练习当周所学的方法。" },
    ],
    otherActivities: [
      { title: "专题讲座", body: "嘉宾结合当周主题，介绍模型训练、安全评测或技术标准在实际工作中的应用。" },
      { title: "北京线下交流（拟安排）", body: "课程后期，两个方向的学员有机会在北京参加周末分享和圆桌讨论。具体时间和地点待定。" },
    ],
    finish: "学完你能带走什么",
    finishItems: [
      { title: "结课证明", body: "达到结课要求的学员可获得 OCASC 出具的结课证明。" },
      { title: "全额奖学金", body: "课程结束后，教学团队将根据学员的作业质量、研讨贡献和学习进步，在技术安全和前沿治理两个方向各评选一名优秀学员。我们将向两名获奖学员全额返还学费。" },
      { title: "研究与职业路径", body: "课程介绍 MATS Scholars、Anthropic Fellows 等研究项目，也讲如何积累研究经历、准备项目作品。方向匹配且有合适机会时，社区可推荐。录取和招聘由相关机构独立决定。" },
    ],
    faqTitle: "常见问题",
    faq: [
      {
        question: "谁负责授课？",
        answer: "两个方向的大部分课都由课程导师讲授。导师选编论文和案例、制作课件，带学员核对评测结果、比较治理方案。部分导师也受邀担任讲座嘉宾。",
      },
      {
        question: "谁可以参加专题讲座？",
        answer: "讲座仅向已录取并付费的学员开放。具体讲题和时间以课程通知为准。",
      },
      {
        question: "谁主办课程？课纲来自哪里？",
        answer: "本期课程由 OCASC 独立运营，部分课纲参考 BlueDot Impact 的公开课程材料。",
      },
    ],
    feedbackTitle: "首期学员反馈",
    feedbackNote: "首期中文共学结课问卷，匿名节选。",
    feedbackQuotes: [
      "AI safety 全景介绍，从evaluate到align+control的干预如何搭配使用",
      "整个阅读材料都比较新颖有意思，和我所研究的领域也息息相关",
      "我觉得有关前沿AI发展速度、事件驱动的治理思路、中国治理措施梳理等，都很有价值。",
    ],
    application: "如何申请？",
    applicationLink: "如何申请",
    applicationSteps: [
      { title: "选择一个方向", body: "技术安全或前沿治理，任选其一。", syllabus: "查看两个方向的课纲" },
      { title: "填写申请表", body: "通过腾讯问卷申请，约需 10 分钟。" },
      { title: "等待录取通知", body: "计划从 2027 年 1 月 7 日起", reviewPolicy: "滚动审核，录满即止。" },
    ],
    reviewNote: "计划从 1 月 7 日起审核申请，滚动录取，录满即止。",
    navLabel: "课程章节",
    home: "首页",
  },
  en: {
    startsLabel: "Starts",
    tuitionTitle: "Tuition and full scholarships",
    tuition: "This course charges tuition. At the end of the course, the teaching team selects one outstanding participant from each track for a full tuition refund.",
    feeContact: "Ask about tuition and refunds by email",
    examples: {
      technical: "Sample research plan: Test one model on the same tasks. Which errors do reviewers miss with and without access to the model’s action logs?",
      governance: "Sample case: A company requires human approval for high-risk actions. Which records would you check? How would you spot actions that bypassed approval?",
    },
    title: winterCourseBrief.en.title,
    intro: "Read papers, discuss cases and do assignments. Take turns presenting readings, check evidence of model risks with a course mentor, and find a question to pursue.",
    apply: "Open application form",
    applyPlatform: "Tencent Survey · In Chinese · About 10 minutes",
    syllabusLink: "View the syllabus",
    glance: "Course at a glance",
    starts: winterCourseBrief.en.starts,
    choice: "Technical AI Safety or Frontier AI Governance",
    formatLabel: "Course format",
    format: "Online in Chinese on seven Saturdays (Beijing time)",
    placesLabel: "Planned places",
    places: "About 20 per track, around 40 in total",
    study: "Seven-week syllabus",
    studyIntro: "The schedule is provisional. Talk topics and times are still to be confirmed.",
    trackNavLabel: "Compare tracks",
    track: [
      {
        id: "track-technical",
        name: "Technical AI Safety",
        summary: "For students with a background in machine learning, computer science or maths who want to work in AI safety research or engineering.",
        stream: "technical",
        weeks: [
          ["AI safety challenges", "How can an agent learn the wrong goal?"],
          ["Safety training", "Which behaviours change when people give a model feedback?"],
          ["Dangerous capabilities", "Will a model always use a capability it has?"],
          ["Model internals", "Why did the model give this answer?"],
          ["Agent safeguards", "When should an agent need human approval to act?"],
          ["Verification methods", "What can a zero-knowledge proof establish?"],
          ["Starting research", "How can an evaluation question become a one-page research plan?"],
        ],
      },
      {
        id: "track-governance",
        name: "Frontier AI Governance",
        summary: "For anyone interested in frontier AI risks, especially those with a background in policy, law, public affairs or investment.",
        stream: "governance",
        weeks: [
          ["Frontier AI today", "Do the evaluations support the claims in the model card?"],
          ["Who shapes AI?", "Who enforces the same safety requirement in China, the US and the EU?"],
          ["Policy tools", "How does a team put compliance requirements into practice in a product?"],
          ["Faster R&D", "How can China and the US cooperate as AI research accelerates?"],
          ["Governance debates", "Should model weights be open?"],
          ["Verification evidence", "What evidence do we need beyond the company’s own tests?"],
          ["AI governance in China", "Where would you start on an AI governance team?"],
        ],
      },
    ],
    learning: "A week in the course",
    weeklyLink: "Weekly format",
    breakNote: "We plan to break for Lunar New Year on 6 and 13 February, with no required seminars or assignment deadlines, and resume during the day on 20 February.",
    roles: {
      lead: "Course Lead",
      mentor: "Course Mentor",
      speaker: "Guest Speaker",
    },
    portraitLabel: "Illustrated portrait",
    placeholderLabel: "Grey silhouette, not a photo",
    people: {
      long: {
        name: "Long Yi",
        titles: [
          "Long works on hardware verification through SPAR.",
          "He previously worked on databases at Roblox, then co-founded a Y Combinator-backed startup and served as its CTO.",
        ],
      },
      jie: {
        name: "Jie Zhang",
        titles: [
          "Principal Investigator, Shanghai AI Laboratory",
          "Jie studies frontier AI risks. He is a co-first author of the PACEbench paper on evaluating language models’ cyberattack capabilities.",
        ],
      },
      gavin: {
        name: "Gavin Sun",
        titles: ["AI safety engineer at a financial services group", "Gavin previously worked at Huawei."],
      },
      yilin: {
        name: "Yilin Huang",
        titles: [
          "MATS Scholar studying US–China AI governance and coordination.",
          "She co-authored a NeurIPS Spotlight paper on AI evaluation reporting standards. She led the Chinese adaptation of the Frontier AI Governance course and facilitated student discussions.",
        ],
      },
      andy: {
        name: "Andy",
        titles: ["PhD, Fudan University", "Previously worked on large language model regulation and internet governance in the public sector. Focuses on AI governance research and practice."],
      },
      liem: {
        name: "Liem Guan (关静同)",
        titles: [
          "President of the AI Safety Hub at Sciences Po",
          "Former Research Fellow, CeSIA, France",
          "Helped build a database to track compliance with the Code of Practice under the EU AI Act.",
        ],
      },
      vincent: {
        name: "Vincent",
        titles: ["Google DeepMind Staff Research Engineer"],
      },
      guanghui: {
        name: "李光辉",
        titles: ["Founder and CEO, BraneMatrix", "Former Security Product Manager, Tencent Keen Security Lab"],
      },
      tricia: {
        name: "Tricia",
        titles: ["Former ByteDance Seed team member"],
      },
      pascal: {
        name: "Pascal Berrang",
        titles: ["Associate Professor of Computer Security, University of Birmingham", "Lead Researcher, Verification (SASH)"],
      },
      cynthia: {
        name: "Xin Cynthia Chen",
        titles: ["PhD student, ETH Zurich", "Co-founder, Solaris Research"],
      },
      jiaxing: {
        name: "Jiaxing Wu",
        titles: ["PhD student, Fudan University and Shanghai Innovation Institute", "Studies mechanistic interpretability in language models, focusing on how they form concepts during pretraining."],
      },
      sarah: {
        name: "Sarah Sun",
        titles: ["Research Affiliate, Oxford Martin AI Governance Initiative", "CEO, Beijing Anlan Singularity Technology Co., Ltd.", "Co-chair, Affiliate Programming Working Group, IASEAI"],
      },
      yuxin: {
        name: "宋雨鑫",
        titles: ["Assistant Researcher, Institute for AI International Governance, Tsinghua University", "Postdoctoral Researcher, School of Public Policy and Management, Tsinghua University"],
      },
      scott: {
        name: "Scott",
        titles: ["Compliance Lead at an LLM Company"],
      },
      adrian: {
        name: "Adrian",
        titles: [
          "Chief of Staff (Global Affairs) at AI Safety Asia and Adjunct Lecturer at the University of Hong Kong’s School of Future Media.",
          "He earned his LL.M. at Stanford Law School and was the inaugural Fellow of its AI Initiative.",
        ],
      },
      zeng: {
        name: "曾承",
        titles: ["Works on AI safety solutions at Fangcun AI.", "Past course participant"],
      },
    } satisfies Record<Contributor, Profile>,
    weeklySteps: [
      { title: "Before the seminar", body: "Read the week’s papers and case studies to prepare for the discussion." },
      { title: "During the seminar", body: "Take turns presenting the readings, then examine the evidence and discuss different views with your course mentor." },
      { title: "After the seminar", body: "Complete an assignment to practise the methods you covered that week." },
    ],
    otherActivities: [
      { title: "Guest talks", body: "Guest speakers explain how they train models, evaluate safety or apply technical standards in their work." },
      { title: "Beijing meetup (tentative)", body: "We plan to bring both tracks together for weekend talks and roundtables in Beijing later in the course. The date and venue are still to be confirmed." },
    ],
    finish: "What you’ll take away",
    finishItems: [
      { title: "Certificate of completion", body: "OCASC issues a certificate of completion to participants who meet the course requirements." },
      { title: "Full scholarships", body: "After the course, the teaching team will select one participant from each track based on the quality of their assignments, their contributions to seminar discussions and their progress during the course. Both recipients will receive a full tuition refund." },
      { title: "Research and career paths", body: "Learn about MATS Scholars, Anthropic Fellows and other research programmes, and how to build research experience and prepare work samples. OCASC may make referrals when there’s a suitable opportunity and a good fit. Each organisation decides whom to admit or hire." },
    ],
    faqTitle: "FAQ",
    faq: [
      {
        question: "Who teaches the course?",
        answer: "Course mentors lead most sessions in both tracks. They select papers and cases, prepare slides and help students check evaluation results and compare governance proposals. Some mentors have also been invited to give guest talks.",
      },
      {
        question: "Who can attend guest talks?",
        answer: "Only students who have been admitted and paid the course fee can attend. The course team will confirm the topics and times.",
      },
      {
        question: "Who runs the course? What sources does it use?",
        answer: "OCASC runs the course independently. Parts of the syllabus draw on BlueDot Impact’s public course materials.",
      },
    ],
    feedbackTitle: "From our first cohort",
    feedbackNote: "Anonymous excerpts from the end-of-course survey, translated from Chinese.",
    feedbackQuotes: [
      "An overview of AI safety, from evaluation to how interventions like alignment and control work together.",
      "I found the readings fresh and interesting, and closely related to my own research.",
      "I found several things really valuable: the pace of frontier AI development, how specific events can inform governance, and the overview of governance measures in China.",
    ],
    application: "How to apply",
    applicationLink: "How to apply",
    applicationSteps: [
      { title: "Choose one track", body: "Choose Technical AI Safety or Frontier AI Governance.", syllabus: "Compare the tracks" },
      { title: "Complete the application form", body: "Apply in Chinese through Tencent Survey. The form takes about 10 minutes." },
      { title: "Wait for an admission decision", body: "We plan to review applications from 7 January 2027 and offer places on a rolling basis until the course is full." },
    ],
    reviewNote: "We plan to start reviewing applications on 7 January. Rolling admissions until places are filled.",
    navLabel: "On this page",
    home: "Home",
  },
} as const;

export function winterCourseMetadata(language: Language): Metadata {
  const en = language === "en";
  const course = winterCourse[language];
  const path = en ? `/en${COURSE_PATH}` : COURSE_PATH;
  const title = en ? `${course.title} | OCASC` : `安澜奇点 · ${course.title} | OCASC`;
  const image = {
    url: `/course/winter-2027-${language}.png`, width: 1200, height: 630,
    alt: [course.title, course.starts, ...course.track.map(({ name }) => name)].join(" · "),
  };
  return {
    title,
    description: course.intro,
    alternates: { canonical: path, languages: { "zh-CN": COURSE_PATH, en: `/en${COURSE_PATH}` } },
    openGraph: { title, description: course.intro, url: `${SITE_URL}${path}`, siteName: "OCASC", type: "website", locale: en ? "en_US" : "zh_CN", images: [image] },
    twitter: { card: "summary_large_image", title, description: course.intro, images: [image.url] },
  };
}