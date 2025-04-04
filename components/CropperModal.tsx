"use client";

import { useState } from "react";
import Cropper from "react-easy-crop";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { getCroppedImage } from "@/utils/cropImage";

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
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  const handleCrop = async () => {
    if (!image || !croppedAreaPixels) return;
    const cropped = await getCroppedImage(image, croppedAreaPixels);
    onCropComplete(cropped);
    onClose();
  };

  return (
    <AlertDialog open={open}>
      <AlertDialogContent className="p-4 w-[90vw] max-w-2xl h-[80vh] flex flex-col gap-4">
        <AlertDialogHeader>
          <AlertDialogTitle>Crop Image</AlertDialogTitle>
        </AlertDialogHeader>

        {image && (
          <>
            <div className="relative flex-1 bg-gray-200">
              <Cropper
                image={image}
                crop={crop}
                zoom={zoom}
                aspect={1}
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, croppedPixels) =>
                  setCroppedAreaPixels(croppedPixels)
                }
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
