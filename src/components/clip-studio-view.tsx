"use client";

import { useEffect } from "react";

import { Download, Save, WandSparkles } from "lucide-react";
import { toast } from "sonner";

import { CreatorPackPanel } from "@/components/creator-pack-panel";
import { PlatformSelector } from "@/components/platform-selector";
import { PrivacyReviewCard } from "@/components/privacy-review-card";
import { ScoreBreakdownChart } from "@/components/score-breakdown-chart";
import { ThumbnailSuggestionCard } from "@/components/thumbnail-suggestion-card";
import { getMomentDisplay } from "@/lib/display-copy";
import { useAppState } from "@/components/providers/app-state-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { generateCreatorPack } from "@/lib/creatorPack";
import { PLATFORMS, type Moment, type Platform, type VideoProject } from "@/lib/types";
import { trackEvent } from "@/lib/analytics";
import { formatMomentTypeLabel, formatPlatformLabel, timeToSeconds } from "@/lib/utils";

type ClipStudioViewProps = {
  moment: Moment;
  project: VideoProject;
};

export function ClipStudioView({ moment, project }: ClipStudioViewProps) {
  const { selectMoment, selectVideo, setPlatform, state } = useAppState();
  const currentPlatform = state.selectedPlatforms[moment.id] ?? project.bestPlatforms[0] ?? "TikTok";
  const creatorPack = generateCreatorPack(moment, currentPlatform);
  const momentDisplay = getMomentDisplay(project.id, moment);

  useEffect(() => {
    selectVideo(project.id);
    selectMoment(project.id, moment.id);
  }, [moment.id, project.id, selectMoment, selectVideo]);

  useEffect(() => {
    trackEvent("creator_pack_generated", {
      videoId: project.id,
      momentId: moment.id,
      platform: currentPlatform,
    });
  }, [currentPlatform, moment.id, project.id]);

  function handleCopyCaption() {
    const payload = [creatorPack.title, creatorPack.caption, creatorPack.hashtags.join(" ")].join("\n\n");

    navigator.clipboard.writeText(payload).then(() => {
      toast.success("内容包已复制。");
      trackEvent("caption_copied", {
        videoId: project.id,
        momentId: moment.id,
        platform: currentPlatform,
      });
    });
  }

  function handleSavePlan() {
    toast.success("片段计划已保存到当前原型会话。");
  }

  function handleMockExport(exportType: string) {
    toast.success(`已生成 ${exportType} 的模拟导出。`);
    trackEvent("mock_export_clicked", {
      videoId: project.id,
      momentId: moment.id,
      platform: currentPlatform,
      exportType,
    });
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <div className="space-y-6">
          <Card className="p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">片段概览</p>
                <h1 className="display-font mt-3 text-3xl font-bold text-foreground">{momentDisplay.title}</h1>
              </div>
              <div className="rounded-[22px] bg-primary/8 px-4 py-3 text-right">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">AI 分数</p>
                <p className="mt-2 text-2xl font-semibold text-foreground">{moment.score}</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[22px] bg-muted/55 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">时间戳</p>
                <p className="mt-2 text-sm font-medium text-foreground">
                  {moment.start} - {moment.end}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  时长约 {timeToSeconds(moment.end) - timeToSeconds(moment.start)} 秒
                </p>
              </div>
              <div className="rounded-[22px] bg-muted/55 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">片段类型</p>
                <p className="mt-2 text-sm font-medium text-foreground">{formatMomentTypeLabel(moment.type)}</p>
                <p className="mt-2 text-sm text-muted-foreground">{momentDisplay.bestUseCase}</p>
              </div>
            </div>
            <div className="mt-5 rounded-[24px] border border-border/80 bg-white/80 p-5">
              <p className="text-sm font-medium text-foreground">为什么 AI 推荐这段</p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{momentDisplay.reason}</p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{momentDisplay.suggestedAction}</p>
            </div>
          </Card>

          <ScoreBreakdownChart breakdown={moment.scoreBreakdown} />
          <PrivacyReviewCard review={momentDisplay.privacyReview} />
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">平台选择</p>
                <h2 className="mt-2 text-xl font-semibold text-foreground">选择发布平台</h2>
              </div>
              <div className="rounded-full bg-muted px-4 py-2 text-sm text-muted-foreground">
                当前输出：{formatPlatformLabel(currentPlatform)}
              </div>
            </div>
            <PlatformSelector
              currentPlatform={currentPlatform}
              onSelect={(platform: Platform) => setPlatform(moment.id, platform)}
              platforms={[...PLATFORMS]}
            />
          </Card>

          <CreatorPackPanel creatorPack={creatorPack} onCopy={handleCopyCaption} />

          <Card className="p-6">
            <div className="mb-5 flex items-center gap-2">
              <WandSparkles className="size-4 text-primary" />
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">封面建议</p>
                <h2 className="mt-1 text-xl font-semibold text-foreground">3 个封面方向建议</h2>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {moment.thumbnailSuggestions.map((suggestion) => (
                <ThumbnailSuggestionCard key={suggestion.id} suggestion={suggestion} />
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">模拟导出</p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">导出与保存</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button onClick={handleCopyCaption}>
                <Download className="size-4" />
                复制文案
              </Button>
              <Button onClick={handleSavePlan} variant="outline">
                <Save className="size-4" />
                保存片段计划
              </Button>
              <Button onClick={() => handleMockExport(`${formatPlatformLabel(currentPlatform)} 模拟包`)} variant="secondary">
                <Download className="size-4" />
                导出 {formatPlatformLabel(currentPlatform)} Mock
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
