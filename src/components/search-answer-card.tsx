import Link from "next/link";

import { ArrowRight, BrainCircuit, Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getMomentDisplay } from "@/lib/display-copy";
import { type Moment, type MomentSearchResult, type VideoProject } from "@/lib/types";

type SearchAnswerCardProps = {
  matchedMoment: Moment;
  project: VideoProject;
  result: MomentSearchResult;
};

export function SearchAnswerCard({ matchedMoment, project, result }: SearchAnswerCardProps) {
  const momentDisplay = getMomentDisplay(project.id, matchedMoment);

  return (
    <Card className="p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">AI 回答</p>
          <h2 className="display-font mt-2 text-2xl font-bold text-foreground">{momentDisplay.title}</h2>
        </div>
        <Badge variant="accent">置信度 {Math.round(result.confidence * 100)}%</Badge>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[24px] bg-muted/50 p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
            <Clock3 className="size-4 text-primary" />
            最佳匹配
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            {result.start} - {result.end}
          </p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{result.excerpt}</p>
        </div>
        <div className="rounded-[24px] bg-white/75 p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
            <BrainCircuit className="size-4 text-primary" />
            推荐理由
          </div>
          <p className="text-sm leading-6 text-muted-foreground">{result.reason}</p>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            <span className="font-medium text-foreground">建议用法：</span>
            {result.suggestedAction}
          </p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link className={buttonStyles({})} href={`/clip/${project.id}/${matchedMoment.id}`}>
          前往内容工作台
          <ArrowRight className="size-4" />
        </Link>
        <Link className={buttonStyles({ variant: "outline" })} href={`/workspace/${project.id}`}>
          返回分析页
        </Link>
      </div>
    </Card>
  );
}
