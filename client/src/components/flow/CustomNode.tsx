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
  Webhook,
  FileText,
  Globe,
  Sparkles,
  Brain,
  Flame,
  Thermometer,
  Snowflake,
  MessageCircle,
  Send,
  GitBranch,
  BookOpen,
  MessageSquare,
  AlertTriangle,
  UserCheck,
  Ticket,
  BarChart,
  Phone,
  CalendarCheck,
  Calendar,
  CheckCircle,
  Bell,
  PieChart,
  Wrench,
  Code,
  type LucideIcon 
} from "lucide-react";
import { 
  SiGmail, 
  SiInstagram, 
  SiWhatsapp, 
  SiLinkedin, 
  SiTelegram,
  SiOpenai,
  SiZendesk,
  SiHubspot,
  SiGooglecalendar
} from "react-icons/si";
import type { NodeType, SubNode } from "@shared/schema";
import { cn } from "@/lib/utils";
import type { IconType } from "react-icons";

const lucideIconMap: Record<string, LucideIcon> = {
  Clock, Search, Filter, Mail, Bot, Database, Cpu, Zap,
  Webhook, FileText, Globe, Sparkles, Brain, Flame,
  Thermometer, Snowflake, MessageCircle, Send, GitBranch,
  BookOpen, MessageSquare, AlertTriangle, UserCheck,
  Ticket, BarChart, Phone, CalendarCheck, Calendar,
  CheckCircle, Bell, PieChart, Wrench, Code,
};

const serviceIconMap: Record<string, IconType> = {
  Gmail: SiGmail,
  Instagram: SiInstagram,
  WhatsApp: SiWhatsapp,
  LinkedIn: SiLinkedin,
  Telegram: SiTelegram,
  OpenAI: SiOpenai,
  Zendesk: SiZendesk,
  HubSpot: SiHubspot,
  GoogleCalendar: SiGooglecalendar,
};

const serviceColors: Record<string, string> = {
  Gmail: "#EA4335",
  Instagram: "#E4405F",
  WhatsApp: "#25D366",
  LinkedIn: "#0A66C2",
  Telegram: "#26A5E4",
  OpenAI: "#10A37F",
  Zendesk: "#03363D",
  HubSpot: "#FF7A59",
  GoogleCalendar: "#4285F4",
};

const nodeTypeColors: Record<NodeType, string> = {
  trigger: "border-emerald-500/50",
  scraper: "border-cyan-500/50",
  filter: "border-amber-500/50",
  action: "border-violet-500/50",
  output: "border-rose-500/50",
  ai: "border-fuchsia-500/50",
  agent: "border-purple-500/50",
  notification: "border-blue-500/50",
  database: "border-slate-400/50",
  tool: "border-orange-500/50",
};

const nodeTypeIconColors: Record<NodeType, string> = {
  trigger: "text-emerald-400",
  scraper: "text-cyan-400",
  filter: "text-amber-400",
  action: "text-violet-400",
  output: "text-rose-400",
  ai: "text-fuchsia-400",
  agent: "text-purple-400",
  notification: "text-blue-400",
  database: "text-slate-400",
  tool: "text-orange-400",
};

interface CustomNodeData {
  label: string;
  description: string;
  icon: string;
  logoUrl?: string;
  serviceKey?: string;
  type: NodeType;
  status: "active" | "idle" | "processing";
  isExecuting?: boolean;
  subNodes?: SubNode[];
}

interface CustomNodeProps {
  data: CustomNodeData;
  selected?: boolean;
}

function SubNodeCircle({ subNode, isExecuting }: { subNode: SubNode; isExecuting: boolean }) {
  const LucideIcon = lucideIconMap[subNode.icon] || Zap;
  const ServiceIcon = subNode.serviceKey ? serviceIconMap[subNode.serviceKey] : null;
  const serviceColor = subNode.serviceKey ? serviceColors[subNode.serviceKey] : null;

  return (
    <div className="flex flex-col items-center">
      <div className={cn(
        "w-9 h-9 rounded-full",
        "flex items-center justify-center",
        "bg-card border border-border/40",
        "transition-all duration-500",
        isExecuting && "border-emerald-500/50 shadow-[0_0_6px_rgba(16,185,129,0.25)]"
      )}>
        {ServiceIcon ? (
          <ServiceIcon 
            className="w-4 h-4" 
            style={{ color: serviceColor || undefined }}
          />
        ) : (
          <LucideIcon className="w-4 h-4 text-muted-foreground" />
        )}
      </div>
      <span className="text-[8px] text-muted-foreground/60 mt-0.5 text-center max-w-[50px] truncate">
        {subNode.label}
      </span>
    </div>
  );
}

export const CustomNode = memo(({ data, selected }: CustomNodeProps) => {
  const LucideIcon = lucideIconMap[data.icon] || Zap;
  const ServiceIcon = data.serviceKey ? serviceIconMap[data.serviceKey] : null;
  const serviceColor = data.serviceKey ? serviceColors[data.serviceKey] : null;
  const borderColor = nodeTypeColors[data.type];
  const iconColor = nodeTypeIconColors[data.type];

  const isExecuting = data.isExecuting;
  const isAgent = data.type === "agent";
  const hasSubNodes = data.subNodes && data.subNodes.length > 0;

  if (isAgent) {
    const subNodeCount = data.subNodes?.length || 0;
    const subNodeSpacing = 52;
    const subNodeWidth = 36;
    const totalSubNodesWidth = subNodeCount > 0 ? (subNodeCount - 1) * subNodeSpacing + subNodeWidth : 0;
    const svgWidth = Math.max(totalSubNodesWidth + 40, 140);
    const centerX = svgWidth / 2;
    const spineY = 18;
    const branchEndY = 36;
    
    const subNodeXPositions = data.subNodes?.map((_, idx) => {
      const startX = centerX - (totalSubNodesWidth / 2) + (subNodeWidth / 2);
      return startX + idx * subNodeSpacing;
    }) || [];
    
    return (
      <div
        className="relative"
        data-testid={`node-${data.label.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <Handle
          type="target"
          position={Position.Left}
          className="!w-2 !h-2 !bg-border !border-0 !-left-1"
        />
        
        <div className="flex flex-col items-center">
          <div className={cn(
            "relative px-3 py-2 min-w-[120px] rounded-lg",
            "flex items-center gap-2",
            "bg-card border",
            borderColor,
            "transition-all duration-500",
            isExecuting && "border-emerald-400/60 shadow-[0_0_16px_rgba(16,185,129,0.2)]"
          )}>
            <div className={cn(
              "w-6 h-6 rounded-md flex items-center justify-center",
              "bg-muted/50"
            )}>
              {ServiceIcon ? (
                <ServiceIcon 
                  className="w-3.5 h-3.5" 
                  style={{ color: serviceColor || undefined }}
                />
              ) : (
                <LucideIcon className={cn("w-3.5 h-3.5", iconColor)} />
              )}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-semibold text-foreground truncate">
                {data.label}
              </span>
              <span className="text-[8px] text-muted-foreground/60 truncate">
                {data.description}
              </span>
            </div>
          </div>

          {hasSubNodes && (
            <div className="relative" style={{ width: svgWidth, height: 80, marginTop: 2 }}>
              <svg 
                className="absolute top-0 left-0 pointer-events-none"
                width={svgWidth}
                height={80}
              >
                <line 
                  x1={centerX} y1={0} x2={centerX} y2={spineY} 
                  stroke="hsl(var(--border))" 
                  strokeWidth="1" 
                  strokeDasharray="3 2"
                  opacity="0.5"
                />
                
                {subNodeCount > 1 && (
                  <line 
                    x1={subNodeXPositions[0]}
                    y1={spineY} 
                    x2={subNodeXPositions[subNodeCount - 1]}
                    y2={spineY} 
                    stroke="hsl(var(--border))" 
                    strokeWidth="1" 
                    strokeDasharray="3 2"
                    opacity="0.5"
                  />
                )}
                
                {subNodeXPositions.map((xPos, idx) => (
                  <line 
                    key={idx}
                    x1={xPos}
                    y1={spineY} 
                    x2={xPos}
                    y2={branchEndY} 
                    stroke="hsl(var(--border))" 
                    strokeWidth="1" 
                    strokeDasharray="3 2"
                    opacity="0.5"
                  />
                ))}
              </svg>
              
              <div 
                className="absolute flex items-start"
                style={{ 
                  top: branchEndY, 
                  left: 0,
                  width: '100%',
                  justifyContent: 'center',
                  gap: `${subNodeSpacing - subNodeWidth}px`
                }}
              >
                {data.subNodes!.map((subNode) => (
                  <SubNodeCircle 
                    key={subNode.id} 
                    subNode={subNode} 
                    isExecuting={isExecuting || false} 
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <Handle
          type="source"
          position={Position.Right}
          className="!w-2 !h-2 !bg-border !border-0 !-right-1"
        />
      </div>
    );
  }

  return (
    <div
      className="relative"
      data-testid={`node-${data.label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-2 !h-2 !bg-border !border-0 !-left-1"
      />
      
      <div className="flex flex-col items-center gap-1">
        <div className={cn(
          "w-10 h-10 rounded-lg",
          "flex items-center justify-center",
          "bg-card border",
          borderColor,
          "transition-all duration-500",
          isExecuting && "border-emerald-400/60 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
        )}>
          {ServiceIcon ? (
            <ServiceIcon 
              className="w-5 h-5" 
              style={{ color: serviceColor || undefined }}
            />
          ) : (
            <LucideIcon className={cn("w-5 h-5", iconColor)} />
          )}
        </div>

        <span className="text-[9px] text-muted-foreground/80 text-center max-w-[60px] truncate leading-tight">
          {data.label}
        </span>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="!w-2 !h-2 !bg-border !border-0 !-right-1"
      />
    </div>
  );
});

CustomNode.displayName = "CustomNode";
