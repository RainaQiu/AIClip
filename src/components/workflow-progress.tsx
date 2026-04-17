"use client";

import { useEffect, useState } from "react";

import { CheckCircle2, LoaderCircle } from "lucide-react";

import { Card } from "@/components/ui/card";
import { workflowSteps } from "@/data/workflowSteps";
import { cn } from "@/lib/utils";

type WorkflowProgressProps = {
  onComplete: () => void;
};

export function WorkflowProgress({ onComplete }: WorkflowProgressProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveStep((current) => {
        if (current >= workflowSteps.length - 1) {
          window.clearInterval(interval);
          window.setTimeout(onComplete, 800);
          return current;
        }

        return current + 1;
      });
    }, 900);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  return (
    <section className="mx-auto flex min-h-[calc(100vh-88px)] max-w-5xl items-center px-5 py-12 sm:px-6 lg:px-8">
      <div className="grid w-full gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="hero-frame poster-noise flex min-h-[360px] flex-col justify-end rounded-[38px] p-8 text-white shadow-glow">
          <p className="text-sm uppercase tracking-[0.24em] text-white/55">AI 工作流进度</p>
          <h1 className="display-font mt-4 text-4xl font-bold">VibeClip AI 正在理解这段视频</h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/72">
            这个阶段模拟 6 个可解释 agent 的分析过程，让原型更接近真实的 AI 视频工作流体验。
          </p>
          <div className="mt-8 flex gap-3">
            {workflowSteps.map((step, index) => (
              <div
                className={cn(
                  "h-1 flex-1 rounded-full bg-white/14 transition",
                  index <= activeStep && "animate-pulseLine bg-[#ffb072]",
                )}
                key={step.id}
              />
            ))}
          </div>
        </div>
        <Card className="p-6 md:p-8">
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">运行中的 Agent</p>
            <h2 className="display-font mt-3 text-3xl font-bold text-foreground">AI 分析链路</h2>
          </div>
          <div className="space-y-4">
            {workflowSteps.map((step, index) => {
              const isCompleted = index < activeStep;
              const isProcessing = index === activeStep;

              return (
                <div
                  className={cn(
                    "flex items-start gap-4 rounded-[24px] border px-5 py-4 transition",
                    isCompleted
                      ? "border-emerald-200 bg-emerald-50/70"
                      : isProcessing
                        ? "border-primary/35 bg-primary/5"
                        : "border-border/80 bg-muted/40",
                  )}
                  key={step.id}
                >
                  <div className="mt-1">
                    {isCompleted ? (
                      <CheckCircle2 className="size-5 text-emerald-600" />
                    ) : isProcessing ? (
                      <LoaderCircle className="size-5 animate-spin text-primary" />
                    ) : (
                      <div className="size-5 rounded-full border border-border/80 bg-white" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">{step.label}</h3>
                      <span className="text-xs text-muted-foreground">
                        {isCompleted ? "已完成" : isProcessing ? "处理中" : "待处理"}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </section>
  );
}
