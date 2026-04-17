import { type Moment, type PrivacyReview, type VideoProject } from "@/lib/types";

type LocalizedMomentCopy = {
  title?: string;
  reason?: string;
  suggestedCaption?: string;
  suggestedAction?: string;
  privacyReview?: {
    issues?: string[];
    recommendation?: string;
  };
};

type LocalizedProjectCopy = {
  title?: string;
  summary?: string;
  tags?: string[];
  moments?: Record<string, LocalizedMomentCopy>;
};

const zhCopy: Record<string, LocalizedProjectCopy> = {
  "international-chat-demo": {
    title: "国际聊天 Demo",
    summary:
      "这段国际随机聊天里最有价值的内容来自破冰玩笑、文化差异互动，以及 03:12–03:48 一段非常适合短视频传播的情绪转折。",
    tags: ["搞笑", "轻松互动", "对话感", "双语"],
    moments: {
      m_chat_01: {
        title: "口音玩笑很快就接住了气氛",
        reason: "这段笑点起得快、反应即时，而且不依赖太多上下文，适合直接剪成短视频开头。",
        suggestedCaption: "才聊几十秒，气氛就已经开始对了。",
        suggestedAction: "适合做 25 到 30 秒的开场片段，用来证明这段聊天从一开始就有趣。",
        privacyReview: {
          issues: ["两位说话人的面部都清晰可见，但片段里没有明显隐私信息。"],
          recommendation: "可直接发布，配标准字幕即可。",
        },
      },
      m_chat_02: {
        title: "文化差异的话题突然变得很好玩",
        reason: "这一段问答结构很清晰，双方反应自然，观众即使没看完整视频也能立刻理解看点。",
        suggestedCaption: "一个普通问题，结果把气氛聊甜了。",
        suggestedAction: "建议加一个强一点的首句字幕，因为真正的情绪回报发生在回答落下的那一刻。",
        privacyReview: {
          issues: ["片段中双方都持续出镜。"],
          recommendation: "保留双人同框，并使用中英双语字幕提升理解度。",
        },
      },
      m_chat_03: {
        title: "这段暧昧互动最适合做主推片段",
        reason: "这里同时出现了互相接梗、一起笑场和明显的情绪升温，观众能立刻感知到“气氛变了”。",
        suggestedCaption: "聊天从这一秒开始不再只是普通尬聊。",
        suggestedAction: "把它作为主推片段最合适，再围绕它延展其他补充内容。",
        privacyReview: {
          issues: ["对方脸部清晰可见。", "一句台词轻微提到了所在城市。"],
          recommendation: "发布前建议弱化地点信息，画面尽量裁到反应和表情上。",
        },
      },
      m_chat_04: {
        title: "结尾 callback 让整段更完整",
        reason: "虽然爆点不如前几个片段强，但它给前面的梗做了呼应，会让观众觉得整段聊天更有完成度。",
        suggestedCaption: "结尾这句 callback 让整段像设计过一样完整。",
        suggestedAction: "更适合作为第二条后劲片段，或者拼到主片段后面形成更长剪辑。",
        privacyReview: {
          issues: ["没有明显个人隐私信息被提到。"],
          recommendation: "很适合做较柔和的 follow-up 内容或合集收尾。",
        },
      },
    },
  },
  "podcast-interview-demo": {
    title: "播客访谈 Demo",
    summary:
      "这期访谈最适合切成两类内容：一类是 04:06–04:42 这种“踩坑故事”型高留存片段，另一类是 07:18–07:56 这种可收藏的方法论片段。",
    tags: ["播客", "创始人", "产品洞察", "故事驱动"],
    moments: {
      m_podcast_01: {
        title: "创始人讲清楚了第一个关键洞察",
        reason: "这一段表达很紧凑，信息密度高，而且几乎不需要额外上下文就能单独成立。",
        suggestedCaption: "真正改变路线的，往往不是更多功能，而是更清楚的问题。",
        suggestedAction: "如果你想做观点型切条，这一段是最干净的起点。",
        privacyReview: {
          issues: ["没有出现私人数据或敏感业务信息。"],
          recommendation: "适合直接做价值型发布内容。",
        },
      },
      m_podcast_02: {
        title: "这段失败故事最能带动停留",
        reason: "主持人的反应和嘉宾的自我揭露形成了强烈对比，很适合短视频里常见的“先高能，后总结”结构。",
        suggestedCaption: "纸面上看起来很聪明，用户却根本不买单。",
        suggestedAction: "建议把失败揭示和主持人反应都保留下来，这样更容易提高完播。",
        privacyReview: {
          issues: ["没有提到具体人名、数字或机密案例。"],
          recommendation: "很适合做 TikTok 或 Shorts 的强钩子内容。",
        },
      },
      m_podcast_03: {
        title: "这一段三步框架最适合被收藏",
        reason: "片段不是单纯观点，而是一个可复用的结构化方法，所以更容易产生“保存以后再看”的行为。",
        suggestedCaption: "这一期最值得记下来的，反而是这套最简单的框架。",
        suggestedAction: "建议把字幕做成 1-2-3 的编号结构，让它更像一段可复用方法论。",
        privacyReview: {
          issues: ["没有识别到明显风险。"],
          recommendation: "适合做收藏导向的知识切条。",
        },
      },
      m_podcast_04: {
        title: "主持人的瞬间反应适合做预告",
        reason: "这段更像 teaser 而不是完整内容，但情绪反应足够强，能把观众引回完整访谈。",
        suggestedCaption: "你能直接听出来，主持人是在这一秒反应过来的。",
        suggestedAction: "更适合作为引流预告，而不是单独承载完整观点。",
        privacyReview: {
          issues: ["没有识别到明显风险。"],
          recommendation: "适合当作 trailer 式短片使用。",
        },
      },
    },
  },
  "lecture-demo": {
    title: "课程讲解 Demo",
    summary:
      "这段课程内容里，最适合产品化展示的是“抽象概念如何被翻译成可用片段”的过程，其中 08:22–09:02 的案例解释最容易传播。",
    tags: ["课程", "研究导向", "知识型", "值得收藏"],
    moments: {
      m_lecture_01: {
        title: "开场定义讲得非常清楚",
        reason: "这段在很短时间里把核心概念讲明白了，适合做单独传播的知识型短视频。",
        suggestedCaption: "整堂课里最清楚的定义，几乎就在这一段。",
        suggestedAction: "适合做知识开场片段，标题可以直接围绕“1 分钟理解概念”来写。",
        privacyReview: {
          issues: ["没有隐私风险。"],
          recommendation: "建议用更醒目的标题式字幕，增强收藏价值。",
        },
      },
      m_lecture_02: {
        title: "方法对比在这里最容易理解",
        reason: "教授使用了很标准的 A/B 对比结构，观众能很快分清两个概念之间的边界。",
        suggestedCaption: "很多人卡住的区别，其实 30 秒就能说清。",
        suggestedAction: "建议用左右对照字幕，把差异做成一眼能懂的比较结构。",
        privacyReview: {
          issues: ["没有隐私风险。"],
          recommendation: "保留对比画面或 slide，会让内容更容易被保存。",
        },
      },
      m_lecture_03: {
        title: "这个具体例子让理论一下就懂了",
        reason: "当抽象理论落到具体视频例子上时，传播门槛会明显下降，这也是整堂课最适合剪出来的一段。",
        suggestedCaption: "例子一出来，抽象理论马上就不抽象了。",
        suggestedAction: "把例子问题放到第一句字幕里，会让观众更愿意继续看下去。",
        privacyReview: {
          issues: ["没有识别到明显风险。"],
          recommendation: "非常适合做收藏向知识切条。",
        },
      },
      m_lecture_04: {
        title: "结尾总结更适合做金句片段",
        reason: "这段不像案例那么强，但很适合作为课程的总结性表达，方便做成语录式传播。",
        suggestedCaption: "如果只记住一句话，这一段最值得留下来。",
        suggestedAction: "可以单独做成收尾金句，也可以拼在案例片段后面增强完整度。",
        privacyReview: {
          issues: ["没有隐私风险。"],
          recommendation: "适合做结尾型或语录型内容。",
        },
      },
    },
  },
};

function mergePrivacyReview(base: PrivacyReview, override?: LocalizedMomentCopy["privacyReview"]): PrivacyReview {
  return {
    ...base,
    issues: override?.issues ?? base.issues,
    recommendation: override?.recommendation ?? base.recommendation,
  };
}

export function getProjectDisplay(project: VideoProject) {
  const override = zhCopy[project.id];

  return {
    title: override?.title ?? project.title,
    summary: override?.summary ?? project.summary,
    tags: override?.tags ?? project.tags,
  };
}

export function getMomentDisplay(projectId: string, moment: Moment) {
  const override = zhCopy[projectId]?.moments?.[moment.id];

  return {
    title: override?.title ?? moment.title,
    reason: override?.reason ?? moment.reason,
    suggestedCaption: override?.suggestedCaption ?? moment.suggestedCaption,
    suggestedAction: override?.suggestedAction ?? moment.suggestedAction,
    bestUseCase: moment.bestUseCase,
    privacyReview: mergePrivacyReview(moment.privacyReview, override?.privacyReview),
  };
}

