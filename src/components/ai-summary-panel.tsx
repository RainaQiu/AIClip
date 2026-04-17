import { Bot, Languages, Sparkles, WandSparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getProjectDisplay } from "@/lib/display-copy";
import { type VideoProject } from "@/lib/types";
import { formatPlatformLabel } from "@/lib/utils";

export function AISummaryPanel({ project }: { project: VideoProject }) {
  const projectDisplay = getProjectDisplay(project);

  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">AI 总结</p>
          <h2 className="display-font mt-2 text-2xl font-bold text-foreground">AI 理解结果</h2>
        </div>
        <Badge variant="accent">AI 推荐，用户决策</Badge>
      </div>
      <div className="space-y-5">
        <div className="rounded-[24px] bg-muted/70 p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
            <Bot className="size-4 text-primary" />
            视频总结
          </div>
          <p className="text-sm leading-6 text-muted-foreground">{projectDisplay.summary}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[22px] border border-border/80 bg-white/75 p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
              <Sparkles className="size-4 text-accent" />
              主要主题
            </div>
            <div className="flex flex-wrap gap-2">
              {project.mainTopics.map((topic) => (
                <Badge key={topic} variant="muted">
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
          <div className="rounded-[22px] border border-border/80 bg-white/75 p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
              <WandSparkles className="size-4 text-primary" />
              推荐剪辑策略
            </div>
            <p className="text-sm leading-6 text-muted-foreground">{project.recommendedEditingStrategy}</p>
          </div>
        </div>
        <div className="rounded-[22px] border border-border/80 bg-white/75 p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
            <Languages className="size-4 text-primary" />
            推荐平台组合
          </div>
          <div className="flex flex-wrap gap-2">
            {project.bestPlatforms.map((platform) => (
              <Badge key={platform} variant="outline">
                {formatPlatformLabel(platform)}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
