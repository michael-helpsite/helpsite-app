"use client";

import React, { useState, forwardRef, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { ImageIcon, XCircleIcon } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Dropzone from "react-dropzone";
import { uploadToS3 } from "@/lib/s3-uploader";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";

interface LogoUploaderProps {
  value?: string;
  onChange?: (value: string) => void;
  s3UploadSignature?: any;
}

const LogoUploader = forwardRef<HTMLDivElement, LogoUploaderProps>(
  ({ value, onChange, s3UploadSignature }, ref) => {
    const { toast } = useToast();
    const [preview, setPreview] = useState<string | null>(value || null);

    useEffect(() => {
      setPreview(value || null);
    }, [value]);

    const handleUpload = async (file: File) => {
      if (!s3UploadSignature) return;

      try {
        const uploadedUrl = await uploadToS3(
          file,
          file.name,
          s3UploadSignature,
        );
        onChange?.(uploadedUrl);
      } catch {
        toast({
          title: "Upload failed",
          description: "Something went wrong while uploading the logo.",
          variant: "destructive",
          action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
      }
    };

    const handleRemove = () => {
      onChange?.("");
      setPreview(null);
    };

    return (
      <div ref={ref} className="w-full space-y-2">
        <Label htmlFor="logo">Logo</Label>
        <div className="flex items-center justify-center">
          {preview ? (
            <div className="relative h-[37px] max-w-40">
              <button
                type="button"
                onClick={handleRemove}
                className="absolute -top-2 -right-2 z-10"
              >
                <XCircleIcon className="h-5 w-5 fill-[#F56C6C] stroke-white" />
              </button>
              <Image
                src={preview}
                height={37}
                width={200}
                alt="Logo"
                className="h-[37px] max-h-[37px] w-auto border border-border rounded object-contain"
                style={{ verticalAlign: "middle" }}
              />
            </div>
          ) : (
            <Dropzone
              onDrop={(acceptedFiles) => {
                const file = acceptedFiles[0];
                if (file) handleUpload(file);
              }}
              accept={{
                "image/png": [".png"],
                "image/jpeg": [".jpg", ".jpeg"],
                "image/webp": [".webp"],
                "image/svg+xml": [".svg"],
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
                    "w-full px-4 py-6 text-center border rounded-md bg-[#FBFCFE] transition-all cursor-pointer",
                    {
                      "border-primary bg-secondary":
                        isDragActive && isDragAccept,
                      "border-destructive bg-destructive/10":
                        isDragActive && isDragReject,
                    },
                  )}
                >
                  <input {...getInputProps()} id="logo" />
                  <div className="text-center space-y-1">
                    <Image
                      src="/images/icons/cloud-upload.svg"
                      alt="Logo"
                      width={24}
                      height={24}
                      priority
                      className="mx-auto"
                    />
                    <p className="text-sm font-medium text-[#18181B] pb-2">
                      Upload a file
                    </p>
                    <p className="text-[12px] text-[#737373] text-center font-normal leading-none pb-2">
                      click to browse, or drag & drop a file here.
                    </p>
                    <p className="text-[10px] text-[#A3A3A3] font-normal leading-[20px]">
                      Any image too large will be scaled to fit a maximum size.
                    </p>
                  </div>
                </div>
              )}
            </Dropzone>
          )}
        </div>

        <p className="text-sm text-muted-foreground">Upload a company logo.</p>
      </div>
    );
  },
);

LogoUploader.displayName = "LogoUploader";
export default LogoUploader;
