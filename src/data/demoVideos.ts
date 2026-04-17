import { type CreatorPack, type Moment, type Platform, type ThumbnailSuggestion, type VideoProject } from "@/lib/types";

type PackSeed = {
  englishTitle: string;
  englishCaption: string;
  chineseTitle: string;
  chineseCaption: string;
  englishHashtags: string[];
  chineseHashtags: string[];
  thumbnailPrompt: string;
  englishAngle: string;
  chineseAngle: string;
  subtitleSuggestion?: string;
};

function createCreatorPacks(seed: PackSeed): Record<Platform, CreatorPack> {
  return {
    TikTok: {
      platform: "TikTok",
      title: seed.englishTitle,
      caption: seed.englishCaption,
      hashtags: seed.englishHashtags,
      thumbnailPrompt: seed.thumbnailPrompt,
      publishingAngle: seed.englishAngle,
      platformRecommendation: "Fast hook, emotional payoff, subtitle-first delivery.",
      subtitleSuggestion: seed.subtitleSuggestion,
    },
    "YouTube Shorts": {
      platform: "YouTube Shorts",
      title: `${seed.englishTitle} | Shorts`,
      caption: `${seed.englishCaption} Watch for the payoff in the final beat.`,
      hashtags: [...seed.englishHashtags.slice(0, 4), "#shorts"],
      thumbnailPrompt: `${seed.thumbnailPrompt} Add clean high-contrast title treatment for YouTube Shorts.`,
      publishingAngle: `${seed.englishAngle} Emphasize payoff and clarity in the first 2 seconds.`,
      platformRecommendation: "Lean into story clarity and a strong opening subtitle.",
      subtitleSuggestion: seed.subtitleSuggestion,
    },
    "Instagram Reels": {
      platform: "Instagram Reels",
      title: seed.englishTitle,
      caption: `${seed.englishCaption} Keep the edit warm, quick, and personality-led.`,
      hashtags: [...seed.englishHashtags.slice(0, 4), "#reels"],
      thumbnailPrompt: `${seed.thumbnailPrompt} Favor warm skin tones and a polished creator aesthetic.`,
      publishingAngle: `${seed.englishAngle} Package it as a personality moment, not just a joke.`,
      platformRecommendation: "Use clean framing and high emotional readability.",
      subtitleSuggestion: seed.subtitleSuggestion,
    },
    Xiaohongshu: {
      platform: "Xiaohongshu",
      title: seed.chineseTitle,
      caption: seed.chineseCaption,
      hashtags: seed.chineseHashtags,
      thumbnailPrompt: `${seed.thumbnailPrompt} Add cute sticker space and a soft creator-note feeling for Xiaohongshu.`,
      publishingAngle: seed.chineseAngle,
      platformRecommendation: "突出氛围感、情绪转折和可分享的聊天细节。",
      subtitleSuggestion: seed.subtitleSuggestion,
    },
    Bilibili: {
      platform: "Bilibili",
      title: `${seed.chineseTitle}｜片段精选`,
      caption: `${seed.chineseCaption} 适合做带注释的短切片，保留上下文更容易提升完播。`,
      hashtags: [...seed.chineseHashtags.slice(0, 3), "#切片", "#高能片段"],
      thumbnailPrompt: `${seed.thumbnailPrompt} Add stronger storytelling text hierarchy for Bilibili cover style.`,
      publishingAngle: `${seed.chineseAngle} 保留一点上下文，增加“为什么这一段值得看”的解释。`,
      platformRecommendation: "适合做解说式切片，标题要清楚说明看点。",
      subtitleSuggestion: seed.subtitleSuggestion,
    },
  };
}

function createThumbnailSuggestions(prefix: string, hooks: string[]): ThumbnailSuggestion[] {
  return hooks.map((hook, index) => ({
    id: `${prefix}-${index + 1}`,
    title: `封面方向 ${index + 1}`,
    direction: hook,
    overlayText:
      index === 0
        ? "先把情绪抬起来"
        : index === 1
          ? "这句一出来就停不住"
          : "把最有戏的表情留在封面",
    frameHint:
      index === 0
        ? "用两个人同时入镜的表情张力做主视觉。"
        : index === 1
          ? "用提问瞬间和对方反应做前后对照。"
          : "保留眼神交流或关键字幕，增强停留。",
  }));
}

const chatMoments: Moment[] = [
  {
    id: "m_chat_01",
    title: "The accent joke lands immediately",
    start: "00:42",
    end: "01:14",
    type: "funny",
    score: 87,
    reason:
      "The joke works because both speakers react instantly, the pacing is tight, and the context is easy to understand without the rest of the conversation.",
    suggestedCaption: "The chat got funny way faster than expected.",
    scoreBreakdown: {
      hookScore: 84,
      emotionScore: 88,
      contextClarity: 91,
      visualStability: 79,
      platformFit: 90,
      riskScore: 22,
    },
    privacyReview: {
      level: "Low",
      issues: ["Both faces are visible, but there is no personal information in the segment."],
      recommendation: "Safe to publish with standard subtitles.",
    },
    bestUseCase: "适合作为第一支轻松开场片段。",
    platformHints: ["TikTok", "Instagram Reels", "Xiaohongshu"],
    matchedKeywords: ["funny", "joke", "laugh", "hook", "open", "搞笑", "开头", "吸引人"],
    thumbnailSuggestions: createThumbnailSuggestions("chat-01", [
      "Highlight the instant laugh and the eyebrow raise.",
      "Freeze on the line right before the punchline lands.",
      "Use dual portrait framing with playful subtitles.",
    ]),
    creatorPacks: createCreatorPacks({
      englishTitle: "When the accent joke hits too fast",
      englishCaption: "We were barely 40 seconds in and the whole vibe already flipped 😂",
      chineseTitle: "才聊 40 秒就开始爆梗了",
      chineseCaption: "本来还在试探性聊天，结果一句口音玩笑直接把气氛带起来了。",
      englishHashtags: ["#omeTV", "#funnychat", "#accentjoke", "#creatorclip", "#viralhook"],
      chineseHashtags: ["#国际聊天", "#聊天爆梗", "#高能开场", "#AI剪辑"],
      thumbnailPrompt:
        "Two-person video chat with one speaker mid-laugh and the other leaning closer, warm highlights and clear subtitle space.",
      englishAngle: "Use it as an early hook to prove the conversation has chemistry immediately.",
      chineseAngle: "把它当成开场钩子，用“没想到这么快就破冰”来吸引点击。",
      subtitleSuggestion: "EN + CN subtitles to keep the joke accessible.",
    }),
    excerpt:
      "I said your accent sounds like you learned English from movie trailers, and she laughed before I even finished the sentence.",
    suggestedAction: "Use this as the first 25-30 second clip if you want a quick engagement opener.",
    confidence: 0.84,
  },
  {
    id: "m_chat_02",
    title: "The culture swap gets genuinely playful",
    start: "02:08",
    end: "02:46",
    type: "reaction",
    score: 89,
    reason:
      "This segment has a clear question-response loop, mutual surprise, and playful reactions that are easy for viewers to follow even without full context.",
    suggestedCaption: "The question sounded innocent until the answer landed.",
    scoreBreakdown: {
      hookScore: 86,
      emotionScore: 90,
      contextClarity: 88,
      visualStability: 83,
      platformFit: 91,
      riskScore: 24,
    },
    privacyReview: {
      level: "Low",
      issues: ["Faces remain visible throughout the clip."],
      recommendation: "Keep both speakers visible and add bilingual captions for clarity.",
    },
    bestUseCase: "适合做情绪升温段，放在第二条或合集里。",
    platformHints: ["TikTok", "YouTube Shorts", "Xiaohongshu"],
    matchedKeywords: ["reaction", "playful", "emotional", "tiktok", "question", "反应", "情绪"],
    thumbnailSuggestions: createThumbnailSuggestions("chat-02", [
      "Capture the second speaker's surprised smile.",
      "Use subtitle text that hints at the unexpected answer.",
      "Frame both webcams to emphasize the back-and-forth.",
    ]),
    creatorPacks: createCreatorPacks({
      englishTitle: "That answer changed the whole energy",
      englishCaption: "It started as a casual cultural question and somehow turned very cute.",
      chineseTitle: "一个普通问题把气氛聊甜了",
      chineseCaption: "本来只是交换一下文化差异，结果对方接话的方式一下让气氛变可爱了。",
      englishHashtags: ["#chatroulette", "#reactionclip", "#cuteenergy", "#shortform", "#storyhook"],
      chineseHashtags: ["#聊天反应", "#气氛升温", "#高能互动", "#国际连麦"],
      thumbnailPrompt:
        "Split-screen chat thumbnail showing a surprised grin on one side and a playful pause on the other, warm cinematic color.",
      englishAngle: "Sell the emotional shift more than the literal topic.",
      chineseAngle: "强调“原本普通的问题突然聊出氛围感”，更容易引发评论。",
      subtitleSuggestion: "Keep the key line centered as a large subtitle.",
    }),
    excerpt:
      "When she answered with 'maybe that means you're easy to talk to,' both of us paused and laughed at the same time.",
    suggestedAction: "Pair this with a strong first subtitle because the payoff happens inside the answer.",
    confidence: 0.86,
  },
  {
    id: "m_chat_03",
    title: "The flirting beat with mutual laughter",
    start: "03:12",
    end: "03:48",
    type: "flirting",
    score: 93,
    reason:
      "This moment contains mutual laughter, faster turn-taking, and a distinct emotional shift. It feels creator-ready because viewers can immediately sense that the vibe changed.",
    suggestedCaption: "This is the exact second the chat stopped being casual.",
    scoreBreakdown: {
      hookScore: 91,
      emotionScore: 96,
      contextClarity: 89,
      visualStability: 85,
      platformFit: 95,
      riskScore: 28,
    },
    privacyReview: {
      level: "Medium",
      issues: [
        "The other speaker's face is clearly visible.",
        "One line lightly references the city she is in.",
      ],
      recommendation: "Blur any location subtitle and keep the framing tight on reactions.",
    },
    bestUseCase: "最适合做主推片段，也最适合作为 TikTok 第一条。",
    platformHints: ["TikTok", "Instagram Reels", "Xiaohongshu"],
    matchedKeywords: ["funniest", "flirting", "cute", "best clip", "opening hook", "最暧昧", "最好笑", "tiktok"],
    thumbnailSuggestions: createThumbnailSuggestions("chat-03", [
      "Freeze on the exact eye-contact moment after the teasing line.",
      "Use a warm crop with both reaction faces and a soft sticker accent.",
      "Make the subtitle quote the line that triggers the laughter.",
    ]),
    creatorPacks: createCreatorPacks({
      englishTitle: "When the random chat suddenly has chemistry",
      englishCaption: "The conversation was casual for three minutes and then this line changed everything 😂",
      chineseTitle: "随机连麦突然聊出 crush 感",
      chineseCaption: "前面都还只是普通尬聊，结果这句一出来，两个人自己都绷不住笑了。",
      englishHashtags: ["#omeTV", "#chemistry", "#funnychat", "#datingvibes", "#tiktokclip"],
      chineseHashtags: ["#随机聊天", "#crush感", "#聊天氛围", "#高能片段", "#AI剪辑"],
      thumbnailPrompt:
        "Playful two-person chat thumbnail with warm lighting, expressive faces, subtle stickers, and subtitle space for a teasing quote.",
      englishAngle: "Lead with the emotional shift and position it as the exact point the vibe changes.",
      chineseAngle: "用“这句一出来，氛围突然不一样了”做叙事钩子，最容易出圈。",
      subtitleSuggestion: "Use bilingual subtitles to preserve the teasing rhythm.",
    }),
    excerpt:
      "The moment she said, 'so are you always this smooth with strangers?' both of us laughed and the whole tone changed.",
    suggestedAction: "Use this segment as the hero clip and build the rest of the story around it.",
    confidence: 0.89,
  },
  {
    id: "m_chat_04",
    title: "The goodbye callback gives closure",
    start: "06:58",
    end: "07:31",
    type: "insight",
    score: 82,
    reason:
      "This clip is less explosive, but it gives a satisfying callback to an earlier joke and makes the conversation feel complete.",
    suggestedCaption: "The callback at the end made the whole chat feel scripted.",
    scoreBreakdown: {
      hookScore: 73,
      emotionScore: 82,
      contextClarity: 86,
      visualStability: 88,
      platformFit: 81,
      riskScore: 18,
    },
    privacyReview: {
      level: "Low",
      issues: ["No explicit personal information is mentioned."],
      recommendation: "Great option for a softer follow-up post or carousel-style short.",
    },
    bestUseCase: "适合做合集收尾，或做第二条‘后劲片段’。",
    platformHints: ["YouTube Shorts", "Bilibili", "Instagram Reels"],
    matchedKeywords: ["ending", "callback", "story", "follow-up", "收尾", "总结"],
    thumbnailSuggestions: createThumbnailSuggestions("chat-04", [
      "Use a split frame with both speakers smiling after the callback lands.",
      "Show the final line as on-screen text to promise emotional payoff.",
      "Lean into a calmer color grade to signal a softer ending.",
    ]),
    creatorPacks: createCreatorPacks({
      englishTitle: "The ending joke made the whole chat feel planned",
      englishCaption: "I thought the funny part was over, then the callback at the end somehow made it better.",
      chineseTitle: "结尾这句 callback 让整段都升值了",
      chineseCaption: "明明都准备结束了，结果最后一句 callback 反而让整段聊天更完整、更有后劲。",
      englishHashtags: ["#storybeat", "#callback", "#chatclip", "#creatorstory", "#shortsedit"],
      chineseHashtags: ["#聊天收尾", "#callback", "#有后劲", "#片段精选"],
      thumbnailPrompt:
        "Calmer split-screen thumbnail with soft smiles and a closing-line subtitle that hints at emotional payoff.",
      englishAngle: "Frame it as the ending that made the whole clip feel worth finishing.",
      chineseAngle: "主打‘越到最后越好看’，适合做收藏向或高完播导向内容。",
    }),
    excerpt:
      "Right before disconnecting, she repeated the first joke back to me and somehow made it land even better than before.",
    suggestedAction: "Keep this as a follow-up clip or append it after your hero moment for a longer cut.",
    confidence: 0.79,
  },
];

const podcastMoments: Moment[] = [
  {
    id: "m_podcast_01",
    title: "The founder explains the painful first insight",
    start: "01:20",
    end: "01:58",
    type: "insight",
    score: 86,
    reason:
      "The idea is clear, the sentence structure is concise, and it sets up the rest of the conversation without requiring much editing.",
    suggestedCaption: "The first user insight changed the whole roadmap.",
    scoreBreakdown: {
      hookScore: 82,
      emotionScore: 78,
      contextClarity: 94,
      visualStability: 87,
      platformFit: 88,
      riskScore: 12,
    },
    privacyReview: {
      level: "Low",
      issues: ["No private data or sensitive business information appears in the excerpt."],
      recommendation: "Safe to publish as a value-driven learning clip.",
    },
    bestUseCase: "适合做观点向短视频或播客切条开头。",
    platformHints: ["YouTube Shorts", "Bilibili", "Instagram Reels"],
    matchedKeywords: ["main idea", "insight", "explain", "opening", "观点", "核心", "解释"],
    thumbnailSuggestions: createThumbnailSuggestions("podcast-01", [
      "Crop in on the speaker mid-explanation with a strong quote overlay.",
      "Use a cleaner editorial look with waveform hints.",
      "Highlight the phrase about the roadmap change.",
    ]),
    creatorPacks: createCreatorPacks({
      englishTitle: "The first user insight that changed the roadmap",
      englishCaption: "One honest customer conversation changed what the team decided to build next.",
      chineseTitle: "一个用户洞察直接改了产品路线",
      chineseCaption: "最有价值的不是数据表，而是那个让团队意识到方向错位的真实用户反馈。",
      englishHashtags: ["#podcastclip", "#startupinsight", "#productstrategy", "#founderstory", "#shorts"],
      chineseHashtags: ["#播客切片", "#产品洞察", "#创业访谈", "#观点片段"],
      thumbnailPrompt:
        "Professional podcast thumbnail with focused speaker, studio microphone, and bold quote text for an insight-driven clip.",
      englishAngle: "Package this as a concise lesson founders can immediately apply.",
      chineseAngle: "从“一个反馈改路线”切入，很适合产品经理和创业受众。",
    }),
    excerpt:
      "The first painful insight was that users did not want more features, they wanted one decision they could trust immediately.",
    suggestedAction: "Use this as the cleanest summary clip if you want an insight-led post.",
    confidence: 0.85,
  },
  {
    id: "m_podcast_02",
    title: "The unexpected failure story",
    start: "04:06",
    end: "04:42",
    type: "reaction",
    score: 90,
    reason:
      "The host reacts strongly, the guest tells a compact story, and the emotional contrast makes the clip highly watchable.",
    suggestedCaption: "The product idea sounded smart until the users ignored it.",
    scoreBreakdown: {
      hookScore: 89,
      emotionScore: 88,
      contextClarity: 90,
      visualStability: 84,
      platformFit: 91,
      riskScore: 15,
    },
    privacyReview: {
      level: "Low",
      issues: ["No names, numbers, or confidential examples are included."],
      recommendation: "Strong candidate for TikTok or Shorts with bold subtitle styling.",
    },
    bestUseCase: "适合做“踩坑故事”型片段，带动停留和评论。",
    platformHints: ["TikTok", "YouTube Shorts", "Instagram Reels"],
    matchedKeywords: ["story", "surprise", "best clip", "tiktok", "failure", "踩坑", "高能"],
    thumbnailSuggestions: createThumbnailSuggestions("podcast-02", [
      "Freeze on the host's wide-eyed reaction.",
      "Use a subtitle quote that promises a failure reveal.",
      "Keep the studio mic visible for credibility.",
    ]),
    creatorPacks: createCreatorPacks({
      englishTitle: "The product idea sounded smart until users ignored it",
      englishCaption: "This is the kind of product mistake that looks brilliant on paper and weak in reality.",
      chineseTitle: "纸面上很聪明，用户却根本不买单",
      chineseCaption: "很多产品失误不是因为不够努力，而是因为团队太早爱上了自己的想法。",
      englishHashtags: ["#podcaststory", "#productmistake", "#startupclip", "#founderlesson", "#viralstory"],
      chineseHashtags: ["#播客高能", "#产品踩坑", "#创业故事", "#经验复盘"],
      thumbnailPrompt:
        "Podcast clip cover featuring a surprised host reaction, dark studio tones, bright quote overlay, and a visible microphone.",
      englishAngle: "Lead with the failure reveal and keep the lesson as the payoff.",
      chineseAngle: "用‘这件事为什么会失败’做标题，更容易带来讨论。",
    }),
    excerpt:
      "We spent six weeks polishing a feature nobody asked for, and the hardest part was admitting the market wasn't confused, we were.",
    suggestedAction: "Cut tightly around the reveal and keep the host reaction visible to boost retention.",
    confidence: 0.88,
  },
  {
    id: "m_podcast_03",
    title: "The framework listeners can steal today",
    start: "07:18",
    end: "07:56",
    type: "educational",
    score: 88,
    reason:
      "This segment provides a repeatable three-step framework, making it highly saveable and useful for professional audiences.",
    suggestedCaption: "The simplest framework in the episode was also the most reusable.",
    scoreBreakdown: {
      hookScore: 81,
      emotionScore: 74,
      contextClarity: 96,
      visualStability: 88,
      platformFit: 92,
      riskScore: 10,
    },
    privacyReview: {
      level: "Low",
      issues: ["No risk detected."],
      recommendation: "Add large numbered subtitles to make the framework instantly scannable.",
    },
    bestUseCase: "适合做知识向切条，强调收藏价值。",
    platformHints: ["YouTube Shorts", "Bilibili", "Instagram Reels"],
    matchedKeywords: ["framework", "main idea", "educational", "learn", "lecture", "方法", "知识点"],
    thumbnailSuggestions: createThumbnailSuggestions("podcast-03", [
      "Use bold 1-2-3 numbers over the speaker.",
      "Frame the shot tighter to focus on clarity over mood.",
      "Add subtle waveform and note-taking cues.",
    ]),
    creatorPacks: createCreatorPacks({
      englishTitle: "A 3-step framework you can steal today",
      englishCaption: "This was the most practical part of the conversation: simple enough to remember, useful enough to apply immediately.",
      chineseTitle: "这个三步框架，今天就能拿去用",
      chineseCaption: "如果你想把长访谈切成有价值的内容，这一段是最适合做知识型传播的。",
      englishHashtags: ["#framework", "#podcastlearning", "#creatortips", "#productthinking", "#shortform"],
      chineseHashtags: ["#知识切片", "#播客方法论", "#产品思维", "#可直接套用"],
      thumbnailPrompt:
        "Editorial podcast cover with speaker mid-explanation, big numbered overlay, and clean structured layout for a framework clip.",
      englishAngle: "Make the audience feel they are getting a useful shortcut, not just another opinion.",
      chineseAngle: "把它包装成‘三步就能用起来’的实操片段，会更适合转发收藏。",
    }),
    excerpt:
      "If the story is not clear, the insight won't land, so we always sequence the edit as pain, decision, then visible change.",
    suggestedAction: "Use number callouts in subtitles so viewers can save the clip for later.",
    confidence: 0.87,
  },
  {
    id: "m_podcast_04",
    title: "The host's fast emotional reaction",
    start: "10:12",
    end: "10:40",
    type: "reaction",
    score: 84,
    reason:
      "This clip is shorter and more reactive, making it useful for trailers or promo edits even if it is less complete on its own.",
    suggestedCaption: "You can literally hear the host realize the point in real time.",
    scoreBreakdown: {
      hookScore: 88,
      emotionScore: 84,
      contextClarity: 76,
      visualStability: 90,
      platformFit: 83,
      riskScore: 9,
    },
    privacyReview: {
      level: "Low",
      issues: ["No risk detected."],
      recommendation: "Works best as a trailer cut or teaser, not as a full stand-alone lesson.",
    },
    bestUseCase: "适合作为预告型素材，带用户回看正片。",
    platformHints: ["TikTok", "Instagram Reels", "YouTube Shorts"],
    matchedKeywords: ["reaction", "trailer", "teaser", "hook", "预告", "反应"],
    thumbnailSuggestions: createThumbnailSuggestions("podcast-04", [
      "Zoom in on the host leaning toward the mic.",
      "Use a single-line reaction quote as the title.",
      "Keep the frame dark and contrasty for drama.",
    ]),
    creatorPacks: createCreatorPacks({
      englishTitle: "You can hear the realization happen",
      englishCaption: "The best host reactions are the ones that feel like the audience thinking in real time.",
      chineseTitle: "主持人当场反应过来的那一秒",
      chineseCaption: "这种反应型片段虽然短，但特别适合当预告，用来把人引回完整内容。",
      englishHashtags: ["#podcastreaction", "#clipteaser", "#hostmoment", "#creatorpromo", "#shortsclip"],
      chineseHashtags: ["#预告片段", "#主持人反应", "#播客精选", "#短内容"],
      thumbnailPrompt:
        "Dramatic podcast teaser cover with close-up host reaction, low-key lighting, and a single punchy quote.",
      englishAngle: "Position it as a teaser moment that makes people curious about the full answer.",
      chineseAngle: "适合做引流片段，重点不是讲完整，而是把好奇心吊起来。",
    }),
    excerpt:
      "The host interrupts with 'wait, that's the actual moat?' and the energy in the room sharpens immediately.",
    suggestedAction: "Use it as a trailer cut before publishing the deeper insight clip.",
    confidence: 0.8,
  },
];

const lectureMoments: Moment[] = [
  {
    id: "m_lecture_01",
    title: "The course opens with a crisp definition",
    start: "00:58",
    end: "01:36",
    type: "educational",
    score: 85,
    reason:
      "The concept is defined clearly in under 40 seconds, making it highly reusable as an introductory educational short.",
    suggestedCaption: "The cleanest definition in the lecture happens right here.",
    scoreBreakdown: {
      hookScore: 80,
      emotionScore: 68,
      contextClarity: 97,
      visualStability: 90,
      platformFit: 86,
      riskScore: 8,
    },
    privacyReview: {
      level: "Low",
      issues: ["No privacy issue."],
      recommendation: "Use headline-style subtitles and a diagram thumbnail for stronger saves.",
    },
    bestUseCase: "适合作为课程切片的知识开场。",
    platformHints: ["Bilibili", "YouTube Shorts", "Xiaohongshu"],
    matchedKeywords: ["main idea", "definition", "explain", "lecture", "课堂", "概念", "知识点"],
    thumbnailSuggestions: createThumbnailSuggestions("lecture-01", [
      "Use the slide title plus the lecturer's gesture.",
      "Highlight a single key term with a bold label.",
      "Keep the frame clean and note-focused.",
    ]),
    creatorPacks: createCreatorPacks({
      englishTitle: "The clearest definition in the whole lecture",
      englishCaption: "If you only watch one part to understand the core concept, this is the section to save.",
      chineseTitle: "整堂课最清楚的概念定义在这里",
      chineseCaption: "想快速理解这节课的核心概念，这一段几乎就是最适合单独切出来的知识片段。",
      englishHashtags: ["#lectureclip", "#learning", "#edushorts", "#studywithme", "#conceptbreakdown"],
      chineseHashtags: ["#课程切片", "#知识点梳理", "#学习记录", "#概念解释"],
      thumbnailPrompt:
        "Lecture clip cover with a clear slide title, lecturer pointing at the screen, and note-like text treatment.",
      englishAngle: "Package it as a clean concept primer for people who missed the full lecture.",
      chineseAngle: "把这段做成‘一分钟理解一个概念’，非常适合知识型账号。",
    }),
    excerpt:
      "Temporal grounding is the task of linking a natural language query to the exact time interval in a long video where the relevant event happens.",
    suggestedAction: "Lead with the definition line and use large subtitle typography.",
    confidence: 0.86,
  },
  {
    id: "m_lecture_02",
    title: "The professor contrasts two methods visually",
    start: "05:14",
    end: "05:58",
    type: "insight",
    score: 88,
    reason:
      "The comparison is easy to visualize, and the professor uses a before-versus-after structure that works well in short-form editing.",
    suggestedCaption: "The simplest way to understand the difference is this contrast.",
    scoreBreakdown: {
      hookScore: 83,
      emotionScore: 72,
      contextClarity: 93,
      visualStability: 91,
      platformFit: 89,
      riskScore: 8,
    },
    privacyReview: {
      level: "Low",
      issues: ["No privacy issue."],
      recommendation: "Keep the comparison slide visible and add side-by-side subtitle labels.",
    },
    bestUseCase: "适合做‘A 和 B 的区别’型知识视频。",
    platformHints: ["Bilibili", "YouTube Shorts", "Instagram Reels"],
    matchedKeywords: ["difference", "compare", "best clip", "explain", "区别", "对比", "方法"],
    thumbnailSuggestions: createThumbnailSuggestions("lecture-02", [
      "Split the frame visually into method A vs method B.",
      "Overlay two keywords in contrasting colors.",
      "Let the slide diagram do most of the storytelling.",
    ]),
    creatorPacks: createCreatorPacks({
      englishTitle: "The easiest way to tell these two methods apart",
      englishCaption: "This contrast explains more in 30 seconds than most full notes do in a page.",
      chineseTitle: "这两个方法的区别，30 秒就能讲清",
      chineseCaption: "很多人卡在方法名词太像，这一段最适合切出来做对比讲解。",
      englishHashtags: ["#lectureinsight", "#methodcomparison", "#edutok", "#learningclip", "#studyshorts"],
      chineseHashtags: ["#方法对比", "#课程知识点", "#一分钟学习", "#学习切片"],
      thumbnailPrompt:
        "Educational thumbnail with split comparison layout, lecturer on one side, diagram labels on the other.",
      englishAngle: "Position it as the shortcut for understanding a confusing topic fast.",
      chineseAngle: "主打‘终于有人把这个区别讲明白了’，会很适合收藏。",
    }),
    excerpt:
      "Retrieval asks which clip is relevant at all, while temporal grounding asks where inside that clip the exact answer actually lives.",
    suggestedAction: "Use side labels in subtitles so viewers can follow the contrast instantly.",
    confidence: 0.88,
  },
  {
    id: "m_lecture_03",
    title: "The concrete example makes the theory click",
    start: "08:22",
    end: "09:02",
    type: "educational",
    score: 91,
    reason:
      "The lecture becomes much more relatable here because the professor uses a concrete video example and translates abstract terms into a real scenario.",
    suggestedCaption: "This example is where the abstract theory finally makes sense.",
    scoreBreakdown: {
      hookScore: 86,
      emotionScore: 75,
      contextClarity: 95,
      visualStability: 89,
      platformFit: 93,
      riskScore: 9,
    },
    privacyReview: {
      level: "Low",
      issues: ["No risk detected."],
      recommendation: "Excellent candidate for a saveable knowledge clip with chapter subtitles.",
    },
    bestUseCase: "适合做课程里最容易传播的示例片段。",
    platformHints: ["Bilibili", "YouTube Shorts", "Xiaohongshu"],
    matchedKeywords: ["example", "best clip", "main idea", "educational", "例子", "知识", "最适合"],
    thumbnailSuggestions: createThumbnailSuggestions("lecture-03", [
      "Use the real example frame with one bold keyword.",
      "Show the lecturer pointing to the relevant timestamp.",
      "Use a notebook-style annotation look for shareability.",
    ]),
    creatorPacks: createCreatorPacks({
      englishTitle: "The example that makes the theory finally click",
      englishCaption: "This was the most shareable part of the lecture because the abstract idea becomes obvious the moment the example starts.",
      chineseTitle: "这个例子一出来，理论马上就懂了",
      chineseCaption: "抽象概念最怕没有场景，这一段最大的价值就是把理论迅速落到具体案例里。",
      englishHashtags: ["#exampledriven", "#lectureclip", "#learningdesign", "#edushorts", "#studyhack"],
      chineseHashtags: ["#案例讲解", "#理论落地", "#课程片段", "#学习干货"],
      thumbnailPrompt:
        "Educational creator cover with example frame, annotation arrows, and a clear keyword headline over a lecture scene.",
      englishAngle: "Position it as the moment where everything starts making sense.",
      chineseAngle: "最适合做‘原来是这个意思’类型的知识传播片段。",
    }),
    excerpt:
      "If the user asks for 'the funniest moment,' the model must not only know the joke exists, it must also locate the exact interval where the reaction peaks.",
    suggestedAction: "Open with the example question and keep the explanation tight around the answer interval.",
    confidence: 0.9,
  },
  {
    id: "m_lecture_04",
    title: "The closing takeaway for students",
    start: "11:06",
    end: "11:42",
    type: "insight",
    score: 83,
    reason:
      "The professor ends with a concise takeaway that translates the lecture into an actionable way of thinking for students.",
    suggestedCaption: "The final takeaway is simple enough to remember and strong enough to quote.",
    scoreBreakdown: {
      hookScore: 74,
      emotionScore: 69,
      contextClarity: 92,
      visualStability: 88,
      platformFit: 84,
      riskScore: 7,
    },
    privacyReview: {
      level: "Low",
      issues: ["No privacy issue."],
      recommendation: "Use it as a reflective ending clip or pair it after a stronger example segment.",
    },
    bestUseCase: "适合做课程收尾或语录型切片。",
    platformHints: ["Bilibili", "Instagram Reels", "Xiaohongshu"],
    matchedKeywords: ["takeaway", "ending", "summary", "quote", "总结", "收尾", "金句"],
    thumbnailSuggestions: createThumbnailSuggestions("lecture-04", [
      "Use a clean quote card look over the lecture frame.",
      "Keep the lecturer slightly out of focus so the line stands out.",
      "Treat it like a memorable end-note rather than a teaching diagram.",
    ]),
    creatorPacks: createCreatorPacks({
      englishTitle: "The final takeaway students should remember",
      englishCaption: "If you only keep one sentence from the lecture, make it this one.",
      chineseTitle: "这节课最后最值得记住的一句话",
      chineseCaption: "很多课程的结尾都会被跳过，但这一句其实最适合做成单独传播的金句切片。",
      englishHashtags: ["#lecturequote", "#studyclip", "#learningmindset", "#takeaway", "#shortsvideo"],
      chineseHashtags: ["#课程金句", "#学习心得", "#课堂总结", "#高质量片段"],
      thumbnailPrompt:
        "Minimal quote-style lecture thumbnail with elegant text hierarchy and soft classroom background.",
      englishAngle: "Treat it as a memorable quote that turns theory into mindset.",
      chineseAngle: "适合走金句传播路线，标题不要太长，让一句话自己成立。",
    }),
    excerpt:
      "A model becomes useful only when its answer can be aligned with a moment a real user can watch, edit, and act on.",
    suggestedAction: "Use it as a closing statement or pair it with a practical example clip.",
    confidence: 0.78,
  },
];

export const demoVideos: VideoProject[] = [
  {
    id: "international-chat-demo",
    title: "International Chat Demo",
    duration: "08:42",
    durationSeconds: 522,
    type: "chat",
    videoTypeLabel: "双人国际聊天",
    creatorGoal: "找出最有趣、最有氛围感、最适合短视频开头的片段。",
    summary:
      "This casual international video chat contains several creator-ready moments built around humor, cultural exchange, and a short but noticeable flirting beat around 03:12–03:48.",
    mainTopics: ["破冰玩笑", "文化差异", "互相调侃", "情绪升温", "结尾 callback"],
    recommendedEditingStrategy:
      "先用 03:12–03:48 的情绪转折做主推片段，再补一条 00:42–01:14 的爆梗开场，整体字幕建议中英双语。",
    bestPlatforms: ["TikTok", "Xiaohongshu", "Instagram Reels"],
    privacyStatus: "Medium",
    poster: "/posters/chat.svg",
    heroNote: "AI 认为这类视频最适合做“情绪突然变有趣”的短内容。",
    tags: ["Funny", "Playful", "Conversation", "Bilingual"],
    transcript: [
      { id: "t_chat_01", start: "00:00", end: "00:29", speaker: "Host", text: "Hey, thanks for not skipping me immediately. That's already a strong start for the night." },
      { id: "t_chat_02", start: "00:29", end: "00:55", speaker: "Guest", text: "No, you looked like you had a full opening line prepared, and I wanted to see how serious the performance would get." },
      { id: "t_chat_03", start: "00:55", end: "01:20", speaker: "Host", text: "You sound like you learned English from movie trailers, and I mean that as a compliment." },
      { id: "t_chat_04", start: "01:20", end: "02:10", speaker: "Guest", text: "That's better than what I usually get. Most people just ask me to say random words and laugh at my accent." },
      { id: "t_chat_05", start: "02:10", end: "02:48", speaker: "Host", text: "Okay, then tell me the one thing from your country people always get wrong online." },
      { id: "t_chat_06", start: "02:48", end: "03:19", speaker: "Guest", text: "That we're all shy. I'm literally talking to a stranger at midnight, so I think that myth is gone." },
      { id: "t_chat_07", start: "03:19", end: "03:52", speaker: "Host", text: "So are you always this smooth with strangers, or did I just get lucky tonight?" },
      { id: "t_chat_08", start: "03:52", end: "05:04", speaker: "Guest", text: "Maybe you're just easy to talk to. Or maybe your face says you panic if the conversation gets quiet." },
      { id: "t_chat_09", start: "05:04", end: "06:40", speaker: "Host", text: "That is painfully accurate. I act confident, but silence on this app feels like public failure." },
      { id: "t_chat_10", start: "06:40", end: "08:12", speaker: "Guest", text: "Then don't let it get quiet. Ask me something that would actually surprise me." },
      { id: "t_chat_11", start: "08:12", end: "08:42", speaker: "Host", text: "Fine, but only if you promise to keep the movie-trailer accent for the sequel." },
    ],
    moments: chatMoments,
  },
  {
    id: "podcast-interview-demo",
    title: "Podcast Interview Demo",
    duration: "12:18",
    durationSeconds: 738,
    type: "podcast",
    videoTypeLabel: "播客访谈",
    creatorGoal: "找出最适合做观点切条和创始人故事短视频的片段。",
    summary:
      "This interview alternates between founder stories and practical product lessons. The strongest moments are the failure confession at 04:06–04:42 and the three-step framework at 07:18–07:56.",
    mainTopics: ["用户洞察", "创业失误", "产品路线", "团队学习", "方法框架"],
    recommendedEditingStrategy:
      "先用失败故事做高留存开头，再把 07:18–07:56 做成知识向补充，形成“故事 + 方法”的组合发布。",
    bestPlatforms: ["YouTube Shorts", "TikTok", "Bilibili"],
    privacyStatus: "Low",
    poster: "/posters/podcast.svg",
    heroNote: "AI 推荐用“踩坑故事”吸引点击，再用框架片段承接价值感。",
    tags: ["Podcast", "Founder", "Insight", "Story-driven"],
    transcript: [
      { id: "t_podcast_01", start: "00:00", end: "00:42", speaker: "Host", text: "When people talk about product-market fit, they usually sound certain after the fact. I want the version that felt messy in real time." },
      { id: "t_podcast_02", start: "00:42", end: "01:24", speaker: "Guest", text: "Messy is the honest version. We spent the first few months mistaking feature requests for trust." },
      { id: "t_podcast_03", start: "01:24", end: "02:04", speaker: "Guest", text: "The painful insight was that users did not want more options, they wanted one decision they could trust immediately." },
      { id: "t_podcast_04", start: "02:04", end: "03:18", speaker: "Host", text: "That sounds obvious when you say it now, but I imagine it was expensive to discover." },
      { id: "t_podcast_05", start: "03:18", end: "04:08", speaker: "Guest", text: "Expensive and embarrassing. We had a roadmap full of features people politely ignored." },
      { id: "t_podcast_06", start: "04:08", end: "04:44", speaker: "Guest", text: "We spent six weeks polishing a feature nobody asked for, and the market wasn't confused. We were." },
      { id: "t_podcast_07", start: "04:44", end: "06:32", speaker: "Host", text: "That line is painful because every product team thinks more polish will save the wrong idea." },
      { id: "t_podcast_08", start: "06:32", end: "07:18", speaker: "Guest", text: "Exactly. Once we stopped decorating the wrong answer, the user interviews started sounding very different." },
      { id: "t_podcast_09", start: "07:18", end: "08:02", speaker: "Guest", text: "Our edit framework became simple: first show the pain, then the decision, then the visible change." },
      { id: "t_podcast_10", start: "08:02", end: "10:12", speaker: "Host", text: "That might be the most reusable sentence in the whole episode." },
      { id: "t_podcast_11", start: "10:12", end: "10:44", speaker: "Host", text: "Wait, that's the actual moat? Not the feature itself, but the speed of seeing the right problem?" },
      { id: "t_podcast_12", start: "10:44", end: "12:18", speaker: "Guest", text: "Yes. If you see the real problem first, you waste less time building elegant irrelevance." },
    ],
    moments: podcastMoments,
  },
  {
    id: "lecture-demo",
    title: "Lecture Demo",
    duration: "13:04",
    durationSeconds: 784,
    type: "lecture",
    videoTypeLabel: "课程讲解",
    creatorGoal: "找出最适合做知识型切片和课程宣传短视频的片段。",
    summary:
      "The lecture becomes most creator-friendly when abstract temporal grounding ideas are translated into concrete comparisons and examples. The strongest clip is the example-driven explanation at 08:22–09:02.",
    mainTopics: ["Temporal grounding", "Method comparison", "案例讲解", "概念定义", "课程总结"],
    recommendedEditingStrategy:
      "优先发布 08:22–09:02 的案例解释，再配一条 05:14–05:58 的方法对比，形成‘例子 + 概念’的知识型内容组合。",
    bestPlatforms: ["Bilibili", "YouTube Shorts", "Xiaohongshu"],
    privacyStatus: "Low",
    poster: "/posters/lecture.svg",
    heroNote: "AI 推荐从具体例子切入，这样比直接讲术语更容易传播。",
    tags: ["Lecture", "Research", "Educational", "Save-worthy"],
    transcript: [
      { id: "t_lecture_01", start: "00:00", end: "00:58", speaker: "Professor", text: "Today we are not just asking whether a model understands video. We are asking whether that understanding can be aligned to time." },
      { id: "t_lecture_02", start: "00:58", end: "01:38", speaker: "Professor", text: "Temporal grounding is the task of linking a natural language query to the exact time interval in a long video where the relevant event happens." },
      { id: "t_lecture_03", start: "01:38", end: "03:48", speaker: "Professor", text: "This matters because users do not consume model scores. They consume moments they can actually watch, edit, and act on." },
      { id: "t_lecture_04", start: "03:48", end: "05:14", speaker: "Professor", text: "A good product surface turns hidden model confidence into choices a creator can immediately understand." },
      { id: "t_lecture_05", start: "05:14", end: "05:58", speaker: "Professor", text: "Retrieval asks which clip is relevant at all, while temporal grounding asks where inside that clip the exact answer actually lives." },
      { id: "t_lecture_06", start: "05:58", end: "08:22", speaker: "Professor", text: "If you merge those ideas, you can build systems that do not just summarize long videos but help people find usable moments inside them." },
      { id: "t_lecture_07", start: "08:22", end: "09:04", speaker: "Professor", text: "If the user asks for the funniest moment, the model must know the joke exists and also locate the interval where the reaction actually peaks." },
      { id: "t_lecture_08", start: "09:04", end: "10:26", speaker: "Professor", text: "That is why a timeline is a product feature, not just a debugging tool. It translates scores into editing decisions." },
      { id: "t_lecture_09", start: "10:26", end: "11:06", speaker: "Professor", text: "The same system can then generate explanations, platform recommendations, and safety notes for the creator." },
      { id: "t_lecture_10", start: "11:06", end: "11:44", speaker: "Professor", text: "A model becomes useful only when its answer can be aligned with a moment a real user can watch, edit, and publish." },
      { id: "t_lecture_11", start: "11:44", end: "13:04", speaker: "Professor", text: "Research becomes product when the underlying signal is translated into a workflow someone can actually trust." },
    ],
    moments: lectureMoments,
  },
];
