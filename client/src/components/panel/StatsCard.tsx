import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    positive: boolean;
  };
  color: "primary" | "cyan" | "emerald" | "amber" | "rose";
}

const colorVariants = {
  primary: {
    icon: "bg-violet-500/20 text-violet-400",
    glow: "shadow-violet-500/10",
  },
  cyan: {
    icon: "bg-cyan-500/20 text-cyan-400",
    glow: "shadow-cyan-500/10",
  },
  emerald: {
    icon: "bg-emerald-500/20 text-emerald-400",
    glow: "shadow-emerald-500/10",
  },
  amber: {
    icon: "bg-amber-500/20 text-amber-400",
    glow: "shadow-amber-500/10",
  },
  rose: {
    icon: "bg-rose-500/20 text-rose-400",
    glow: "shadow-rose-500/10",
  },
};

export function StatsCard({ title, value, subtitle, icon: Icon, trend, color }: StatsCardProps) {
  const colors = colorVariants[color];

  return (
    <div
      className={cn(
        "relative overflow-visible rounded-xl",
        "bg-card/80 backdrop-blur-xl",
        "border border-border",
        "p-5",
        "transition-all duration-300",
        "hover-elevate"
      )}
      data-testid={`stats-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-foreground mt-1 font-mono tracking-tight">
            {typeof value === "number" ? value.toLocaleString("es-ES") : value}
          </p>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className={cn(
              "flex items-center gap-1 mt-2 text-xs font-medium",
              trend.positive ? "text-emerald-400" : "text-rose-400"
            )}>
              <span>{trend.positive ? "+" : ""}{trend.value}%</span>
              <span className="text-muted-foreground">vs semana pasada</span>
            </div>
          )}
        </div>
        <div className={cn(
          "flex-shrink-0 w-12 h-12 rounded-lg",
          "flex items-center justify-center",
          colors.icon
        )}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}
