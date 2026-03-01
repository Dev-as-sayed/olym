// src/types/cloudinary.ts
export enum UploadContext {
  PRODUCT = "product",
  REVIEW = "review",
  USER_AVATAR = "user_avatar",
  CATEGORY = "category",
}

export interface CloudinaryImage {
  url: string;
  public_id: string;
  secure_url: string;
  signature?: string;
  timestamp?: number;
  width?: number;
  height?: number;
  bytes?: number;
  format?: string;
  created_at?: string;
  context?: UploadContext;
  resource_type?: "image" | "video";
  tags?: string[];
  metadata?: Record<string, any>;
}

export interface UploadProgress {
  id: string;
  file: File;
  progress: number;
  status: "queued" | "uploading" | "completed" | "error";
  error?: string;
  image?: CloudinaryImage;
}

export interface CloudinaryState {
  uploads: {
    [context in UploadContext]?: {
      [resourceId: string]: UploadProgress[];
    };
  };
  selectedImages: string[]; // public_ids
  errors: Array<{
    id: string;
    message: string;
    timestamp: number;
    context: UploadContext;
  }>;
}

// Product-specific types
export interface ProductImage extends CloudinaryImage {
  isPrimary: boolean;
  order: number;
  altText?: string;
  variantId?: string; // For product variants
}

// Review-specific types
export interface ReviewImage extends CloudinaryImage {
  reviewId: string;
  userId: string;
  isVerified: boolean;
}

// User avatar type
export interface UserAvatar extends CloudinaryImage {
  userId: string;
  isCurrent: boolean;
}
