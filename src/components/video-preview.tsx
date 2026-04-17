import Image from "next/image";

import { PlayCircle, WandSparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getMomentDisplay, getProjectDisplay } from "@/lib/display-copy";
import { type Moment, type VideoProject } from "@/lib/types";

export function VideoPreview({ moment, project }: { project: VideoProject; moment: Moment }) {
  const projectDisplay = getProjectDisplay(project);
  const momentDisplay = getMomentDisplay(project.id, moment);

  return (
    <Card className="overflow-hidden">
      <div className="relative h-[360px] overflow-hidden rounded-[28px]">
        <Image alt={projectDisplay.title} className="object-cover" fill sizes="100vw" src={project.poster} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/15 to-transparent" />
        <div className="absolute left-6 top-6 flex flex-wrap gap-2">
          <Badge className="bg-white/15 text-white" variant="outline">
            原型视频预览
          </Badge>
          <Badge className="bg-white/15 text-white" variant="outline">
            {moment.start} - {moment.end}
          </Badge>
        </div>
        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-5">
          <div className="max-w-xl text-white">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/65">当前选中片段</p>
            <h3 className="display-font text-2xl font-bold">{momentDisplay.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/76">{moment.excerpt}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm text-white backdrop-blur-sm md:flex">
              <WandSparkles className="size-4" />
              AI 推荐片段
            </div>
            <button
              className="flex size-14 items-center justify-center rounded-full bg-white text-foreground shadow-soft transition hover:scale-105"
              type="button"
            >
              <PlayCircle className="size-6" />
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
}
