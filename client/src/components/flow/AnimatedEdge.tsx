import { memo, useId } from "react";
import { BaseEdge, EdgeProps, getBezierPath, EdgeLabelRenderer } from "@xyflow/react";
import { cn } from "@/lib/utils";

type LabelStyle = "default" | "success" | "error" | "warning" | "info";

interface AnimatedEdgeProps extends EdgeProps {
  data?: {
    label?: string;
    labelStyle?: LabelStyle;
    isExecuting?: boolean;
    dashed?: boolean;
  };
}

const labelStyles: Record<LabelStyle, { bg: string; text: string; border: string }> = {
  default: {
    bg: "bg-card",
    text: "text-muted-foreground",
    border: "border-border/50",
  },
  success: {
    bg: "bg-emerald-500/15",
    text: "text-emerald-400",
    border: "border-emerald-500/30",
  },
  error: {
    bg: "bg-rose-500/15",
    text: "text-rose-400",
    border: "border-rose-500/30",
  },
  warning: {
    bg: "bg-amber-500/15",
    text: "text-amber-400",
    border: "border-amber-500/30",
  },
  info: {
    bg: "bg-blue-500/15",
    text: "text-blue-400",
    border: "border-blue-500/30",
  },
};

export const AnimatedEdge = memo(({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  label,
  data,
}: AnimatedEdgeProps) => {
  const uniqueId = useId();
  
  const isExecuting = data?.isExecuting ?? false;
  const labelStyle: LabelStyle = data?.labelStyle || "default";
  const isDashed = data?.dashed ?? false;
  const displayLabel = data?.label || label;
  const styles = labelStyles[labelStyle];

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: isExecuting ? "hsl(160, 50%, 40%)" : "hsl(var(--muted-foreground) / 0.2)",
          strokeWidth: isExecuting ? 1.5 : 1,
          strokeDasharray: isDashed ? "4 3" : undefined,
          transition: "stroke 0.4s ease, stroke-width 0.3s ease",
        }}
      />
      
      {isExecuting && (
        <circle 
          r="2.5" 
          fill="hsl(160, 70%, 50%)"
          className="drop-shadow-[0_0_3px_rgba(16,185,129,0.5)]"
        >
          <animateMotion
            dur="2.5s"
            repeatCount="indefinite"
            path={edgePath}
          />
        </circle>
      )}

      {displayLabel && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: "all",
            }}
            className={cn(
              "px-2 py-0.5 text-[9px] font-medium rounded-full",
              "border backdrop-blur-sm",
              "transition-all duration-300",
              styles.bg,
              styles.text,
              styles.border,
              isExecuting && labelStyle === "default" && "border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
            )}
          >
            {displayLabel}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
});

AnimatedEdge.displayName = "AnimatedEdge";
