"use client";

import { useState, useCallback } from "react";
import { UploadContext, ReviewImage } from "@/types/cloudinary";
import { Upload, X, Check } from "lucide-react";
import { CldImage } from "next-cloudinary";
import { useCloudinary } from "@/store/hooks/useCloudinary";

interface ReviewImageUploaderProps {
  reviewId: string;
  userId: string;
  initialImages?: ReviewImage[];
  onImagesChange?: (images: ReviewImage[]) => void;
  maxImages?: number;
  disabled?: boolean;
}

const ReviewImageUploader = ({
  reviewId,
  userId,
  initialImages = [],
  onImagesChange,
  maxImages = 5, // Reviews typically have fewer images
  disabled = false,
}: ReviewImageUploaderProps) => {
  const [images, setImages] = useState<ReviewImage[]>(initialImages);
  const [dragOver, setDragOver] = useState(false);

  const { uploadImages, deleteImage, uploads, uploadStatus, clearUploads } =
    useCloudinary(UploadContext.REVIEW, reviewId);

  const handleFileUpload = useCallback(
    async (files: File[]) => {
      if (disabled) return;

      const availableSlots = maxImages - images.length;
      if (availableSlots <= 0) {
        alert(`Maximum ${maxImages} images allowed for reviews`);
        return;
      }

      const filesToUpload = files.slice(0, availableSlots);

      try {
        const results = await uploadImages(filesToUpload, {
          reviewId,
          userId,
          uploadedAt: new Date().toISOString(),
          isVerified: false,
        });

        const newReviewImages: ReviewImage[] = results.map((image) => ({
          ...image,
          reviewId,
          userId,
          isVerified: false,
        }));

        const updatedImages = [...images, ...newReviewImages];

        setImages(updatedImages);
        onImagesChange?.(updatedImages);

        setTimeout(() => clearUploads(), 3000);
      } catch (error) {
        console.error("Review upload failed:", error);
      }
    },
    [
      disabled,
      maxImages,
      images,
      reviewId,
      userId,
      uploadImages,
      clearUploads,
      onImagesChange,
    ],
  );

  const handleDeleteImage = async (publicId: string) => {
    if (disabled) return;

    try {
      await deleteImage(publicId);
      const updatedImages = images.filter((img) => img.public_id !== publicId);
      setImages(updatedImages);
      onImagesChange?.(updatedImages);
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  const handleToggleVerification = (publicId: string) => {
    const updatedImages = images.map((img) =>
      img.public_id === publicId
        ? { ...img, isVerified: !img.isVerified }
        : img,
    );
    setImages(updatedImages);
    onImagesChange?.(updatedImages);
  };

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragOver(false);
      if (disabled) return;
      const files = Array.from(e.dataTransfer.files);
      handleFileUpload(files);
    },
    [disabled, handleFileUpload],
  );

  const remainingSlots = maxImages - images.length;
  const canUpload = remainingSlots > 0 && !disabled;

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors ${
          dragOver
            ? "border-green-500 bg-green-50 dark:bg-green-900/20"
            : "border-gray-300 dark:border-gray-700 hover:border-green-500"
        } ${!canUpload && "opacity-50"}`}
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
      >
        <input
          type="file"
          id="review-image-upload"
          accept="image/*"
          multiple
          onChange={(e) => handleFileUpload(Array.from(e.target.files || []))}
          className="hidden"
          disabled={!canUpload}
        />
        <label
          htmlFor="review-image-upload"
          className={`cursor-pointer flex flex-col items-center gap-3 ${
            !canUpload && "cursor-not-allowed"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
            <Upload className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">
              {canUpload ? "Add Review Images" : "Maximum Images Reached"}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Upload photos of your experience
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              {images.length} of {maxImages} images
            </p>
          </div>
        </label>
      </div>

      {/* Image Gallery */}
      {images.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-700">Review Images</h4>
            <span className="text-xs text-gray-500">
              {images.filter((img) => img.isVerified).length} verified
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {images.map((image) => (
              <div
                key={image.public_id}
                className="group relative aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800"
              >
                {/* Image */}
                <CldImage
                  src={image.public_id}
                  alt="Review image"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  crop="fill"
                  gravity="auto"
                  quality="auto"
                />

                {/* Verified Badge */}
                {image.isVerified && (
                  <div className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    Verified
                  </div>
                )}

                {/* Actions */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleVerification(image.public_id)}
                      disabled={disabled}
                      className="p-2 bg-white rounded-full hover:bg-green-50"
                      title={
                        image.isVerified
                          ? "Mark as unverified"
                          : "Mark as verified"
                      }
                    >
                      <Check
                        className={`w-4 h-4 ${
                          image.isVerified ? "text-green-500" : "text-gray-400"
                        }`}
                      />
                    </button>
                    <button
                      onClick={() => handleDeleteImage(image.public_id)}
                      disabled={disabled}
                      className="p-2 bg-white rounded-full hover:bg-red-50"
                      title="Delete image"
                    >
                      <X className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Status */}
      {uploadStatus.total > 0 && (
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-blue-700 dark:text-blue-300">
              Uploading {uploadStatus.uploading} image(s)
            </span>
            <span>{uploadStatus.progress.toFixed(0)}%</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewImageUploader;
