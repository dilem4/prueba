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
import type { NodeType } from "@shared/schema";
import { cn } from "@/lib/utils";
import type { IconType } from "react-icons";

const lucideIconMap: Record<string, LucideIcon> = {
  Clock, Search, Filter, Mail, Bot, Database, Cpu, Zap,
  Webhook, FileText, Globe, Sparkles, Brain, Flame,
  Thermometer, Snowflake, MessageCircle, Send, GitBranch,
  BookOpen, MessageSquare, AlertTriangle, UserCheck,
  Ticket, BarChart, Phone, CalendarCheck, Calendar,
  CheckCircle, Bell, PieChart,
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

const nodeTypeStyles: Record<NodeType, { 
  borderColor: string; 
  iconBg: string;
  glowColor: string;
}> = {
  trigger: {
    borderColor: "border-emerald-500/60",
    iconBg: "bg-emerald-500/20",
    glowColor: "shadow-emerald-500/30",
  },
  scraper: {
    borderColor: "border-cyan-500/60",
    iconBg: "bg-cyan-500/20",
    glowColor: "shadow-cyan-500/30",
  },
  filter: {
    borderColor: "border-amber-500/60",
    iconBg: "bg-amber-500/20",
    glowColor: "shadow-amber-500/30",
  },
  action: {
    borderColor: "border-violet-500/60",
    iconBg: "bg-violet-500/20",
    glowColor: "shadow-violet-500/30",
  },
  output: {
    borderColor: "border-rose-500/60",
    iconBg: "bg-rose-500/20",
    glowColor: "shadow-rose-500/30",
  },
  ai: {
    borderColor: "border-fuchsia-500/60",
    iconBg: "bg-fuchsia-500/20",
    glowColor: "shadow-fuchsia-500/30",
  },
  notification: {
    borderColor: "border-blue-500/60",
    iconBg: "bg-blue-500/20",
    glowColor: "shadow-blue-500/30",
  },
  database: {
    borderColor: "border-slate-400/60",
    iconBg: "bg-slate-400/20",
    glowColor: "shadow-slate-400/30",
  },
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
}

interface CustomNodeProps {
  data: CustomNodeData;
  selected?: boolean;
}

export const CustomNode = memo(({ data, selected }: CustomNodeProps) => {
  const LucideIcon = lucideIconMap[data.icon] || Zap;
  const ServiceIcon = data.serviceKey ? serviceIconMap[data.serviceKey] : null;
  const serviceColor = data.serviceKey ? serviceColors[data.serviceKey] : null;
  const styles = nodeTypeStyles[data.type];

  const isExecuting = data.isExecuting;
  const isProcessing = data.status === "processing" || isExecuting;

  return (
    <div
      className={cn(
        "relative group",
        "min-w-[72px]",
        "transition-all duration-300"
      )}
      data-testid={`node-${data.label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className={cn(
          "!w-3 !h-3 !border-2",
          "!bg-background",
          styles.borderColor.replace("border-", "!border-"),
          "!-left-1.5"
        )}
      />
      
      <div className={cn(
        "flex flex-col items-center gap-2"
      )}>
        <div className={cn(
          "relative w-14 h-14 rounded-xl",
          "flex items-center justify-center",
          "bg-card/90 backdrop-blur-sm",
          "border-2",
          styles.borderColor,
          "shadow-lg",
          styles.glowColor,
          "transition-all duration-300",
          isProcessing && "animate-pulse",
          isExecuting && "ring-2 ring-emerald-400/50 ring-offset-2 ring-offset-background",
          selected && "ring-2 ring-primary ring-offset-2 ring-offset-background"
        )}>
          {ServiceIcon ? (
            <ServiceIcon 
              className="w-7 h-7" 
              style={{ color: serviceColor || undefined }}
            />
          ) : (
            <LucideIcon className={cn(
              "w-6 h-6",
              data.type === "trigger" && "text-emerald-400",
              data.type === "scraper" && "text-cyan-400",
              data.type === "filter" && "text-amber-400",
              data.type === "action" && "text-violet-400",
              data.type === "output" && "text-rose-400",
              data.type === "ai" && "text-fuchsia-400",
              data.type === "notification" && "text-blue-400",
              data.type === "database" && "text-slate-400",
            )} />
          )}

          {isProcessing && (
            <div className="absolute inset-0 rounded-xl overflow-hidden">
              <div className={cn(
                "absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent",
                "animate-shimmer"
              )} />
            </div>
          )}

          <span className={cn(
            "absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background",
            data.status === "active" && "bg-emerald-500",
            data.status === "processing" && "bg-amber-500 animate-pulse",
            data.status === "idle" && "bg-slate-500",
          )} />
        </div>

        <div className="text-center max-w-[100px]">
          <p className="text-xs font-medium text-foreground truncate">
            {data.label}
          </p>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className={cn(
          "!w-3 !h-3 !border-2",
          "!bg-background",
          styles.borderColor.replace("border-", "!border-"),
          "!-right-1.5"
        )}
      />
    </div>
  );
});

CustomNode.displayName = "CustomNode";
