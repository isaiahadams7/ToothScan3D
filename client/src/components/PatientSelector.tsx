import { useState } from "react";
import { Building2, UserRound } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface PatientSelectorProps {
  onComplete: (dentistryId: string, dentistId: string) => void;
}

export function PatientSelector({ onComplete }: PatientSelectorProps) {
  const [dentistryId, setDentistryId] = useState("");
  const [dentistId, setDentistId] = useState("");

  //todo: remove mock functionality
  const dentistries = [
    { id: "1", name: "Bright Smile Dental" },
    { id: "2", name: "Advanced Dental Care" },
    { id: "3", name: "Family Dentistry Center" },
  ];

  //todo: remove mock functionality
  const dentists = dentistryId
    ? [
        { id: "1", name: "Dr. Sarah Johnson" },
        { id: "2", name: "Dr. Michael Chen" },
        { id: "3", name: "Dr. Emily Rodriguez" },
      ]
    : [];

  const handleSubmit = () => {
    if (dentistryId && dentistId) {
      onComplete(dentistryId, dentistId);
    }
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="space-y-2">
        <Label htmlFor="dentistry" className="text-base flex items-center gap-2">
          <Building2 className="h-4 w-4" />
          Select Your Dentistry
        </Label>
        <Select value={dentistryId} onValueChange={setDentistryId}>
          <SelectTrigger id="dentistry" data-testid="select-dentistry">
            <SelectValue placeholder="Choose your dental practice" />
          </SelectTrigger>
          <SelectContent>
            {dentistries.map((dentistry) => (
              <SelectItem key={dentistry.id} value={dentistry.id}>
                {dentistry.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {dentistryId && (
        <div className="space-y-2">
          <Label htmlFor="dentist" className="text-base flex items-center gap-2">
            <UserRound className="h-4 w-4" />
            Select Your Dentist
          </Label>
          <Select value={dentistId} onValueChange={setDentistId}>
            <SelectTrigger id="dentist" data-testid="select-dentist">
              <SelectValue placeholder="Choose your dentist" />
            </SelectTrigger>
            <SelectContent>
              {dentists.map((dentist) => (
                <SelectItem key={dentist.id} value={dentist.id}>
                  {dentist.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <Button
        className="w-full"
        size="lg"
        disabled={!dentistryId || !dentistId}
        onClick={handleSubmit}
        data-testid="button-complete-selection"
      >
        Access My Records
      </Button>
    </div>
  );
}
