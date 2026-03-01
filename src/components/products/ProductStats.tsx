"use client";

import { Package, DollarSign, TrendingUp, AlertTriangle } from "lucide-react";

interface ProductStatsProps {
  stats: {
    total: number;
    inStock: number;
    outOfStock: number;
    lowStock: number;
    totalRevenue: number;
    avgPrice: number;
  };
}

export default function ProductStats({ stats }: ProductStatsProps) {
  const statCards = [
    {
      label: "Total Products",
      value: stats.total,
      icon: Package,
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-500/10 to-blue-600/10",
      borderColor: "border-blue-200 dark:border-blue-800",
    },
    {
      label: "In Stock",
      value: stats.inStock,
      icon: TrendingUp,
      color: "from-green-500 to-green-600",
      bgColor: "from-green-500/10 to-green-600/10",
      borderColor: "border-green-200 dark:border-green-800",
    },
    {
      label: "Low Stock",
      value: stats.lowStock,
      icon: AlertTriangle,
      color: "from-yellow-500 to-yellow-600",
      bgColor: "from-yellow-500/10 to-yellow-600/10",
      borderColor: "border-yellow-200 dark:border-yellow-800",
    },
    {
      label: "Avg Price",
      value: `$${stats.avgPrice.toFixed(2)}`,
      icon: DollarSign,
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-500/10 to-purple-600/10",
      borderColor: "border-purple-200 dark:border-purple-800",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat, index) => (
        <div
          key={index}
          className={`bg-linear-to-r ${stat.bgColor} dark:from-opacity-5 dark:to-opacity-5 p-5 rounded-2xl border ${stat.borderColor}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {stat.label}
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {stat.value}
              </p>
            </div>
            <div
              className={`w-12 h-12 rounded-xl bg-linear-to-r ${stat.color} flex items-center justify-center`}
            >
              <stat.icon className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
