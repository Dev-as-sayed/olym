"use client";

import { useParams } from "next/navigation";
import Button from "@/components/ui/Button";

export default function PaymentPage() {
  const { orderId } = useParams();

  const handlePayment = () => {
    // Redirect to gateway (Bkash/Nagad)
    window.location.href = `/api/payments/initiate?orderId=${orderId}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Complete Payment</h2>
        <p className="text-gray-600 mb-6">
          Order ID: <strong>{orderId}</strong>
        </p>

        <Button size="lg" className="w-full" onClick={handlePayment}>
          Pay Now
        </Button>
      </div>
    </div>
  );
}
