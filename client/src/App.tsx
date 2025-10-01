import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import LoginPage from "@/pages/LoginPage";
import RoleSelectionPage from "@/pages/RoleSelectionPage";
import PatientDashboard from "@/pages/PatientDashboard";
import DentistDashboard from "@/pages/DentistDashboard";
import NotFound from "@/pages/not-found";

function Router() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  if (!user.role) {
    return <RoleSelectionPage />;
  }

  return (
    <Switch>
      <Route path="/">
        {user.role === "patient" ? (
          <PatientDashboard />
        ) : (
          <DentistDashboard />
        )}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  queryClient.setDefaultOptions({
    queries: {
      retry: (failureCount, error) => {
        if (error instanceof Error && isUnauthorizedError(error)) {
          return false;
        }
        return failureCount < 3;
      },
    },
  });

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Router />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
