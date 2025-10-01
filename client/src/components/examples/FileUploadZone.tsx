import { FileUploadZone } from "../FileUploadZone";

export default function FileUploadZoneExample() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <FileUploadZone onUpload={(files) => console.log("Uploaded files:", files)} />
    </div>
  );
}
