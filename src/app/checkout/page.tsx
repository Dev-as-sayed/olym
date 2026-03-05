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
  User,
  Home,
  MapPinned,
  Building,
  Package,
  Clock,
  Globe,
  Sparkles,
  Shield,
  MessageSquare,
  Calendar,
  Mail,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  Send,
  Smartphone,
  Users,
  Hash,
  ListChecks,
  MessageCircle,
  Clock3,
  Sparkle,
} from "lucide-react";

import { useCreateInquiryMutation } from "@/store/api/inquiryApi";
import { useCreateAddressMutation } from "@/store/api/addressApi";

export default function InquirePage() {
  const router = useRouter();
  const [createInquiry, { isLoading }] = useCreateInquiryMutation();
  const [createAddress] = useCreateAddressMutation();

  /* ---------------- PRODUCTS FROM CART ---------------- */
  const [items, setItems] = useState<any[]>(() => {
    if (typeof window === "undefined") return [];
    const saved = localStorage.getItem("inquireItems");
    return saved ? JSON.parse(saved) : [];
  });

  // Calculate totals for display
  const totalQuantity = useMemo(() => {
    return items.reduce((sum: number, item: any) => sum + item.quantity, 0);
  }, [items]);

  const estimatedValue = useMemo(() => {
    return items.reduce(
      (sum: number, item: any) =>
        sum + (item.discountedPrice || item.price) * item.quantity,
      0,
    );
  }, [items]);

  useEffect(() => {
    if (!items.length) {
      router.push("/cart");
    }
  }, [items, router]);

  /* ---------------- USER INFORMATION ---------------- */
  const [userInfo, setUserInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  /* ---------------- ADDRESS (Optional) ---------------- */
  const [address, setAddress] = useState({
    division: "Dhaka",
    district: "",
    area: "",
    address: "",
    fullName: "", // Will copy from userInfo
    phone: "", // Will copy from userInfo
  });

  /* ---------------- INQUIRY DETAILS ---------------- */
  const [inquiryDetails, setInquiryDetails] = useState({
    message: "",
    preferredContact: "Phone" as "Phone" | "Email" | "WhatsApp",
    preferredTime: "Any time" as
      | "Any time"
      | "Morning"
      | "Afternoon"
      | "Evening",
    quantity: totalQuantity,
  });

  /* ---------------- VALIDATION ---------------- */
  const isUserInfoValid = userInfo.fullName && userInfo.phone;

  const canSubmit = isUserInfoValid && items.length > 0;

  /* ---------------- SUBMIT INQUIRY ---------------- */
  const handleSubmitInquiry = async () => {
    if (!canSubmit) {
      toast.error("Please complete your information");
      return;
    }

    try {
      let addressId = undefined;

      // Save address only if provided
      if (address.district && address.area && address.address) {
        const savedAddress = await createAddress({
          ...address,
          fullName: userInfo.fullName,
          phone: userInfo.phone,
        }).unwrap();
        addressId = savedAddress.id;
      }

      // For multiple items, we need to create separate inquiries or handle bulk
      // This example creates an inquiry for the first item
      // You might want to modify this based on your business logic
      const inquiry = await createInquiry({
        userId: "current-user-id", // Get from auth context
        productId: items[0].productId,
        addressId,

        customerName: userInfo.fullName,
        customerEmail: userInfo.email || undefined,
        customerPhone: userInfo.phone,

        quantity: inquiryDetails.quantity,
        message: inquiryDetails.message,

        preferredContact: inquiryDetails.preferredContact,
        preferredTime: inquiryDetails.preferredTime,
      }).unwrap();

      // Clear the inquiry items from localStorage
      localStorage.removeItem("inquireItems");

      toast.success("Inquiry submitted successfully");

      // Redirect to inquiry confirmation
      router.push(`/inquiries/${inquiry.id}?success=1`);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to submit inquiry");
    }
  };

  if (!items.length) return null;

  const contactMethods = [
    {
      id: "Phone",
      label: "Phone Call",
      icon: Phone,
      description: "Get a call back",
      color: "from-blue-500 to-blue-600",
      iconColor: "text-blue-600",
      borderColor: "border-blue-200",
      bgColor: "bg-blue-50",
    },
    {
      id: "Email",
      label: "Email",
      icon: Mail,
      description: "Detailed response",
      color: "from-purple-500 to-purple-600",
      iconColor: "text-purple-600",
      borderColor: "border-purple-200",
      bgColor: "bg-purple-50",
    },
    {
      id: "WhatsApp",
      label: "WhatsApp",
      icon: MessageCircle,
      description: "Quick chat",
      color: "from-emerald-500 to-emerald-600",
      iconColor: "text-emerald-600",
      borderColor: "border-emerald-200",
      bgColor: "bg-emerald-50",
    },
  ];

  const timeSlots = [
    { id: "Any time", label: "Any Time", icon: Clock },
    { id: "Morning", label: "Morning (9AM-12PM)", icon: Calendar },
    { id: "Afternoon", label: "Afternoon (12PM-5PM)", icon: Clock3 },
    { id: "Evening", label: "Evening (5PM-8PM)", icon: Sparkle },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 lg:text-4xl">
              Request Product Information
            </h1>
            <p className="mt-2 text-gray-600">
              Get detailed information about your selected products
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
                  Select Products
                </span>
              </div>
              <div className="h-0.5 flex-1 bg-gray-200 mx-4" />
              <div className="flex items-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                  2
                </div>
                <span className="ml-2 text-sm font-medium text-gray-900">
                  Your Details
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
          {/* LEFT COLUMN - Forms */}
          <div className="space-y-8 lg:col-span-2">
            {/* CONTACT INFORMATION */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-blue-50 to-blue-100">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">
                      Your Information
                    </h2>
                    <p className="text-sm text-gray-500">
                      How can we reach you?
                    </p>
                  </div>
                </div>
                {isUserInfoValid && (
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
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                    value={userInfo.fullName}
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, fullName: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    placeholder="01XXXXXXXXX"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                    value={userInfo.phone}
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, phone: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                    value={userInfo.email}
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, email: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            {/* ADDRESS SECTION (Optional) */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-indigo-50 to-indigo-100">
                  <MapPin className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Delivery Address (Optional)
                  </h2>
                  <p className="text-sm text-gray-500">
                    Help us provide accurate shipping estimates
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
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
                    placeholder="Enter your area"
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
                    placeholder="House no., Road no., Building name (optional)"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                    rows={2}
                    value={address.address}
                    onChange={(e) =>
                      setAddress({ ...address, address: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            {/* INQUIRY DETAILS */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-purple-50 to-purple-100">
                  <MessageSquare className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Inquiry Details
                  </h2>
                  <p className="text-sm text-gray-500">
                    Tell us what you&apos;d like to know
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Preferred Contact Method */}
                <div>
                  <label className="mb-3 text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    Preferred Contact Method
                  </label>
                  <div className="grid gap-3 md:grid-cols-3">
                    {contactMethods.map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() =>
                          setInquiryDetails({
                            ...inquiryDetails,
                            preferredContact: method.id as any,
                          })
                        }
                        className={`relative overflow-hidden rounded-xl border-2 p-3 text-left transition-all duration-300 ${
                          inquiryDetails.preferredContact === method.id
                            ? `${method.borderColor} ${method.bgColor} ring-2 ring-offset-2 ring-opacity-50`
                            : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <method.icon
                            className={`h-5 w-5 ${
                              inquiryDetails.preferredContact === method.id
                                ? method.iconColor
                                : "text-gray-400"
                            }`}
                          />
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {method.label}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Preferred Time */}
                <div>
                  <label className="mb-3 text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    Preferred Contact Time
                  </label>
                  <div className="grid gap-2 grid-cols-2 md:grid-cols-4">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() =>
                          setInquiryDetails({
                            ...inquiryDetails,
                            preferredTime: slot.id as any,
                          })
                        }
                        className={`rounded-lg border px-3 py-2 text-sm transition-all ${
                          inquiryDetails.preferredTime === slot.id
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <slot.icon className="h-4 w-4" />
                          <span className="truncate">{slot.label}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-gray-400" />
                    Your Questions / Message
                  </label>
                  <textarea
                    placeholder="What would you like to know about these products? (Pricing, availability, specifications, bulk orders, etc.)"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                    rows={4}
                    value={inquiryDetails.message}
                    onChange={(e) =>
                      setInquiryDetails({
                        ...inquiryDetails,
                        message: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Summary */}
          <div className="lg:sticky lg:top-8">
            <div className="rounded-2xl border border-gray-200 bg-white shadow-xl">
              {/* Header */}
              <div className="border-b border-gray-100 bg-linear-to-r from-purple-50 to-indigo-50 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">
                    Inquiry Summary
                  </h2>
                  <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                    {items.length} product{items.length !== 1 ? "s" : ""}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-gray-600">
                  Review your products and details
                </p>
              </div>

              {/* Products List */}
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
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 line-clamp-2">
                          {item.name}
                        </h4>
                        <div className="mt-2 flex items-center gap-2 text-sm">
                          <Hash className="h-3 w-3 text-gray-400" />
                          <span>Qty: {item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Stats */}
              <div className="border-t border-gray-200 p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-gray-600">
                      <Package className="h-4 w-4 text-gray-400" />
                      Total Items
                    </span>
                    <span className="font-semibold text-gray-900">
                      {totalQuantity}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-gray-600">
                      <ListChecks className="h-4 w-4 text-gray-400" />
                      Est. Order Value
                    </span>
                    <span className="font-semibold text-gray-900">
                      ৳{estimatedValue.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-gray-600">
                      <MessageCircle className="h-4 w-4 text-gray-400" />
                      Contact Via
                    </span>
                    <span className="font-semibold text-gray-900">
                      {inquiryDetails.preferredContact}
                    </span>
                  </div>

                  <div className="h-px bg-linear-to-r from-transparent via-gray-200 to-transparent" />

                  {/* Response Time */}
                  <div className="rounded-lg bg-linear-to-r from-blue-50 to-indigo-50 p-4">
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Expected Response Time
                        </p>
                        <p className="text-sm text-blue-700">
                          Within 24-48 hours
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    className="mt-6 w-full bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                    size="lg"
                    onClick={handleSubmitInquiry}
                    disabled={isLoading || !canSubmit}
                  >
                    <Send className="mr-2 h-5 w-5" />
                    {isLoading ? (
                      <span className="flex items-center">
                        <span className="mr-2">Submitting</span>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      </span>
                    ) : (
                      "Submit Inquiry"
                    )}
                  </Button>

                  {/* Trust Indicators */}
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                      <Shield className="h-4 w-4" />
                      <span>Your information is secure</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex flex-col items-center rounded-lg bg-gray-50 p-3">
                        <Globe className="h-5 w-5 text-blue-600 mb-1" />
                        <span className="text-xs font-medium text-gray-700">
                          Global
                        </span>
                        <span className="text-xs text-gray-500">Sourcing</span>
                      </div>
                      <div className="flex flex-col items-center rounded-lg bg-gray-50 p-3">
                        <Sparkles className="h-5 w-5 text-purple-600 mb-1" />
                        <span className="text-xs font-medium text-gray-700">
                          Quality
                        </span>
                        <span className="text-xs text-gray-500">Assured</span>
                      </div>
                      <div className="flex flex-col items-center rounded-lg bg-gray-50 p-3">
                        <HelpCircle className="h-5 w-5 text-emerald-600 mb-1" />
                        <span className="text-xs font-medium text-gray-700">
                          Expert
                        </span>
                        <span className="text-xs text-gray-500">Support</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Need Help Section */}
            <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Need immediate assistance?
                  </p>
                  <p className="text-sm text-gray-500">
                    Chat with our product experts
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    window.open("https://wa.me/8801712345678", "_blank")
                  }
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Live Chat
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
