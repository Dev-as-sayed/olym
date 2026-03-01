"use client";

import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";

interface ProductStatusProps {
  stock: number;
  lowStockThreshold?: number;
}

export default function ProductStatus({
  stock,
  lowStockThreshold = 10,
}: ProductStatusProps) {
  const getStatus = () => {
    if (stock === 0) {
      return {
        text: "Out of Stock",
        color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
        icon: <XCircle className="w-4 h-4" />,
      };
    } else if (stock <= lowStockThreshold) {
      return {
        text: `Low Stock (${stock})`,
        color:
          "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
        icon: <AlertTriangle className="w-4 h-4" />,
      };
    } else {
      return {
        text: `In Stock (${stock})`,
        color:
          "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
        icon: <CheckCircle className="w-4 h-4" />,
      };
    }
  };

  const status = getStatus();

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${status.color}`}
    >
      {status.icon}
      {status.text}
    </div>
  );
}
