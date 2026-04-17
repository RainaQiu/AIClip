"use client";

import { UploadCloud } from "lucide-react";

import { VideoCard } from "@/components/video-card";
import { demoVideos } from "@/data/demoVideos";
import { useAppState } from "@/components/providers/app-state-provider";
import { trackEvent } from "@/lib/analytics";

export default function DemoPage() {
  const { selectVideo } = useAppState();

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8">
      <section className="content-reveal">
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">选择视频项目</p>
        <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="display-font text-4xl font-bold text-foreground sm:text-5xl">选择一个 Demo 视频项目</h1>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              当前 MVP 使用 mock video metadata、timestamped transcript 和 mock highlight moments
              来完整演示产品工作流。你可以从聊天、播客访谈和课程讲解三种场景开始。
            </p>
          </div>
          <div className="max-w-md rounded-[28px] border border-border/70 bg-white/76 p-5 shadow-soft">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">MVP 范围</p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              当前不处理真实上传视频，也不调用任何后端算法；重点是把产品经理视角下的功能、信息架构和 AI workflow
              展示清楚。
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-6 xl:grid-cols-3">
        {demoVideos.map((project) => (
          <VideoCard
            href={`/workspace/${project.id}`}
            key={project.id}
            onStart={() => {
              selectVideo(project.id);
              trackEvent("video_selected", {
                videoId: project.id,
                videoType: project.type,
                creatorGoal: project.creatorGoal,
              });
            }}
            project={project}
          />
        ))}
      </section>

      <section className="mt-12 rounded-[34px] border border-dashed border-border bg-white/60 p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">未来上传区域</p>
            <h2 className="display-font mt-3 text-3xl font-bold text-foreground">真实视频上传入口</h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              后续版本会在这里支持真实视频上传、ASR 转写、Temporal Grounding 算法接入和片段预览。本次原型只保留占位区域，
              用于说明未来扩展路径。
            </p>
          </div>
          <div className="flex h-36 w-full max-w-sm flex-col items-center justify-center rounded-[30px] border border-dashed border-border/90 bg-muted/35 text-center">
            <UploadCloud className="size-8 text-primary" />
            <p className="mt-4 text-sm font-medium text-foreground">上传区占位</p>
            <p className="mt-1 text-xs text-muted-foreground">MVP 中不启用真实上传能力</p>
          </div>
        </div>
      </section>
    </main>
  );
}
