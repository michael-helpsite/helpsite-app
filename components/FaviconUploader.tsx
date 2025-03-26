"use client";

import { useState, DragEvent, useRef } from "react";
import Image from "next/image";
import { Label } from "@/components/ui/label";
import { ImageIcon, X } from "lucide-react";

export default function FaviconUploader() {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleFile(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      handleFile(file);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // reset file input
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <Label className="text-[#18181B] text-sm font-medium leading-none">
        Favicon
      </Label>

      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={handleClick}
        className="mt-2 border border-[#E5E5E5] bg-[#FBFCFE] rounded-md w-full h-40 flex items-center justify-center text-sm text-[#71717A] cursor-pointer relative overflow-hidden"
      >
        {preview ? (
          <>
            <Image
              src={preview}
              alt="Favicon Preview"
              fill
              className="object-contain p-1"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleRemove();
              }}
              className="absolute top-2 right-2 bg-white rounded-full p-1 border border-gray-300 hover:bg-gray-100 z-10"
              aria-label="Remove favicon"
            >
              <X className="w-4 h-4 text-gray-600" />
            </button>
          </>
        ) : (
          <span>Drag and drop a .ico or .png file here or click to upload</span>
        )}
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".ico,image/png,image/jpeg"
        className="hidden"
        onChange={handleChange}
      />

      <p className="text-[#71717A] text-sm mt-1">
        A 32x32px <code>.ico</code> or <code>.png</code> is recommended
      </p>
    </div>
  );
}
