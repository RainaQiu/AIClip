import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { type MomentType, type Platform, type RiskLevel, type VideoProject } from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function timeToSeconds(timestamp: string) {
  const [minutes, seconds] = timestamp.split(":").map(Number);
  return minutes * 60 + seconds;
}

export function secondsToTimestamp(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.round(seconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

export function getAverageScore(project: VideoProject) {
  return Math.round(
    project.moments.reduce((total, moment) => total + moment.score, 0) / project.moments.length,
  );
}

export function formatMomentTypeLabel(type: MomentType) {
  const labels: Record<MomentType, string> = {
    funny: "搞笑时刻",
    flirting: "暧昧互动",
    insight: "观点亮点",
    reaction: "强反应",
    educational: "知识片段",
  };

  return labels[type];
}

export function formatVideoTypeLabel(type: VideoProject["type"]) {
  const labels: Record<VideoProject["type"], string> = {
    chat: "多人聊天",
    lecture: "课程讲解",
    podcast: "播客访谈",
    vlog: "Vlog",
  };

  return labels[type];
}

export function getRiskBadgeTone(level: RiskLevel) {
  const tones: Record<RiskLevel, string> = {
    Low: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Medium: "bg-amber-100 text-amber-700 border-amber-200",
    High: "bg-rose-100 text-rose-700 border-rose-200",
  };

  return tones[level];
}

export function getRiskLabel(level: RiskLevel) {
  const labels: Record<RiskLevel, string> = {
    Low: "低风险",
    Medium: "中风险",
    High: "高风险",
  };

  return labels[level];
}

export function formatPlatformLabel(platform: Platform) {
  const labels: Record<Platform, string> = {
    TikTok: "TikTok",
    "YouTube Shorts": "YouTube Shorts",
    "Instagram Reels": "Instagram Reels",
    Xiaohongshu: "小红书",
    Bilibili: "Bilibili",
  };

  return labels[platform];
}

export function average(numbers: number[]) {
  return Math.round(numbers.reduce((total, current) => total + current, 0) / numbers.length);
}

