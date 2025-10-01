import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { queryClient, apiRequest } from "@/lib/queryClient";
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

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Complete Your Profile</CardTitle>
          <CardDescription>
            Select your dentistry and dentist to access your dental records
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Select Your Dentistry</label>
            <Select value={selectedDentistry} onValueChange={setSelectedDentistry} disabled={loadingDentistries}>
              <SelectTrigger data-testid="select-dentistry">
                <SelectValue placeholder="Choose a dentistry..." />
              </SelectTrigger>
              <SelectContent>
                {dentistries?.map((dentistry) => (
                  <SelectItem key={dentistry.id} value={dentistry.id}>
                    {dentistry.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedDentistry && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Your Dentist</label>
              <Select value={selectedDentist} onValueChange={setSelectedDentist} disabled={loadingDentists}>
                <SelectTrigger data-testid="select-dentist">
                  <SelectValue placeholder="Choose a dentist..." />
                </SelectTrigger>
                <SelectContent>
                  {dentists?.map((dentist) => (
                    <SelectItem key={dentist.id} value={dentist.id}>
                      {dentist.user?.name || "Unknown"} - {dentist.specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <Button
            className="w-full"
            onClick={handleSubmit}
            disabled={!selectedDentistry || !selectedDentist || pairMutation.isPending}
            data-testid="button-submit"
          >
            {pairMutation.isPending ? "Setting up..." : "Continue"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
