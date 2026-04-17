"use client";

import Link from "next/link";

import { ArrowRight, MoveRight, Search, ShieldCheck, Sparkles, WandSparkles } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

const featureCards = [
  {
    icon: Search,
    title: "自然语言找片段",
    description: "像问聊天机器人一样问视频：找最好笑的、最适合开头的、最适合某个平台的片段。",
  },
  {
    icon: Sparkles,
    title: "可解释高光推荐",
    description: "每个推荐片段都给出原因、维度分数和建议用途，而不是只给一个黑盒分数。",
  },
  {
    icon: WandSparkles,
    title: "多平台内容包生成",
    description: "一键切换 TikTok、Shorts、小红书和 Bilibili，生成标题、文案、标签和封面方向。",
  },
  {
    icon: ShieldCheck,
    title: "隐私与安全审查",
    description: "在发布前提示人物露出、位置信息和字幕风险，让原型更贴近真实 AI 产品。",
  },
];

const workflowSteps = ["理解视频", "检索片段", "高光评分", "生成内容", "风险审查", "模拟导出"];

export default function LandingPage() {
  return (
    <main>
      <section className="hero-frame poster-noise">
        <div className="mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-20">
          <div className="flex flex-col justify-center text-white content-reveal">
            <BrandMark className="mb-8 [&_*]:text-white [&_.text-muted-foreground]:text-white/65" />
            <Badge className="mb-6 w-fit bg-white/10 text-white" variant="outline">
              AI 视频工作流原型
            </Badge>
            <h1 className="display-font max-w-3xl text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
              把长视频变成
              <span className="block text-[#ffb072]">可搜索、可解释、可发布</span>
              的高光时刻
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/76 sm:text-lg">
              VibeClip AI 用前端可交互原型演示完整 AI 视频工作流：从视频理解、片段检索、高光推荐到多平台 Creator Pack
              与风险检查，帮助创作者更快做出内容决策。
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                className={buttonStyles({ className: "bg-white text-foreground hover:bg-white/92", size: "lg" })}
                href="/demo"
                onClick={() => trackEvent("start_demo_clicked", { entry: "landing" })}
              >
                开始体验 Demo
                <ArrowRight className="size-4" />
              </Link>
              <a
                className="inline-flex items-center gap-2 text-sm font-medium text-white/76 transition hover:text-white"
                href="#workflow"
              >
                查看工作流
                <MoveRight className="size-4" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {["AI 推荐，用户决策", "自然语言找片段", "多平台内容包", "隐私风险提醒"].map((pill) => (
                <div className="metric-pill rounded-full px-4 py-2 text-sm text-white/86" key={pill}>
                  {pill}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center">
            <div className="relative w-full overflow-hidden rounded-[36px] border border-white/10 bg-white/8 p-5 shadow-glow backdrop-blur-sm">
              <div className="mb-5 flex items-center justify-between text-white/70">
                <span className="text-xs uppercase tracking-[0.24em]">AI 工作台预览</span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs">可搜索的高光片段</span>
              </div>
              <div className="grid gap-4">
                <div className="rounded-[28px] border border-white/10 bg-white/8 p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/50">当前主推片段</p>
                      <h3 className="display-font mt-2 text-2xl font-bold text-white">随机连麦突然聊出 crush 感</h3>
                    </div>
                    <div className="rounded-[22px] bg-[#ffb072]/16 px-4 py-3 text-right">
                      <p className="text-xs uppercase tracking-[0.18em] text-white/50">AI 分数</p>
                      <p className="mt-2 text-2xl font-semibold text-white">93</p>
                    </div>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-[22px] bg-white/8 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-white/50">推荐理由</p>
                      <p className="mt-2 text-sm leading-6 text-white/78">
                        双方同时笑场、互动节奏很快，而且情绪转折非常明显，适合拿来做高留存开头。
                      </p>
                    </div>
                    <div className="rounded-[22px] bg-white/8 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-white/50">建议动作</p>
                      <p className="mt-2 text-sm leading-6 text-white/78">
                        先把这段做成 TikTok 主推版，再补一版小红书风格字幕和封面文案。
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
                  <div className="rounded-[28px] border border-white/10 bg-white/8 p-5">
                    <div className="mb-4 flex items-center justify-between text-white/72">
                      <span className="text-xs uppercase tracking-[0.2em]">时间线</span>
                      <span className="text-sm">03:12 - 03:48</span>
                    </div>
                    <div className="relative h-16 overflow-hidden rounded-full bg-white/8">
                      <div className="absolute inset-y-0 left-[14%] w-[18%] rounded-full bg-[#4ac4b6]/55" />
                      <div className="absolute inset-y-0 left-[42%] w-[22%] rounded-full bg-[#ffb072]" />
                      <div className="absolute inset-y-0 left-[74%] w-[12%] rounded-full bg-white/16" />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["破冰", "搞笑", "暧昧", "收尾"].map((tag) => (
                        <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-white/76" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[28px] border border-white/10 bg-white/8 p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/50">Creator Pack</p>
                    <div className="mt-4 space-y-3">
                      <div className="rounded-[22px] bg-white/8 p-4">
                        <p className="text-xs text-white/50">标题</p>
                        <p className="mt-1 text-sm text-white">随机连麦突然聊出 crush 感</p>
                      </div>
                      <div className="rounded-[22px] bg-white/8 p-4">
                        <p className="text-xs text-white/50">平台</p>
                        <p className="mt-1 text-sm text-white">TikTok / 小红书</p>
                      </div>
                      <div className="rounded-[22px] bg-white/8 p-4">
                        <p className="text-xs text-white/50">风险</p>
                        <p className="mt-1 text-sm text-white">中风险：建议弱化地点信息</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">核心能力</p>
          <h2 className="display-font mt-3 text-4xl font-bold text-foreground">不是单点功能，而是一条创作者工作流</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((feature) => (
            <div className="rounded-[30px] border border-border/70 bg-white/80 p-6 shadow-soft" key={feature.title}>
              <feature.icon className="mb-6 size-5 text-primary" />
              <h3 className="display-font text-xl font-bold text-foreground">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-6 lg:px-8" id="workflow">
        <div className="rounded-[36px] border border-border/70 bg-white/82 p-8 shadow-soft">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">工作流预览</p>
              <h2 className="display-font mt-3 text-4xl font-bold text-foreground">
                理解视频 → 检索片段 → 高光评分 → 生成内容 → 风险审查 → 模拟导出
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
              从 Demo 视频选择，到 AI 分析、搜索片段、生成 Creator Pack 与发布前风险检查，整个 MVP 都围绕“AI
              辅助决策”展开。
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-6">
            {workflowSteps.map((step, index) => (
              <div className="rounded-[26px] border border-border/70 bg-muted/50 p-5" key={step}>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">0{index + 1}</p>
                <p className="mt-4 display-font text-lg font-bold text-foreground">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
