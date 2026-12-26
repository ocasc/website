import type { Metadata } from "next";
import type { Language } from "@/lib/i18n";
import { OG_IMAGE, OG_IMAGE_EN, SITE_URL } from "@/lib/site";

import { COURSE_PATH, COURSE_START, winterCourseBrief } from "@/lib/winter-course-brief";

export { COURSE_PATH, COURSE_START } from "@/lib/winter-course-brief";
export const COURSE_FORM = "https://wj.qq.com/s2/29060585/7ri2/";

// The two languages use one calendar, one set of approved portraits and one teaching plan.
// Names, guest participation and times are provisional. Do not attach personal photos.
export const portraits = {
  jie: "ta-technical-01-cel",
  gavin: "ta-technical-02-cel",
  yilin: "ta-governance-01-cel",
  andy: null,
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
  zeng: "fangcun-v3",
} as const;

export type Contributor = keyof typeof portraits;
export type Profile = { name: string; titles: readonly string[]; note?: string };

export const teachingPreview = [
  { key: "vincent", zh: "模型评测", en: "Model evaluation" },
  { key: "sarah", zh: "共同导论主讲", en: "Leads the joint introduction" },
  { key: "pascal", zh: "核验方法", en: "Verification methods" },
  { key: "yuxin", zh: "核验证据", en: "Evidence for verification" },
] as const satisfies ReadonlyArray<{ key: Contributor; zh: string; en: string }>;

export const schedule = [
  { date: COURSE_START, zh: "1 月 23 日", en: "23 January", technical: ["gavin"], governance: ["yilin"] },
  { date: "2027-01-30", zh: "1 月 30 日", en: "30 January", technical: ["tricia", "gavin"], governance: ["liem", "andy"] },
  { date: "2027-02-20", zh: "2 月 20 日白天", en: "20 February (daytime)", technical: ["vincent", "jie"], governance: ["scott"] },
  { date: "2027-02-27", zh: "2 月 27 日", en: "27 February", technical: ["jiaxing"], governance: ["yilin"] },
  { date: "2027-03-06", zh: "3 月 6 日", en: "6 March", technical: ["guanghui", "jie"], governance: ["liem"] },
  { date: "2027-03-13", zh: "3 月 13 日", en: "13 March", technical: ["pascal"], governance: ["yuxin"] },
  { date: "2027-03-20", zh: "3 月 20 日（暂定）", en: "20 March (tentative)", technical: ["cynthia"], governance: ["liem", "zeng"] },
] as const satisfies ReadonlyArray<{
  date: string; zh: string; en: string;
  technical: readonly Contributor[]; governance: readonly Contributor[];
}>;

export const winterCourse = {
  zh: {
    season: "2026 冬季 · 中文研讨",
    title: winterCourseBrief.zh.title,
    intro: "读论文、讨论案例、做作业。学员轮流讲解材料，和导师一起核对证据，判断模型风险，找出值得研究的问题。",
    apply: "填写报名表",
    applyPlatform: "腾讯问卷 · 约 10 分钟",
    syllabusLink: "查看七周课纲",
    glance: "课程安排",
    startLabel: "开课日期",
    starts: winterCourseBrief.zh.starts,
    admissions: winterCourseBrief.zh.admissions,
    formatLabel: "课程形式",
    format: "七个周末 · 线上研讨（北京时间）",
    placesLabel: "计划名额",
    places: "每方向约 20 人，共约 40 人",
    teamHeading: "和谁一起学？",
    teamNote: "以下是部分拟参与的教学团队，嘉宾、讲题和时间待确认。",
    study: "每周学什么？",
    studyIntro: "报名时任选一个方向。第一周，两班先一起上导论课，再分方向研讨。第 6 周，两个方向读同一份核验材料，分别讨论技术方法和证据。",
    trackNavLabel: "比较学习方向",
    track: [
      {
        id: "track-technical",
        name: "技术安全",
        summary: "适合有机器学习、计算机或数学基础的读者。判断模型评测能发现什么、可能漏掉什么。",
        fit: "适合有机器学习、计算机或数学基础，希望参与 AI 安全研究和工程实践的读者。结合国内案例，判断模型评测能发现什么、可能漏掉什么。",
        stream: "technical",
        weeks: [
          ["AI 安全的技术挑战", "智能体怎么学错了目标？"],
          ["如何训练一个安全的模型", "人类反馈改变了模型的哪些行为？"],
          ["如何检测与核验危险", "模型有这种能力，就一定会用吗？"],
          ["理解模型内部机制", "模型为什么会给出这个答案？"],
          ["约束智能体行为", "智能体做哪些事需要人批准？"],
          ["AI 安全核验：技术方法", "零知识证明能核实什么？"],
          ["开始参与研究", "评测中没弄清的问题，怎样写成一页研究计划？"],
        ],
      },
      {
        id: "track-governance",
        name: "前沿治理",
        summary: "适合关注前沿 AI 风险的读者。结合案例比较国内标准和监管做法。",
        fit: "适合关注前沿 AI 风险的读者，也欢迎有政策、法律、公共事务或投资背景的从业者。结合国内案例，比较技术标准和监管措施各能解决什么问题。",
        stream: "governance",
        weeks: [
          ["前沿 AI 发展到了哪里", "模型卡里的结论，评测能支持吗？"],
          ["谁能影响 AI 的发展", "同一项安全要求，在中美欧分别由谁执行？"],
          ["有哪些治理方案", "合规要求怎么落实到产品里？"],
          ["研发提速带来的治理挑战", "研发提速后，中美还能怎样合作？"],
          ["治理中的主要争议", "模型权重该不该开放？"],
          ["AI 安全核验：证据评估", "除了企业自测，还需要什么证据？"],
          ["在中国参与 AI 安全治理", "想参与企业的 AI 治理工作，可以从哪件事做起？"],
        ],
      },
    ],
    learning: "课程形式",
    compare: "技术安全，还是前沿治理？",
    exampleTitle: "第 6 周 · AI 安全核验",
    exampleNote: "研讨示例，拟邀嘉宾及时间待确认。",
    calendar: "以下为 2027 年拟定课表，按北京时间安排在周六。每周列出拟参与的教学团队，嘉宾、讲题和具体时间待确认。",
    breakNote: "2 月 6 日和 13 日拟停课，期间不安排必修研讨或作业截止日期。计划于 2 月 20 日白天复课。",
    opening: "第 1 周 · 共同导论主讲",
    portraitLabel: "插画头像",
    placeholderLabel: "灰色头像占位，非本人照片",
    scenario: "假设一家公司说：「今天上线的模型，就是上周通过安全评测的那个版本。」你会怎么核实？",
    questions: ["不公开模型权重，怎么比对两个版本？", "谁来核验？企业的自测报告够吗？"],
    people: {
      jie: {
        name: "张杰",
        titles: ["在上海人工智能实验室研究前沿 AI 风险"],
        note: "他参与开发的 PACEbench 用于评测大语言模型的网络攻击能力。",
      },
      gavin: {
        name: "Gavin Sun",
        titles: ["某金融集团 AI 安全工程师", "曾任职于华为"],
      },
      yilin: {
        name: "黄艺琳",
        titles: ["MATS Scholar，研究中美 AI 治理与协调"],
        note: "曾参与前沿 AI 治理课程的中文翻译，并带领学员研讨。",
      },
      andy: {
        name: "Andy",
        titles: ["复旦大学博士", "曾在公共部门从事大模型监管与互联网治理工作"],
      },
      liem: {
        name: "关静同（Liem Guan）",
        titles: ["巴黎政治学院 AI Safety Hub 主席", "曾任法国人工智能安全中心（CeSIA）Research Fellow"],
        note: "参与欧盟《人工智能法》配套行为准则的合规追踪研究。",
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
        titles: ["复旦大学、上海创智学院博士生", "研究语言模型的机制可解释性和对齐。"],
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
      zeng: {
        name: "曾承",
        titles: ["方寸跃迁 · AI safety solution", "往期课程学员"],
      },
    } satisfies Record<Contributor, Profile>,
    learningItems: [
      { title: "中文研讨", body: "助教团队讲授两个方向的绝大部分内容，课前选编论文和案例、制作课件，课上带大家核对评测结果、比较治理方案。部分助教也是拟邀讲座嘉宾。学员课前读论文和案例、准备作业。研讨时可以向主讲同学提问，导师补充背景，和大家一起检查材料里的假设。" },
      { title: "专题讲座", body: "讲座结合当周主题，讨论模型训练、安全评测和标准如何用于实践。欢迎带着阅读或作业中的问题来交流。具体讲题以课程通知为准。" },
      { title: "北京周末交流", body: "课程后段拟安排线下分享和圆桌，供两个方向的学员交流。时间和地点另行通知。" },
    ],
    finish: "学完你能带走什么",
    finishIntro: "通过研讨和作业，你会练习用证据说明自己对一个 AI 安全问题的判断，并找出下一步值得研究的问题。",
    finishItems: [
      { title: "结课证明", body: "达到结课要求的学员可获得 OCASC 出具的结课证明。" },
      { title: "全额奖学金", body: "课程结束后，教学团队将根据学员的作业质量、研讨贡献和学习进步，在技术安全和前沿治理两个方向各评选一名优秀学员。我们将向两名获奖学员全额返还学费。" },
      { title: "研究与职业路径", body: "课程介绍 MATS Scholars、Anthropic Fellows 等研究项目，也讲如何积累研究经历、准备项目作品。方向匹配且有合适机会时，社区可推荐。录取和招聘由相关机构独立决定。" },
    ],
    curriculumCredit: "部分课纲参考 BlueDot Impact 的公开课程材料。",
    feedbackTitle: "首期学员反馈",
    feedbackNote: "首期中文共学结课问卷，匿名节选。",
    feedbackQuotes: [
      "AI safety 全景介绍，从evaluate到align+control的干预如何搭配使用",
      "整个阅读材料都比较新颖有意思，和我所研究的领域也息息相关",
      "我觉得有关前沿AI发展速度、事件驱动的治理思路、中国治理措施梳理等，都很有价值。",
    ],
    application: "申请流程",
    applicationSteps: [
      { title: "提交申请", body: "在腾讯问卷填写申请，说明参与动机和可投入的时间。" },
      { title: "滚动录取", body: "计划从 1 月 7 日起审核，综合考虑申请背景、关注方向和参与时间。" },
      { title: "接收录取通知", body: "录取及后续安排另行通知。每周上课时间和研讨安排以报名说明及通知为准。" },
    ],
    navLabel: "课程章节",
    home: "首页",
  },
  en: {
    season: "Winter 2026 · Taught in Chinese",
    title: winterCourseBrief.en.title,
    intro: "Read papers, discuss cases and do assignments. Take turns presenting readings, check evidence of model risks with a facilitator, and find a question to pursue.",
    apply: "Open application form",
    applyPlatform: "Tencent Survey · In Chinese · About 10 minutes",
    syllabusLink: "View the syllabus",
    glance: "Course at a glance",
    startLabel: "First session",
    starts: winterCourseBrief.en.starts,
    admissions: winterCourseBrief.en.admissions,
    formatLabel: "Course format",
    format: "Seven weekends online, Beijing time",
    placesLabel: "Planned places",
    places: "About 20 per track, around 40 in total",
    teamHeading: "Who will you learn with?",
    teamNote: "Here are some members of the proposed teaching team. Guests, topics and times are subject to confirmation.",
    study: "What will you study each week?",
    studyIntro: "Choose one track when you apply. Both tracks start with a shared introduction. In Week 6, you’ll read the same case and discuss it separately, focusing on technical methods or the evidence behind a claim.",
    trackNavLabel: "Compare tracks",
    track: [
      {
        id: "track-technical",
        name: "Technical AI Safety",
        summary: "For readers with an ML, computing or maths background. Judge what model evaluations can detect or miss.",
        fit: "For readers with a background in machine learning, computer science or mathematics who want to work on AI safety research or engineering. Use cases from China to judge what model evaluations can detect or miss.",
        stream: "technical",
        weeks: [
          ["Technical challenges in AI safety", "How can an agent learn the wrong goal?"],
          ["Training for safety", "Which behaviours change when people give a model feedback?"],
          ["Detecting and verifying risks", "If a model has a capability, will it always use it?"],
          ["Understanding model internals", "Why did the model give this answer?"],
          ["Constraining AI agents", "When should an agent need human approval to act?"],
          ["AI safety verification: technical methods", "What can a zero-knowledge proof establish?"],
          ["Getting started in research", "How would you turn an open question from an evaluation into a one-page research plan?"],
        ],
      },
      {
        id: "track-governance",
        name: "Frontier AI Governance",
        summary: "For readers interested in frontier AI risk. Compare Chinese standards and regulatory approaches through cases.",
        fit: "For readers interested in frontier AI risk, including people working in policy, law, public affairs or investment. Use cases from China to compare what technical standards and regulations can each address.",
        stream: "governance",
        weeks: [
          ["Where frontier AI stands", "Do the evaluations support the claims in the model card?"],
          ["Who shapes AI development?", "Who enforces the same safety requirement in China, the US and the EU?"],
          ["Governance tools", "How does a team put compliance requirements into practice in a product?"],
          ["Governing faster-moving R&D", "How can China and the US cooperate as AI research accelerates?"],
          ["Current governance debates", "Should model weights be open?"],
          ["AI safety verification: assessing evidence", "What evidence do we need beyond the company’s own tests?"],
          ["Working on AI governance in China", "What could you work on first if you joined a company’s AI governance team?"],
        ],
      },
    ],
    learning: "Course format",
    compare: "Technical safety or frontier governance?",
    exampleTitle: "Week 6 · AI safety verification",
    exampleNote: "Example discussion. Guests and times are subject to confirmation.",
    calendar: "Proposed schedule for Saturdays in 2027, Beijing time. Each chapter lists the proposed teaching team. Guest speakers, talk topics and times are subject to confirmation.",
    breakNote: "No required seminars or assignment deadlines on 6 or 13 February. Sessions are set to resume during the day on 20 February.",
    opening: "Week 1 · Joint introduction led by",
    portraitLabel: "Illustrated portrait",
    placeholderLabel: "Grey silhouette, not a photo",
    scenario: "Suppose a company says, “The model we released today is the same version that passed last week’s safety evaluation.” How would you check?",
    questions: ["How can we compare two versions without disclosing the model weights?", "Who should verify the claim? Is the company’s own report enough?"],
    people: {
      jie: {
        name: "Jie Zhang",
        titles: ["Jie studies frontier AI risks at Shanghai AI Laboratory."],
        note: "He helped develop PACEbench, a benchmark for assessing how well large language models can carry out cyberattacks.",
      },
      gavin: {
        name: "Gavin Sun",
        titles: ["AI safety engineer at a financial services group", "Gavin previously worked at Huawei."],
      },
      yilin: {
        name: "Yilin Huang",
        titles: ["MATS Scholar studying US–China AI governance and coordination"],
        note: "Yilin helped translate and facilitate a Chinese-language course on frontier AI governance.",
      },
      andy: {
        name: "Andy",
        titles: ["PhD, Fudan University", "Previously worked on large model regulation and internet governance in the public sector."],
      },
      liem: {
        name: "Liem Guan (关静同)",
        titles: ["President of the AI Safety Hub at Sciences Po", "Former Research Fellow, CeSIA, France"],
        note: "Helped build a database to track compliance with the Code of Practice under the EU AI Act.",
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
        titles: ["PhD student, Fudan University and Shanghai Innovation Institute", "Studies mechanistic interpretability and alignment in language models."],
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
      zeng: {
        name: "曾承",
        titles: ["Fangcun AI · AI safety solution", "Past course participant"],
      },
    } satisfies Record<Contributor, Profile>,
    learningItems: [
      { title: "Seminars in Chinese", body: "Teaching assistants teach most sessions in both tracks. They select papers and cases, prepare slides, and help participants check evaluation results and compare governance proposals. Some have also been invited to give talks. Read papers and cases and prepare assignments before each seminar. Ask the presenter questions. The facilitator adds context and helps the group examine assumptions." },
      { title: "Guest sessions", body: "Talks link the readings to research and practice in model training, safety evaluation and standards. Bring questions from your readings, assignments or other work. Final talk topics will be announced separately." },
      { title: "A weekend in Beijing", body: "In-person talks and roundtables are planned for both tracks later in the course. The time and venue will be announced once confirmed." },
    ],
    finish: "What you’ll take away",
    finishIntro: "In seminars and assignments, you’ll practise using evidence to explain your judgement on a specific AI safety question and decide what to investigate next.",
    finishItems: [
      { title: "Certificate of completion", body: "OCASC issues a certificate of completion to participants who meet the course requirements." },
      { title: "Full scholarships", body: "After the course, the teaching team will select one participant from each track based on the quality of their assignments, their contributions to seminar discussions and their progress during the course. Both recipients will receive a full tuition refund." },
      { title: "Research and career paths", body: "Learn about MATS Scholars, Anthropic Fellows and other research programmes, and how to build research experience and prepare work samples. OCASC may make referrals when there’s a suitable opportunity and a good fit. Each organisation decides whom to admit or hire." },
    ],
    curriculumCredit: "Parts of the syllabus draw on BlueDot Impact’s public course materials.",
    feedbackTitle: "From our first cohort",
    feedbackNote: "Anonymous excerpts from the end-of-course survey, translated from Chinese.",
    feedbackQuotes: [
      "An overview of AI safety, from evaluation to how interventions like alignment and control work together.",
      "I found the readings fresh and interesting, and closely related to my own research.",
      "I found several things really valuable: the pace of frontier AI development, how specific events can inform governance, and the overview of governance measures in China.",
    ],
    application: "How to apply",
    applicationSteps: [
      { title: "Submit an application", body: "Use Tencent Survey to tell us why you want to join and how much time you can commit." },
      { title: "Rolling admissions", body: "We plan to start reviewing on 7 January. We consider your background, interests and availability." },
      { title: "Admissions notification", body: "Admitted applicants will receive further details. See the application instructions and notices for session times and arrangements." },
    ],
    navLabel: "On this page",
    home: "Home",
  },
} as const;

export function winterCourseMetadata(language: Language): Metadata {
  const en = language === "en";
  const course = winterCourse[language];
  const path = en ? `/en${COURSE_PATH}` : COURSE_PATH;
  const title = en ? `${course.title} | OCASC` : `安澜奇点 · ${course.title} | OCASC`;
  const image = en ? OG_IMAGE_EN : OG_IMAGE;
  return {
    title,
    description: course.intro,
    alternates: { canonical: path, languages: { "zh-CN": COURSE_PATH, en: `/en${COURSE_PATH}` } },
    openGraph: { title, description: course.intro, url: `${SITE_URL}${path}`, siteName: "OCASC", type: "website", locale: en ? "en_US" : "zh_CN", images: [image] },
    twitter: { card: "summary_large_image", title, description: course.intro, images: [image.url] },
  };
}
