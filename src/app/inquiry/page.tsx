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
  AlertCircle,
  Globe,
  Sparkles,
  Shield,
  Clock,
  HelpCircle,
  ArrowLeft,
  CreditCard,
  Truck,
} from "lucide-react";

const InquiryPage = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector((state) => state.cart.cartItems);

  const [createInquiry, { isLoading }] = useCreateInquiryMutation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    message: "",
  });

  const [preferredContact, setPreferredContact] = useState<
    "email" | "phone" | "whatsapp"
  >("email");

  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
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

    const payload = {
      customer: {
        ...form,
        preferredContact,
      },
      products: cartItems.map((item) => ({
        productId: item.id,
        name: item.name,
        price: item.discountedPrice || item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      totalAmount: totalPrice,
      totalItems,
    };

    try {
      await createInquiry(payload).unwrap();

      dispatch(clearCart());

      // Show success message
      router.push("/inquiry/success");
    } catch (error) {
      console.error(error);
      alert("Failed to send inquiry");
    }
  };

  const isFormValid = () => {
    return (
      form.name && form.email && form.phone && form.message && agreeToTerms
    );
  };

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
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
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

          {/* Progress Steps */}
          <div className="mt-8">
            <div className="flex items-center justify-between max-w-2xl">
              <div className="flex items-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <span className="ml-2 text-sm font-medium text-gray-900">
                  Cart
                </span>
              </div>
              <div className="h-0.5 w-16 bg-blue-600 mx-2" />
              <div className="flex items-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                  2
                </div>
                <span className="ml-2 text-sm font-medium text-gray-900">
                  Inquiry
                </span>
              </div>
              <div className="h-0.5 w-16 bg-gray-200 mx-2" />
              <div className="flex items-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 text-gray-400">
                  3
                </div>
                <span className="ml-2 text-sm text-gray-500">Response</span>
              </div>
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
                {form.name && form.email && form.phone && (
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
                      name="name"
                      required
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      name="phone"
                      required
                      placeholder="+880 1XXXXXXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                      <Globe className="h-4 w-4 text-gray-400" />
                      Country
                    </label>
                    <input
                      name="country"
                      placeholder="Bangladesh"
                      value={form.country}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                </div>

                {/* Preferred Contact Method */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Preferred Contact Method
                  </label>
                  <div className="flex gap-3">
                    {[
                      { id: "email", label: "Email", icon: Mail },
                      { id: "phone", label: "Phone", icon: Phone },
                      {
                        id: "whatsapp",
                        label: "WhatsApp",
                        icon: MessageSquare,
                      },
                    ].map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() =>
                          setPreferredContact(
                            method.id as typeof preferredContact,
                          )
                        }
                        className={`flex-1 flex items-center justify-center gap-2 rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all ${
                          preferredContact === method.id
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                        }`}
                      >
                        <method.icon className="h-4 w-4" />
                        {method.label}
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
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                  />
                </div>

                {/* Terms Agreement */}
                <div className="flex items-start gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="terms" className="text-xs text-gray-600">
                    I agree to the{" "}
                    <a href="/terms" className="text-blue-600 hover:underline">
                      Terms & Conditions
                    </a>{" "}
                    and{" "}
                    <a
                      href="/privacy"
                      className="text-blue-600 hover:underline"
                    >
                      Privacy Policy
                    </a>
                  </label>
                </div>
              </form>
            </div>

            {/* Additional Information */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <HelpCircle className="w-5 h-5 text-blue-600" />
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
                              Unit Price: ৳{price.toFixed(2)}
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
                  <div className="rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 p-4">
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
                        <Truck className="h-5 w-5 text-emerald-600 mb-1" />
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
