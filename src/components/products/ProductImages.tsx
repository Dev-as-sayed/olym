"use client";

import { useCallback, useMemo, useState } from "react";
import { Upload, X, ImageIcon, Star } from "lucide-react";
import { CldImage } from "next-cloudinary";

/* ================= TYPES ================= */

export interface ProductImage {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  isPrimary: boolean;
  order: number;
  altText?: string;
}

interface UploadItem {
  id: string;
  file: File;
  progress: number;
}

interface ProductImageUploaderProps {
  productId: string;
  initialImages?: ProductImage[];
  onImagesChange?: (images: ProductImage[]) => void;
  maxImages?: number;
  disabled?: boolean;
}

/* ================= CLOUDINARY UPLOAD ================= */

const uploadToCloudinary = (
  file: File,
  onProgress?: (progress: number) => void
): Promise<any> => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const formData = new FormData();

    formData.append("file", file);
    formData.append(
      "upload_preset",
      process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!
    );
    formData.append("folder", "products");

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status === 200) {
        resolve(JSON.parse(xhr.responseText));
      } else {
        reject(xhr.responseText);
      }
    };

    xhr.onerror = () => reject("Upload failed");

    xhr.open(
      "POST",
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`
    );

    xhr.send(formData);
  });
};

/* ================= COMPONENT ================= */

export default function ProductImageUploader({
  productId,
  initialImages = [],
  onImagesChange,
  maxImages = 10,
  disabled = false,
}: ProductImageUploaderProps) {
  const [images, setImages] = useState<ProductImage[]>(initialImages);
  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const [dragOver, setDragOver] = useState(false);

  /* ============== UPLOAD HANDLER ============== */

  const handleFileUpload = useCallback(
    async (files: File[]) => {
      if (disabled) return;

      const availableSlots = maxImages - images.length;
      if (availableSlots <= 0) return;

      const filesToUpload = files.slice(0, availableSlots);
      const uploadedImages: ProductImage[] = [];

      for (const file of filesToUpload) {
        const uploadId = crypto.randomUUID();

        setUploads((prev) => [...prev, { id: uploadId, file, progress: 0 }]);

        const result = await uploadToCloudinary(file, (progress) => {
          setUploads((prev) =>
            prev.map((u) => (u.id === uploadId ? { ...u, progress } : u))
          );
        });

        uploadedImages.push({
          public_id: result.public_id,
          secure_url: result.secure_url,
          width: result.width,
          height: result.height,
          format: result.format,
          isPrimary: images.length === 0 && uploadedImages.length === 0,
          order: images.length + uploadedImages.length,
          altText: file.name,
        });

        setUploads((prev) => prev.filter((u) => u.id !== uploadId));
      }

      const updated = [...images, ...uploadedImages];
      setImages(updated);
      onImagesChange?.(updated);
    },
    [disabled, images, maxImages, onImagesChange]
  );

  /* ============== DELETE ============== */

  const handleDeleteImage = useCallback(
    (publicId: string) => {
      if (disabled) return;

      const filtered = images.filter((i) => i.public_id !== publicId);

      if (!filtered.some((i) => i.isPrimary) && filtered.length > 0) {
        filtered[0].isPrimary = true;
      }

      const reordered = filtered.map((img, index) => ({
        ...img,
        order: index,
      }));

      setImages(reordered);
      onImagesChange?.(reordered);
    },
    [disabled, images, onImagesChange]
  );

  /* ============== PRIMARY ============== */

  const handleSetPrimary = useCallback(
    (publicId: string) => {
      if (disabled) return;

      const updated = images.map((img) => ({
        ...img,
        isPrimary: img.public_id === publicId,
      }));

      setImages(updated);
      onImagesChange?.(updated);
    },
    [disabled, images, onImagesChange]
  );

  /* ============== REORDER ============== */

  const handleReorder = (from: number, to: number) => {
    const updated = [...images];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);

    const reordered = updated.map((img, index) => ({
      ...img,
      order: index,
    }));

    setImages(reordered);
    onImagesChange?.(reordered);
  };

  /* ============== MEMOS ============== */

  const sortedImages = useMemo(
    () => [...images].sort((a, b) => a.order - b.order),
    [images]
  );

  const remainingSlots = maxImages - images.length;
  const canUpload = remainingSlots > 0 && !disabled;

  /* ============== UI ============== */

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-2xl p-8 text-center transition ${
          dragOver
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 hover:border-blue-500"
        } ${!canUpload && "opacity-50"}`}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFileUpload(Array.from(e.dataTransfer.files));
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
      >
        <input
          type="file"
          id="upload"
          multiple
          accept="image/*"
          disabled={!canUpload}
          className="hidden"
          onChange={(e) => handleFileUpload(Array.from(e.target.files || []))}
        />
        <label htmlFor="upload" className="cursor-pointer">
          <Upload className="mx-auto w-10 h-10 text-blue-600" />
          <p className="mt-2 font-semibold">
            {canUpload ? "Upload Images" : "Limit Reached"}
          </p>
          <p className="text-sm text-gray-500">
            {images.length}/{maxImages} images
          </p>
        </label>
      </div>

      {/* Active Uploads */}
      {uploads.length > 0 && (
        <div className="space-y-2">
          {uploads.map((u) => (
            <div
              key={u.id}
              className="flex items-center justify-between bg-gray-100 rounded p-3"
            >
              <div className="flex items-center gap-3">
                <ImageIcon className="w-5 h-5" />
                <span className="text-sm truncate max-w-[200px]">
                  {u.file.name}
                </span>
              </div>
              <span className="text-sm">{u.progress}%</span>
            </div>
          ))}
        </div>
      )}

      {/* Gallery */}
      {sortedImages.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {sortedImages.map((img, index) => (
            <div
              key={img.public_id}
              draggable
              onDragStart={(e) =>
                e.dataTransfer.setData("index", index.toString())
              }
              onDrop={(e) => {
                const from = Number(e.dataTransfer.getData("index"));
                handleReorder(from, index);
              }}
              onDragOver={(e) => e.preventDefault()}
              className="relative aspect-square rounded overflow-hidden group"
            >
              <CldImage
                src={img.public_id}
                alt={img.altText || "Product image"}
                fill
                className="object-cover"
              />

              {img.isPrimary && (
                <span className="absolute top-2 left-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  Primary
                </span>
              )}

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition">
                <button
                  onClick={() => handleSetPrimary(img.public_id)}
                  className="bg-white p-2 rounded-full"
                >
                  <Star className="w-4 h-4 text-yellow-500" />
                </button>
                <button
                  onClick={() => handleDeleteImage(img.public_id)}
                  className="bg-white p-2 rounded-full"
                >
                  <X className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
