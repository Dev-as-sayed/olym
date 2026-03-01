// components/profile/OrderCard.tsx
"use client";

import { useState } from "react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
import {
  ChevronDown,
  ChevronUp,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import Image from "next/image";
// import { formatCurrency, formatDate } from "@/lib/utils";

const OrderCard = ({ order }: any) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "PENDING":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "PROCESSING":
      case "CONFIRMED":
        return <Package className="w-4 h-4 text-blue-500" />;
      case "SHIPPED":
        return <Truck className="w-4 h-4 text-indigo-500" />;
      case "DELIVERED":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "CANCELLED":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "PROCESSING":
      case "CONFIRMED":
        return "bg-blue-100 text-blue-800";
      case "SHIPPED":
        return "bg-indigo-100 text-indigo-800";
      case "DELIVERED":
        return "bg-green-100 text-green-800";
      case "CANCELLED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const totalItems = order.items.reduce(
    (sum: number, item: any) => sum + item.quantity,
    0,
  );

  return (
    <div className="border hover:shadow-md transition-shadow">
      <div className="p-4">
        {/* Order Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-gray-50 rounded-lg">
              <Package className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <h4 className="font-semibold">Order #{order.id.slice(0, 8)}</h4>
              {/* <p className="text-sm text-gray-600">
                {formatDate(order.createdAt)}
              </p> */}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Badge className={getStatusColor(order.orderStatus)}>
              <div className="flex items-center gap-1">
                {getStatusIcon(order.orderStatus)}
                {order.orderStatus}
              </div>
            </Badge>
            {/* <span className="font-bold text-lg">
              {formatCurrency(order.totalAmount)}
            </span> */}
          </div>
        </div>

        {/* Order Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
          <div>
            <p className="text-gray-500">Items</p>
            <p className="font-medium">{totalItems} items</p>
          </div>
          <div>
            <p className="text-gray-500">Payment</p>
            <p className="font-medium">{order.paymentStatus}</p>
          </div>
          <div>
            <p className="text-gray-500">Delivery</p>
            <p className="font-medium">{order.address.area}</p>
          </div>
          <div>
            <p className="text-gray-500">Delivery Fee</p>
            {/* <p className="font-medium">{formatCurrency(order.deliveryFee)}</p> */}
          </div>
        </div>

        {/* Expand/Collapse Button */}
        <div className="flex justify-between items-center pt-4 border-t">
          <div className="text-sm text-gray-600">
            {order.payment &&
              `Payment ID: ${order.payment.transactionId?.slice(0, 8) || "N/A"}`}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="gap-2"
          >
            {isExpanded ? "Show Less" : "View Details"}
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>
        </div>

        {/* Expanded Details */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t space-y-4">
            {/* Items List */}
            <div>
              <h5 className="font-medium mb-3">Order Items</h5>
              <div className="space-y-3">
                {order.items.map((item: any) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
                  >
                    {item.product.images[0] && (
                      <Image
                        fill
                        src={item.product.images[0].url}
                        alt={item.product.name}
                        className="w-12 h-12 rounded object-cover"
                      />
                    )}
                    <div className="flex-1">
                      <p className="font-medium">{item.product.name}</p>
                      {/* <p className="text-sm text-gray-600">
                        Quantity: {item.quantity} × {formatCurrency(item.price)}
                      </p> */}
                    </div>
                    <div className="text-right">
                      {/* <p className="font-medium">
                        {formatCurrency(item.price * item.quantity)}
                      </p> */}
                      <p className="text-sm text-gray-600">
                        {item.product.discount > 0 &&
                          `Save ${item.product.discount}%`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div>
              <h5 className="font-medium mb-2">Shipping Address</h5>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium">{order.address.fullName}</p>
                <p className="text-gray-600">{order.address.phone}</p>
                <p className="text-gray-600">
                  {order.address.address}, {order.address.area}
                </p>
                <p className="text-gray-600">
                  {order.address.district}, {order.address.division}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2 pt-4">
              <Button variant="outline" size="sm">
                Track Order
              </Button>
              <Button variant="outline" size="sm">
                View Invoice
              </Button>
              {order.orderStatus === "DELIVERED" && (
                <Button variant="outline" size="sm">
                  Write Review
                </Button>
              )}
              {["PENDING", "CONFIRMED"].includes(order.orderStatus) && (
                <Button variant="outline" size="sm" className="text-red-600">
                  Cancel Order
                </Button>
              )}
              <Button size="sm" className="ml-auto">
                Buy Again
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderCard;
