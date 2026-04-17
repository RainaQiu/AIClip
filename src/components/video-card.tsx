import Image from "next/image";
import Link from "next/link";

import { ArrowRight, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getProjectDisplay } from "@/lib/display-copy";
import { type VideoProject } from "@/lib/types";

type VideoCardProps = {
  project: VideoProject;
  href?: string;
  onStart?: () => void;
};

export function VideoCard({ href, onStart, project }: VideoCardProps) {
  const projectDisplay = getProjectDisplay(project);

  return (
    <Card className="group overflow-hidden border-white/60 bg-white/84 transition duration-300 hover:-translate-y-1 hover:shadow-glow">
      <div className="relative h-52 overflow-hidden">
        <Image
          alt={projectDisplay.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          src={project.poster}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101826]/85 via-[#101826]/10 to-transparent" />
        <div className="absolute left-5 right-5 top-5 flex flex-wrap gap-2">
          <Badge className="bg-white/15 text-white" variant="outline">
            {project.videoTypeLabel}
          </Badge>
          <Badge className="bg-white/15 text-white" variant="outline">
            {project.duration}
          </Badge>
        </div>
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-white/70">示例项目</p>
          <h3 className="display-font text-2xl font-bold">{projectDisplay.title}</h3>
        </div>
      </div>
      <CardContent className="flex flex-col gap-5 p-6">
        <div className="flex flex-wrap gap-2">
          {projectDisplay.tags.map((tag) => (
            <Badge key={tag} variant="muted">
              {tag}
            </Badge>
          ))}
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">创作目标</p>
          <p className="text-sm leading-6 text-foreground">{project.creatorGoal}</p>
        </div>
        <div className="rounded-[24px] bg-muted/70 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-foreground">
            <Sparkles className="size-4 text-primary" />
            AI 推荐策略
          </div>
          <p className="text-sm leading-6 text-muted-foreground">{project.heroNote}</p>
        </div>
        {href ? (
          <Link className={buttonStyles({ className: "w-full justify-between" })} href={href} onClick={onStart}>
            开始分析
            <ArrowRight className="size-4" />
          </Link>
        ) : (
          <button className={buttonStyles({ className: "w-full justify-between" })} onClick={onStart} type="button">
            开始分析
            <ArrowRight className="size-4" />
          </button>
        )}
      </CardContent>
    </Card>
  );
}
