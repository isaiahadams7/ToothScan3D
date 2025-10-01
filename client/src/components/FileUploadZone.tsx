import { useCallback, useState } from "react";
import { Upload, X, FileImage, FileType } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface UploadedFile {
  id: string;
  file: File;
  preview: string;
  type: "xray" | "photo";
}

interface FileUploadZoneProps {
  onUpload?: (files: UploadedFile[]) => void;
}

export function FileUploadZone({ onUpload }: FileUploadZoneProps) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (fileList: FileList) => {
    const newFiles = Array.from(fileList).map((file) => ({
      id: Date.now().toString() + Math.random(),
      file,
      preview: URL.createObjectURL(file),
      type: file.name.toLowerCase().includes("xray") ? "xray" as const : "photo" as const,
    }));

    setFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleUpload = () => {
    console.log("Uploading files:", files);
    onUpload?.(files);
  };

  return (
    <div className="space-y-4">
      <Card
        className={`border-2 border-dashed p-8 text-center ${
          dragActive ? "border-primary bg-primary/5" : "border-border"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          multiple
          accept="image/*"
          onChange={handleChange}
          className="hidden"
        />
        <label htmlFor="file-upload" className="cursor-pointer">
          <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-lg font-medium mb-2">
            Drop dental images here or click to upload
          </p>
          <p className="text-sm text-muted-foreground">
            Upload X-rays and external tooth photos (PNG, JPG, JPEG)
          </p>
        </label>
      </Card>

      {files.length > 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {files.map((file) => (
              <Card key={file.id} className="p-3" data-testid={`uploaded-file-${file.id}`}>
                <div className="relative aspect-video bg-muted rounded-md overflow-hidden mb-2">
                  <img
                    src={file.preview}
                    alt={file.file.name}
                    className="w-full h-full object-cover"
                  />
                  <Button
                    size="icon"
                    variant="destructive"
                    className="absolute top-2 right-2 h-6 w-6"
                    onClick={() => removeFile(file.id)}
                    data-testid={`button-remove-${file.id}`}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    {file.type === "xray" ? (
                      <FileType className="h-3 w-3 text-muted-foreground" />
                    ) : (
                      <FileImage className="h-3 w-3 text-muted-foreground" />
                    )}
                    <Badge variant="secondary" className="text-xs">
                      {file.type}
                    </Badge>
                  </div>
                  <p className="text-xs truncate" title={file.file.name}>
                    {file.file.name}
                  </p>
                </div>
              </Card>
            ))}
          </div>
          <Button className="w-full" size="lg" onClick={handleUpload} data-testid="button-upload">
            Upload {files.length} File{files.length > 1 ? "s" : ""}
          </Button>
        </div>
      )}
    </div>
  );
}
