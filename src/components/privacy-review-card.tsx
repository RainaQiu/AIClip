import { AlertTriangle, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { type PrivacyReview } from "@/lib/types";
import { getRiskBadgeTone, getRiskLabel } from "@/lib/utils";

export function PrivacyReviewCard({ review }: { review: PrivacyReview }) {
  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">隐私审查</p>
          <h3 className="mt-2 text-xl font-semibold text-foreground">发布前风险检查</h3>
        </div>
        <Badge className={getRiskBadgeTone(review.level)} variant="outline">
          {getRiskLabel(review.level)}
        </Badge>
      </div>
      <div className="rounded-[24px] bg-muted/55 p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
          <AlertTriangle className="size-4 text-warning" />
          风险项
        </div>
        <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
          {review.issues.map((issue) => (
            <li key={issue}>• {issue}</li>
          ))}
        </ul>
      </div>
      <div className="mt-5 rounded-[24px] border border-border/80 bg-white/70 p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
          <ShieldCheck className="size-4 text-primary" />
          处理建议
        </div>
        <p className="text-sm leading-6 text-muted-foreground">{review.recommendation}</p>
      </div>
    </Card>
  );
}
