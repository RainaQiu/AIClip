import { Aperture } from "lucide-react";

import { Card } from "@/components/ui/card";
import { type ThumbnailSuggestion } from "@/lib/types";

export function ThumbnailSuggestionCard({ suggestion }: { suggestion: ThumbnailSuggestion }) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center gap-2 text-sm font-medium text-foreground">
        <Aperture className="size-4 text-primary" />
        {suggestion.title}
      </div>
      <p className="display-font text-lg font-semibold text-foreground">{suggestion.overlayText}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{suggestion.direction}</p>
      <div className="mt-4 rounded-[20px] bg-muted/55 p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">画面建议</p>
        <p className="mt-2 text-sm leading-6 text-foreground">{suggestion.frameHint}</p>
      </div>
    </Card>
  );
}
