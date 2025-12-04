import { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import { 
  Clock, 
  Search, 
  Filter, 
  Mail, 
  Bot, 
  Database, 
  Cpu,
  Zap,
  type LucideIcon 
} from "lucide-react";
import type { NodeType } from "@shared/schema";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Clock,
  Search,
  Filter,
  Mail,
  Bot,
  Database,
  Cpu,
  Zap,
};

const nodeColors: Record<NodeType, { bg: string; border: string; glow: string }> = {
  trigger: {
    bg: "from-amber-500/20 to-orange-500/10",
    border: "border-amber-500/50",
    glow: "shadow-amber-500/20",
  },
  scraper: {
    bg: "from-cyan-500/20 to-blue-500/10",
    border: "border-cyan-500/50",
    glow: "shadow-cyan-500/20",
  },
  filter: {
    bg: "from-emerald-500/20 to-green-500/10",
    border: "border-emerald-500/50",
    glow: "shadow-emerald-500/20",
  },
  action: {
    bg: "from-violet-500/20 to-purple-500/10",
    border: "border-violet-500/50",
    glow: "shadow-violet-500/20",
  },
  output: {
    bg: "from-rose-500/20 to-pink-500/10",
    border: "border-rose-500/50",
    glow: "shadow-rose-500/20",
  },
  ai: {
    bg: "from-violet-500/20 to-fuchsia-500/10",
    border: "border-violet-500/50",
    glow: "shadow-violet-500/20",
  },
  notification: {
    bg: "from-blue-500/20 to-indigo-500/10",
    border: "border-blue-500/50",
    glow: "shadow-blue-500/20",
  },
  database: {
    bg: "from-slate-500/20 to-gray-500/10",
    border: "border-slate-400/50",
    glow: "shadow-slate-400/20",
  },
};

const statusIndicator: Record<string, string> = {
  active: "bg-emerald-500",
  processing: "bg-amber-500 animate-pulse",
  idle: "bg-slate-500",
};

interface CustomNodeData {
  label: string;
  description: string;
  icon: string;
  logoUrl?: string;
  type: NodeType;
  status: "active" | "idle" | "processing";
}

interface CustomNodeProps {
  data: CustomNodeData;
  selected?: boolean;
}

export const CustomNode = memo(({ data, selected }: CustomNodeProps) => {
  const Icon = iconMap[data.icon] || Zap;
  const colors = nodeColors[data.type];

  return (
    <div
      className={cn(
        "relative group",
        "w-[180px] rounded-xl",
        "bg-gradient-to-br backdrop-blur-xl",
        colors.bg,
        "border",
        colors.border,
        "shadow-lg",
        colors.glow,
        "transition-all duration-300",
        selected && "ring-2 ring-primary ring-offset-2 ring-offset-background",
        "hover:scale-105 hover:shadow-xl"
      )}
      data-testid={`node-${data.label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-muted !border-2 !border-primary/50 !-left-1.5"
      />
      
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className={cn(
            "flex-shrink-0 w-10 h-10 rounded-lg",
            "bg-gradient-to-br from-white/10 to-white/5",
            "flex items-center justify-center",
            "border border-white/10"
          )}>
            {data.logoUrl ? (
              <img 
                src={data.logoUrl} 
                alt={data.label}
                className="w-6 h-6 rounded object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            ) : (
              <Icon className="w-5 h-5 text-foreground/80" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-sm text-foreground truncate">
                {data.label}
              </h3>
              <span className={cn(
                "w-2 h-2 rounded-full flex-shrink-0",
                statusIndicator[data.status]
              )} />
            </div>
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
              {data.description}
            </p>
          </div>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !bg-muted !border-2 !border-primary/50 !-right-1.5"
      />

      <div className={cn(
        "absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100",
        "bg-gradient-to-r from-transparent via-white/5 to-transparent",
        "pointer-events-none transition-opacity duration-500"
      )} />
    </div>
  );
});

CustomNode.displayName = "CustomNode";
