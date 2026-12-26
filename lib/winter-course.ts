import type { Metadata } from "next";
import type { Language } from "@/lib/i18n";
import { OG_IMAGE, OG_IMAGE_EN, SITE_URL } from "@/lib/site";

import { COURSE_PATH, winterCourseBrief } from "@/lib/winter-course-brief";

export { COURSE_PATH, COURSE_START } from "@/lib/winter-course-brief";
export const COURSE_FORM = "https://wj.qq.com/s2/29060585/7ri2/";

// Source: OCASC winter course brief, Feishu Hbj0dcotYo2nttx8ONkcXZgsnIc, revision 331.
// This is the public course overview. Keep tentative names, portraits and payment details off the site.
export const winterCourse = {
  zh: {
    season: "2026 冬季 · 中文小班研讨",
    title: winterCourseBrief.zh.title,
    intro: "读论文、讨论案例、做作业。学员轮流讲解材料，和导师一起核对证据，判断模型风险，找出值得研究的问题。",
    apply: "填写报名表",
    applyPlatform: "腾讯问卷 · 约 10 分钟",
    syllabusLink: "查看六周课纲",
    glance: "课程安排",
    startLabel: "开课日期",
    starts: winterCourseBrief.zh.starts,
    admissions: winterCourseBrief.zh.admissions,
    formatLabel: "课程形式",
    format: "六周 · 北京时间周末线上",
    placesLabel: "计划名额",
    places: "每方向约 20 人，共约 40 人",
    study: "两条学习方向",
    studyIntro: "选择一个方向参加六周研讨。",
    trackNavLabel: "比较学习方向",
    track: [
      {
        id: "track-technical",
        name: "技术安全",
        summary: "适合有机器学习、计算机或数学基础的读者。判断模型评测能发现什么、可能漏掉什么。",
        fit: "适合有机器学习、计算机或数学基础，希望参与 AI 安全研究和工程实践的读者。结合国内案例，判断模型评测能发现什么、可能漏掉什么。",
        weeks: [
          ["AI 安全的技术挑战", "了解对齐、评测、可解释性和控制分别在解决什么问题。"],
          ["如何训练一个安全的模型", "比较数据过滤、基于人类反馈的强化学习和可扩展监督，了解各自的局限。"],
          ["如何检测与核验危险", "结合 DeepSeek 等案例，判断安全评测能发现什么、可能漏掉什么。"],
          ["理解模型内部机制", "阅读可解释性研究，判断证据能在多大程度上解释模型行为。"],
          ["约束智能体行为", "学习 AI Control，讨论监督和权限限制在什么条件下能减少危害。"],
          ["开始参与研究", "结合自己的背景选定研究问题，了解如何参与研究项目与开源工作。"],
        ],
      },
      {
        id: "track-governance",
        name: "前沿治理",
        summary: "适合关注前沿 AI 风险的读者。结合案例比较国内标准和监管做法。",
        fit: "适合关注前沿 AI 风险的读者，也欢迎有政策、法律、公共事务或投资背景的从业者。结合国内案例，比较技术标准和监管措施各能解决什么问题。",
        weeks: [
          ["前沿 AI 发展到了哪里", "阅读能力声明与评测报告，区分已有证据、预测和未解问题。"],
          ["谁能影响 AI 的发展", "分析政府、企业与研究机构可以做什么，讨论政策在什么时候可能产生影响。"],
          ["有哪些治理方案", "比较技术标准、国内监管和国际机制的目标、前提与实施难点。"],
          ["研发提速带来的治理挑战", "讨论研发节奏变化后，监测高风险研发及采取干预措施有哪些难点。"],
          ["治理中的主要争议", "结合中美欧的制度差异，分析开放权重、发展速度和国际核验的争议。"],
          ["在中国参与 AI 安全治理", "结合公共部门、科研院所、高校与企业的实际工作，找到可参与的方向。"],
        ],
      },
    ],
    learning: "课程形式",
    taTitle: "课程助教",
    taPlaceholderLabel: "灰色头像占位，非本人照片",
    taPortraitLabel: "助教插画头像",
    taTracks: [
      ["技术安全", [
        ["张杰", "他参与开发的 PACEbench 用于评测大语言模型的网络攻击能力。", "ta-technical-01-cel", ["在上海人工智能实验室研究前沿 AI 风险。"]],
        ["Gavin Sun", "曾任职于华为。", "ta-technical-02-cel", ["某金融集团 AI 安全工程师"]],
      ]],
      ["前沿治理", [
        ["黄艺琳", "曾参与前沿 AI 治理课程的中文翻译，并带领学员研讨。", "ta-governance-01-cel", ["MATS Scholar，研究中美 AI 治理与协调。"]],
        ["Andy", "曾在公共部门从事大模型监管与互联网治理工作，关注 AI 治理研究与实务。", null, ["复旦大学博士"]],
        ["关静同（Liem Guan）", "曾任法国人工智能安全中心（CeSIA）Research Fellow，参与欧盟《人工智能法》配套行为准则的合规追踪研究。", "ta-governance-03-cel", ["巴黎政治学院 AI Safety Hub 主席"]],
      ]],
    ],
    speakersTitle: "讲座嘉宾",
    speakersIntro: "研究者和从业者将在专题讲座中分享他们的研究和实践经验。",
    placeholderLabel: "灰色头像占位，非本人照片",
    portraitLabel: "讲者插画头像",
    speakerTracks: [
      ["技术安全", [
        ["Vincent", "AI 滥用与网络安全风险评测", "deepmind-cel", ["Google DeepMind Staff Research Engineer"]],
        ["李光辉", "智能体安全防护与实践案例", "branematrix-2019-v3", ["布兰矩阵创始人兼 CEO", "曾任腾讯科恩实验室安全产品经理"]],
        ["Tricia", "模型训练与对齐方法", "seed-rose-v5", ["前 ByteDance Seed 团队成员"]],
        ["Pascal Berrang", "AI 安全核验与零知识证明", "birmingham-cel", ["伯明翰大学计算机安全副教授", "新加坡 AI 安全中心（SASH）AI 核验技术负责人"]],
        ["Xin Cynthia Chen", "大模型安全约束与评测", "eth-cel", ["苏黎世联邦理工学院博士研究生", "Solaris Research 联合创始人"]],
        ["吴家兴", "研究语言模型的机制可解释性和对齐。", "guest-technical-06-cel", ["复旦大学、上海创智学院博士生"]],
      ]],
      ["前沿治理", [
        ["Sarah Sun", "技术安全与前沿治理课程导论", "ocasc-cel", ["牛津大学马丁学院 AI 治理研究成员", "安澜奇点CEO", "国际安全与伦理人工智能协会（IASEAI）成员机构活动工作组联合主席"]],
        ["宋雨鑫", "AI验证与治理", "tsinghua-cel", ["清华大学人工智能国际治理研究院助理研究员", "清华大学公共管理学院博士后"]],
        ["Scott", "大模型企业合规落地", null, ["大模型公司合规负责人"]],
        ["曾承", "AI 治理的业界落地经验", "fangcun-v3", ["方寸跃迁 · AI safety solution", "往期课程学员"]],
      ]],
    ],
    learningItems: [
      { title: "中文小班研讨", body: "助教参与选编阅读材料和制作课件。学员课前读论文和案例、准备作业。研讨时可以向主讲同学提问，导师补充背景，和大家一起检查材料里的假设。" },
      { title: "每周专题讲座", body: "讲座结合当周主题，讨论模型训练、安全评测和标准如何用于实践。欢迎带着阅读或作业中的问题来交流。具体讲题以课程通知为准。" },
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
    syllabusLink: "View the six-week syllabus",
    glance: "Course at a glance",
    startLabel: "First session",
    starts: winterCourseBrief.en.starts,
    admissions: winterCourseBrief.en.admissions,
    formatLabel: "Course format",
    format: "6 weeks · Online on weekends, Beijing time",
    placesLabel: "Planned places",
    places: "About 20 per track, around 40 in total",
    study: "Choose your track",
    studyIntro: "Choose one track for all six weeks.",
    trackNavLabel: "Compare tracks",
    track: [
      {
        id: "track-technical",
        name: "Technical AI Safety",
        summary: "For readers with an ML, computing or maths background. Judge what model evaluations can detect or miss.",
        fit: "For readers with a background in machine learning, computer science or mathematics who want to work on AI safety research or engineering. Use cases from China to judge what model evaluations can detect or miss.",
        weeks: [
          ["Technical challenges in AI safety", "Learn what alignment, evaluation, interpretability and control each aim to address."],
          ["Training for safety", "Compare data filtering, reinforcement learning from human feedback and scalable oversight, including their limits."],
          ["Detecting and verifying risks", "Use cases including DeepSeek to ask what safety evaluations can detect and what they might miss."],
          ["Understanding model internals", "Read interpretability research and judge how well its evidence explains model behaviour."],
          ["Constraining AI agents", "Study AI Control and the conditions under which oversight and restricted permissions can reduce harm."],
          ["Getting started in research", "Frame a research question that fits your background and explore ways to contribute to research and open-source projects."],
        ],
      },
      {
        id: "track-governance",
        name: "Frontier AI Governance",
        summary: "For readers interested in frontier AI risk. Compare Chinese standards and regulatory approaches through cases.",
        fit: "For readers interested in frontier AI risk, including people working in policy, law, public affairs or investment. Use cases from China to compare what technical standards and regulations can each address.",
        weeks: [
          ["Where frontier AI stands", "Read capability claims and evaluations to separate evidence, forecasts and open questions."],
          ["Who shapes AI development?", "Examine what governments, companies and researchers can do, and when policy might make a difference."],
          ["Governance tools", "Compare the aims, requirements and practical hurdles of standards, domestic regulation and international mechanisms."],
          ["Governing faster-moving R&D", "Discuss the practical challenges of monitoring and intervening as the pace of higher-risk research changes."],
          ["Current governance debates", "Compare views on open weights, the pace of development and international verification across China, the US and the EU."],
          ["Working on AI governance in China", "Explore where to contribute through the work of public bodies, research institutes, universities and firms."],
        ],
      },
    ],
    learning: "Course format",
    taTitle: "Teaching assistants",
    taPlaceholderLabel: "Gray placeholder silhouette, not a photo of the teaching assistant",
    taPortraitLabel: "Illustrated teaching assistant portrait",
    taTracks: [
      ["Technical AI Safety", [
        ["Jie Zhang", "He helped develop PACEbench, a benchmark for assessing how well large language models can carry out cyberattacks.", "ta-technical-01-cel", ["Jie studies frontier AI risks at Shanghai AI Laboratory."]],
        ["Gavin Sun", "Gavin previously worked at Huawei.", "ta-technical-02-cel", ["AI safety engineer at a financial services group"]],
      ]],
      ["Frontier AI Governance", [
        ["Yilin Huang", "Yilin helped translate and facilitate a Chinese-language course on frontier AI governance.", "ta-governance-01-cel", ["MATS Scholar studying US–China AI governance and coordination"]],
        ["Andy", "Andy previously worked in the public sector on the regulation of large AI models and internet governance. He focuses on AI governance research and practice.", null, ["PhD, Fudan University"]],
        ["Liem Guan (关静同)", "As a research fellow at CeSIA in France, he helped build a database to track compliance with the Code of Practice under the EU AI Act.", "ta-governance-03-cel", ["President of the AI Safety Hub at Sciences Po"]],
      ]],
    ],
    speakersTitle: "Guest speakers",
    speakersIntro: "In the guest sessions, researchers and practitioners will share what they’ve learned in their work.",
    placeholderLabel: "Gray placeholder silhouette, not a photo of the speaker",
    portraitLabel: "Illustrated speaker portrait",
    speakerTracks: [
      ["Technical AI Safety", [
        ["Vincent", "Evaluating AI misuse and cybersecurity risks", "deepmind-cel", ["Google DeepMind Staff Research Engineer"]],
        ["李光辉", "Agent safety: practical examples and safeguards", "branematrix-2019-v3", ["Founder and CEO, BraneMatrix", "Former Security Product Manager, Tencent Keen Security Lab"]],
        ["Tricia", "Model training and alignment methods", "seed-rose-v5", ["Former ByteDance Seed team member"]],
        ["Pascal Berrang", "AI safety verification and zero-knowledge proofs", "birmingham-cel", ["Associate Professor of Computer Security, University of Birmingham", "Lead Researcher, Verification (SASH)"]],
        ["Xin Cynthia Chen", "Safety constraints and evaluations for large models", "eth-cel", ["PhD student, ETH Zurich", "Co-founder, Solaris Research"]],
        ["Jiaxing Wu", "Studies mechanistic interpretability and alignment in language models.", "guest-technical-06-cel", ["PhD student, Fudan University and Shanghai Innovation Institute"]],
      ]],
      ["Frontier AI Governance", [
        ["Sarah Sun", "Introduction to technical AI safety and frontier AI governance", "ocasc-cel", ["Research Affiliate, Oxford Martin AI Governance Initiative", "CEO, Beijing Anlan Singularity Technology Co., Ltd.", "Co-chair, Affiliate Programming Working Group, IASEAI"]],
        ["宋雨鑫", "AI verification and governance", "tsinghua-cel", ["Assistant Researcher, Institute for AI International Governance, Tsinghua University", "Postdoctoral Researcher, School of Public Policy and Management, Tsinghua University"]],
        ["Scott", "Putting AI compliance into practice", null, ["Compliance Lead at an LLM Company"]],
        ["曾承", "Putting AI governance into practice in industry", "fangcun-v3", ["Fangcun AI · AI safety solution", "Past course participant"]],
      ]],
    ],
    learningItems: [
      { title: "Small-group seminars", body: "Teaching assistants help select readings and prepare slides. Read papers and cases and prepare assignments before each seminar. Ask the presenter questions. The facilitator adds context and helps the group examine assumptions." },
      { title: "Weekly guest sessions", body: "Talks link the readings to research and practice in model training, safety evaluation and standards. Bring questions from your readings, assignments or other work. Final talk topics will be announced separately." },
      { title: "A weekend in Beijing", body: "In-person talks and roundtables are planned for both tracks later in the course. The time and venue will be announced once confirmed." },
    ],
    finish: "What you’ll take away",
    finishIntro: "In seminars and assignments, you’ll practise using evidence to explain your judgement on a specific AI safety question and decide what to investigate next.",
    finishItems: [
      { title: "Certificate of completion", body: "OCASC issues a certificate of completion to participants who meet the course requirements." },
      { title: "Full scholarships", body: "After the course, the teaching team will select one participant from each track based on the quality of their assignments, their contributions to seminar discussions and their progress over the six weeks. Both recipients will receive a full tuition refund." },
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
