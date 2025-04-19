"use client";

import { useState } from "react";
import Image from "next/image";
import { Label } from "@/components/ui/label";
import { ImageIcon, XCircleIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import Dropzone from "react-dropzone";
import CropperModal from "@/components/cropper-modal";

interface FaviconUploaderProps {
  value?: string;
  onChange?: (value: string) => void;
}

export default function FaviconUploader({
  value,
  onChange,
}: FaviconUploaderProps) {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [cropOpen, setCropOpen] = useState(false);

  const handleCropComplete = (croppedDataUrl: string) => {
    onChange?.(croppedDataUrl);
  };

  return (
    <div className="w-full">
      <Label htmlFor="favicon">Favicon</Label>
      <div className="mt-1 w-full">
        {value ? (
          <div className="relative aspect-square max-w-24">
            <button
              className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 z-10"
              onClick={() => onChange?.("")}
              type="button"
            >
              <XCircleIcon className="h-5 w-5 fill-primary text-primary-foreground" />
            </button>
            <Image
              src={value}
              height={128}
              width={128}
              alt="Cropped favicon"
              className="border border-border h-full w-full rounded-md object-cover"
            />
          </div>
        ) : (
          <Dropzone
            onDrop={(acceptedFiles) => {
              const file = acceptedFiles[0];
              if (file) {
                const url = URL.createObjectURL(file);
                setOriginalImage(url);
                setCropOpen(true);
              }
            }}
            accept={{
              "image/*": [".ico", ".png", ".jpg", ".jpeg", ".webp"],
            }}
            maxFiles={1}
          >
            {({
              getRootProps,
              getInputProps,
              isDragActive,
              isDragAccept,
              isDragReject,
            }) => (
              <div
                {...getRootProps()}
                className={cn(
                  "mt-2 border border-dashed flex items-center justify-center aspect-square max-w-24 rounded-md cursor-pointer transition-all",
                  {
                    "border-primary bg-secondary": isDragActive && isDragAccept,
                    "border-destructive bg-destructive/10":
                      isDragActive && isDragReject,
                  },
                )}
              >
                <input {...getInputProps()} id="favicon" />
                <ImageIcon className="h-10 w-10 text-muted-foreground" />
              </div>
            )}
          </Dropzone>
        )}
      </div>

      <p className="text-[#71717A] text-sm mt-1">
        A square <code>.ico</code> or <code>.png</code> favicon is recommended
        (32×32px)
      </p>

      <CropperModal
        image={originalImage}
        open={cropOpen}
        onClose={() => setCropOpen(false)}
        onCropComplete={handleCropComplete}
      />
    </div>
  );
}
