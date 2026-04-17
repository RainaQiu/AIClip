import { BarChart3 } from "lucide-react";

import { Card } from "@/components/ui/card";
import { type ScoreBreakdown } from "@/lib/types";

const metricConfig: Array<{
  key: keyof ScoreBreakdown;
  label: string;
  tone: string;
}> = [
  { key: "hookScore", label: "开头吸引力", tone: "from-[#ff8c5a] to-[#ffb072]" },
  { key: "emotionScore", label: "情绪强度", tone: "from-[#f97373] to-[#fca5a5]" },
  { key: "contextClarity", label: "上下文清晰度", tone: "from-[#4ac4b6] to-[#7dd3c7]" },
  { key: "visualStability", label: "画面稳定度", tone: "from-[#60a5fa] to-[#93c5fd]" },
  { key: "platformFit", label: "平台适配度", tone: "from-[#6366f1] to-[#818cf8]" },
  { key: "riskScore", label: "风险分", tone: "from-[#f59e0b] to-[#fcd34d]" },
];

export function ScoreBreakdownChart({ breakdown }: { breakdown: ScoreBreakdown }) {
  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center gap-2">
        <BarChart3 className="size-4 text-primary" />
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">评分拆解</p>
          <h3 className="mt-1 text-xl font-semibold text-foreground">评分维度拆解</h3>
        </div>
      </div>
      <div className="space-y-4">
        {metricConfig.map((metric) => {
          const value = breakdown[metric.key];

          return (
            <div key={metric.key}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">{metric.label}</span>
                <span className="text-muted-foreground">{value}</span>
              </div>
              <div className="h-3 rounded-full bg-muted">
                <div
                  className={`h-3 rounded-full bg-gradient-to-r ${metric.tone}`}
                  style={{ width: `${Math.min(value, 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
