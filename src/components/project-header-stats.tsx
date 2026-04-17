import { Activity, AlarmClock, ShieldAlert, Sparkles, Video } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getProjectDisplay } from "@/lib/display-copy";
import { type VideoProject } from "@/lib/types";
import { formatPlatformLabel, getAverageScore, getRiskBadgeTone, getRiskLabel } from "@/lib/utils";

export function ProjectHeaderStats({ project }: { project: VideoProject }) {
  const averageScore = getAverageScore(project);
  const projectDisplay = getProjectDisplay(project);

  return (
    <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <Card className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{project.videoTypeLabel}</Badge>
              <Badge className={getRiskBadgeTone(project.privacyStatus)} variant="outline">
                {getRiskLabel(project.privacyStatus)}
              </Badge>
            </div>
            <div>
              <h1 className="display-font text-3xl font-bold text-foreground">{projectDisplay.title}</h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{projectDisplay.summary}</p>
            </div>
          </div>
          <div className="rounded-[24px] border border-border/80 bg-muted/60 px-4 py-3 text-right">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">AI 策略</p>
            <p className="mt-1 max-w-xs text-sm leading-6 text-foreground">{project.recommendedEditingStrategy}</p>
          </div>
        </div>
      </Card>
      <Card className="grid grid-cols-2 gap-3 p-6">
        {[
          { icon: Video, label: "视频时长", value: project.duration },
          { icon: Sparkles, label: "AI 识别片段", value: `${project.moments.length}` },
          { icon: Activity, label: "平均高光分", value: `${averageScore}` },
          { icon: AlarmClock, label: "最佳平台", value: formatPlatformLabel(project.bestPlatforms[0]) },
        ].map((item) => (
          <div className="rounded-[22px] border border-border/70 bg-white/75 p-4" key={item.label}>
            <item.icon className="mb-3 size-4 text-primary" />
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{item.label}</p>
            <p className="mt-2 text-lg font-semibold text-foreground">{item.value}</p>
          </div>
        ))}
        <div className="col-span-2 rounded-[22px] border border-border/70 bg-white/75 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
            <ShieldAlert className="size-4 text-warning" />
            风险状态
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            {project.privacyStatus === "Medium"
              ? "存在可控风险，建议发布前处理人物露出或字幕中的地点信息。"
              : "当前片段整体风险较低，适合快速进入 Creator Pack 生成阶段。"}
          </p>
        </div>
      </Card>
    </section>
  );
}
