import { cn } from "@/lib/utils";
import {
  Clock,
  Loader2,
  CheckCircle2,
  XCircle,
  type LucideIcon,
} from "lucide-react";

export type PipelineStatus = "pending" | "in-progress" | "complete" | "failed";

const statusConfig: Record<
  PipelineStatus,
  { icon: LucideIcon; color: string; label: string }
> = {
  pending: {
    icon: Clock,
    color: "text-muted-foreground border-muted",
    label: "Pending",
  },
  "in-progress": {
    icon: Loader2,
    color: "text-emerald-400 border-emerald-400",
    label: "In Progress",
  },
  complete: {
    icon: CheckCircle2,
    color: "text-emerald-500 border-emerald-500",
    label: "Complete",
  },
  failed: {
    icon: XCircle,
    color: "text-destructive border-destructive",
    label: "Failed",
  },
};

interface StatusBadgeProps {
  status: PipelineStatus;
  label?: string;
  className?: string;
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        config.color,
        className
      )}
    >
      <Icon
        className={cn("h-3.5 w-3.5", status === "in-progress" && "animate-spin")}
      />
      <span>{label ?? config.label}</span>
    </div>
  );
}
