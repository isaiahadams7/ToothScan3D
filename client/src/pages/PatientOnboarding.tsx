import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Building2, UserCircle, CheckCircle2 } from "lucide-react";
import type { Dentistry, Dentist } from "@shared/schema";

export default function PatientOnboarding() {
  const [selectedDentistry, setSelectedDentistry] = useState("");
  const [selectedDentist, setSelectedDentist] = useState("");

  const { data: dentistries, isLoading: loadingDentistries } = useQuery<Dentistry[]>({
    queryKey: ["/api/dentistries"],
  });

  const { data: dentists, isLoading: loadingDentists } = useQuery<Dentist[]>({
    queryKey: ["/api/dentistries", selectedDentistry, "dentists"],
    enabled: !!selectedDentistry,
  });

  const pairMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("/api/patients/pair", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dentistryId: selectedDentistry,
          dentistId: selectedDentist,
        }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/patients/me"] });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
  });

  const handleSubmit = () => {
    if (selectedDentistry && selectedDentist) {
      pairMutation.mutate();
    }
  };

  const isComplete = selectedDentistry && selectedDentist;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <Card className="w-full max-w-2xl shadow-2xl border-border/50">
        <CardHeader className="text-center space-y-3 pb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mx-auto shadow-lg">
            <UserCircle className="w-7 h-7 text-primary-foreground" />
          </div>
          <CardTitle className="text-3xl">Complete Your Profile</CardTitle>
          <CardDescription className="text-base">
            Connect with your dentistry and dentist to access your records
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 pb-8">
          <div className="flex items-center justify-center gap-4">
            <div className={`flex items-center gap-2 transition-colors ${selectedDentistry ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                selectedDentistry ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground'
              }`}>
                {selectedDentistry ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-sm">1</span>}
              </div>
              <span className="text-sm font-medium">Dentistry</span>
            </div>
            <div className={`h-0.5 w-16 transition-colors ${selectedDentistry ? 'bg-primary' : 'bg-border'}`}></div>
            <div className={`flex items-center gap-2 transition-colors ${selectedDentist ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                selectedDentist ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground'
              }`}>
                {selectedDentist ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-sm">2</span>}
              </div>
              <span className="text-sm font-medium">Dentist</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-semibold flex items-center gap-2">
                <Building2 className="w-4 h-4 text-primary" />
                Select Your Dentistry
              </label>
              <Select value={selectedDentistry} onValueChange={setSelectedDentistry} disabled={loadingDentistries}>
                <SelectTrigger className="h-12 text-base" data-testid="select-dentistry">
                  <SelectValue placeholder="Choose a dentistry practice..." />
                </SelectTrigger>
                <SelectContent>
                  {dentistries?.map((dentistry) => (
                    <SelectItem key={dentistry.id} value={dentistry.id}>
                      <div className="flex flex-col">
                        <span className="font-medium">{dentistry.name}</span>
                        <span className="text-xs text-muted-foreground">{dentistry.address}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedDentistry && (
              <div className="space-y-3 animate-in fade-in-50 slide-in-from-top-5 duration-300">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <UserCircle className="w-4 h-4 text-primary" />
                  Select Your Dentist
                </label>
                <Select value={selectedDentist} onValueChange={setSelectedDentist} disabled={loadingDentists}>
                  <SelectTrigger className="h-12 text-base" data-testid="select-dentist">
                    <SelectValue placeholder="Choose your dentist..." />
                  </SelectTrigger>
                  <SelectContent>
                    {dentists?.map((dentist) => (
                      <SelectItem key={dentist.id} value={dentist.id}>
                        <div className="flex flex-col">
                          <span className="font-medium">{dentist.user?.name || "Unknown"}</span>
                          <span className="text-xs text-muted-foreground">{dentist.specialty}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          <Button
            className="w-full h-12 text-base shadow-lg hover:shadow-xl transition-shadow"
            onClick={handleSubmit}
            disabled={!isComplete || pairMutation.isPending}
            data-testid="button-submit"
          >
            {pairMutation.isPending ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                Setting up your account...
              </span>
            ) : (
              "Continue to Dashboard"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
