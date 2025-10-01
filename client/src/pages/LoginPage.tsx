import { useState } from "react";
import { RoleSelector } from "@/components/RoleSelector";
import { PatientSelector } from "@/components/PatientSelector";
import { ThemeToggle } from "@/components/ThemeToggle";

interface LoginPageProps {
  onLogin: (role: "patient" | "dentist", dentistryId?: string, dentistId?: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<"patient" | "dentist" | null>(null);

  const handleRoleSelect = (role: "patient" | "dentist") => {
    if (role === "dentist") {
      onLogin(role);
    } else {
      setSelectedRole(role);
    }
  };

  const handlePatientComplete = (dentistryId: string, dentistId: string) => {
    onLogin("patient", dentistryId, dentistId);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-4 flex justify-between items-center border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-primary flex items-center justify-center">
            <span className="text-xl font-bold text-primary-foreground">D</span>
          </div>
          <div>
            <h1 className="text-xl font-bold">DentalView</h1>
            <p className="text-xs text-muted-foreground">Advanced Imaging Platform</p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-6xl">
          {!selectedRole ? (
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Welcome to DentalView</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
                Advanced dental imaging platform with 3D tooth rendering and AI-powered
                diagnosis assistance
              </p>
              <RoleSelector onSelectRole={handleRoleSelect} />
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">Patient Setup</h2>
                <p className="text-muted-foreground">
                  Select your dentistry and dentist to access your records
                </p>
              </div>
              <PatientSelector onComplete={handlePatientComplete} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
