import type { Metadata } from "next";
import type { Language } from "@/lib/i18n";
import { OG_IMAGE, OG_IMAGE_EN, SITE_URL } from "@/lib/site";

import { COURSE_PATH, winterCourseBrief } from "@/lib/winter-course-brief";

export { COURSE_DEADLINE, COURSE_PATH, COURSE_START } from "@/lib/winter-course-brief";
export const COURSE_FORM = "https://wj.qq.com/s2/29060585/7ri2/";

// Source: OCASC winter course brief, Feishu Hbj0dcotYo2nttx8ONkcXZgsnIc, revision 331.
// This is the public course overview. Keep tentative names, portraits and payment details off the site.
export const winterCourse = {
  zh: {
    season: "2026 冬季 · 中文小班研讨",
    title: winterCourseBrief.zh.title,
    intro: "六周读论文、讨论案例、做作业。选择技术安全或前沿治理方向，和导师及同学一起练习用证据判断模型风险，找到一个值得继续研究的问题。",
    apply: "填写报名表",
    applyPlatform: "腾讯问卷 · 约 10 分钟，建议在电脑上填写",
    syllabusLink: "查看六周课纲",
    glance: "课程安排",
    startLabel: "开课日期",
    starts: winterCourseBrief.zh.starts,
    deadlineLabel: "申请截止",
    deadline: winterCourseBrief.zh.deadline,
    timeZone: winterCourseBrief.zh.timeZone,
    formatLabel: "形式",
    format: "六周 · 北京时间周末线上",
    placesLabel: "计划名额",
    places: "每方向约 20 人",
    study: "两条学习方向",
    studyIntro: "选择一个方向参加六周研讨。技术方向把国内模型评测案例带进课堂；治理方向结合国内技术标准和监管实践，比较不同制度的做法。",
    trackNavLabel: "比较学习方向",
    track: [
      {
        id: "track-technical",
        name: "技术安全",
        summary: "适合有机器学习、计算机或数学基础的读者。学习模型评测、对齐与可解释性。",
        fit: "适合有机器学习、计算机或数学基础，希望参与 AI 安全研究和工程实践的读者。",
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
        summary: "适合关注前沿 AI 风险的读者。比较技术标准、监管实践与治理方案。",
        fit: "适合关注前沿 AI 风险的读者，也欢迎有政策、法律、公共事务或投资背景的从业者。",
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
    learning: "六周怎么学",
    speakersTitle: "拟邀讲者",
    speakersIntro: "每周专题讲座邀请来自研究和产业一线的讲者。讲者与讲题以最终确认为准。",
    placeholderLabel: "灰色头像占位，非本人照片",
    portraitLabel: "讲者插画头像",
    speakerTracks: [
      ["技术安全", [
        ["Tricia", "模型训练与对齐方法", "seed-v4", ["前 ByteDance Seed 团队成员"]],
        ["Vincent", "AI 滥用与网络安全风险评测", "deepmind-cel", ["Google DeepMind Staff Research Engineer"]],
        ["李光辉", "智能体安全防护与实践案例", "branematrix-2019-v3", ["布兰矩阵创始人兼 CEO", "曾任腾讯科恩实验室安全产品经理"]],
        ["Pascal Berrang", "AI 安全核验与零知识证明", "birmingham-cel", ["伯明翰大学计算机安全副教授", "新加坡 AI 安全中心（SASH）AI 核验技术负责人"]],
        ["Xin Cynthia Chen", "大模型安全约束与评测", "eth-cel", ["苏黎世联邦理工学院博士研究生"]],
      ]],
      ["前沿治理", [
        ["Sarah Sun", "技术安全与前沿治理课程导论", "ocasc-cel", ["牛津大学马丁学院 AI 治理研究成员", "安澜奇点联合创始人"]],
        ["宋雨鑫", "AI验证与治理", "tsinghua-cel", ["清华大学人工智能国际治理研究院助理研究员", "清华大学公共管理学院博士后"]],
        ["神秘嘉宾", "大模型企业合规落地", null, ["大模型公司合规负责人"]],
        ["曾承", "AI 治理的业界落地经验", "fangcun-v3", ["方寸跃迁", "往期课程学员"]],
      ]],
    ],
    learningItems: [
      { title: "中文小班研讨", body: "课前阅读论文与案例、准备作业。研讨时，学员轮流讲解材料，其他人提问；导师补充背景，和大家一起核对证据和假设。" },
      { title: "每周专题讲座", body: "围绕当周主题，讨论模型训练、安全评测及标准如何落实到实践。学员可以带着阅读和作业中的问题参加交流。具体讲题和出席安排以确认后的通知为准。" },
      { title: "北京周末交流", body: "课程后段计划安排线下分享与圆桌，供两个方向的学员交流。具体时间、地点和参访安排另行通知。" },
    ],
    finish: "结课之后",
    finishIntro: "六周结束时，你可以用作业整理自己对一个安全问题的判断，并列出下一步想验证的假设或想做的研究。",
    finishItems: [
      { title: "结课证明", body: "达到结课要求的学员可获得 OCASC 出具的结课证明。" },
      { title: "研究与职业路径", body: "课程会介绍 MATS Scholars、Anthropic Fellows 等研究项目，以及怎样准备研究经历与项目作品。方向匹配且有合适机会时，社区可提供推荐；录取和招聘由相关机构独立决定。" },
    ],
    background: "从夏季共学到冬季课程",
    backgroundText: "2026 年夏天，OCASC 参照 BlueDot Impact 的 AI Safety Fundamentals 公开材料，独立组织了中文共学。冬季课程延续课前阅读、小班讨论和作业，增加了专题讲座，并补充国内的安全评测和治理案例。",
    application: "申请流程",
    applicationIntro: "报名时选择技术安全或前沿治理方向，写清相关经历、你关心的问题，以及这门课与你下一步学习或工作的关系。还没确定研究方向，也可以结合一个具体问题来申请。",
    applicationSteps: [
      { title: "提交申请", body: "通过腾讯问卷填写信息，说明参与动机和能投入的时间。" },
      { title: "滚动审核", body: "计划从 1 月 7 日起审核，综合考虑申请背景、关注方向和参与时间。" },
      { title: "接收录取通知", body: "录取及后续安排将另行通知。每周上课时间和具体研讨安排以报名说明及通知为准。" },
    ],
    navLabel: "课程章节",
    home: "首页",
  },
  en: {
    season: "Winter 2026 · Taught in Chinese",
    title: winterCourseBrief.en.title,
    intro: "Six weeks of papers, case studies and assignments. Join a small group in Technical AI Safety or Frontier AI Governance to assess the evidence for model risks and find a question worth pursuing.",
    apply: "Open application form",
    applyPlatform: "Tencent Survey · In Chinese · About 10 minutes",
    syllabusLink: "View the six-week syllabus",
    glance: "Course at a glance",
    startLabel: "First session",
    starts: winterCourseBrief.en.starts,
    deadlineLabel: "Deadline",
    deadline: winterCourseBrief.en.deadline,
    timeZone: winterCourseBrief.en.timeZone,
    formatLabel: "Format",
    format: "Six weeks · Online on weekends",
    placesLabel: "Group size",
    places: "Around 20 participants per track",
    study: "Choose your track",
    studyIntro: "Join one track for the six weeks. The technical track studies evaluations of models developed in China. The governance track compares approaches across jurisdictions alongside Chinese technical standards and regulatory practice.",
    trackNavLabel: "Compare tracks",
    track: [
      {
        id: "track-technical",
        name: "Technical AI Safety",
        summary: "For readers with an ML, computing or maths background. Study model evaluation, alignment and interpretability.",
        fit: "For readers with a background in machine learning, computer science or mathematics who want to work on AI safety research or engineering.",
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
        summary: "For readers interested in frontier AI risk. Compare technical standards, regulatory practice and governance tools.",
        fit: "For readers interested in frontier AI risk, including people working in policy, law, public affairs or investment.",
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
    learning: "How the course works",
    speakersTitle: "Proposed guest speakers",
    speakersIntro: "Weekly guest sessions feature speakers from research and industry. Speakers and topics are subject to confirmation.",
    placeholderLabel: "Gray placeholder silhouette, not a photo of the speaker",
    portraitLabel: "Illustrated speaker portrait",
    speakerTracks: [
      ["Technical AI Safety", [
        ["Tricia", "Model training and alignment methods", "seed-v4", ["Former ByteDance Seed team member"]],
        ["Vincent", "Evaluating AI misuse and cybersecurity risks", "deepmind-cel", ["Google DeepMind Staff Research Engineer"]],
        ["李光辉", "Agent safety: practical examples and safeguards", "branematrix-2019-v3", ["Founder and CEO, BraneMatrix", "Former Security Product Manager, Tencent Keen Security Lab"]],
        ["Pascal Berrang", "AI safety verification and zero-knowledge proofs", "birmingham-cel", ["Associate Professor of Computer Security, University of Birmingham", "Lead Researcher, Verification (SASH)"]],
        ["Xin Cynthia Chen", "Safety constraints and evaluations for large models", "eth-cel", ["PhD student, ETH Zurich"]],
      ]],
      ["Frontier AI Governance", [
        ["Sarah Sun", "Introduction to technical AI safety and frontier AI governance", "ocasc-cel", ["Research Affiliate, Oxford Martin AI Governance Initiative", "Co-founder, Beijing Anlan Singularity Technology Co., Ltd."]],
        ["宋雨鑫", "AI verification and governance", "tsinghua-cel", ["Assistant Researcher, Institute for AI International Governance, Tsinghua University", "Postdoctoral Researcher, School of Public Policy and Management, Tsinghua University"]],
        ["Mystery guest", "Putting AI compliance into practice", null, ["Compliance Lead at an LLM Company"]],
        ["曾承", "Putting AI governance into practice in industry", "fangcun-v3", ["Fangcun AI", "Past course participant"]],
      ]],
    ],
    learningItems: [
      { title: "Small-group seminars", body: "Read papers and cases and prepare assignments before each session. Participants take turns presenting the readings. The facilitator adds context and helps the group examine the evidence and assumptions." },
      { title: "Weekly guest sessions", body: "Sessions connect the readings to research and practice, from model training and safety evaluation to applying standards. Participants can bring questions from their work. Topics and speakers are subject to confirmation." },
      { title: "A weekend in Beijing", body: "An in-person exchange with talks and roundtables is planned for participants from both tracks. Timing, location and any visits will be announced once confirmed." },
    ],
    finish: "After the course",
    finishIntro: "By the end of six weeks, you can use your assignments to make a case about an AI safety question and explain what evidence you would look for next.",
    finishItems: [
      { title: "Certificate of completion", body: "OCASC issues a certificate of completion to participants who meet the course requirements." },
      { title: "Research and career paths", body: "The course introduces programmes such as MATS Scholars and Anthropic Fellows and discusses how to prepare research experience and work samples. OCASC may make referrals where there is a good fit. Each organisation makes its own admissions and hiring decisions." },
    ],
    background: "From the summer reading group to the winter course",
    backgroundText: "In summer 2026, OCASC independently ran a Chinese-language study group drawing on BlueDot Impact’s public AI Safety Fundamentals materials. The winter course retains the readings, small-group discussion and assignments, and adds guest sessions and more examples from Chinese evaluation and governance practice.",
    application: "How to apply",
    applicationIntro: "Choose Technical AI Safety or Frontier AI Governance. Describe your experience, the questions you care about and how the course fits your next step. If you have not settled on a research direction, start with a specific question you would like to explore.",
    applicationSteps: [
      { title: "Submit an application", body: "Use the Tencent Survey form to describe your motivation and the time you can commit." },
      { title: "Rolling review", body: "We plan to start reviewing on 7 January. We consider your background, interests and availability." },
      { title: "Admissions notification", body: "Applicants who are offered a place will receive further details. See the application instructions and notices for session times and arrangements." },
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
