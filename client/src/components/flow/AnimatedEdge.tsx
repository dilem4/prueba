import { memo, useId } from "react";
import { BaseEdge, EdgeProps, getBezierPath, EdgeLabelRenderer } from "@xyflow/react";

interface AnimatedEdgeProps extends EdgeProps {
  data?: {
    label?: string;
    isExecuting?: boolean;
  };
}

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
  const gradientId = `gradient-${uniqueId}`;
  const filterId = `glow-${uniqueId}`;

  const isExecuting = data?.isExecuting ?? false;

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
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(160, 84%, 45%)" stopOpacity="0.8" />
          <stop offset="50%" stopColor="hsl(172, 66%, 50%)" stopOpacity="1" />
          <stop offset="100%" stopColor="hsl(160, 84%, 45%)" stopOpacity="0.8" />
        </linearGradient>
        <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: "hsl(160, 60%, 35%)",
          strokeWidth: 2,
          strokeOpacity: 0.4,
        }}
      />
      
      {isExecuting && (
        <>
          <path
            d={edgePath}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={2}
            strokeDasharray="8 4"
            className="animate-flow-dash"
            filter={`url(#${filterId})`}
          />

          <circle r="4" fill="hsl(160, 90%, 55%)">
            <animateMotion
              dur="1.5s"
              repeatCount="indefinite"
              path={edgePath}
            />
          </circle>
          <circle r="6" fill="hsl(160, 90%, 55%)" opacity="0.3">
            <animateMotion
              dur="1.5s"
              repeatCount="indefinite"
              path={edgePath}
            />
          </circle>
        </>
      )}

      {label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: "all",
            }}
            className="px-2 py-1 text-[10px] font-medium text-muted-foreground bg-card/90 backdrop-blur-sm rounded-md border border-border/50"
          >
            {label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
});

AnimatedEdge.displayName = "AnimatedEdge";
