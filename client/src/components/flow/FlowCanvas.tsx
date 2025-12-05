import { useMemo, useEffect } from "react";
import {
  ReactFlow,
  Background,
  Controls,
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
  isExecuting?: boolean;
}

export function FlowCanvas({ project, className, isExecuting = false }: FlowCanvasProps) {
  const createNodes = (executing: boolean): Node[] => 
    project.nodes.map((node) => ({
      id: node.id,
      type: "custom",
      position: {
        x: node.position.x * 1.5,
        y: node.position.y * 1.3,
      },
      data: {
        label: node.label,
        description: node.description,
        icon: node.icon,
        logoUrl: node.logoUrl,
        serviceKey: node.serviceKey,
        type: node.type,
        status: node.status,
        isExecuting: executing,
        subNodes: node.subNodes,
      },
      draggable: false,
    }));

  const createEdges = (executing: boolean): Edge[] =>
    project.edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      type: "animated",
      label: edge.label,
      data: {
        label: edge.label,
        labelStyle: edge.labelStyle,
        isExecuting: executing,
        dashed: edge.dashed,
      },
    }));

  const [nodes, setNodes, onNodesChange] = useNodesState(createNodes(isExecuting));
  const [edges, setEdges, onEdgesChange] = useEdgesState(createEdges(isExecuting));

  useEffect(() => {
    setNodes(createNodes(isExecuting));
    setEdges(createEdges(isExecuting));
  }, [isExecuting, project.nodes, project.edges]);

  return (
    <div className={className} data-testid="flow-canvas">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        fitViewOptions={{
          padding: 0.3,
          minZoom: 0.4,
          maxZoom: 1.2,
        }}
        minZoom={0.2}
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
          gap={24}
          size={1.5}
          color="hsl(var(--muted-foreground) / 0.15)"
        />
        <Controls 
          showInteractive={false}
          className="!bg-card/80 !backdrop-blur-xl !border-border/50 !rounded-lg !shadow-lg"
        />
      </ReactFlow>
    </div>
  );
}
