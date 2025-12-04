import { Button } from "@/components/ui/button";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { Zap, ArrowRight, Sparkles, Shield, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <AnimatedBackground />
      
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none" />
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-border/50 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-foreground">AutoFlow Pro</span>
        </div>
        <Button asChild data-testid="button-login">
          <a href="/api/login">
            Iniciar Sesión
            <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </Button>
      </header>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-73px)] px-6 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Visualización de automatizaciones</span>
          </div>

          <h1 
            className="text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-in"
            style={{ animationDelay: "100ms" }}
          >
            <span className="text-foreground">Automatizaciones</span>
            <br />
            <span className="text-gradient">que Venden</span>
          </h1>

          <p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in"
            style={{ animationDelay: "200ms" }}
          >
            Visualiza flujos de automatización espectaculares para tu agencia. 
            Crea contenido impactante para Instagram y cierra más ventas.
          </p>

          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in"
            style={{ animationDelay: "300ms" }}
          >
            <Button size="lg" className="text-lg px-8" asChild data-testid="button-cta">
              <a href="/api/login">
                Ver Demos
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>
          </div>
        </div>

        <div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 max-w-4xl w-full animate-fade-in"
          style={{ animationDelay: "400ms" }}
        >
          {[
            {
              icon: Zap,
              title: "Flujos Animados",
              description: "Nodos conectados con efectos visuales espectaculares estilo n8n",
            },
            {
              icon: Shield,
              title: "Paneles de Gestión",
              description: "Mockups profesionales de dashboards para cada automatización",
            },
            {
              icon: Clock,
              title: "Listo para Grabar",
              description: "Diseñado para crear contenido de Instagram impactante",
            },
          ].map((feature, index) => (
            <div
              key={feature.title}
              className={cn(
                "relative group p-6 rounded-xl",
                "bg-card/50 backdrop-blur-xl",
                "border border-border",
                "transition-all duration-300",
                "hover-elevate"
              )}
              style={{ animationDelay: `${500 + index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </main>

      <footer className="relative z-10 border-t border-border/50 py-6 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            AutoFlow Pro
          </p>
          <p className="text-sm text-muted-foreground">
            Crea contenido visual que convierte
          </p>
        </div>
      </footer>
    </div>
  );
}
