"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "react-hot-toast";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import {
  MapPin,
  Phone,
  CreditCard,
  Truck,
  Smartphone,
  Lock,
  Shield,
  CheckCircle,
  User,
  Home,
  MapPinned,
  Building,
  Package,
  Clock,
  Globe,
  Banknote,
  QrCode,
  Wallet,
  AlertCircle,
  Sparkles,
} from "lucide-react";

import { useCreateOrderMutation } from "@/store/api/ordersApi";
import { useCreateAddressMutation } from "@/store/api/addressApi";

export default function CheckoutPage() {
  const router = useRouter();
  const [createOrder, { isLoading }] = useCreateOrderMutation();
  const [createAddress] = useCreateAddressMutation();

  /* ---------------- CART ---------------- */
  const [items, setItems] = useState<any[]>(() => {
    if (typeof window === "undefined") return [];

    const saved = localStorage.getItem("checkoutItems");
    return saved ? JSON.parse(saved) : [];
  });

  const subtotal = useMemo(() => {
    return items.reduce(
      (sum: number, item: any) =>
        sum + (item.discountedPrice || item.price) * item.quantity,
      0,
    );
  }, [items]);

  const deliveryFee = 60;

  // useEffect(() => {
  //   const saved = localStorage.getItem("checkoutItems");
  //   if (!saved) {
  //     router.push("/cart");
  //     return;
  //   }

  //   const parsed = JSON.parse(saved);

  //   const total = parsed.reduce(
  //     (sum: number, item: any) =>
  //       sum + (item.discountedPrice || item.price) * item.quantity,
  //     0,
  //   );
  // }, [router]);

  useEffect(() => {
    if (!items.length) {
      router.push("/cart");
    }
  }, [items, router]);

  /* ---------------- ADDRESS ---------------- */
  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    division: "Dhaka",
    district: "",
    area: "",
    address: "",
  });

  const isAddressValid =
    address.fullName &&
    address.phone &&
    address.district &&
    address.area &&
    address.address;

  /* ---------------- PAYMENT ---------------- */
  const [paymentMethod, setPaymentMethod] = useState<
    "COD" | "BKASH" | "NAGAD" | "ROCKET"
  >("COD");
  const [senderPhone, setSenderPhone] = useState("");
  const codCharge = paymentMethod === "COD" ? 30 : 0;

  const totalAmount = subtotal + deliveryFee + codCharge;

  /* ---------------- PLACE ORDER ---------------- */
  const handlePlaceOrder = async () => {
    if (!isAddressValid) {
      toast.error("Please complete delivery address");
      return;
    }

    if (paymentMethod !== "COD" && !senderPhone) {
      toast.error("Enter payment number");
      return;
    }

    try {
      /* 🔥 STEP 1 — Save address */
      const savedAddress = await createAddress(address).unwrap();

      /* 🔥 STEP 2 — Create order */
      const order = await createOrder({
        addressId: savedAddress.id,
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
        paymentMethod,
        deliveryFee,
        senderPhone: paymentMethod !== "COD" ? senderPhone : undefined,
      }).unwrap();

      localStorage.removeItem("checkoutItems");

      toast.success("Order placed successfully");

      if (paymentMethod === "COD") {
        router.push(`/orders/${order.id}?success=1`);
      } else {
        router.push(`/payment/${order.id}`);
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to place order");
    }
  };

  if (!items.length) return null;

  const paymentMethods = [
    {
      id: "COD",
      label: "Cash on Delivery",
      icon: Banknote,
      description: "Pay when you receive",
      color: "from-emerald-500 to-emerald-600",
      iconColor: "text-emerald-600",
      borderColor: "border-emerald-200",
      bgColor: "bg-emerald-50",
    },
    {
      id: "BKASH",
      label: "bKash",
      icon: Smartphone,
      description: "Mobile Banking",
      color: "from-red-500 to-red-600",
      iconColor: "text-red-600",
      borderColor: "border-red-200",
      bgColor: "bg-red-50",
    },
    {
      id: "NAGAD",
      label: "Nagad",
      icon: Wallet,
      description: "Digital Wallet",
      color: "from-purple-500 to-purple-600",
      iconColor: "text-purple-600",
      borderColor: "border-purple-200",
      bgColor: "bg-purple-50",
    },
    {
      id: "ROCKET",
      label: "Rocket",
      icon: QrCode,
      description: "Banking Service",
      color: "from-blue-500 to-blue-600",
      iconColor: "text-blue-600",
      borderColor: "border-blue-200",
      bgColor: "bg-blue-50",
    },
  ];

  const selectedPayment = paymentMethods.find((m) => m.id === paymentMethod);

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with Progress Steps */}
        <div className="mb-10">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 lg:text-4xl">
              Complete Your Purchase
            </h1>
            <p className="mt-2 text-gray-600">
              Final step to get your items delivered
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                  1
                </div>
                <span className="ml-2 text-sm font-medium text-gray-900">
                  Cart
                </span>
              </div>
              <div className="h-0.5 flex-1 bg-gray-200 mx-4" />
              <div className="flex items-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                  2
                </div>
                <span className="ml-2 text-sm font-medium text-gray-900">
                  Checkout
                </span>
              </div>
              <div className="h-0.5 flex-1 bg-gray-200 mx-4" />
              <div className="flex items-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 text-gray-400">
                  3
                </div>
                <span className="ml-2 text-sm text-gray-500">Confirmation</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* LEFT COLUMN */}
          <div className="space-y-8 lg:col-span-2">
            {/* ADDRESS SECTION */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-blue-50 to-blue-100">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">
                      Delivery Address
                    </h2>
                    <p className="text-sm text-gray-500">
                      Where should we deliver your order?
                    </p>
                  </div>
                </div>
                {isAddressValid && (
                  <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    Complete
                  </Badge>
                )}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <User className="h-4 w-4 text-gray-400" />
                    Full Name
                  </label>
                  <input
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                    value={address.fullName}
                    onChange={(e) =>
                      setAddress({ ...address, fullName: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    Phone Number
                  </label>
                  <input
                    placeholder="01XXXXXXXXX"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                    value={address.phone}
                    onChange={(e) =>
                      setAddress({ ...address, phone: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Building className="h-4 w-4 text-gray-400" />
                    District
                  </label>
                  <input
                    placeholder="Enter your district"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                    value={address.district}
                    onChange={(e) =>
                      setAddress({ ...address, district: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <MapPinned className="h-4 w-4 text-gray-400" />
                    Area / Thana
                  </label>
                  <input
                    placeholder="Enter your area or thana"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                    value={address.area}
                    onChange={(e) =>
                      setAddress({ ...address, area: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Home className="h-4 w-4 text-gray-400" />
                    Full Address
                  </label>
                  <textarea
                    placeholder="House no., Road no., Building name, Floor, Flat no..."
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                    rows={3}
                    value={address.address}
                    onChange={(e) =>
                      setAddress({ ...address, address: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            {/* PAYMENT SECTION */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-purple-50 to-purple-100">
                  <CreditCard className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Payment Method
                  </h2>
                  <p className="text-sm text-gray-500">
                    Choose how you want to pay
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id as any)}
                    className={`relative overflow-hidden rounded-xl border-2 p-4 text-left transition-all duration-300 ${
                      paymentMethod === method.id
                        ? `${method.borderColor} ${method.bgColor} ring-2 ring-offset-2 ring-opacity-50`
                        : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {/* linear Background */}
                    {paymentMethod === method.id && (
                      <div
                        className={`absolute inset-0 bg-linear-to-br ${method.color} opacity-5`}
                      />
                    )}

                    <div className="relative z-10 flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                          paymentMethod === method.id
                            ? method.bgColor
                            : "bg-gray-100"
                        }`}
                      >
                        <method.icon
                          className={`h-6 w-6 ${
                            paymentMethod === method.id
                              ? method.iconColor
                              : "text-gray-400"
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <p
                          className={`font-semibold ${
                            paymentMethod === method.id
                              ? "text-gray-900"
                              : "text-gray-700"
                          }`}
                        >
                          {method.label}
                        </p>
                        <p className="text-sm text-gray-500">
                          {method.description}
                        </p>
                      </div>
                      {paymentMethod === method.id && (
                        <div className="absolute right-4 top-4">
                          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500">
                            <CheckCircle className="h-3 w-3 text-white" />
                          </div>
                        </div>
                      )}
                    </div>

                    {method.id === "COD" && (
                      <div className="relative z-10 mt-3 flex items-center gap-2 text-sm">
                        <AlertCircle className="h-4 w-4 text-amber-500" />
                        <span className="text-amber-600">
                          +৳30 convenience fee
                        </span>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {paymentMethod !== "COD" && (
                <div className="mt-6 rounded-lg bg-linear-to-r from-blue-50 to-indigo-50 p-4">
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Smartphone className="h-4 w-4 text-blue-500" />
                      Your {selectedPayment?.label} Number
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                          <span className="text-gray-400">+88</span>
                        </div>
                        <input
                          className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-12 pr-4 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                          placeholder="1XXXXXXXXXX"
                          value={senderPhone}
                          onChange={(e) => setSenderPhone(e.target.value)}
                        />
                      </div>
                      {senderPhone && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="whitespace-nowrap"
                          onClick={() => {
                            const number = `+88${senderPhone}`;
                            navigator.clipboard.writeText(number);
                            toast.success("Number copied to clipboard");
                          }}
                        >
                          Copy
                        </Button>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">
                      We&apos;ll send payment instructions to this number
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN - ORDER SUMMARY */}
          <div className="lg:sticky lg:top-8">
            <div className="rounded-2xl border border-gray-200 bg-white shadow-xl">
              {/* Order Header */}
              <div className="border-b border-gray-100 bg-linear-to-r from-blue-50 to-indigo-50 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">
                    Order Summary
                  </h2>
                  <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                    {items.length} item{items.length !== 1 ? "s" : ""}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-gray-600">
                  Review your items and total
                </p>
              </div>

              {/* Items List */}
              <div className="max-h-96 overflow-y-auto p-6">
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.productId}
                      className="flex gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                    >
                      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                        {item.discountedPrice && (
                          <div className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-red-500 text-xs font-bold text-white flex items-center justify-center">
                            %
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 line-clamp-1">
                          {item.name}
                        </h4>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-sm text-gray-500">
                            Qty: {item.quantity}
                          </span>
                          <span className="text-sm text-gray-400">•</span>
                          <span
                            className={`text-sm font-medium ${
                              item.discountedPrice
                                ? "text-red-600"
                                : "text-gray-700"
                            }`}
                          >
                            ৳{(item.discountedPrice || item.price).toFixed(2)}
                          </span>
                          {item.discountedPrice && (
                            <span className="text-sm text-gray-400 line-through">
                              ৳{item.price.toFixed(2)}
                            </span>
                          )}
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-sm text-gray-500">Total</span>
                          <span className="font-semibold text-gray-900">
                            ৳
                            {(
                              (item.discountedPrice || item.price) *
                              item.quantity
                            ).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="border-t border-gray-200 p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium text-gray-900">
                      ৳{subtotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-gray-600">
                      <Truck className="h-4 w-4 text-gray-400" />
                      Delivery
                    </span>
                    <span className="font-medium text-gray-900">
                      ৳{deliveryFee}.00
                    </span>
                  </div>

                  {codCharge > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-gray-600">
                        <Package className="h-4 w-4 text-gray-400" />
                        COD Fee
                      </span>
                      <span className="font-medium text-gray-900">
                        ৳{codCharge}.00
                      </span>
                    </div>
                  )}

                  <div className="h-px bg-linear-to-r from-transparent via-gray-200 to-transparent" />

                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">
                      Total Amount
                    </span>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">
                        ৳{totalAmount.toFixed(2)}
                      </div>
                      <div className="text-sm text-gray-500">
                        incl. all charges
                      </div>
                    </div>
                  </div>
                </div>

                {/* Estimated Delivery */}
                <div className="mt-6 rounded-lg bg-linear-to-r from-emerald-50 to-teal-50 p-4">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-emerald-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Estimated Delivery
                      </p>
                      <p className="text-sm text-emerald-700">
                        Within 2-3 business days
                      </p>
                    </div>
                  </div>
                </div>

                {/* Place Order Button */}
                <Button
                  className="mt-6 w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                  size="lg"
                  onClick={handlePlaceOrder}
                  disabled={
                    isLoading ||
                    !isAddressValid ||
                    (paymentMethod !== "COD" && !senderPhone)
                  }
                >
                  <Lock className="mr-2 h-5 w-5" />
                  {isLoading ? (
                    <span className="flex items-center">
                      <span className="mr-2">Processing</span>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    </span>
                  ) : (
                    `Pay ৳${totalAmount.toFixed(2)}`
                  )}
                </Button>

                {/* Security & Trust */}
                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                    <Shield className="h-4 w-4" />
                    <span>Secure SSL Encryption • 256-bit Security</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="flex flex-col items-center rounded-lg bg-gray-50 p-3">
                      <Globe className="h-5 w-5 text-blue-600 mb-1" />
                      <span className="text-xs font-medium text-gray-700">
                        Global
                      </span>
                      <span className="text-xs text-gray-500">Delivery</span>
                    </div>
                    <div className="flex flex-col items-center rounded-lg bg-gray-50 p-3">
                      <Sparkles className="h-5 w-5 text-purple-600 mb-1" />
                      <span className="text-xs font-medium text-gray-700">
                        Quality
                      </span>
                      <span className="text-xs text-gray-500">Assured</span>
                    </div>
                    <div className="flex flex-col items-center rounded-lg bg-gray-50 p-3">
                      <Clock className="h-5 w-5 text-emerald-600 mb-1" />
                      <span className="text-xs font-medium text-gray-700">
                        24/7
                      </span>
                      <span className="text-xs text-gray-500">Support</span>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-xs text-gray-500">
                      By placing your order, you agree to our{" "}
                      <a
                        href="/terms"
                        className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
                      >
                        Terms & Conditions
                      </a>{" "}
                      and{" "}
                      <a
                        href="/privacy"
                        className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
                      >
                        Privacy Policy
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Need Help Section */}
            <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Need help?
                  </p>
                  <p className="text-sm text-gray-500">
                    We&apos;re here for you
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    window.open("https://wa.me/8801712345678", "_blank")
                  }
                >
                  Chat Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
