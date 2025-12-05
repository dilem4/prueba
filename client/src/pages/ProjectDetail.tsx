import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { 
  Zap, 
  ArrowLeft, 
  Play,
  Maximize2,
  LogOut,
  Heart,
  StickyNote,
  Save,
  Trash2,
  Settings,
  X,
  Instagram,
  CheckCircle2,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useCallback, useEffect, useRef } from "react";
import { getProjectBySlug } from "@/data/projects";
import { FlowCanvas } from "@/components/flow/FlowCanvas";
import { ModulesSidebar } from "@/components/flow/ModulesSidebar";
import { ManagementPanel } from "@/components/panel/ManagementPanel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";
import { useProjectNote } from "@/hooks/useNotes";
import { InstagramTemplates } from "@/components/InstagramTemplates";

export default function ProjectDetail() {
  const params = useParams();
  const slug = params.slug as string;
  const project = getProjectBySlug(slug);
  const { user } = useAuth();
  const { isFavorite, toggleFavorite, isPending: isFavoritePending } = useFavorites();
  const { note, saveNote, deleteNote, isPending: isNotePending } = useProjectNote(slug);
  
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionProgress, setExecutionProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [noteContent, setNoteContent] = useState("");
  const [showNotes, setShowNotes] = useState(false);
  const [showManagement, setShowManagement] = useState(false);
  const [showInstagram, setShowInstagram] = useState(false);
  const executionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  useEffect(() => {
    if (note?.content) {
      setNoteContent(note.content);
    }
  }, [note]);

  useEffect(() => {
    return () => {
      if (executionTimeoutRef.current) {
        clearTimeout(executionTimeoutRef.current);
      }
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, []);

  const totalSteps = project?.nodes.length || 1;

  const handleExecuteFlow = useCallback(() => {
    if (isExecuting) {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
      if (executionTimeoutRef.current) {
        clearTimeout(executionTimeoutRef.current);
        executionTimeoutRef.current = null;
      }
      setIsExecuting(false);
      setExecutionProgress(0);
      setCurrentStep(0);
    } else {
      if (totalSteps <= 0) return;
      
      setIsExecuting(true);
      setExecutionProgress(0);
      setCurrentStep(1);
      
      const stepDuration = Math.max(8000 / totalSteps, 100);
      let step = 1;
      
      progressIntervalRef.current = setInterval(() => {
        step++;
        if (step <= totalSteps) {
          const progress = (step / totalSteps) * 100;
          setExecutionProgress(progress);
          setCurrentStep(step);
        } else {
          if (progressIntervalRef.current) {
            clearInterval(progressIntervalRef.current);
            progressIntervalRef.current = null;
          }
        }
      }, stepDuration);
      
      executionTimeoutRef.current = setTimeout(() => {
        if (progressIntervalRef.current) {
          clearInterval(progressIntervalRef.current);
          progressIntervalRef.current = null;
        }
        setExecutionProgress(100);
        setCurrentStep(totalSteps);
        setTimeout(() => {
          setIsExecuting(false);
          setExecutionProgress(0);
          setCurrentStep(0);
        }, 800);
      }, 8000);
    }
  }, [isExecuting, totalSteps]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Proyecto no encontrado</h1>
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver a la galería
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "h-screen bg-background flex flex-col overflow-hidden",
      isFullscreen && "overflow-hidden"
    )}>
      <header className={cn(
        "flex items-center justify-between px-4 py-3 gap-4",
        "border-b border-border/50 backdrop-blur-xl bg-background/90",
        "h-14 flex-shrink-0",
        isFullscreen && "hidden"
      )}>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" asChild data-testid="button-back">
            <Link href="/">
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${project.thumbnailGradient.from}, ${project.thumbnailGradient.to})`
              }}
            >
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="font-semibold text-sm text-foreground">{project.title}</span>
              <p className="text-xs text-muted-foreground">{project.subtitle}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={isExecuting ? "default" : "outline"}
            size="sm"
            onClick={handleExecuteFlow}
            className={cn(
              isExecuting && "bg-emerald-600 hover:bg-emerald-700"
            )}
            data-testid="button-execute-flow"
          >
            <Play className={cn("w-4 h-4 mr-2", isExecuting && "animate-pulse")} />
            {isExecuting ? "Ejecutando..." : "Ejecutar Flujo"}
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={() => toggleFavorite(slug)}
            disabled={isFavoritePending}
            className={cn(
              isFavorite(slug) && "bg-rose-500/10 border-rose-400/40 text-rose-400"
            )}
            data-testid="button-favorite"
          >
            <Heart className={cn("w-4 h-4", isFavorite(slug) && "fill-current")} />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={() => setShowNotes(!showNotes)}
            className={cn(
              showNotes && "bg-primary/10 border-primary/40 text-primary",
              note && "ring-2 ring-primary/30"
            )}
            data-testid="button-notes"
          >
            <StickyNote className="w-4 h-4" />
          </Button>

          <Dialog open={showInstagram} onOpenChange={setShowInstagram}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                data-testid="button-open-instagram"
              >
                <Instagram className="w-4 h-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Contenido para Instagram</DialogTitle>
                <DialogDescription>
                  Genera descripciones y contenido de marketing para promocionar esta automatización
                </DialogDescription>
              </DialogHeader>
              <InstagramTemplates project={project} />
            </DialogContent>
          </Dialog>

          <Dialog open={showManagement} onOpenChange={setShowManagement}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                data-testid="button-open-management"
              >
                <Settings className="w-4 h-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-5xl max-h-[85vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Panel de Gestión</DialogTitle>
                <DialogDescription>
                  Visualiza estadísticas, contactos capturados y configuración del flujo
                </DialogDescription>
              </DialogHeader>
              <ManagementPanel project={project} />
            </DialogContent>
          </Dialog>

          <Button
            variant="outline"
            size="icon"
            onClick={toggleFullscreen}
            data-testid="button-fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>

          <div className="hidden sm:flex items-center gap-2 ml-2 pl-2 border-l border-border">
            <Avatar className="w-7 h-7">
              <AvatarImage src={user?.profileImageUrl || undefined} />
              <AvatarFallback className="bg-primary/20 text-primary text-xs">
                {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <Button variant="ghost" size="icon" asChild>
              <a href="/api/logout">
                <LogOut className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <div className={cn(
        "flex-1 flex overflow-hidden",
        isFullscreen && "h-screen"
      )}>
        <div className="flex-1 relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_hsl(var(--card))_0%,_hsl(var(--background))_100%)]" />
          
          <FlowCanvas 
            project={project} 
            className="w-full h-full"
            isExecuting={isExecuting}
          />

          {isExecuting && (
            <div 
              className="absolute bottom-4 left-1/2 -translate-x-1/2 w-80 rounded-xl border border-border/50 bg-card/95 backdrop-blur-xl shadow-2xl p-4"
              data-testid="execution-progress"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {executionProgress >= 100 ? (
                    <div className="w-6 h-6 rounded-full bg-emerald-500/30 flex items-center justify-center">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                      <Loader2 className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
                    </div>
                  )}
                  <span className="text-sm font-medium text-foreground">
                    {executionProgress >= 100 ? "Completado" : "Ejecutando flujo"}
                  </span>
                </div>
                <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                  {currentStep}/{totalSteps}
                </Badge>
              </div>
              <Progress value={executionProgress} className="h-1.5 bg-muted" />
              <div className="mt-2 flex items-center gap-2">
                {currentStep > 0 && (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-xs text-muted-foreground">
                      {executionProgress >= 100 
                        ? "Todos los nodos procesados" 
                        : `Procesando: ${project.nodes[Math.min(currentStep - 1, project.nodes.length - 1)]?.label || ""}`
                      }
                    </span>
                  </>
                )}
              </div>
            </div>
          )}

          {showNotes && (
            <div 
              className="absolute top-4 left-4 w-80 rounded-xl border border-border/50 bg-card/95 backdrop-blur-xl shadow-2xl animate-fade-in"
              data-testid="notes-panel"
            >
              <div className="flex items-center justify-between p-3 border-b border-border/50">
                <div className="flex items-center gap-2">
                  <StickyNote className="w-4 h-4 text-primary" />
                  <h3 className="text-sm font-semibold text-foreground">
                    Mis Notas
                  </h3>
                </div>
                <div className="flex items-center gap-1">
                  {note && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        deleteNote();
                        setNoteContent("");
                      }}
                      disabled={isNotePending}
                      className="h-7 w-7"
                      data-testid="button-delete-note"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowNotes(false)}
                    className="h-7 w-7"
                  >
                    <X className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
              <div className="p-3 space-y-3">
                <Textarea
                  placeholder="Escribe tus notas sobre este proyecto..."
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  className="min-h-[100px] bg-background/50 border-border/50 text-sm resize-none"
                  data-testid="input-note"
                />
                <Button
                  size="sm"
                  className="w-full"
                  onClick={() => saveNote(noteContent)}
                  disabled={isNotePending || !noteContent.trim()}
                  data-testid="button-save-note"
                >
                  <Save className="w-3.5 h-3.5 mr-2" />
                  Guardar Nota
                </Button>
              </div>
            </div>
          )}

          {isFullscreen && (
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-3 bg-card/90 backdrop-blur-xl rounded-xl px-4 py-2 border border-border/50">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${project.thumbnailGradient.from}, ${project.thumbnailGradient.to})`
                  }}
                >
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-sm font-semibold text-foreground">{project.title}</h1>
                  <p className="text-xs text-muted-foreground">{project.subtitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-card/90 backdrop-blur-xl rounded-xl p-2 border border-border/50">
                <Button
                  variant={isExecuting ? "default" : "secondary"}
                  size="sm"
                  onClick={handleExecuteFlow}
                  className={cn(isExecuting && "bg-emerald-600")}
                >
                  <Play className="w-4 h-4 mr-1" />
                  {isExecuting ? "Ejecutando" : "Ejecutar"}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={toggleFullscreen}
                >
                  Salir
                </Button>
              </div>
            </div>
          )}
        </div>

        {!isFullscreen && (
          <ModulesSidebar />
        )}
      </div>

      {!isFullscreen && (
        <footer className="flex items-center justify-between px-4 py-2 border-t border-border/50 bg-card/50 h-10 flex-shrink-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">
              {project.category}
            </Badge>
            {project.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          <p className="text-xs text-muted-foreground hidden sm:block">
            {project.nodes.length} nodos | {project.edges.length} conexiones
          </p>
        </footer>
      )}
    </div>
  );
}
