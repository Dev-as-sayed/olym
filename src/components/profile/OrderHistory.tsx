// components/profile/OrderHistory.tsx
"use client";

import { useState } from "react";

import { Search, Filter, Download, Eye, ShoppingBag } from "lucide-react";
import OrderCard from "./OrderCard";
import Button from "../ui/Button";
import { Skeleton } from "../ui/Skeleton ";
import { useOrders } from "@/store/hooks/useProfileRTK";

const OrderHistory = () => {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<string>("");
  const [search, setSearch] = useState("");
  const { orders, pagination, isLoading, refetch } = useOrders(
    page,
    10,
    status || undefined,
  );

  const statusOptions = [
    { value: "", label: "All Orders" },
    { value: "PENDING", label: "Pending", color: "yellow" },
    { value: "CONFIRMED", label: "Confirmed", color: "blue" },
    { value: "PROCESSING", label: "Processing", color: "purple" },
    { value: "SHIPPED", label: "Shipped", color: "indigo" },
    { value: "DELIVERED", label: "Delivered", color: "green" },
    { value: "CANCELLED", label: "Cancelled", color: "red" },
  ];

  const handleExport = () => {
    // Export functionality
    console.log("Export orders");
  };

  if (isLoading) {
    return <OrderSkeleton />;
  }

  return (
    <div>
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3>Order History</h3>
            <p className="text-sm text-gray-600 mt-1">
              Track and manage your orders
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div>
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                placeholder="Search orders by ID or product..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          {/* <div className="w-full md:w-48">
            <select value={status} onValueChange={setStatus}>
              <option>Filter by status</option>
              <option>
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      {option.value && (
                        <div
                          className={`w-2 h-2 rounded-full bg-${option.color}-500`}
                        />
                      )}
                      {option.label}
                    </div>
                  </option>
                ))}
              </option>
            </select>
          </div> */}
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingBag className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium mb-2">No orders found</h3>
            <p className="text-gray-600 mb-6">
              {status
                ? `You don't have any ${status.toLowerCase()} orders`
                : "Start shopping to see your orders here"}
            </p>
            <Button>Start Shopping</Button>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="flex items-center justify-between mt-8 pt-6 border-t">
                <div className="text-sm text-gray-600">
                  Showing {(page - 1) * 10 + 1} to{" "}
                  {Math.min(page * 10, pagination.total)} of {pagination.total}{" "}
                  orders
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(page + 1)}
                    disabled={!pagination.hasNextPage}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const OrderSkeleton = () => {
  return (
    <div>
      <div>
        <Skeleton className="h-6 w-48" />
      </div>
      <div>
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Skeleton className="h-10 flex-1" />
          <Skeleton className="h-10 w-48" />
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="mb-4">
            <div className="p-4">
              <div className="flex justify-between mb-4">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-6 w-24" />
              </div>
              <Skeleton className="h-20 w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistory;
