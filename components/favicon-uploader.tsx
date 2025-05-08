"use client";

import React, { useState, forwardRef } from "react";
import Image from "next/image";
import { Label } from "@/components/ui/label";
import { ImageIcon, XCircleIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import Dropzone from "react-dropzone";
import CropperModal from "@/components/cropper-modal";
import { uploadToS3 } from "@/lib/s3-uploader";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";

interface FaviconUploaderProps {
  value?: string;
  onChange?: (value: string) => void;
  s3UploadSignature?: any;
}

// ✅ Use React.forwardRef to allow react-hook-form to attach a ref
const FaviconUploader = forwardRef<HTMLDivElement, FaviconUploaderProps>(
  ({ value, onChange, s3UploadSignature }, ref) => {
    const { toast } = useToast();
    const [originalImage, setOriginalImage] = useState<string | null>(null);
    const [cropOpen, setCropOpen] = useState(false);

    const handleCropComplete = async (croppedDataUrl: string) => {
      if (!s3UploadSignature) return;
      try {
        const file = await fetch(croppedDataUrl).then((res) => res.blob());
        const uploadedUrl = await uploadToS3(
          file,
          "favicon.png",
          s3UploadSignature,
        );
        onChange?.(uploadedUrl);
      } catch {
        toast({
          title: "Something went wrong",
          description: "Upload failed",
          variant: "destructive",
          action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
      }
    };

    return (
      <div ref={ref} className="w-full">
        <Label htmlFor="favicon">Favicon</Label>
        <div className="mt-1 w-full rounded border border-[#E5E5E5] bg-[#FBFCFE] p-4 flex items-center justify-center">
          {value ? (
            <div className="relative aspect-square max-w-24">
              <button
                className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 z-10"
                onClick={() => onChange?.("")}
                type="button"
              >
                <XCircleIcon className="h-5 w-5 fill-[#F56C6C] stroke-white" />
              </button>
              <Image
                src={value}
                height={50}
                width={50}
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
                "image/*": [".ico", ".png"],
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
                      "border-primary bg-secondary":
                        isDragActive && isDragAccept,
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
          A 32x32px .ico or .png is recommended
        </p>

        <CropperModal
          image={originalImage}
          open={cropOpen}
          onClose={() => setCropOpen(false)}
          onCropComplete={handleCropComplete}
        />
      </div>
    );
  },
);

FaviconUploader.displayName = "FaviconUploader";
export default FaviconUploader;
