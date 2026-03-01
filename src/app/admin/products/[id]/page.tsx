"use client";

import { useParams, useRouter } from "next/navigation";
import { useGetProductBySlugQuery } from "@/store/api/productApi";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import ProductForm from "@/components/products/ProductForm";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();

  const {
    data: product,
    isLoading,
    error,
  } = useGetProductBySlugQuery(id as string);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto" />
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Loading product...
          </p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 mx-auto bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
          <span className="text-2xl">!</span>
        </div>
        <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
          Product not found
        </h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          The product you&apos;re looking for doesn&apos;t exist or has been
          removed.
        </p>
        <button
          onClick={() => router.push("/admin/products")}
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300 mb-4 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Products
        </Link>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Edit Product
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Update product details and inventory
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              ID: {product.id.substring(0, 8)}...
            </span>
          </div>
        </div>
      </div>

      {/* Form */}
      <ProductForm initialData={product} isEditing />
    </div>
  );
}
