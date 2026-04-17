"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { MessageSquareText, RefreshCcw, Search } from "lucide-react";

import { AISummaryPanel } from "@/components/ai-summary-panel";
import { HighlightCard } from "@/components/highlight-card";
import { MomentTimeline } from "@/components/moment-timeline";
import { ProjectHeaderStats } from "@/components/project-header-stats";
import { ScoreBreakdownChart } from "@/components/score-breakdown-chart";
import { VideoPreview } from "@/components/video-preview";
import { WorkflowProgress } from "@/components/workflow-progress";
import { getMomentDisplay } from "@/lib/display-copy";
import { useAppState } from "@/components/providers/app-state-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { type VideoProject } from "@/lib/types";
import { trackEvent } from "@/lib/analytics";

const quickQuestions = [
  "找出最适合做开头的片段",
  "找出最好笑的一段",
  "哪一段最适合发 TikTok？",
  "找出最适合做封面的片段",
];

export function WorkspaceView({ project }: { project: VideoProject }) {
  const router = useRouter();
  const { markWorkflowComplete, resetWorkflow, selectMoment, selectVideo, state } = useAppState();
  const [quickQuery, setQuickQuery] = useState("");

  const selectedMomentId = state.selectedMoments[project.id] ?? project.moments[0]?.id;
  const selectedMoment = project.moments.find((moment) => moment.id === selectedMomentId) ?? project.moments[0];
  const selectedMomentDisplay = getMomentDisplay(project.id, selectedMoment);
  const workflowFinished = Boolean(state.workflowCompleted[project.id]);

  useEffect(() => {
    selectVideo(project.id);

    if (!state.selectedMoments[project.id] && project.moments[0]) {
      selectMoment(project.id, project.moments[0].id);
    }
  }, [project.id, project.moments, selectMoment, selectVideo, state.selectedMoments]);

  useEffect(() => {
    if (workflowFinished) {
      trackEvent("dashboard_viewed", { videoId: project.id });
    }
  }, [project.id, workflowFinished]);

  function handleSelectMoment(momentId: string) {
    const nextMoment = project.moments.find((moment) => moment.id === momentId);

    if (!nextMoment) {
      return;
    }

    selectMoment(project.id, momentId);
    trackEvent("highlight_clicked", {
      videoId: project.id,
      momentId,
      momentType: nextMoment.type,
    });
  }

  function handleQuickSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = quickQuery.trim();

    if (!trimmed) {
      return;
    }

    router.push(`/search/${project.id}?q=${encodeURIComponent(trimmed)}`);
  }

  if (!workflowFinished) {
    return <WorkflowProgress onComplete={() => markWorkflowComplete(project.id)} />;
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
      <div className="space-y-6">
        <ProjectHeaderStats project={project} />

        <section className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
          <VideoPreview moment={selectedMoment} project={project} />
          <div className="space-y-6">
            <AISummaryPanel project={project} />
            <Card className="p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">快速检索</p>
                  <h2 className="mt-2 text-xl font-semibold text-foreground">像问 ChatGPT 一样问视频</h2>
                </div>
                <Button size="sm" variant="outline" onClick={() => resetWorkflow(project.id)}>
                  <RefreshCcw className="size-4" />
                  重新运行分析
                </Button>
              </div>
              <form className="flex flex-col gap-3 sm:flex-row" onSubmit={handleQuickSearchSubmit}>
                <Input
                  onChange={(event) => setQuickQuery(event.target.value)}
                  placeholder="例如：找出最适合做开头的片段"
                  value={quickQuery}
                />
                <Button className="shrink-0" type="submit">
                  <Search className="size-4" />
                  搜索片段
                </Button>
              </form>
              <div className="mt-4 flex flex-wrap gap-2">
                {quickQuestions.map((question) => (
                  <button
                    className="rounded-full border border-border bg-white/75 px-4 py-2 text-sm text-muted-foreground transition hover:border-primary/25 hover:text-foreground"
                    key={question}
                    onClick={() => setQuickQuery(question)}
                    type="button"
                  >
                    {question}
                  </button>
                ))}
              </div>
              <div className="mt-5 rounded-[24px] bg-muted/45 p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
                  <MessageSquareText className="size-4 text-primary" />
                  当前推荐片段
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="accent">{selectedMomentDisplay.title}</Badge>
                  <Badge variant="outline">
                    {selectedMoment.start} - {selectedMoment.end}
                  </Badge>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <MomentTimeline onSelect={handleSelectMoment} project={project} selectedMomentId={selectedMoment.id} />

        <section className="grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
          <div className="grid gap-6 xl:grid-cols-2">
            {project.moments.map((moment) => (
              <HighlightCard
                clipHref={`/clip/${project.id}/${moment.id}`}
                key={moment.id}
                moment={moment}
                onSelect={() => handleSelectMoment(moment.id)}
                projectId={project.id}
                selected={selectedMoment.id === moment.id}
              />
            ))}
          </div>
          <div className="space-y-6">
            <ScoreBreakdownChart breakdown={selectedMoment.scoreBreakdown} />
            <Card className="p-6">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">推荐文案</p>
              <h3 className="mt-2 text-xl font-semibold text-foreground">{selectedMomentDisplay.suggestedCaption}</h3>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{selectedMomentDisplay.suggestedAction}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {selectedMoment.matchedKeywords.map((keyword) => (
                  <Badge key={keyword} variant="muted">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}
