// src/hooks/useCloudinary.ts (Fixed version)
"use client";

import { useCallback, useRef, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  useUploadImageMutation,
  useDeleteImageMutation,
  useGetUploadSignatureQuery,
} from "@/store/api/uploadApi";
import {
  addUpload,
  updateUploadProgress,
  completeUpload,
  uploadFailed,
  clearCompletedUploads,
} from "@/store/slices/cloudinarySlice";
import { CloudinaryImage, UploadContext } from "@/types/cloudinary";

interface UploadMetadata {
  [key: string]: any;
}

const generateUploadId = () => {
  return `upload_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const useCloudinary = (context: UploadContext, resourceId?: string) => {
  const dispatch = useAppDispatch();

  // RTK Query mutations
  const [uploadImageMutation] = useUploadImageMutation();
  const [deleteImageMutation] = useDeleteImageMutation();

  // Get signature
  const { data: signatureData, refetch: refetchSignature } =
    useGetUploadSignatureQuery({
      context,
      resourceId,
    });

  // Get state
  const uploadState = useAppSelector((state) => state.cloudinary);
  const selectedImages = useAppSelector(
    (state) => state.cloudinary.selectedImages,
  );

  // Refs for abort controllers
  const abortControllers = useRef<Map<string, AbortController>>(new Map());

  /**
   * Upload single image with progress tracking
   */
  const uploadImage = useCallback(
    async (
      file: File,
      metadata?: UploadMetadata,
      tags?: string[],
    ): Promise<CloudinaryImage> => {
      const uploadId = generateUploadId();
      const abortController = new AbortController();
      abortControllers.current.set(uploadId, abortController);

      // Create upload progress entry
      const uploadProgress = {
        id: uploadId,
        file,
        progress: 0,
        status: "queued" as const,
      };

      dispatch(
        addUpload({
          context,
          resourceId,
          uploads: [uploadProgress],
        }),
      );

      try {
        // Get fresh signature
        const signature = await refetchSignature().unwrap();
        if (!signature) throw new Error("Failed to get upload signature");

        // Create FormData
        const formData = new FormData();
        formData.append("file", file);
        formData.append("context", context);
        if (resourceId) formData.append("resourceId", resourceId);
        if (metadata) formData.append("metadata", JSON.stringify(metadata));
        if (tags) formData.append("tags", JSON.stringify(tags));

        // Use fetch with AbortController for progress tracking
        const response = await fetch("/api/cloudinary/upload", {
          method: "POST",
          body: formData,
          signal: abortController.signal,
        });

        if (!response.ok) {
          throw new Error(`Upload failed: ${response.statusText}`);
        }

        const result = await response.json();
        const image: CloudinaryImage = {
          ...result,
          context,
        };

        dispatch(completeUpload({ uploadId, image }));
        abortControllers.current.delete(uploadId);
        return image;
      } catch (error: any) {
        if (error.name === "AbortError") {
          dispatch(
            uploadFailed({ uploadId, error: "Upload cancelled", context }),
          );
        } else {
          dispatch(
            uploadFailed({
              uploadId,
              error: error.message || "Upload failed",
              context,
            }),
          );
        }
        abortControllers.current.delete(uploadId);
        throw error;
      }
    },
    [context, resourceId, dispatch, refetchSignature],
  );

  /**
   * Upload multiple images
   */
  const uploadImages = useCallback(
    async (
      files: File[],
      metadata?: UploadMetadata,
      tags?: string[],
    ): Promise<CloudinaryImage[]> => {
      const uploadIds = files.map(() => generateUploadId());

      // Create upload progress entries
      const uploads = files.map((file, index) => ({
        id: uploadIds[index],
        file,
        progress: 0,
        status: "queued" as const,
      }));

      dispatch(
        addUpload({
          context,
          resourceId,
          uploads,
        }),
      );

      try {
        const results = await Promise.allSettled(
          files.map((file, index) =>
            uploadImage(file, metadata, tags).catch((error) => {
              // Update the specific upload with error
              dispatch(
                uploadFailed({
                  uploadId: uploadIds[index],
                  error: error.message,
                  context,
                }),
              );
              throw error;
            }),
          ),
        );

        const successfulUploads = results
          .filter(
            (result): result is PromiseFulfilledResult<CloudinaryImage> =>
              result.status === "fulfilled",
          )
          .map((result) => result.value);

        return successfulUploads;
      } catch (error) {
        console.error("Batch upload failed:", error);
        throw error;
      }
    },
    [context, resourceId, dispatch, uploadImage],
  );

  /**
   * Delete image
   */
  const deleteImage = useCallback(
    async (publicId: string): Promise<void> => {
      try {
        await deleteImageMutation({ publicId, context }).unwrap();
      } catch (error) {
        console.error("Delete failed:", error);
        throw error;
      }
    },
    [context, deleteImageMutation],
  );

  /**
   * Cancel upload
   */
  const cancelUpload = useCallback((uploadId: string) => {
    const controller = abortControllers.current.get(uploadId);
    if (controller) {
      controller.abort();
      abortControllers.current.delete(uploadId);
    }
  }, []);

  /**
   * Cancel all uploads
   */
  const cancelAllUploads = useCallback(() => {
    abortControllers.current.forEach((controller) => {
      controller.abort();
    });
    abortControllers.current.clear();
  }, []);

  /**
   * Clear completed uploads
   */
  const clearUploads = useCallback(() => {
    dispatch(
      clearCompletedUploads({
        context,
        resourceId,
      }),
    );
  }, [context, resourceId, dispatch]);

  /**
   * Get uploads for current context
   */
  const getCurrentUploads = useCallback((): any[] => {
    const contextUploads = uploadState.uploads[context];
    if (!contextUploads) return [];

    if (resourceId && contextUploads[resourceId]) {
      return contextUploads[resourceId];
    }

    // If no resourceId, return all uploads for this context
    return Object.values(contextUploads).flat();
  }, [context, resourceId, uploadState.uploads]);

  /**
   * Get upload status
   */
  const getUploadStatus = useCallback(() => {
    const uploads = getCurrentUploads();
    const total = uploads.length;
    const completed = uploads.filter((u) => u.status === "completed").length;
    const uploading = uploads.filter((u) => u.status === "uploading").length;
    const queued = uploads.filter((u) => u.status === "queued").length;
    const errors = uploads.filter((u) => u.status === "error").length;

    return {
      total,
      completed,
      uploading,
      queued,
      errors,
      progress: total > 0 ? (completed / total) * 100 : 0,
    };
  }, [getCurrentUploads]);

  // Memoized values
  const uploads = useMemo(() => getCurrentUploads(), [getCurrentUploads]);
  const uploadStatus = useMemo(() => getUploadStatus(), [getUploadStatus]);

  return {
    // State
    uploadState,
    selectedImages,
    uploads,
    uploadStatus,

    // Actions
    uploadImage,
    uploadImages,
    deleteImage,
    cancelUpload,
    cancelAllUploads,
    clearUploads,
    refetchSignature,
  };
};
