import { demoVideos } from "@/data/demoVideos";
import { getMomentDisplay } from "@/lib/display-copy";
import { type Moment, type MomentSearchResult } from "@/lib/types";

const queryIntentMap: Record<string, string[]> = {
  funniest: ["funny", "laugh", "best clip", "搞笑"],
  funny: ["funny", "laugh", "joke", "搞笑"],
  emotional: ["emotional", "reaction", "cute", "情绪"],
  tiktok: ["tiktok", "hook", "best clip"],
  hook: ["opening hook", "hook", "best clip", "开头"],
  opening: ["opening hook", "open", "hook", "开头"],
  explain: ["main idea", "educational", "lecture", "解释"],
  idea: ["main idea", "insight", "explain", "观点"],
  暧昧: ["flirting", "cute", "最暧昧"],
  封面: ["best clip", "hook", "cover"],
  最好笑: ["funniest", "laugh", "搞笑"],
  课程: ["lecture", "educational", "main idea"],
};

function normalizeQuery(query: string) {
  return query.trim().toLowerCase();
}

function scoreMoment(query: string, moment: Moment) {
  const normalized = normalizeQuery(query);
  let score = 0;

  for (const keyword of moment.matchedKeywords) {
    if (normalized.includes(keyword.toLowerCase())) {
      score += 18;
    }
  }

  for (const [intent, mappedKeywords] of Object.entries(queryIntentMap)) {
    if (normalized.includes(intent)) {
      for (const keyword of mappedKeywords) {
        if (moment.matchedKeywords.some((item) => item.toLowerCase() === keyword.toLowerCase())) {
          score += 12;
        }
      }
    }
  }

  if (normalized.includes("tiktok") && moment.platformHints.includes("TikTok")) {
    score += 16;
  }

  if (normalized.includes("小红书") && moment.platformHints.includes("Xiaohongshu")) {
    score += 16;
  }

  if (normalized.includes("bilibili") && moment.platformHints.includes("Bilibili")) {
    score += 16;
  }

  if (normalized.includes("开头") || normalized.includes("hook")) {
    score += moment.scoreBreakdown.hookScore / 5;
  }

  if (normalized.includes("情绪") || normalized.includes("emotional")) {
    score += moment.scoreBreakdown.emotionScore / 5;
  }

  if (normalized.includes("解释") || normalized.includes("main idea") || normalized.includes("lecture")) {
    score += moment.scoreBreakdown.contextClarity / 4;
  }

  if (score === 0) {
    score += moment.score / 4;
  }

  return score;
}

export function momentSearch(videoId: string, query: string): MomentSearchResult | null {
  const project = demoVideos.find((video) => video.id === videoId);

  if (!project) {
    return null;
  }

  const ranked = [...project.moments]
    .map((moment) => ({
      moment,
      score: scoreMoment(query, moment),
    }))
    .sort((left, right) => right.score - left.score);

  const bestMatch = ranked[0]?.moment;

  if (!bestMatch) {
    return null;
  }

  const momentDisplay = getMomentDisplay(project.id, bestMatch);

  return {
    query,
    matchedMomentId: bestMatch.id,
    start: bestMatch.start,
    end: bestMatch.end,
    confidence: Number(bestMatch.confidence.toFixed(2)),
    reason: momentDisplay.reason,
    suggestedAction: momentDisplay.suggestedAction,
    excerpt: bestMatch.excerpt,
  };
}
