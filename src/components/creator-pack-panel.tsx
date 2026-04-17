import { Copy, Hash, Languages, PenSquare, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { type CreatorPack } from "@/lib/types";
import { formatPlatformLabel } from "@/lib/utils";

type CreatorPackPanelProps = {
  creatorPack: CreatorPack;
  onCopy: () => void;
};

export function CreatorPackPanel({ creatorPack, onCopy }: CreatorPackPanelProps) {
  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">生成结果</p>
          <h3 className="mt-2 text-xl font-semibold text-foreground">{formatPlatformLabel(creatorPack.platform)}</h3>
        </div>
        <Button size="sm" variant="outline" onClick={onCopy}>
          <Copy className="size-4" />
          复制文案
        </Button>
      </div>
      <div className="space-y-4">
        <div className="rounded-[24px] bg-muted/55 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
            <PenSquare className="size-4 text-primary" />
            标题
          </div>
          <p className="text-sm leading-6 text-foreground">{creatorPack.title}</p>
        </div>
        <div className="rounded-[24px] bg-white/75 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
            <Sparkles className="size-4 text-primary" />
            Caption 文案
          </div>
          <p className="text-sm leading-6 text-muted-foreground">{creatorPack.caption}</p>
        </div>
        <div className="rounded-[24px] bg-white/75 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
            <Hash className="size-4 text-primary" />
            标签
          </div>
          <div className="flex flex-wrap gap-2">
            {creatorPack.hashtags.map((hashtag) => (
              <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground" key={hashtag}>
                {hashtag}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-[24px] bg-white/75 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
            <Languages className="size-4 text-primary" />
            发布角度
          </div>
          <p className="text-sm leading-6 text-muted-foreground">{creatorPack.publishingAngle}</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            <span className="font-medium text-foreground">平台建议：</span>
            {creatorPack.platformRecommendation}
          </p>
          {creatorPack.subtitleSuggestion ? (
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              <span className="font-medium text-foreground">字幕建议：</span>
              {creatorPack.subtitleSuggestion}
            </p>
          ) : null}
        </div>
        <div className="rounded-[24px] border border-border/80 bg-muted/40 p-4">
          <p className="text-sm font-medium text-foreground">封面提示词</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{creatorPack.thumbnailPrompt}</p>
        </div>
      </div>
    </Card>
  );
}
