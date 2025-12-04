import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatsCard } from "./StatsCard";
import { ContactsTable } from "./ContactsTable";
import { ConfigPanel } from "./ConfigPanel";
import type { Project } from "@shared/schema";
import { 
  Building2, 
  Users, 
  Mail, 
  Bot, 
  TrendingUp,
  Settings,
  UserCheck,
  BarChart3,
  Target,
  MessageCircle,
  CalendarCheck
} from "lucide-react";

interface ManagementPanelProps {
  project: Project;
}

const categoryLabels: Record<string, { 
  primary: string; 
  primarySubtitle: string;
  secondary: string;
  secondarySubtitle: string;
}> = {
  "Inmobiliario": {
    primary: "Propiedades Encontradas",
    primarySubtitle: "Total escaneadas",
    secondary: "Contactos Capturados",
    secondarySubtitle: "Particulares únicos",
  },
  "Marketing": {
    primary: "Leads Captados",
    primarySubtitle: "Total procesados",
    secondary: "Leads Cualificados",
    secondarySubtitle: "Score > 40",
  },
  "Atención al Cliente": {
    primary: "Mensajes Recibidos",
    primarySubtitle: "Total atendidos",
    secondary: "Casos Resueltos",
    secondarySubtitle: "Sin escalado",
  },
  "Hostelería": {
    primary: "Reservas Procesadas",
    primarySubtitle: "Total gestionadas",
    secondary: "Confirmadas",
    secondarySubtitle: "Sin cancelaciones",
  },
};

export function ManagementPanel({ project }: ManagementPanelProps) {
  const { stats, contacts, config, category } = project;
  const labels = categoryLabels[category] || categoryLabels["Inmobiliario"];
  
  const primaryIcon = category === "Inmobiliario" ? Building2 
    : category === "Marketing" ? Target 
    : category === "Atención al Cliente" ? MessageCircle 
    : CalendarCheck;

  return (
    <div className="space-y-6" data-testid="management-panel">
      <Tabs defaultValue="stats" className="w-full">
        <TabsList className="w-full justify-start bg-card/50 border border-border p-1 rounded-lg gap-1">
          <TabsTrigger 
            value="stats"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            data-testid="tab-stats"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Estadísticas
          </TabsTrigger>
          <TabsTrigger 
            value="contacts"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            data-testid="tab-contacts"
          >
            <UserCheck className="w-4 h-4 mr-2" />
            Capturas
          </TabsTrigger>
          <TabsTrigger 
            value="config"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            data-testid="tab-config"
          >
            <Settings className="w-4 h-4 mr-2" />
            Configuración
          </TabsTrigger>
        </TabsList>

        <TabsContent value="stats" className="mt-6 animate-fade-in">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <StatsCard
              title={labels.primary}
              value={stats.propertiesFound}
              subtitle={labels.primarySubtitle}
              icon={primaryIcon}
              trend={{ value: 12.5, positive: true }}
              color="cyan"
            />
            <StatsCard
              title={labels.secondary}
              value={stats.contactsCaptured}
              subtitle={labels.secondarySubtitle}
              icon={Users}
              trend={{ value: 8.3, positive: true }}
              color="emerald"
            />
            <StatsCard
              title="Emails Enviados"
              value={stats.emailsSent}
              subtitle="Notificaciones"
              icon={Mail}
              trend={{ value: 15.2, positive: true }}
              color="amber"
            />
            <StatsCard
              title="Llamadas IA"
              value={stats.aiCallsMade}
              subtitle="Asistente activo"
              icon={Bot}
              color="primary"
            />
            <StatsCard
              title="Tasa de Éxito"
              value={`${stats.successRate}%`}
              subtitle="Conversiones"
              icon={TrendingUp}
              color="rose"
            />
            <div className="rounded-xl border border-border bg-card/50 backdrop-blur-xl p-5 flex flex-col justify-center">
              <p className="text-sm text-muted-foreground">Última ejecución</p>
              <p className="text-2xl font-bold text-foreground mt-1">{stats.lastRun}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs text-muted-foreground">Sistema activo</span>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="contacts" className="mt-6 animate-fade-in">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Contactos Recientes
                </h3>
                <p className="text-sm text-muted-foreground">
                  Últimas capturas del sistema
                </p>
              </div>
            </div>
            <ContactsTable contacts={contacts} />
          </div>
        </TabsContent>

        <TabsContent value="config" className="mt-6 animate-fade-in">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Configuración del Sistema
              </h3>
              <p className="text-sm text-muted-foreground">
                Parámetros de la automatización
              </p>
            </div>
            <ConfigPanel config={config} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
