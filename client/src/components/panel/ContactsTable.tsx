import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { CapturedContact } from "@shared/schema";
import { Phone, Mail, Building2 } from "lucide-react";

interface ContactsTableProps {
  contacts: CapturedContact[];
}

const statusConfig = {
  new: { label: "Nuevo", variant: "default" as const, color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  contacted: { label: "Contactado", variant: "secondary" as const, color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
  interested: { label: "Interesado", variant: "default" as const, color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" },
  converted: { label: "Convertido", variant: "default" as const, color: "bg-violet-500/20 text-violet-400 border-violet-500/30" },
};

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function ContactsTable({ contacts }: ContactsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card/50 backdrop-blur-xl">
      <div className="overflow-x-auto">
        <table className="w-full" data-testid="contacts-table">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Contacto
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Propiedad
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Fuente
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Capturado
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Estado
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {contacts.map((contact, index) => {
              const status = statusConfig[contact.status];
              return (
                <tr
                  key={contact.id}
                  className={cn(
                    "transition-colors hover:bg-muted/20",
                    index % 2 === 0 ? "bg-transparent" : "bg-muted/10"
                  )}
                  data-testid={`contact-row-${contact.id}`}
                >
                  <td className="px-4 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="font-medium text-foreground text-sm">
                        {contact.name}
                      </span>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        {contact.phone && (
                          <span className="flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {contact.phone}
                          </span>
                        )}
                        {contact.email && (
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {contact.email}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <span className="text-sm text-foreground max-w-[200px] truncate">
                        {contact.property}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-muted-foreground">
                      {contact.source}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-muted-foreground font-mono">
                      {formatDate(contact.capturedAt)}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <Badge
                      variant="outline"
                      className={cn("text-xs border", status.color)}
                    >
                      {status.label}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
