import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Sparkles, Shield, Zap } from "lucide-react";

export default function LoginPage() {
  const handleLogin = () => {
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-primary/5">
      <header className="p-6 flex justify-between items-center border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
            <span className="text-2xl font-bold text-primary-foreground">D</span>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">DentalVision</h1>
            <p className="text-xs text-muted-foreground">Advanced Imaging Platform</p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-5xl grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-5xl font-bold leading-tight">
                Transform Your
                <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Dental Practice
                </span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Advanced 3D imaging, AI-powered diagnostics, and seamless patient communication in one platform.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">AI-Powered Insights</h3>
                  <p className="text-sm text-muted-foreground">
                    Simplify complex dental reports with our intelligent assistant
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">3D Tooth Rendering</h3>
                  <p className="text-sm text-muted-foreground">
                    Interactive 3D models from X-rays and dental images
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Secure & Compliant</h3>
                  <p className="text-sm text-muted-foreground">
                    HIPAA-compliant storage with enterprise-grade security
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Card className="shadow-2xl border-border/50">
            <CardHeader className="text-center space-y-3 pb-6">
              <CardTitle className="text-3xl">Welcome Back</CardTitle>
              <CardDescription className="text-base">
                Sign in to access your dental imaging platform
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Button
                onClick={handleLogin}
                className="w-full h-12 text-base shadow-lg hover:shadow-xl transition-shadow"
                size="lg"
                data-testid="button-login"
              >
                Sign in with Replit
              </Button>
              <div className="flex items-center gap-2 text-sm text-muted-foreground justify-center">
                <Shield className="h-4 w-4" />
                <span>Secure authentication powered by Replit</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="p-6 text-center text-sm text-muted-foreground border-t border-border/50">
        © 2025 DentalVision. Professional dental imaging platform.
      </footer>
    </div>
  );
}
