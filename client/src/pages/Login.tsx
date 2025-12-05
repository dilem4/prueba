import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
      
      <Card className="w-full max-w-md relative border-border/50 bg-card/80 backdrop-blur-xl">
        <CardHeader className="text-center space-y-4 pb-6">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-chart-2 flex items-center justify-center shadow-lg shadow-primary/20">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-2xl font-bold">AutoFlow Pro</CardTitle>
            <CardDescription className="text-base">
              Visualiza y presenta tus automatizaciones de forma profesional
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3 text-center text-sm text-muted-foreground">
            <p>Accede a demos interactivos de automatización</p>
            <p>Genera contenido de marketing para Instagram</p>
            <p>Guarda tus proyectos favoritos y notas</p>
          </div>
          
          <Button 
            asChild 
            className="w-full"
            size="lg"
            data-testid="button-login"
          >
            <a href="/api/login">
              Iniciar Sesión
            </a>
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            Inicia sesión con tu cuenta de Replit
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
