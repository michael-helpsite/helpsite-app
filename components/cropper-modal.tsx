"use client";

import { useRef, useEffect, useState } from "react";
import { Cropper, CropperRef } from "react-advanced-cropper";
import "react-advanced-cropper/dist/style.css";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

interface CropperModalProps {
  image: string | null;
  open: boolean;
  onClose: () => void;
  onCropComplete: (croppedImage: string) => void;
}

export default function CropperModal({
  image,
  open,
  onClose,
  onCropComplete,
}: CropperModalProps) {
  const cropperRef = useRef<CropperRef>(null);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    if (image) {
      setSrc(image);
    }
  }, [image]);

  const handleCrop = async () => {
    const canvas = cropperRef.current?.getCanvas();
    const croppedImage = canvas?.toDataURL("image/jpeg");
    if (croppedImage) {
      onCropComplete(croppedImage);
    }
    onClose();
  };

  return (
    <AlertDialog open={open}>
      <AlertDialogContent className="p-4 w-[90vw] max-w-2xl h-[80vh] flex flex-col gap-4">
        <AlertDialogHeader>
          <AlertDialogTitle>Crop Image</AlertDialogTitle>
        </AlertDialogHeader>

        {src && (
          <>
            <div className="relative flex-1 bg-gray-200 overflow-hidden">
              <Cropper
                ref={cropperRef}
                src={src}
                stencilProps={{ aspectRatio: 1 }}
                className="h-full w-full"
                style={{
                  height: "100%",
                  width: "100%",
                }}
              />
            </div>

            <AlertDialogFooter className="mt-2 sm:justify-center">
              <AlertDialogCancel onClick={onClose}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleCrop}>
                Crop Image
              </AlertDialogAction>
            </AlertDialogFooter>
          </>
        )}
      </AlertDialogContent>
    </AlertDialog>
  );
}
