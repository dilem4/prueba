import { 
  Clock, 
  Webhook, 
  MessageCircle, 
  Globe, 
  Search, 
  FileText,
  Filter, 
  GitBranch,
  Bot, 
  Sparkles, 
  Brain,
  Mail, 
  Send, 
  Bell,
  Database,
  Calendar,
  BarChart,
  type LucideIcon 
} from "lucide-react";
import { 
  SiGmail, 
  SiInstagram, 
  SiWhatsapp, 
  SiLinkedin, 
  SiTelegram,
  SiOpenai,
  SiSlack,
  SiNotion,
  SiAirtable,
  SiStripe
} from "react-icons/si";
import { cn } from "@/lib/utils";
import type { IconType } from "react-icons";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ModuleCategory {
  name: string;
  modules: ModuleItem[];
}

interface ModuleItem {
  name: string;
  icon?: LucideIcon;
  serviceIcon?: IconType;
  serviceColor?: string;
  type: "trigger" | "scraper" | "filter" | "action" | "ai" | "notification" | "database" | "output";
}

const moduleCategories: ModuleCategory[] = [
  {
    name: "Triggers",
    modules: [
      { name: "Scheduler", icon: Clock, type: "trigger" },
      { name: "Webhook", icon: Webhook, type: "trigger" },
      { name: "WhatsApp", serviceIcon: SiWhatsapp, serviceColor: "#25D366", type: "trigger" },
      { name: "Telegram", serviceIcon: SiTelegram, serviceColor: "#26A5E4", type: "trigger" },
      { name: "Instagram", serviceIcon: SiInstagram, serviceColor: "#E4405F", type: "trigger" },
    ],
  },
  {
    name: "Integraciones",
    modules: [
      { name: "Gmail", serviceIcon: SiGmail, serviceColor: "#EA4335", type: "notification" },
      { name: "LinkedIn", serviceIcon: SiLinkedin, serviceColor: "#0A66C2", type: "scraper" },
      { name: "Slack", serviceIcon: SiSlack, serviceColor: "#4A154B", type: "notification" },
      { name: "Notion", serviceIcon: SiNotion, serviceColor: "#000000", type: "database" },
      { name: "Airtable", serviceIcon: SiAirtable, serviceColor: "#18BFFF", type: "database" },
      { name: "Stripe", serviceIcon: SiStripe, serviceColor: "#635BFF", type: "action" },
    ],
  },
  {
    name: "Acciones",
    modules: [
      { name: "Scraper", icon: Search, type: "scraper" },
      { name: "HTTP Request", icon: Globe, type: "action" },
      { name: "Formulario", icon: FileText, type: "scraper" },
      { name: "Send Email", icon: Mail, type: "notification" },
      { name: "Send Message", icon: Send, type: "notification" },
      { name: "Notificación", icon: Bell, type: "notification" },
    ],
  },
  {
    name: "Lógica",
    modules: [
      { name: "Filtro", icon: Filter, type: "filter" },
      { name: "Router", icon: GitBranch, type: "filter" },
    ],
  },
  {
    name: "IA",
    modules: [
      { name: "OpenAI", serviceIcon: SiOpenai, serviceColor: "#10A37F", type: "ai" },
      { name: "AI Assistant", icon: Bot, type: "ai" },
      { name: "AI Generator", icon: Sparkles, type: "ai" },
      { name: "AI Scoring", icon: Brain, type: "ai" },
    ],
  },
  {
    name: "Datos",
    modules: [
      { name: "Base de Datos", icon: Database, type: "database" },
      { name: "Calendario", icon: Calendar, type: "database" },
      { name: "Analytics", icon: BarChart, type: "output" },
    ],
  },
];

const typeColors: Record<string, { border: string; bg: string }> = {
  trigger: { border: "border-emerald-500/40", bg: "group-hover:bg-emerald-500/10" },
  scraper: { border: "border-cyan-500/40", bg: "group-hover:bg-cyan-500/10" },
  filter: { border: "border-amber-500/40", bg: "group-hover:bg-amber-500/10" },
  action: { border: "border-violet-500/40", bg: "group-hover:bg-violet-500/10" },
  ai: { border: "border-fuchsia-500/40", bg: "group-hover:bg-fuchsia-500/10" },
  notification: { border: "border-blue-500/40", bg: "group-hover:bg-blue-500/10" },
  database: { border: "border-slate-400/40", bg: "group-hover:bg-slate-400/10" },
  output: { border: "border-rose-500/40", bg: "group-hover:bg-rose-500/10" },
};

interface ModulesSidebarProps {
  className?: string;
}

export function ModulesSidebar({ className }: ModulesSidebarProps) {
  return (
    <div 
      className={cn(
        "w-64 bg-card/50 backdrop-blur-xl border-l border-border/50 flex flex-col",
        className
      )}
      data-testid="modules-sidebar"
    >
      <div className="p-4 border-b border-border/50">
        <h3 className="font-semibold text-sm text-foreground">Módulos</h3>
        <p className="text-xs text-muted-foreground mt-1">
          Componentes disponibles
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-3 space-y-4">
          {moduleCategories.map((category) => (
            <div key={category.name}>
              <h4 className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider mb-2 px-1">
                {category.name}
              </h4>
              <div className="space-y-1">
                {category.modules.map((module) => {
                  const colors = typeColors[module.type];
                  return (
                    <div
                      key={module.name}
                      className={cn(
                        "group flex items-center gap-2 p-2 rounded-lg cursor-default",
                        "border border-transparent transition-all duration-200",
                        colors.bg,
                        "hover:border-border/50"
                      )}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center",
                        "bg-background/50 border",
                        colors.border
                      )}>
                        {module.serviceIcon ? (
                          <module.serviceIcon 
                            className="w-4 h-4" 
                            style={{ color: module.serviceColor }}
                          />
                        ) : module.icon ? (
                          <module.icon className="w-4 h-4 text-muted-foreground" />
                        ) : null}
                      </div>
                      <span className="text-xs font-medium text-foreground/80">
                        {module.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
