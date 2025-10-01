import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { UserCircle, Stethoscope, ArrowRight } from "lucide-react";

export default function RoleSelectionPage() {
  const [selectedRole, setSelectedRole] = useState<"patient" | "dentist" | null>(null);

  const setRoleMutation = useMutation({
    mutationFn: async (role: "patient" | "dentist") => {
      return await apiRequest("/api/auth/set-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
  });

  const handleSelectRole = (role: "patient" | "dentist") => {
    setSelectedRole(role);
    setRoleMutation.mutate(role);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <Card className="w-full max-w-4xl shadow-2xl border-border/50">
        <CardHeader className="text-center space-y-3 pb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mx-auto shadow-lg">
            <span className="text-3xl font-bold text-primary-foreground">D</span>
          </div>
          <CardTitle className="text-4xl">Welcome to DentalVision</CardTitle>
          <CardDescription className="text-lg max-w-md mx-auto">
            Choose your role to access your personalized dashboard
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card
              className={`cursor-pointer transition-all duration-200 border-2 hover:shadow-xl hover:scale-[1.02] ${
                selectedRole === "patient" 
                  ? "ring-2 ring-primary border-primary shadow-lg bg-primary/5" 
                  : "border-border hover:border-primary/50"
              }`}
              onClick={() => handleSelectRole("patient")}
              data-testid="card-role-patient"
            >
              <CardContent className="flex flex-col items-center justify-center p-10 space-y-6">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-colors ${
                  selectedRole === "patient" 
                    ? "bg-primary text-primary-foreground shadow-lg" 
                    : "bg-primary/10 text-primary"
                }`}>
                  <UserCircle className="w-10 h-10" />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-semibold">I'm a Patient</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    View your dental images, 3D models, reports, and get AI-powered explanations
                  </p>
                </div>
                {selectedRole === "patient" && (
                  <div className="flex items-center gap-2 text-primary font-medium">
                    <span>Selected</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer transition-all duration-200 border-2 hover:shadow-xl hover:scale-[1.02] ${
                selectedRole === "dentist" 
                  ? "ring-2 ring-primary border-primary shadow-lg bg-primary/5" 
                  : "border-border hover:border-primary/50"
              }`}
              onClick={() => handleSelectRole("dentist")}
              data-testid="card-role-dentist"
            >
              <CardContent className="flex flex-col items-center justify-center p-10 space-y-6">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-colors ${
                  selectedRole === "dentist" 
                    ? "bg-primary text-primary-foreground shadow-lg" 
                    : "bg-primary/10 text-primary"
                }`}>
                  <Stethoscope className="w-10 h-10" />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-semibold">I'm a Dentist</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Upload images, generate 3D models, create reports, and manage your patients
                  </p>
                </div>
                {selectedRole === "dentist" && (
                  <div className="flex items-center gap-2 text-primary font-medium">
                    <span>Selected</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {setRoleMutation.isPending && (
            <div className="text-center py-4">
              <div className="inline-flex items-center gap-2 text-muted-foreground">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span>Setting up your account...</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
