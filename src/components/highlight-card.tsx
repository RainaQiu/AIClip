import Link from "next/link";

import { ArrowRight, ShieldAlert, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getMomentDisplay } from "@/lib/display-copy";
import { type Moment } from "@/lib/types";
import { formatMomentTypeLabel, formatPlatformLabel, getRiskBadgeTone, getRiskLabel } from "@/lib/utils";

type HighlightCardProps = {
  projectId: string;
  moment: Moment;
  selected: boolean;
  onSelect: () => void;
  clipHref: string;
};

export function HighlightCard({ clipHref, moment, onSelect, projectId, selected }: HighlightCardProps) {
  const momentDisplay = getMomentDisplay(projectId, moment);

  return (
    <Card className={selected ? "border-primary/35 bg-primary/5" : ""}>
      <div className="flex h-full flex-col p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{formatMomentTypeLabel(moment.type)}</Badge>
              <Badge variant="outline">
                {moment.start} - {moment.end}
              </Badge>
            </div>
            <h3 className="display-font mt-4 text-2xl font-bold text-foreground">{momentDisplay.title}</h3>
          </div>
          <div className="rounded-[22px] bg-white px-4 py-3 text-right shadow-sm">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">得分</p>
            <p className="mt-2 text-2xl font-semibold text-foreground">{moment.score}</p>
          </div>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">{momentDisplay.reason}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {moment.platformHints.map((platform) => (
            <Badge key={platform} variant="muted">
              {formatPlatformLabel(platform)}
            </Badge>
          ))}
        </div>
        <div className="mt-5 rounded-[24px] bg-white/85 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
            <Sparkles className="size-4 text-primary" />
            为什么推荐这段
          </div>
          <p className="text-sm leading-6 text-muted-foreground">{momentDisplay.bestUseCase}</p>
        </div>
        <div className="mt-5 flex items-center gap-2">
          <ShieldAlert className="size-4 text-warning" />
          <Badge className={getRiskBadgeTone(momentDisplay.privacyReview.level)} variant="outline">
            {getRiskLabel(momentDisplay.privacyReview.level)}
          </Badge>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className={buttonStyles({ variant: "outline" })} onClick={onSelect} type="button">
            查看评分拆解
          </button>
          <Link className={buttonStyles({ className: "justify-between" })} href={clipHref}>
            生成内容包
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
