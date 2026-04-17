import { Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getMomentDisplay } from "@/lib/display-copy";
import { type VideoProject } from "@/lib/types";
import { cn, formatMomentTypeLabel, timeToSeconds } from "@/lib/utils";

type MomentTimelineProps = {
  project: VideoProject;
  selectedMomentId: string;
  onSelect: (momentId: string) => void;
};

export function MomentTimeline({ onSelect, project, selectedMomentId }: MomentTimelineProps) {
  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">高光时间线</p>
          <h2 className="display-font mt-2 text-2xl font-bold text-foreground">横向高光时间线</h2>
        </div>
        <Badge variant="outline">{project.duration}</Badge>
      </div>
      <div className="timeline-scroll overflow-x-auto pb-3">
        <div className="min-w-[760px]">
          <div className="relative h-28 rounded-[28px] bg-muted/60 px-5 py-6">
            <div className="absolute left-5 right-5 top-1/2 h-2 -translate-y-1/2 rounded-full bg-white" />
            {project.moments.map((moment) => {
              const start = (timeToSeconds(moment.start) / project.durationSeconds) * 100;
              const width =
                ((timeToSeconds(moment.end) - timeToSeconds(moment.start)) / project.durationSeconds) * 100;
              const isSelected = selectedMomentId === moment.id;
              const momentDisplay = getMomentDisplay(project.id, moment);

              return (
                <button
                  className={cn(
                    "absolute top-1/2 h-10 -translate-y-1/2 rounded-full border px-3 text-left shadow-sm transition",
                    isSelected
                      ? "border-transparent bg-primary text-white"
                      : "border-border/70 bg-white/92 text-foreground hover:border-primary/35 hover:bg-white",
                  )}
                  key={moment.id}
                  onClick={() => onSelect(moment.id)}
                  style={{
                    left: `${Math.min(start, 88)}%`,
                    minWidth: "124px",
                    width: `${Math.max(width, 12)}%`,
                  }}
                  type="button"
                >
                  <span className="block truncate text-xs font-medium uppercase tracking-[0.16em]">
                    {formatMomentTypeLabel(moment.type)}
                  </span>
                  <span className="mt-1 block truncate text-sm font-semibold">{momentDisplay.title}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {project.moments.map((moment) => {
              const momentDisplay = getMomentDisplay(project.id, moment);

              return (
                <button
                  className={cn(
                    "rounded-[22px] border px-4 py-4 text-left transition",
                    selectedMomentId === moment.id
                      ? "border-primary/35 bg-primary/5"
                      : "border-border/80 bg-white/76 hover:border-primary/25 hover:bg-white",
                  )}
                  key={moment.id}
                  onClick={() => onSelect(moment.id)}
                  type="button"
                >
                  <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    <Clock3 className="size-3.5" />
                    {moment.start} - {moment.end}
                  </div>
                  <p className="text-sm font-semibold text-foreground">{momentDisplay.title}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
}
