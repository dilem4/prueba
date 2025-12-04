import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Zap, 
  ArrowRight, 
  LogOut,
  Building2,
  Calendar,
  Target,
  MessageCircle,
  CalendarCheck,
  Heart
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";
import { allProjects } from "@/data/projects";

const categoryIcons: Record<string, typeof Building2> = {
  "Inmobiliario": Building2,
  "Marketing": Target,
  "Atención al Cliente": MessageCircle,
  "Hostelería": CalendarCheck,
};

export default function Gallery() {
  const { user } = useAuth();
  const { isFavorite, toggleFavorite, isPending } = useFavorites();

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/8 blur-[100px] rounded-full pointer-events-none" />

      <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 border-b border-border/50 backdrop-blur-xl bg-background/80">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-foreground">AutoFlow Pro</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarImage src={user?.profileImageUrl || undefined} />
              <AvatarFallback className="bg-primary/20 text-primary text-sm">
                {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium text-foreground hidden sm:inline">
              {user?.firstName || user?.email?.split("@")[0] || "Usuario"}
            </span>
          </div>
          <Button variant="ghost" size="icon" asChild data-testid="button-logout">
            <a href="/api/logout">
              <LogOut className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Tus Automatizaciones
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Explora las demos de automatizaciones listas para mostrar en tus videos de Instagram. 
            Cada proyecto incluye un flujo visual y un panel de gestión simulado.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {allProjects.map((project, index) => (
            <Link key={project.id} href={`/proyecto/${project.slug}`}>
              <Card
                className={cn(
                  "group cursor-pointer overflow-visible",
                  "bg-card/50 backdrop-blur-xl",
                  "border border-border",
                  "transition-all duration-500",
                  "hover:border-primary/30",
                  "hover-elevate animate-fade-in"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
                data-testid={`project-card-${project.slug}`}
              >
                <CardContent className="p-0">
                  <div 
                    className="relative h-48 rounded-t-xl overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${project.thumbnailGradient.from}, ${project.thumbnailGradient.to})`,
                    }}
                  >
                    <div className="absolute inset-0 bg-grid-pattern opacity-20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex items-center gap-4">
                        {project.nodes.slice(0, 4).map((node, i) => (
                          <div
                            key={node.id}
                            className={cn(
                              "w-14 h-14 rounded-xl bg-white/10 backdrop-blur-sm",
                              "border border-white/20",
                              "flex items-center justify-center",
                              "transform transition-transform duration-500",
                              "group-hover:scale-110"
                            )}
                            style={{ 
                              transitionDelay: `${i * 50}ms`,
                              animationDelay: `${i * 100}ms`
                            }}
                          >
                            <span className="text-2xl text-white/80">
                              {node.label[0]}
                            </span>
                          </div>
                        ))}
                        <div className="text-white/60 text-lg">...</div>
                      </div>
                    </div>

                    <div className="absolute top-4 left-4 flex gap-2">
                      {(() => {
                        const CategoryIcon = categoryIcons[project.category] || Building2;
                        return (
                          <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                            <CategoryIcon className="w-3 h-3 mr-1" />
                            {project.category}
                          </Badge>
                        );
                      })()}
                    </div>
                    
                    <Button
                      size="icon"
                      variant="ghost"
                      className={cn(
                        "absolute top-4 right-4",
                        "bg-white/10 backdrop-blur-sm border border-white/20",
                        isFavorite(project.slug) && "bg-rose-500/20 border-rose-400/40"
                      )}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleFavorite(project.slug);
                      }}
                      disabled={isPending}
                      data-testid={`button-favorite-${project.slug}`}
                    >
                      <Heart 
                        className={cn(
                          "w-4 h-4",
                          isFavorite(project.slug) ? "fill-rose-400 text-rose-400" : "text-white/80"
                        )} 
                      />
                    </Button>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-border">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {new Date(project.createdAt).toLocaleDateString("es-ES", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                      <Button variant="ghost" size="sm" className="group/btn">
                        Ver Demo
                        <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}

          <Card
            className={cn(
              "flex items-center justify-center min-h-[400px]",
              "bg-card/30 backdrop-blur-xl",
              "border border-dashed border-border",
              "animate-fade-in"
            )}
            style={{ animationDelay: "200ms" }}
          >
            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-muted-foreground mb-2">
                Más demos pronto
              </h3>
              <p className="text-sm text-muted-foreground">
                Nuevas automatizaciones serán añadidas
              </p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
