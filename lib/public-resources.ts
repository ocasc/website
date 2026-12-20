const links = {
  rob: "https://www.youtube.com/c/RobertMilesAI/videos",
  context: "https://www.youtube.com/channel/UCwicfou4Ewu-koikmga-bEg",
  book: "https://www.hachettebookgroup.com/titles/eliezer-yudkowsky/if-anyone-builds-it-everyone-dies/9780316595643/",
};

const bookTitle = "If Anyone Builds It, Everyone Dies";

export const publicResources = {
  zh: {
    navLabel: "资源分类",
    professional: "专业进阶",
    public: "公众入门",
    title: "认识 AI 安全",
    lede: "从视频和书开始，了解 AI 为什么有时会做出意料之外的事，以及为什么有研究者担心更强的 AI 会失控。",
    groups: [
      {
        title: "视频",
        rows: [
          { name: "Robert Miles AI Safety", kind: "英文视频 · YouTube", note: "用游戏等例子讲解：为什么 AI 达到了评分指标，却没完成设计者真正想要的任务？", url: links.rob },
          { name: "AI In Context", kind: "英文视频 · YouTube", note: "从实际事件和行业变化讲起，了解先进 AI 带来的机会和风险。", url: links.context },
        ],
      },
      {
        title: "书籍",
        rows: [
          { name: bookTitle, kind: "英文书籍", note: "Eliezer Yudkowsky 和 Nate Soares 面向大众写的书，解释他们为什么认为超人类 AI 可能带来人类灭绝风险。", url: links.book },
        ],
      },
    ],
  },
  en: {
    navLabel: "Resource categories",
    professional: "Professional pathways",
    public: "Public introductions",
    title: "Understanding AI safety",
    lede: "Start with a video or a book to see why AI can behave in unexpected ways, and why some researchers worry that more capable systems could escape human control.",
    groups: [
      {
        title: "Videos",
        rows: [
          { name: "Robert Miles AI Safety", kind: "English video · YouTube", note: "Games and other examples show how AI can hit a target while missing the point of the task.", url: links.rob },
          { name: "AI In Context", kind: "English video · YouTube", note: "Stories about real events and industry developments that put advanced AI’s benefits and risks in context.", url: links.context },
        ],
      },
      {
        title: "Books",
        rows: [
          { name: bookTitle, kind: "English book", note: "Eliezer Yudkowsky and Nate Soares explain for a general audience why they believe superhuman AI could pose an extinction risk.", url: links.book },
        ],
      },
    ],
  },
};
