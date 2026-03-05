"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearCart } from "@/store/slices/cartSlice";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { useCreateInquiryMutation } from "@/store/api/inquiryApi";
import {
  User,
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  ShoppingBag,
  Package,
  Send,
  CheckCircle,
  Globe,
  Sparkles,
  Shield,
  Clock,
  HelpCircle,
  ArrowLeft,
  Truck,
  Calendar,
  Clock3,
  Sparkle,
  Building,
  Home,
} from "lucide-react";
import { useSession } from "next-auth/react";

const InquiryPage = () => {
  const router = useRouter();
  const { data: session, status } = useSession();

  console.log("Session Data:", session);
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector((state) => state.cart.cartItems);
  const user = useAppSelector((state) => state.auth.user); // Assuming you have auth slice

  console.log("Cart Items:", user);

  const [createInquiry, { isLoading }] = useCreateInquiryMutation();

  const [form, setForm] = useState({
    customerName: user?.name || "",
    customerEmail: user?.email || "",
    customerPhone: user?.phone || "",
    message: "",
  });

  const [address, setAddress] = useState({
    division: "Dhaka",
    district: "",
    area: "",
    address: "",
  });

  const [preferredContact, setPreferredContact] = useState<
    "Phone" | "Email" | "WhatsApp"
  >("Phone");

  const [preferredTime, setPreferredTime] = useState<
    "Any time" | "Morning" | "Afternoon" | "Evening"
  >("Any time");

  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    if (name.startsWith("address.")) {
      const addressField = name.split(".")[1];
      setAddress((prev) => ({ ...prev, [addressField]: value }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + (item.discountedPrice || item.price) * item.quantity,
    0,
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!agreeToTerms) {
      alert("Please agree to the terms and conditions");
      return;
    }

    // Prepare payload according to API schema
    const payload = {
      userId: user?.id || "guest-user-id", // You'll need to handle guest users
      addressId:
        address.district && address.area && address.address
          ? undefined // Address will be created separately if needed
          : undefined,

      customerName: form.customerName,
      customerEmail: form.customerEmail,
      customerPhone: form.customerPhone,

      message: form.message,
      preferredContact: preferredContact,
      preferredTime: preferredTime,

      items: cartItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        // message per item is optional, you can add if needed
      })),
    };

    try {
      await createInquiry(payload).unwrap();
      dispatch(clearCart());
      router.push("/inquiry/success");
    } catch (error) {
      console.error(error);
      alert("Failed to send inquiry");
    }
  };

  const isFormValid = () => {
    return (
      form.customerName &&
      form.customerEmail &&
      form.customerPhone &&
      form.message &&
      agreeToTerms
    );
  };

  const contactMethods = [
    { id: "Phone", label: "Phone Call", icon: Phone },
    { id: "Email", label: "Email", icon: Mail },
    { id: "WhatsApp", label: "WhatsApp", icon: MessageSquare },
  ];

  const timeSlots = [
    { id: "Any time", label: "Any Time", icon: Clock },
    { id: "Morning", label: "Morning (9AM-12PM)", icon: Calendar },
    { id: "Afternoon", label: "Afternoon (12PM-5PM)", icon: Clock3 },
    { id: "Evening", label: "Evening (5PM-8PM)", icon: Sparkle },
  ];

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="bg-white rounded-2xl shadow-sm p-12 max-w-md mx-auto">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-8">
              Add some products to your cart before sending an inquiry
            </p>
            <Button onClick={() => router.push("/products")} size="lg">
              Browse Products
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Cart
        </button>

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
              <MessageSquare className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Product Inquiry
              </h1>
              <p className="text-gray-600 mt-1">
                Get detailed information about your selected products
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* LEFT COLUMN - Inquiry Form */}
          <div className="space-y-6">
            {/* Contact Information */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Contact Information
                  </h2>
                  <p className="text-sm text-gray-500">How can we reach you?</p>
                </div>
                {form.customerName &&
                  form.customerEmail &&
                  form.customerPhone && (
                    <Badge className="ml-auto bg-emerald-50 text-emerald-700 border-emerald-200">
                      <CheckCircle className="mr-1 h-3 w-3" />
                      Complete
                    </Badge>
                  )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      name="customerName"
                      required
                      placeholder="John Doe"
                      value={form.customerName}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      name="customerEmail"
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={form.customerEmail}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="customerPhone"
                    required
                    placeholder="+880 1XXXXXXXXX"
                    value={form.customerPhone}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all"
                  />
                </div>

                {/* Address Section (Optional) */}
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <h3 className="font-medium text-gray-900">
                      Delivery Address (Optional)
                    </h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                        <Building className="h-4 w-4 text-gray-400" />
                        District
                      </label>
                      <select
                        name="address.district"
                        value={address.district}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all"
                      >
                        <option value="">Select District</option>
                        <option value="Dhaka">Dhaka</option>
                        <option value="Chittagong">Chittagong</option>
                        <option value="Khulna">Khulna</option>
                        <option value="Rajshahi">Rajshahi</option>
                        <option value="Sylhet">Sylhet</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        Area / Thana
                      </label>
                      <input
                        name="address.area"
                        placeholder="Enter your area"
                        value={address.area}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all"
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                        <Home className="h-4 w-4 text-gray-400" />
                        Full Address
                      </label>
                      <textarea
                        name="address.address"
                        rows={2}
                        placeholder="House no., Road no., Building name"
                        value={address.address}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Preferred Contact Method */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Preferred Contact Method
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {contactMethods.map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPreferredContact(method.id as any)}
                        className={`flex items-center justify-center gap-2 rounded-lg border-2 px-3 py-3 text-sm font-medium transition-all ${
                          preferredContact === method.id
                            ? "border-purple-500 bg-purple-50 text-purple-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        <method.icon className="h-4 w-4" />
                        <span className="hidden sm:inline">{method.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Preferred Time */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Preferred Contact Time
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setPreferredTime(slot.id as any)}
                        className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm transition-all ${
                          preferredTime === slot.id
                            ? "border-purple-500 bg-purple-50 text-purple-700"
                            : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        <slot.icon className="h-4 w-4" />
                        <span className="hidden sm:inline">{slot.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-gray-400" />
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us what you'd like to know about these products (pricing, availability, specifications, bulk orders, etc.)"
                    value={form.message}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100 transition-all resize-none"
                  />
                </div>

                {/* Terms Agreement */}
                <div className="flex items-start gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                  />
                  <label htmlFor="terms" className="text-xs text-gray-600">
                    I agree to the{" "}
                    <a
                      href="/terms"
                      className="text-purple-600 hover:underline"
                    >
                      Terms & Conditions
                    </a>{" "}
                    and{" "}
                    <a
                      href="/privacy"
                      className="text-purple-600 hover:underline"
                    >
                      Privacy Policy
                    </a>
                  </label>
                </div>
              </form>
            </div>

            {/* Additional Information */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl border border-purple-100 p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <HelpCircle className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    What happens next?
                  </h3>
                  <p className="text-sm text-gray-600">
                    Our team will review your inquiry and get back to you within
                    24-48 hours with detailed information about the products,
                    pricing, and availability.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Products Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-xl sticky top-8">
              {/* Header */}
              <div className="border-b border-gray-100 bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">
                    Products Summary
                  </h2>
                  <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                    {totalItems} item{totalItems !== 1 ? "s" : ""}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  Review the products you're inquiring about
                </p>
              </div>

              {/* Products List */}
              <div className="max-h-96 overflow-y-auto p-6">
                <div className="space-y-4">
                  {cartItems.map((item) => {
                    const price = item.discountedPrice || item.price;

                    return (
                      <div
                        key={item.id}
                        className="flex gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                      >
                        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                          <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-purple-600 text-xs font-bold text-white flex items-center justify-center">
                            {item.quantity}
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 line-clamp-2 text-sm">
                            {item.name}
                          </h4>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-sm text-gray-500">
                              ৳{price.toFixed(2)} each
                            </span>
                            <span className="font-semibold text-gray-900">
                              ৳{(price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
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
                      {totalItems}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-gray-600">
                      <ShoppingBag className="h-4 w-4 text-gray-400" />
                      Unique Products
                    </span>
                    <span className="font-semibold text-gray-900">
                      {cartItems.length}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-gray-600">
                      <MessageSquare className="h-4 w-4 text-gray-400" />
                      Contact Via
                    </span>
                    <span className="font-semibold text-gray-900">
                      {preferredContact}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-gray-600">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      Preferred Time
                    </span>
                    <span className="font-semibold text-gray-900">
                      {preferredTime}
                    </span>
                  </div>

                  <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">
                      Estimated Value
                    </span>
                    <span className="text-2xl font-bold text-gray-900">
                      ৳{totalPrice.toFixed(2)}
                    </span>
                  </div>

                  {/* Response Time */}
                  <div className="rounded-lg bg-gradient-to-r from-purple-50 to-indigo-50 p-4">
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-purple-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Expected Response Time
                        </p>
                        <p className="text-sm text-purple-700">
                          Within 24-48 hours
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    size="lg"
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                    onClick={handleSubmit}
                    disabled={isLoading || !isFormValid()}
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center">
                        <span className="mr-2">Sending...</span>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      </span>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Submit Inquiry
                      </>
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
                        <Globe className="h-5 w-5 text-purple-600 mb-1" />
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
                        <Truck className="h-5 w-5 text-purple-600 mb-1" />
                        <span className="text-xs font-medium text-gray-700">
                          Worldwide
                        </span>
                        <span className="text-xs text-gray-500">Shipping</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Need Help Section */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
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
                  className="border-purple-200 text-purple-700 hover:bg-purple-50"
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Live Chat
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InquiryPage;
