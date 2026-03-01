"use client";

import CreateProduct from "@/components/products/ProductForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CreateProductPage() {
  return (
    <div className="">
      {/* Form */}
      <CreateProduct />
    </div>
  );
}
