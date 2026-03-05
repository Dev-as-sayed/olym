"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { Star, ShoppingCart } from "lucide-react";
import { useGetProductBySlugQuery } from "@/store/api/productApi";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const { data: product, isLoading, isError } = useGetProductBySlugQuery(slug);

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-[60vh] text-lg">
        Loading product...
      </div>
    );

  if (isError || !product)
    return (
      <div className="flex justify-center items-center h-[60vh] text-red-500">
        Product not found
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid md:grid-cols-2 gap-10">
        {/* Product Images */}
        <div>
          <div className="border rounded-xl overflow-hidden">
            <Image
              src={product.images?.[0]?.url}
              alt={product.name}
              width={600}
              height={600}
              className="w-full h-[450px] object-cover"
            />
          </div>

          <div className="flex gap-3 mt-4">
            {product.images?.map((img: any) => (
              <Image
                key={img.id}
                src={img.url}
                alt="product"
                width={100}
                height={100}
                className="rounded-lg border cursor-pointer hover:opacity-80"
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <p className="text-sm text-gray-500 mb-1">{product.category?.name}</p>

          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

          <p className="text-2xl font-semibold text-red-600 mb-4">
            ${product.price}
          </p>

          <p className="text-gray-600 mb-6">{product.description}</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <Star className="text-yellow-500 fill-yellow-500" size={18} />
            <span className="font-medium">
              {product.reviews?.length || 0} Reviews
            </span>
          </div>

          {/* Add to cart */}
          <button className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition">
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">Customer Reviews</h2>

        {product.reviews?.length === 0 && (
          <p className="text-gray-500">No reviews yet</p>
        )}

        <div className="space-y-6">
          {product.reviews?.map((review: any) => (
            <div key={review.id} className="border rounded-xl p-4">
              <div className="flex justify-between mb-2">
                <h4 className="font-semibold">{review.user?.name}</h4>

                <div className="flex">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-yellow-500 fill-yellow-500"
                    />
                  ))}
                </div>
              </div>

              <p className="text-gray-600">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
