"use client";

import { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { ImageIcon, XCircleIcon } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Dropzone from "react-dropzone";
import CropperModal from "@/components/cropper-modal";

interface LogoUploaderProps {
  value?: string;
  onChange?: (value: string) => void;
}

export default function LogoUploader({ value, onChange }: LogoUploaderProps) {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [cropOpen, setCropOpen] = useState(false);

  const handleCropComplete = (cropped: string) => {
    onChange?.(cropped);
  };

  return (
    <div className="w-full">
      <Label htmlFor="logo">Logo</Label>
      <div className="mt-1 w-full rounded border border-[#E5E5E5] bg-[#FBFCFE] p-4 flex items-center justify-center">
        {value ? (
          <div className="relative aspect-square max-w-40">
            <button
              className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 z-10"
              onClick={() => onChange?.("")}
              type="button"
            >
              <XCircleIcon className="h-5 w-5 fill-[#F56C6C] stroke-white" />
            </button>
            <Image
              src={value}
              height={200}
              width={200}
              alt="Cropped logo"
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
              "image/*": [".png", ".jpg", ".jpeg", ".webp"],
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
                  "mt-2 border border-dashed flex items-center justify-center aspect-square max-w-40 rounded-md cursor-pointer transition-all",
                  {
                    "border-primary bg-secondary": isDragActive && isDragAccept,
                    "border-destructive bg-destructive/10":
                      isDragActive && isDragReject,
                  },
                )}
              >
                <input {...getInputProps()} id="logo" />
                <ImageIcon className="h-12 w-12 text-muted-foreground" />
              </div>
            )}
          </Dropzone>
        )}
      </div>

      <p className="text-[#71717A] text-sm mt-1">
        A rectangular .png or .jpg logo is recommended
      </p>

      {/* Modal for cropping */}
      <CropperModal
        image={originalImage}
        open={cropOpen}
        onClose={() => setCropOpen(false)}
        onCropComplete={handleCropComplete}
      />
    </div>
  );
}
