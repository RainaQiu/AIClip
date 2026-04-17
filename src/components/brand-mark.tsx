import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <div className="relative flex size-10 items-center justify-center overflow-hidden rounded-2xl bg-foreground text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,160,91,0.92),_transparent_48%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(140deg,_rgba(60,188,177,0.82),_transparent_55%)]" />
        <span className="display-font relative text-sm font-bold tracking-[0.3em]">VC</span>
      </div>
      <div className="flex flex-col">
        <span className="display-font text-sm font-bold tracking-[0.18em] text-foreground">VIBECLIP AI</span>
        <span className="text-xs text-muted-foreground">AI Video Moment Copilot</span>
      </div>
    </div>
  );
}

