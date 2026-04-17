import { type Platform } from "@/lib/types";
import { cn, formatPlatformLabel } from "@/lib/utils";

type PlatformSelectorProps = {
  currentPlatform: Platform;
  onSelect: (platform: Platform) => void;
  platforms: Platform[];
};

export function PlatformSelector({
  currentPlatform,
  onSelect,
  platforms,
}: PlatformSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {platforms.map((platform) => (
        <button
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-medium transition",
            platform === currentPlatform
              ? "border-transparent bg-foreground text-white"
              : "border-border bg-white/70 text-muted-foreground hover:text-foreground",
          )}
          key={platform}
          onClick={() => onSelect(platform)}
          type="button"
        >
          {formatPlatformLabel(platform)}
        </button>
      ))}
    </div>
  );
}

