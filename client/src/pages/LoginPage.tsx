import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function LoginPage() {
  const handleLogin = () => {
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="p-4 flex justify-between items-center border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center">
            <span className="text-xl font-bold text-primary-foreground">D</span>
          </div>
          <div>
            <h1 className="text-xl font-bold">DentalVision</h1>
            <p className="text-xs text-muted-foreground">Advanced Imaging Platform</p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="flex-1 flex items-center justify-center p-8">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">Welcome to DentalVision</CardTitle>
            <CardDescription className="text-base">
              Advanced dental imaging with 3D rendering and AI-powered assistance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={handleLogin}
              className="w-full"
              size="lg"
              data-testid="button-login"
            >
              Sign in with Replit
            </Button>
            <p className="text-sm text-center text-muted-foreground">
              Secure authentication powered by Replit
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
