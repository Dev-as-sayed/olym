"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Trash2,
  Upload,
  Save,
  ArrowLeft,
  Package,
  DollarSign,
  Tag,
  LayoutGrid,
  FileText,
  Percent,
  AlertCircle,
  Info,
  Loader2,
  Hash,
  Link as LinkIcon,
} from "lucide-react";
import { useCreateProductMutation } from "@/store/api/productApi";
import { useGetCategoriesQuery } from "@/store/api/categoryApi";
import { useUploadProductsImageMutation } from "@/store/api/uploadApi";

interface Category {
  id: string;
  name: string;
  slug?: string;
}

interface ProductFormProps {
  initialData?: any; // replace with your Product type
  isEditing?: boolean;
}

const CreateProduct = ({
  initialData,
  isEditing = false,
}: ProductFormProps) => {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { data: categories, isLoading: isLoadingCategories } =
    useGetCategoriesQuery();

  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [uploadImages, { isLoading: isUploading }] =
    useUploadProductsImageMutation();

  const [uploading, setUploading] = useState(false);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    discount: "0",
    stock: "",
    categoryId: "",
  });

  // -------------------------
  // INPUT CHANGE
  // -------------------------
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));

    // Auto-generate slug from name
    if (name === "name") {
      const slug = value
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim();
      setFormData((p) => ({ ...p, slug }));
    }

    if (errors[name]) {
      setErrors((p) => ({ ...p, [name]: "" }));
    }
  };

  // -------------------------
  // IMAGE UPLOAD
  // -------------------------
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    if (files.length + imageUrls.length > 5) {
      setErrors((prev) => ({ ...prev, images: "Maximum 5 images allowed" }));
      return;
    }

    const fd = new FormData();
    files.forEach((file) => {
      if (!file.type.startsWith("image/")) {
        setErrors((prev) => ({
          ...prev,
          images: "Please upload only image files",
        }));
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          images: "File size must be less than 5MB",
        }));
        return;
      }
      fd.append("image", file);
    });

    try {
      setUploading(true);
      const res = await uploadImages(fd).unwrap();
      setImageUrls((prev) => [...prev, ...(res as any).urls]);

      if (errors.images) setErrors((prev) => ({ ...prev, images: "" }));
    } catch {
      setErrors((prev) => ({
        ...prev,
        images: "Image upload failed. Please try again.",
      }));
    } finally {
      setUploading(false);
    }
  };

  // -------------------------
  // REMOVE IMAGE
  // -------------------------
  const removeImage = (index: number) => {
    setImageUrls((p) => p.filter((_, i) => i !== index));
    if (errors.images && imageUrls.length - 1 > 0) {
      setErrors((prev) => ({ ...prev, images: "" }));
    }
  };

  // -------------------------
  // VALIDATION
  // -------------------------
  const validate = () => {
    const e: Record<string, string> = {};

    if (!formData.name.trim()) e.name = "Product name is required";
    if (!formData.slug.trim()) e.slug = "Slug is required";
    if (!formData.categoryId) e.categoryId = "Please select a category";
    if (!formData.description.trim()) e.description = "Description is required";
    if (!formData.price || Number(formData.price) <= 0)
      e.price = "Price must be greater than 0";
    if (!formData.stock || Number(formData.stock) < 0)
      e.stock = "Stock quantity is required and cannot be negative";
    if (formData.discount && Number(formData.discount) < 0)
      e.discount = "Discount cannot be negative";
    if (formData.discount && Number(formData.discount) > 100)
      e.discount = "Discount cannot exceed 100%";
    if (imageUrls.length === 0)
      e.images = "At least one product image is required";

    // Validate slug format
    if (formData.slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(formData.slug)) {
      e.slug = "Slug must contain only lowercase letters, numbers, and hyphens";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Calculate final price after discount
  const calculateFinalPrice = () => {
    const price = Number(formData.price) || 0;
    const discount = Number(formData.discount) || 0;
    if (price === 0) return 0;
    return price - (price * discount) / 100;
  };

  const finalPrice = calculateFinalPrice();

  // -------------------------
  // SUBMIT PRODUCT
  // -------------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      // Scroll to first error
      const firstError = Object.keys(errors)[0];
      if (firstError) {
        const element = document.querySelector(`[name="${firstError}"]`);
        element?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
      return;
    }

    try {
      // Create product with proper data types
      const productData = {
        name: formData.name.trim(),
        slug: formData.slug.trim(),
        description: formData.description.trim(),
        price: Number(formData.price),
        discount: Number(formData.discount),
        stock: Number(formData.stock),
        categoryId: formData.categoryId,
        images: imageUrls,
      };

      const result = await createProduct(productData as any).unwrap();
      console.log("Product created successfully:", result);

      router.push("/admin/products");
      router.refresh();
    } catch (err: any) {
      console.error("Product creation error:", err);
      setErrors({
        submit:
          err?.data?.message ||
          "Failed to create product. Please check all required fields and try again.",
      });

      // Scroll to error
      setTimeout(() => {
        const errorElement = document.querySelector('[data-error="submit"]');
        if (errorElement) {
          errorElement.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                type="button"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 bg-white px-4 py-2 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Create New Product
                </h1>
                <p className="text-gray-600 mt-1">
                  Add a new product to your inventory
                </p>
              </div>
            </div>
          </div>

          {errors.submit && (
            <div
              data-error="submit"
              className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r mb-6"
            >
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
                <div>
                  <p className="text-red-800 font-medium">
                    Error Creating Product
                  </p>
                  <p className="text-red-700 text-sm mt-1">{errors.submit}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Product Information Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Tag className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Product Information
                </h2>
                <p className="text-gray-500 text-sm">
                  Basic details about your product
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Name *
                </label>
                <div className="relative">
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter product name"
                    className={`w-full px-4 py-3 pl-11 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors ${
                      errors.name
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300"
                    }`}
                  />
                  <Tag className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                </div>
                {errors.name && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" /> {errors.name}
                  </p>
                )}
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL Slug *
                </label>
                <div className="relative">
                  <input
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    placeholder="product-url-slug"
                    className={`w-full px-4 py-3 pl-11 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors ${
                      errors.slug
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300"
                    }`}
                  />
                  <LinkIcon className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                </div>
                {errors.slug && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" /> {errors.slug}
                  </p>
                )}
                <p className="mt-2 text-sm text-gray-500">
                  Auto-generated from product name. Must be unique.
                </p>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <div className="relative">
                  <select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleChange}
                    disabled={isLoadingCategories}
                    className={`w-full px-4 py-3 pl-11 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors appearance-none ${
                      errors.categoryId
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300"
                    } ${isLoadingCategories ? "bg-gray-50" : ""}`}
                  >
                    <option value="">Select a category</option>
                    {categories?.map((category: Category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  <LayoutGrid className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                  {isLoadingCategories && (
                    <div className="absolute right-3 top-3.5">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-blue-600"></div>
                    </div>
                  )}
                </div>
                {errors.categoryId && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" /> {errors.categoryId}
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <div className="relative">
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe your product features, specifications, and benefits..."
                    rows={4}
                    className={`w-full px-4 py-3 pl-11 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none ${
                      errors.description
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300"
                    }`}
                  />
                  <FileText className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                </div>
                {errors.description && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" /> {errors.description}
                  </p>
                )}
                <p className="mt-2 text-sm text-gray-500">
                  Provide detailed information to help customers make informed
                  decisions
                </p>
              </div>
            </div>
          </div>

          {/* Pricing & Inventory Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-green-50 rounded-lg">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Pricing & Inventory
                </h2>
                <p className="text-gray-500 text-sm">
                  Set prices and manage stock levels
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Regular Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Regular Price *
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-3.5 text-gray-500">$</div>
                  <input
                    type="number"
                    name="price"
                    placeholder="0.00"
                    value={formData.price}
                    onChange={handleChange}
                    step="0.01"
                    min="0.01"
                    className={`w-full px-4 py-3 pl-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors ${
                      errors.price
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300"
                    }`}
                  />
                </div>
                {errors.price && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" /> {errors.price}
                  </p>
                )}
              </div>

              {/* Discount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Discount %
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="discount"
                    placeholder="0"
                    value={formData.discount}
                    onChange={handleChange}
                    step="1"
                    min="0"
                    max="100"
                    className={`w-full px-4 py-3 pl-11 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors ${
                      errors.discount
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300"
                    }`}
                  />
                  <Percent className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                </div>
                {errors.discount && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" /> {errors.discount}
                  </p>
                )}
              </div>

              {/* Final Price (Calculated) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Final Price
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-3.5 text-gray-500">$</div>
                  <input
                    type="text"
                    value={finalPrice.toFixed(2)}
                    readOnly
                    className="w-full px-4 py-3 pl-10 border border-gray-300 bg-gray-50 rounded-lg outline-none cursor-not-allowed"
                  />
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Price after discount
                </p>
              </div>

              {/* Stock Quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stock Quantity *
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="stock"
                    placeholder="0"
                    value={formData.stock}
                    onChange={handleChange}
                    min="0"
                    step="1"
                    className={`w-full px-4 py-3 pl-11 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors ${
                      errors.stock
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300"
                    }`}
                  />
                  <Package className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                </div>
                {errors.stock && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" /> {errors.stock}
                  </p>
                )}
              </div>
            </div>

            {/* Price Summary */}
            {Number(formData.discount) > 0 && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-900">
                      {formData.discount}% Discount Applied
                    </p>
                    <p className="text-sm text-blue-700">
                      You're saving $
                      {(
                        (Number(formData.price) * Number(formData.discount)) /
                        100
                      ).toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 line-through">
                      ${Number(formData.price).toFixed(2)}
                    </p>
                    <p className="text-lg font-bold text-green-600">
                      ${finalPrice.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Product Images Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-orange-50 rounded-lg">
                <Upload className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Product Images *
                </h2>
                <p className="text-gray-500 text-sm">
                  Upload high-quality images of your product (Max 5MB per image,
                  up to 5 images)
                </p>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            {/* Upload Button */}
            <div className="mb-6">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading || isUploading}
                className="w-full border-2 border-dashed border-gray-300 rounded-xl p-8 hover:border-blue-500 hover:bg-blue-50 transition-colors group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex flex-col items-center justify-center gap-3">
                  <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                    {uploading || isUploading ? (
                      <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                    ) : (
                      <Upload className="w-6 h-6 text-blue-600" />
                    )}
                  </div>
                  <div className="text-center">
                    <p className="font-medium text-gray-900">
                      {uploading || isUploading
                        ? "Uploading Images..."
                        : "Click to upload images"}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      PNG, JPG, GIF up to 5MB. First image will be used as
                      thumbnail.
                    </p>
                  </div>
                </div>
              </button>

              {errors.images && (
                <p className="mt-4 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" /> {errors.images}
                </p>
              )}
            </div>

            {/* Image Previews */}
            {imageUrls.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-medium text-gray-700">
                    Uploaded Images ({imageUrls.length}/5)
                  </p>
                  {isUploading && (
                    <div className="flex items-center gap-2 text-sm text-blue-600">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {imageUrls.map((url, i) => (
                    <div
                      key={i}
                      className="relative group aspect-square rounded-lg overflow-hidden border border-gray-200 bg-gray-100"
                    >
                      <Image
                        src={url}
                        alt={`Preview ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        disabled={uploading}
                        className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      {i === 0 && (
                        <div className="absolute bottom-2 left-2">
                          <span className="px-2 py-1 text-xs font-medium bg-blue-500 text-white rounded">
                            Main Image
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Form Footer */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-500 order-2 md:order-1">
              <Info className="w-4 h-4 flex-shrink-0" />
              <span>Fields marked with * are required</span>
            </div>
            <div className="flex gap-4 w-full md:w-auto order-1 md:order-2">
              <button
                type="button"
                onClick={() => router.back()}
                disabled={isCreating || uploading}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors w-1/2 md:w-auto disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isCreating || uploading || isUploading}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg w-1/2 md:w-auto"
              >
                {isCreating || uploading || isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {isCreating ? "Creating..." : "Uploading..."}
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Create Product
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;
