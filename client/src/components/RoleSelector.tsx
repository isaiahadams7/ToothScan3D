import { UserRound, Stethoscope } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface RoleSelectorProps {
  onSelectRole: (role: "patient" | "dentist") => void;
}

export function RoleSelector({ onSelectRole }: RoleSelectorProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
      <Card className="hover-elevate cursor-pointer" onClick={() => onSelectRole("patient")} data-testid="card-role-patient">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <UserRound className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Patient Login</CardTitle>
          <CardDescription className="text-base">
            View your dental records, 3D tooth models, and chat with AI about your diagnosis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" size="lg" data-testid="button-login-patient">
            Continue as Patient
          </Button>
        </CardContent>
      </Card>

      <Card className="hover-elevate cursor-pointer" onClick={() => onSelectRole("dentist")} data-testid="card-role-dentist">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Stethoscope className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Dentist Login</CardTitle>
          <CardDescription className="text-base">
            Manage patients, upload dental imaging, and create comprehensive reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" size="lg" variant="secondary" data-testid="button-login-dentist">
            Continue as Dentist
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
