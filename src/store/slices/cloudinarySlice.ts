// src/store/slices/cloudinarySlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  CloudinaryImage,
  UploadContext,
  UploadProgress,
} from "@/types/cloudinary";

interface CloudinaryState {
  uploads: {
    [context in UploadContext]?: {
      [resourceId: string]: UploadProgress[];
    };
  };
  selectedImages: string[];
  errors: Array<{
    id: string;
    message: string;
    timestamp: number;
    context: UploadContext;
  }>;
  uploadProgress: {
    [uploadId: string]: number;
  };
}

const initialState: CloudinaryState = {
  uploads: {},
  selectedImages: [],
  errors: [],
  uploadProgress: {},
};

const cloudinarySlice = createSlice({
  name: "cloudinary",
  initialState,
  reducers: {
    // Add upload to queue
    addUpload: (
      state,
      action: PayloadAction<{
        context: UploadContext;
        resourceId?: string;
        uploads: UploadProgress[];
      }>
    ) => {
      const { context, resourceId = "global", uploads } = action.payload;

      if (!state.uploads[context]) {
        state.uploads[context] = {};
      }

      if (!state.uploads[context]![resourceId]) {
        state.uploads[context]![resourceId] = [];
      }

      state.uploads[context]![resourceId].push(...uploads);
    },

    // Update upload progress
    updateUploadProgress: (
      state,
      action: PayloadAction<{
        uploadId: string;
        progress: number;
      }>
    ) => {
      const { uploadId, progress } = action.payload;
      state.uploadProgress[uploadId] = progress;

      // Update progress in the uploads tree
      for (const context in state.uploads) {
        for (const resourceId in state.uploads[context as UploadContext]) {
          const upload = state.uploads[context as UploadContext]![
            resourceId
          ].find((u) => u.id === uploadId);
          if (upload) {
            upload.progress = progress;
            upload.status = progress === 100 ? "completed" : "uploading";
          }
        }
      }
    },

    // Complete upload
    completeUpload: (
      state,
      action: PayloadAction<{
        uploadId: string;
        image: CloudinaryImage;
      }>
    ) => {
      const { uploadId, image } = action.payload;
      delete state.uploadProgress[uploadId];

      for (const context in state.uploads) {
        for (const resourceId in state.uploads[context as UploadContext]) {
          const upload = state.uploads[context as UploadContext]![
            resourceId
          ].find((u) => u.id === uploadId);
          if (upload) {
            upload.status = "completed";
            upload.image = image;
          }
        }
      }
    },

    // Mark upload as failed
    uploadFailed: (
      state,
      action: PayloadAction<{
        uploadId: string;
        error: string;
        context: UploadContext;
      }>
    ) => {
      const { uploadId, error, context } = action.payload;
      delete state.uploadProgress[uploadId];

      // Add to errors
      state.errors.push({
        id: uploadId,
        message: error,
        timestamp: Date.now(),
        context,
      });

      // Update upload status
      for (const resourceId in state.uploads[context]) {
        const upload = state.uploads[context]![resourceId].find(
          (u) => u.id === uploadId
        );
        if (upload) {
          upload.status = "error";
          upload.error = error;
        }
      }
    },

    // Remove completed uploads
    clearCompletedUploads: (
      state,
      action: PayloadAction<{
        context: UploadContext;
        resourceId?: string;
      }>
    ) => {
      const { context, resourceId } = action.payload;

      if (resourceId && state.uploads[context]?.[resourceId]) {
        state.uploads[context]![resourceId] = state.uploads[context]![
          resourceId
        ].filter((upload) => upload.status !== "completed");
      } else if (state.uploads[context]) {
        for (const rid in state.uploads[context]) {
          state.uploads[context]![rid] = state.uploads[context]![rid].filter(
            (upload) => upload.status !== "completed"
          );
        }
      }
    },

    // Clear all uploads for context
    clearAllUploads: (
      state,
      action: PayloadAction<{
        context: UploadContext;
        resourceId?: string;
      }>
    ) => {
      const { context, resourceId } = action.payload;

      if (resourceId && state.uploads[context]?.[resourceId]) {
        delete state.uploads[context]![resourceId];
      } else {
        state.uploads[context] = {};
      }
    },

    // Select/deselect images
    toggleImageSelection: (state, action: PayloadAction<string>) => {
      const publicId = action.payload;
      const index = state.selectedImages.indexOf(publicId);

      if (index >= 0) {
        state.selectedImages.splice(index, 1);
      } else {
        state.selectedImages.push(publicId);
      }
    },

    // Select multiple images
    selectImages: (state, action: PayloadAction<string[]>) => {
      state.selectedImages = [
        ...new Set([...state.selectedImages, ...action.payload]),
      ];
    },

    // Deselect multiple images
    deselectImages: (state, action: PayloadAction<string[]>) => {
      state.selectedImages = state.selectedImages.filter(
        (id) => !action.payload.includes(id)
      );
    },

    // Select all images in context
    selectAllInContext: (
      state,
      action: PayloadAction<{
        context: UploadContext;
        resourceId?: string;
        imageIds: string[];
      }>
    ) => {
      state.selectedImages = [
        ...new Set([...state.selectedImages, ...action.payload.imageIds]),
      ];
    },

    // Clear all selections
    clearSelection: (state) => {
      state.selectedImages = [];
    },

    // Clear error
    clearError: (state, action: PayloadAction<string>) => {
      state.errors = state.errors.filter(
        (error) => error.id !== action.payload
      );
    },

    // Clear all errors
    clearAllErrors: (state) => {
      state.errors = [];
    },

    // Clear errors by context
    clearErrorsByContext: (state, action: PayloadAction<UploadContext>) => {
      state.errors = state.errors.filter(
        (error) => error.context !== action.payload
      );
    },

    // Reset state
    resetCloudinaryState: (state) => {
      return initialState;
    },
  },
});

export const {
  addUpload,
  updateUploadProgress,
  completeUpload,
  uploadFailed,
  clearCompletedUploads,
  clearAllUploads,
  toggleImageSelection,
  selectImages,
  deselectImages,
  selectAllInContext,
  clearSelection,
  clearError,
  clearAllErrors,
  clearErrorsByContext,
  resetCloudinaryState,
} = cloudinarySlice.actions;

export default cloudinarySlice.reducer;
