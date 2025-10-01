import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { UserCircle, Stethoscope } from "lucide-react";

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
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-3xl">Welcome to DentalVision</CardTitle>
          <CardDescription className="text-lg">
            Please select your role to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card
              className={`cursor-pointer transition-all hover-elevate ${
                selectedRole === "patient" ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => handleSelectRole("patient")}
              data-testid="card-role-patient"
            >
              <CardContent className="flex flex-col items-center justify-center p-8 space-y-4">
                <UserCircle className="w-16 h-16 text-primary" />
                <div className="text-center">
                  <h3 className="text-xl font-semibold">I'm a Patient</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    View your dental images, reports, and chat with our AI assistant
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer transition-all hover-elevate ${
                selectedRole === "dentist" ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => handleSelectRole("dentist")}
              data-testid="card-role-dentist"
            >
              <CardContent className="flex flex-col items-center justify-center p-8 space-y-4">
                <Stethoscope className="w-16 h-16 text-primary" />
                <div className="text-center">
                  <h3 className="text-xl font-semibold">I'm a Dentist</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Upload images, create reports, and manage your patients
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {setRoleMutation.isPending && (
            <p className="text-center text-sm text-muted-foreground">
              Setting up your account...
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
