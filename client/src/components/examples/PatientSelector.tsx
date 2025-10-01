import { PatientSelector } from "../PatientSelector";

export default function PatientSelectorExample() {
  return (
    <div className="p-8">
      <PatientSelector onComplete={(dentistryId, dentistId) => console.log("Selected:", { dentistryId, dentistId })} />
    </div>
  );
}
