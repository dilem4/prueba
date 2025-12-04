import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Zap, 
  ArrowLeft, 
  Play,
  Pause,
  Maximize2,
  Check,
  LogOut,
  Heart,
  StickyNote,
  Save,
  Trash2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useCallback, useEffect } from "react";
import { getProjectBySlug } from "@/data/projects";
import { FlowCanvas } from "@/components/flow/FlowCanvas";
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
  
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [noteContent, setNoteContent] = useState("");
  const [showNotes, setShowNotes] = useState(false);
  
  useEffect(() => {
    if (note?.content) {
      setNoteContent(note.content);
    }
  }, [note]);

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
      "min-h-screen bg-background",
      isFullscreen && "overflow-hidden"
    )}>
      <header className={cn(
        "sticky top-0 z-50 flex items-center justify-between px-6 py-4",
        "border-b border-border/50 backdrop-blur-xl bg-background/80",
        isFullscreen && "hidden"
      )}>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild data-testid="button-back">
            <Link href="/">
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg text-foreground">{project.title}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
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
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsPlaying(!isPlaying)}
            data-testid="button-toggle-animation"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 mr-2" />
                Pausar
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Reproducir
              </>
            )}
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={toggleFullscreen}
            data-testid="button-fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>
          <div className="flex items-center gap-3 ml-4 pl-4 border-l border-border">
            <Avatar className="w-8 h-8">
              <AvatarImage src={user?.profileImageUrl || undefined} />
              <AvatarFallback className="bg-primary/20 text-primary text-sm">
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
        "relative",
        isFullscreen ? "h-screen" : "h-[60vh] min-h-[500px]"
      )}>
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute inset-0 bg-gradient-radial pointer-events-none" />
        
        <FlowCanvas 
          project={project} 
          className="w-full h-full"
        />

        {isFullscreen && (
          <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">{project.title}</h1>
                <p className="text-sm text-muted-foreground">{project.subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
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
        <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-2">
                  {project.title}
                </h2>
                <p className="text-lg text-muted-foreground">
                  {project.subtitle}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-primary/20 text-primary border-primary/30">
                  {project.category}
                </Badge>
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">
                Beneficios Clave
              </h3>
              <ul className="space-y-3">
                {project.benefits.map((benefit, index) => (
                  <li 
                    key={index}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-emerald-400" />
                    </div>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {showNotes && (
            <div 
              className="rounded-xl border border-border bg-card/50 backdrop-blur-xl p-6 space-y-4 animate-fade-in"
              data-testid="notes-panel"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <StickyNote className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">
                    Mis Notas
                  </h3>
                </div>
                {note && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      deleteNote();
                      setNoteContent("");
                    }}
                    disabled={isNotePending}
                    className="text-muted-foreground"
                    data-testid="button-delete-note"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Eliminar
                  </Button>
                )}
              </div>
              <Textarea
                placeholder="Escribe tus notas sobre este proyecto..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className="min-h-[120px] bg-background/50 border-border"
                data-testid="input-note"
              />
              <div className="flex justify-end gap-2">
                <Button
                  onClick={() => saveNote(noteContent)}
                  disabled={isNotePending || !noteContent.trim()}
                  data-testid="button-save-note"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Guardar Nota
                </Button>
              </div>
            </div>
          )}

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Contenido para Instagram
                </h2>
                <p className="text-muted-foreground">
                  Genera descripciones de marketing optimizadas para Instagram
                </p>
              </div>
            </div>

            <InstagramTemplates project={project} />
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  Panel de Gestión
                </h2>
                <p className="text-muted-foreground">
                  Simulación del dashboard de control de la automatización
                </p>
              </div>
            </div>

            <ManagementPanel project={project} />
          </div>
        </div>
      )}
    </div>
  );
}
