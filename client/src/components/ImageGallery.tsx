import { useState } from "react";
import { Image as ImageIcon, ZoomIn } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface ImageItem {
  id: string;
  url: string;
  type: "xray" | "photo";
  caption: string;
  uploadedAt: string;
}

interface ImageGalleryProps {
  images?: ImageItem[];
}

export function ImageGallery({ images = [] }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);

  //todo: remove mock functionality
  const displayImages =
    images.length > 0
      ? images
      : [
          {
            id: "1",
            url: "https://placehold.co/400x300/1a1f2e/ffffff?text=X-Ray+1",
            type: "xray" as const,
            caption: "Upper Molar X-Ray",
            uploadedAt: "2025-09-28",
          },
          {
            id: "2",
            url: "https://placehold.co/400x300/1a1f2e/ffffff?text=X-Ray+2",
            type: "xray" as const,
            caption: "Lower Incisor X-Ray",
            uploadedAt: "2025-09-28",
          },
          {
            id: "3",
            url: "https://placehold.co/400x300/1a1f2e/ffffff?text=Photo+1",
            type: "photo" as const,
            caption: "External Tooth Photo",
            uploadedAt: "2025-09-27",
          },
        ];

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {displayImages.map((image) => (
          <Card
            key={image.id}
            className="overflow-hidden cursor-pointer hover-elevate group"
            onClick={() => setSelectedImage(image)}
            data-testid={`image-${image.id}`}
          >
            <div className="aspect-[4/3] bg-muted relative">
              <img
                src={image.url}
                alt={image.caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <ZoomIn className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <div className="p-3">
              <div className="flex items-center gap-2 mb-1">
                <ImageIcon className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground uppercase">
                  {image.type}
                </span>
              </div>
              <p className="text-sm font-medium">{image.caption}</p>
              <p className="text-xs text-muted-foreground mt-1">{image.uploadedAt}</p>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          {selectedImage && (
            <div className="space-y-4">
              <img
                src={selectedImage.url}
                alt={selectedImage.caption}
                className="w-full rounded-md"
              />
              <div>
                <h3 className="text-lg font-semibold">{selectedImage.caption}</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedImage.type.toUpperCase()} - Uploaded {selectedImage.uploadedAt}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
