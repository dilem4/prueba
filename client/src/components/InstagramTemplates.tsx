import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Instagram, 
  Sparkles, 
  Copy, 
  Check,
  GraduationCap,
  TrendingUp,
  Zap,
  AlertCircle,
  RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useInstagramTemplates } from "@/hooks/useInstagramTemplates";
import { useToast } from "@/hooks/use-toast";
import type { Project } from "@shared/schema";

interface InstagramTemplatesProps {
  project: Project;
}

const typeIcons = {
  educativo: GraduationCap,
  testimonial: TrendingUp,
  directo: Zap,
};

const typeLabels = {
  educativo: "Educativo",
  testimonial: "Testimonial",
  directo: "Directo",
};

const typeColors = {
  educativo: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  testimonial: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  directo: "bg-amber-500/20 text-amber-400 border-amber-500/30",
};

export function InstagramTemplates({ project }: InstagramTemplatesProps) {
  const { templates, generateTemplates, copyToClipboard, isGenerating, error, clearError } = useInstagramTemplates();
  const { toast } = useToast();
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleGenerate = () => {
    setIsExpanded(true);
    clearError();
    generateTemplates({
      projectTitle: project.title,
      projectSubtitle: project.subtitle,
      projectDescription: project.description,
      category: project.category,
      tags: project.tags,
      benefits: project.benefits,
      stats: project.stats,
    });
  };

  const handleCopy = async (content: string, index: number) => {
    const success = await copyToClipboard(content);
    if (success) {
      setCopiedIndex(index);
      toast({
        title: "Copiado al portapapeles",
        description: "El template se ha copiado correctamente",
      });
      setTimeout(() => setCopiedIndex(null), 2000);
    } else {
      toast({
        title: "Error al copiar",
        description: "No se pudo copiar el texto. Intenta seleccionarlo manualmente.",
        variant: "destructive",
      });
    }
  };

  if (!isExpanded) {
    return (
      <Card className="bg-gradient-to-br from-fuchsia-500/10 via-purple-500/10 to-pink-500/10 border-purple-500/30 p-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-500 flex items-center justify-center">
              <Instagram className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Templates para Instagram
              </h3>
              <p className="text-sm text-muted-foreground">
                Genera descripciones de marketing con IA
              </p>
            </div>
          </div>
          <Button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white border-0"
            data-testid="button-generate-instagram"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            {isGenerating ? "Generando..." : "Generar Templates"}
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6" data-testid="instagram-templates-section">
      <Card className="bg-gradient-to-br from-fuchsia-500/10 via-purple-500/10 to-pink-500/10 border-purple-500/30 p-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-500 flex items-center justify-center">
              <Instagram className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Templates para Instagram
              </h3>
              <p className="text-sm text-muted-foreground">
                {templates.length > 0 
                  ? `${templates.length} templates generados`
                  : "Generando descripciones de marketing..."}
              </p>
            </div>
          </div>
          <Button 
            onClick={handleGenerate}
            disabled={isGenerating}
            variant="outline"
            className="border-purple-500/50"
            data-testid="button-regenerate-instagram"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            {isGenerating ? "Generando..." : "Regenerar"}
          </Button>
        </div>
      </Card>

      {error && !isGenerating && (
        <Card className="bg-destructive/10 border-destructive/30 p-6" data-testid="instagram-error">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-foreground mb-1">Error al generar templates</h4>
              <p className="text-sm text-muted-foreground mb-4">{error}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={handleGenerate}
                className="border-destructive/50 text-destructive"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Intentar de nuevo
              </Button>
            </div>
          </div>
        </Card>
      )}

      {isGenerating && (
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="p-6 animate-pulse">
              <div className="space-y-4">
                <div className="h-6 bg-muted rounded w-24" />
                <div className="h-4 bg-muted rounded w-full" />
                <div className="h-4 bg-muted rounded w-5/6" />
                <div className="h-4 bg-muted rounded w-4/6" />
                <div className="h-20 bg-muted rounded" />
              </div>
            </Card>
          ))}
        </div>
      )}

      {!isGenerating && templates.length > 0 && (
        <div className="grid gap-4 md:grid-cols-3">
          {templates.map((template, index) => {
            const Icon = typeIcons[template.type] || Zap;
            const label = typeLabels[template.type] || template.type;
            const colorClass = typeColors[template.type] || typeColors.directo;
            
            return (
              <Card 
                key={index} 
                className="p-6 space-y-4"
                data-testid={`instagram-template-${template.type}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge className={cn("gap-1", colorClass)}>
                    <Icon className="w-3 h-3" />
                    {label}
                  </Badge>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleCopy(template.content, index)}
                    data-testid={`button-copy-template-${index}`}
                  >
                    {copiedIndex === index ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
                
                <h4 className="font-medium text-foreground">
                  {template.title}
                </h4>
                
                <div className="text-sm text-muted-foreground whitespace-pre-wrap max-h-[300px] overflow-y-auto scrollbar-thin">
                  {template.content}
                </div>
                
                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    {template.content.length} / 2200 caracteres
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
