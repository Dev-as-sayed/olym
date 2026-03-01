"use client";

import {
  useConfirmOrderMutation,
  useGetOrdersQuery,
  useUpdateOrderMutation,
} from "@/store/api/ordersApi";
import React, { useState } from "react";
import {
  Package,
  Truck,
  CreditCard,
  User,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2,
  Eye,
  ExternalLink,
} from "lucide-react";
import Image from "next/image";

const statusOptions = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
] as const;

const paymentStatusOptions = ["PENDING", "PAID", "FAILED", "REFUNDED"] as const;

const deliveryPartners = ["PATHAO", "STEADFAST"] as const;

export default function AdminOrdersPage() {
  const { data: orders, isLoading, refetch } = useGetOrdersQuery();
  const [confirmOrder] = useConfirmOrderMutation();
  const [updateOrder] = useUpdateOrderMutation();

  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-gray-600">Loading orders...</p>
        </div>
      </div>
    );
  }

  const filteredOrders = orders?.filter((order: any) => {
    if (statusFilter === "ALL") return true;
    return order.orderStatus === statusFilter;
  });

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: "bg-yellow-100 text-yellow-800",
      CONFIRMED: "bg-blue-100 text-blue-800",
      PROCESSING: "bg-purple-100 text-purple-800",
      SHIPPED: "bg-indigo-100 text-indigo-800",
      DELIVERED: "bg-green-100 text-green-800",
      CANCELLED: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getPaymentStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: "bg-yellow-100 text-yellow-800",
      PAID: "bg-green-100 text-green-800",
      FAILED: "bg-red-100 text-red-800",
      REFUNDED: "bg-gray-100 text-gray-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const calculateSubtotal = (items: any[]) => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Order Management
              </h1>
              <p className="text-gray-600 mt-1">
                Manage customer orders and track their status
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">
                  Filter by status:
                </span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                >
                  <option value="ALL">All Orders</option>
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => refetch()}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Loader2 className="w-4 h-4" />
                Refresh
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {orders?.length || 0}
                  </p>
                </div>
                <Package className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {orders?.filter((o: any) => o.orderStatus === "PENDING")
                      .length || 0}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-yellow-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Delivered</p>
                  <p className="text-2xl font-bold text-green-600">
                    {orders?.filter((o: any) => o.orderStatus === "DELIVERED")
                      .length || 0}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Cancelled</p>
                  <p className="text-2xl font-bold text-red-600">
                    {orders?.filter((o: any) => o.orderStatus === "CANCELLED")
                      .length || 0}
                  </p>
                </div>
                <XCircle className="w-8 h-8 text-red-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-700">
                    Order Details
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-700">
                    Customer
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-700">
                    Payment
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="text-left p-4 font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders?.map((order: any) => (
                  <React.Fragment key={order.id}>
                    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      {/* Order Details */}
                      <td className="p-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Package className="w-4 h-4 text-gray-400" />
                            <span className="font-medium text-gray-900">
                              Order #{order.id.substring(0, 8)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            {formatDate(order.createdAt)}
                          </p>
                          <div className="text-sm">
                            <span className="text-gray-600">
                              {order.items?.length || 0} items
                            </span>
                            <span className="mx-2">•</span>
                            <span className="font-medium">
                              ৳{order.totalAmount.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Customer */}
                      <td className="p-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-400" />
                            <span className="font-medium">
                              {order.user?.name || "Customer"}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            {order.user?.email || order.user?.phone || "—"}
                          </p>
                        </div>
                      </td>

                      {/* Payment */}
                      <td className="p-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4 text-gray-400" />
                            <span className="font-medium">
                              {order.paymentMethod}
                            </span>
                          </div>
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(
                              order.paymentStatus,
                            )}`}
                          >
                            {order.paymentStatus}
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="p-4">
                        <div className="flex flex-col gap-2">
                          <select
                            className={`px-3 py-1.5 border rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none ${getStatusColor(
                              order.orderStatus,
                            )}`}
                            value={order.orderStatus}
                            onChange={async (e) => {
                              setUpdatingId(order.id);
                              try {
                                await updateOrder({
                                  orderId: order.id,
                                  data: { orderStatus: e.target.value },
                                }).unwrap();
                              } catch (error) {
                                console.error("Failed to update order:", error);
                              } finally {
                                setUpdatingId(null);
                              }
                            }}
                            disabled={updatingId === order.id}
                          >
                            {statusOptions.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                          {updatingId === order.id && (
                            <div className="flex items-center gap-2 text-xs text-blue-600">
                              <Loader2 className="w-3 h-3 animate-spin" />
                              Updating...
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              setExpandedOrder(
                                expandedOrder === order.id ? null : order.id,
                              )
                            }
                            className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                            {expandedOrder === order.id ? "Hide" : "View"}
                          </button>

                          {order.orderStatus === "PENDING" && (
                            <button
                              onClick={async () => {
                                setUpdatingId(order.id);
                                try {
                                  await confirmOrder({
                                    orderId: order.id,
                                  }).unwrap();
                                } catch (error) {
                                  console.error(
                                    "Failed to confirm order:",
                                    error,
                                  );
                                } finally {
                                  setUpdatingId(null);
                                }
                              }}
                              disabled={updatingId === order.id}
                              className="flex items-center gap-2 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Confirm
                            </button>
                          )}

                          {order.delivery && (
                            <button
                              onClick={() => {
                                // Add delivery tracking logic
                                window.open(
                                  `https://track.delivery/${order.delivery.trackingCode}`,
                                  "_blank",
                                );
                              }}
                              className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                            >
                              <ExternalLink className="w-4 h-4" />
                              Track
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>

                    {/* Expanded Order Details */}
                    {expandedOrder === order.id && (
                      <tr>
                        <td colSpan={5} className="p-4 bg-gray-50">
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Order Items */}
                            <div className="lg:col-span-2">
                              <h3 className="font-semibold text-gray-900 mb-4">
                                Order Items
                              </h3>
                              <div className="space-y-3">
                                {order.items?.map((item: any) => (
                                  <div
                                    key={item.id}
                                    className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200"
                                  >
                                    <div className="flex items-center gap-3">
                                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                                        {item.product?.images?.[0] ? (
                                          <Image
                                            src={item.product.images[0].url}
                                            alt={item.product.name}
                                            width={50}
                                            height={50}
                                            className="w-full h-full object-cover rounded-lg"
                                          />
                                        ) : (
                                          <Package className="w-6 h-6 text-gray-400" />
                                        )}
                                      </div>
                                      <div>
                                        <p className="font-medium text-gray-900">
                                          {item.product?.name ||
                                            "Product unavailable"}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                          Qty: {item.quantity}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <p className="font-medium text-gray-900">
                                        ৳
                                        {(item.price * item.quantity).toFixed(
                                          2,
                                        )}
                                      </p>
                                      <p className="text-sm text-gray-600">
                                        ৳{item.price} each
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Order Summary & Address */}
                            <div className="space-y-6">
                              {/* Order Summary */}
                              <div>
                                <h3 className="font-semibold text-gray-900 mb-4">
                                  Order Summary
                                </h3>
                                <div className="space-y-2 p-4 bg-white rounded-lg border border-gray-200">
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">
                                      Subtotal
                                    </span>
                                    <span>
                                      ৳
                                      {calculateSubtotal(order.items).toFixed(
                                        2,
                                      )}
                                    </span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">
                                      Delivery Fee
                                    </span>
                                    <span>৳{order.deliveryFee.toFixed(2)}</span>
                                  </div>
                                  <div className="flex justify-between border-t border-gray-200 pt-2">
                                    <span className="font-semibold">Total</span>
                                    <span className="font-bold text-lg">
                                      ৳{order.totalAmount.toFixed(2)}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Delivery Address */}
                              <div>
                                <h3 className="font-semibold text-gray-900 mb-4">
                                  Delivery Address
                                </h3>
                                <div className="p-4 bg-white rounded-lg border border-gray-200">
                                  <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                                    <div className="space-y-1">
                                      <p className="font-medium">
                                        {order.address?.fullName}
                                      </p>
                                      <p className="text-gray-600">
                                        {order.address?.phone}
                                      </p>
                                      <p className="text-gray-600 text-sm">
                                        {order.address?.address},{" "}
                                        {order.address?.area},{" "}
                                        {order.address?.district},{" "}
                                        {order.address?.division}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Delivery Info */}
                              {order.delivery && (
                                <div>
                                  <h3 className="font-semibold text-gray-900 mb-4">
                                    Delivery Information
                                  </h3>
                                  <div className="p-4 bg-white rounded-lg border border-gray-200">
                                    <div className="flex items-center gap-3">
                                      <Truck className="w-5 h-5 text-gray-400" />
                                      <div>
                                        <p className="font-medium">
                                          {order.delivery.partner}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                          Tracking:{" "}
                                          {order.delivery.trackingCode ||
                                            "Not assigned"}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                          Status: {order.delivery.status}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>

          {filteredOrders?.length === 0 && (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">
                No orders found
                {statusFilter !== "ALL" && ` with status "${statusFilter}"`}
              </p>
              <p className="text-gray-500 text-sm mt-2">
                {statusFilter !== "ALL" && (
                  <button
                    onClick={() => setStatusFilter("ALL")}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    View all orders
                  </button>
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
