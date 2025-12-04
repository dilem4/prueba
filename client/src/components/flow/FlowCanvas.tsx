import { useCallback, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
  Node,
  Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { CustomNode } from "./CustomNode";
import { AnimatedEdge } from "./AnimatedEdge";
import type { Project } from "@shared/schema";

const nodeTypes = {
  custom: CustomNode,
};

const edgeTypes = {
  animated: AnimatedEdge,
};

interface FlowCanvasProps {
  project: Project;
  className?: string;
}

export function FlowCanvas({ project, className }: FlowCanvasProps) {
  const initialNodes: Node[] = useMemo(() => 
    project.nodes.map((node) => ({
      id: node.id,
      type: "custom",
      position: node.position,
      data: {
        label: node.label,
        description: node.description,
        icon: node.icon,
        logoUrl: node.logoUrl,
        type: node.type,
        status: node.status,
      },
      draggable: false,
    })),
    [project.nodes]
  );

  const initialEdges: Edge[] = useMemo(() =>
    project.edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      type: "animated",
      label: edge.label,
      animated: edge.animated,
    })),
    [project.edges]
  );

  const [nodes] = useNodesState(initialNodes);
  const [edges] = useEdgesState(initialEdges);

  const onInit = useCallback(() => {
  }, []);

  return (
    <div className={className} data-testid="flow-canvas">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onInit={onInit}
        fitView
        fitViewOptions={{
          padding: 0.2,
          minZoom: 0.5,
          maxZoom: 1.5,
        }}
        minZoom={0.3}
        maxZoom={2}
        attributionPosition="bottom-left"
        proOptions={{ hideAttribution: true }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        panOnDrag={true}
        zoomOnScroll={true}
        className="bg-transparent"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="hsl(var(--border) / 0.5)"
        />
        <Controls 
          showInteractive={false}
          className="!bg-card/80 !backdrop-blur-xl !border-border !rounded-lg"
        />
        <MiniMap
          nodeColor={(node) => {
            const type = node.data?.type as string;
            switch (type) {
              case "trigger": return "hsl(40, 95%, 55%)";
              case "scraper": return "hsl(200, 95%, 50%)";
              case "filter": return "hsl(150, 80%, 50%)";
              case "ai": return "hsl(262, 83%, 58%)";
              case "notification": return "hsl(210, 95%, 50%)";
              case "database": return "hsl(220, 15%, 50%)";
              default: return "hsl(262, 83%, 58%)";
            }
          }}
          maskColor="hsl(var(--background) / 0.8)"
          className="!bg-card/80 !backdrop-blur-xl !border-border !rounded-lg"
          pannable
          zoomable
        />
      </ReactFlow>
    </div>
  );
}
