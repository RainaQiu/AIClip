import { type WorkflowStep } from "@/lib/types";

export const workflowSteps: WorkflowStep[] = [
  {
    id: "metadata",
    label: "读取视频元数据",
    description: "识别视频类型、时长和创作目标。",
  },
  {
    id: "transcript",
    label: "结构化转录内容",
    description: "整理 transcript，并识别语义段落和说话人关系。",
  },
  {
    id: "topics",
    label: "识别 topic shift",
    description: "标记情绪转折、节奏变化和高价值内容段。",
  },
  {
    id: "highlight",
    label: "高光片段排序",
    description: "综合 hook、情绪强度和平台适配度进行打分。",
  },
  {
    id: "creator-pack",
    label: "生成 Creator Pack",
    description: "为候选片段准备标题、文案、标签和封面建议。",
  },
  {
    id: "privacy",
    label: "进行隐私风险审查",
    description: "检查人物暴露、位置信息和发布风险。",
  },
];

