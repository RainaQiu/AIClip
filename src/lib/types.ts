export const PLATFORMS = [
  "TikTok",
  "YouTube Shorts",
  "Instagram Reels",
  "Xiaohongshu",
  "Bilibili",
] as const;

export type Platform = (typeof PLATFORMS)[number];
export type VideoType = "podcast" | "lecture" | "chat" | "vlog";
export type MomentType =
  | "funny"
  | "flirting"
  | "insight"
  | "reaction"
  | "educational";
export type RiskLevel = "Low" | "Medium" | "High";
export type WorkflowStatus = "pending" | "processing" | "completed";

export type WorkflowStep = {
  id: string;
  label: string;
  description: string;
  status?: WorkflowStatus;
};

export type TranscriptSegment = {
  id: string;
  start: string;
  end: string;
  speaker: string;
  text: string;
};

export type ScoreBreakdown = {
  hookScore: number;
  emotionScore: number;
  contextClarity: number;
  visualStability: number;
  platformFit: number;
  riskScore: number;
};

export type PrivacyReview = {
  level: RiskLevel;
  issues: string[];
  recommendation: string;
};

export type CreatorPack = {
  platform: Platform;
  title: string;
  caption: string;
  hashtags: string[];
  thumbnailPrompt: string;
  publishingAngle: string;
  platformRecommendation: string;
  subtitleSuggestion?: string;
};

export type ThumbnailSuggestion = {
  id: string;
  title: string;
  direction: string;
  overlayText: string;
  frameHint: string;
};

export type Moment = {
  id: string;
  title: string;
  start: string;
  end: string;
  type: MomentType;
  score: number;
  reason: string;
  suggestedCaption: string;
  scoreBreakdown: ScoreBreakdown;
  privacyReview: PrivacyReview;
  bestUseCase: string;
  platformHints: Platform[];
  matchedKeywords: string[];
  thumbnailSuggestions: ThumbnailSuggestion[];
  creatorPacks: Record<Platform, CreatorPack>;
  excerpt: string;
  suggestedAction: string;
  confidence: number;
};

export type VideoProject = {
  id: string;
  title: string;
  duration: string;
  durationSeconds: number;
  type: VideoType;
  videoTypeLabel: string;
  creatorGoal: string;
  summary: string;
  mainTopics: string[];
  recommendedEditingStrategy: string;
  bestPlatforms: Platform[];
  privacyStatus: RiskLevel;
  poster: string;
  heroNote: string;
  tags: string[];
  transcript: TranscriptSegment[];
  moments: Moment[];
};

export type MomentSearchResult = {
  query: string;
  matchedMomentId: string;
  start: string;
  end: string;
  confidence: number;
  reason: string;
  suggestedAction: string;
  excerpt: string;
};

export type AlgorithmResult = {
  query: string;
  videoId: string;
  predictedStart: number;
  predictedEnd: number;
  confidence: number;
  groundingScore?: number;
  saliencyScores?: Array<{
    start: number;
    end: number;
    score: number;
  }>;
  sampledFrames?: Array<{
    timestamp: number;
    relevanceScore: number;
  }>;
};

