import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { AutomationConfig } from "@shared/schema";
import { Clock, Globe, Filter, Bell, Bot } from "lucide-react";

interface ConfigPanelProps {
  config: AutomationConfig;
}

export function ConfigPanel({ config }: ConfigPanelProps) {
  return (
    <div className="space-y-6" data-testid="config-panel">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card/50 backdrop-blur-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Horario</h4>
              <p className="text-xs text-muted-foreground">Ventana de ejecución</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="font-mono text-foreground bg-muted/50 px-2 py-1 rounded">
              {config.scheduleStart}
            </span>
            <span className="text-muted-foreground">hasta</span>
            <span className="font-mono text-foreground bg-muted/50 px-2 py-1 rounded">
              {config.scheduleEnd}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Ejecución cada <span className="font-semibold text-foreground">{config.intervalMinutes} minutos</span>
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card/50 backdrop-blur-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
              <Globe className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Fuentes</h4>
              <p className="text-xs text-muted-foreground">Portales monitorizados</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {config.sources.map((source) => (
              <Badge
                key={source}
                variant="secondary"
                className="text-xs"
              >
                {source}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card/50 backdrop-blur-xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
            <Filter className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h4 className="font-semibold text-foreground">Filtros</h4>
            <p className="text-xs text-muted-foreground">Criterios de selección</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="only-private" className="text-sm text-muted-foreground">
              Solo particulares
            </Label>
            <Switch id="only-private" checked={config.filterOnlyPrivate} disabled />
          </div>
          <div className="flex items-center justify-between">
            <Label className="text-sm text-muted-foreground">
              Antigüedad máxima
            </Label>
            <span className="text-sm font-mono text-foreground">
              {config.maxAgeHours}h
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className={cn(
          "rounded-xl border p-5 transition-all",
          config.emailNotifications 
            ? "border-blue-500/30 bg-blue-500/10" 
            : "border-border bg-card/50"
        )}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center",
                config.emailNotifications ? "bg-blue-500/20" : "bg-muted"
              )}>
                <Bell className={cn(
                  "w-5 h-5",
                  config.emailNotifications ? "text-blue-400" : "text-muted-foreground"
                )} />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Notificaciones Email</h4>
                <p className="text-xs text-muted-foreground">Alertas instantáneas</p>
              </div>
            </div>
            <Switch checked={config.emailNotifications} disabled />
          </div>
        </div>

        <div className={cn(
          "rounded-xl border p-5 transition-all",
          config.aiAssistant 
            ? "border-violet-500/30 bg-violet-500/10" 
            : "border-border bg-card/50"
        )}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center",
                config.aiAssistant ? "bg-violet-500/20" : "bg-muted"
              )}>
                <Bot className={cn(
                  "w-5 h-5",
                  config.aiAssistant ? "text-violet-400" : "text-muted-foreground"
                )} />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Asistente IA</h4>
                <p className="text-xs text-muted-foreground">Captación automática</p>
              </div>
            </div>
            <Switch checked={config.aiAssistant} disabled />
          </div>
        </div>
      </div>
    </div>
  );
}
