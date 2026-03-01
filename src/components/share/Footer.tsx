// components/EcommerceFooter.tsx
"use client";

import {
  ShoppingBag,
  Headphones,
  Mail,
  Phone,
  Truck,
  Shield,
  RefreshCw,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  MessageCircle,
  HelpCircle,
  Users,
  FileText,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const shopLinks = [
    { name: "All Products", href: "/products" },
    { name: "New Arrivals", href: "/new-arrivals" },
    { name: "Best Sellers", href: "/best-sellers" },
    { name: "Sale & Clearance", href: "/sale" },
    { name: "Featured Collections", href: "/collections" },
    { name: "Gift Cards", href: "/gift-cards" },
    { name: "Shop by Category", href: "/categories" },
    { name: "Trending Now", href: "/trending" },
  ];

  const customerCareLinks = [
    { name: "Contact Us", href: "/contact" },
    { name: "Help Center", href: "/help" },
    { name: "Order Tracking", href: "/track-order" },
    { name: "Returns & Exchanges", href: "/returns" },
    { name: "Shipping Info", href: "/shipping" },
    { name: "Size Guide", href: "/size-guide" },
    { name: "Product Care", href: "/care" },
    { name: "FAQs", href: "/faq" },
  ];

  const aboutLinks = [
    { name: "Our Story", href: "/about" },
    { name: "Sustainability", href: "/sustainability" },
    { name: "Careers", href: "/careers" },
    { name: "Press", href: "/press" },
    { name: "Affiliate Program", href: "/affiliate" },
    { name: "Wholesale", href: "/wholesale" },
    { name: "Store Locations", href: "/stores" },
    { name: "Brand Guidelines", href: "/brand" },
  ];

  const policyLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
    { name: "Accessibility", href: "/accessibility" },
    { name: "Modern Slavery Act", href: "/modern-slavery" },
    { name: "Supply Chain", href: "/supply-chain" },
  ];

  const paymentMethods = [
    { name: "Visa", icon: "VISA" },
    { name: "Mastercard", icon: "MC" },
    { name: "American Express", icon: "AMEX" },
    { name: "PayPal", icon: "PP" },
    { name: "Apple Pay", icon: "AP" },
    { name: "Google Pay", icon: "GP" },
    { name: "Shop Pay", icon: "SP" },
    { name: "Klarna", icon: "KL" },
  ];

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Top Trust Bar */}
      <div className="border-b border-neutral-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary-500/20 rounded-xl">
                <Truck className="text-primary-400" size={24} />
              </div>
              <div>
                <div className="font-semibold">Free Shipping</div>
                <div className="text-sm text-neutral-400">
                  On orders over $50
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-success-500/20 rounded-xl">
                <RefreshCw className="text-success-400" size={24} />
              </div>
              <div>
                <div className="font-semibold">30-Day Returns</div>
                <div className="text-sm text-neutral-400">
                  Hassle-free returns
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-secondary-500/20 rounded-xl">
                <Shield className="text-secondary-400" size={24} />
              </div>
              <div>
                <div className="font-semibold">Secure Payment</div>
                <div className="text-sm text-neutral-400">
                  100% safe checkout
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-warning-500/20 rounded-xl">
                <Headphones className="text-warning-400" size={24} />
              </div>
              <div>
                <div className="font-semibold">24/7 Support</div>
                <div className="text-sm text-neutral-400">
                  Dedicated support team
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Logo & Newsletter */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-primary-500 rounded-lg">
                  <ShoppingBag className="text-white" size={24} />
                </div>
                <span className="text-2xl font-bold">Olym</span>
              </div>
              <p className="text-neutral-400 mb-6 max-w-md">
                Your premier destination for quality products and exceptional
                service. We're committed to providing the best shopping
                experience.
              </p>
            </div>

            {/* Newsletter */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Mail size={18} />
                Stay Updated
              </h3>
              <p className="text-sm text-neutral-400 mb-4">
                Subscribe to get special offers, free giveaways, and
                once-in-a-lifetime deals.
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors"
                >
                  Subscribe
                </button>
              </form>
              {isSubscribed && (
                <p className="text-success-400 text-sm mt-2">
                  ✓ Thank you for subscribing!
                </p>
              )}
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
              <div className="flex gap-4">
                {[
                  { icon: Facebook, href: "#", label: "Facebook" },
                  { icon: Instagram, href: "#", label: "Instagram" },
                  { icon: Twitter, href: "#", label: "Twitter" },
                  { icon: Youtube, href: "#", label: "YouTube" },
                  { icon: Linkedin, href: "#", label: "LinkedIn" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="p-3 bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <ShoppingBag size={18} />
              Shop
            </h3>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <HelpCircle size={18} />
              Customer Care
            </h3>
            <ul className="space-y-3">
              {customerCareLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About & Policies */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Users size={18} />
                About Us
              </h3>
              <ul className="space-y-3">
                {aboutLinks.slice(0, 4).map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2 group"
                    >
                      <ChevronRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <FileText size={18} />
                Policies
              </h3>
              <ul className="space-y-3">
                {policyLinks.slice(0, 4).map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2 group"
                    >
                      <ChevronRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-12 border-t border-neutral-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-neutral-800 rounded-lg">
                <Phone className="text-primary-400" size={20} />
              </div>
              <div>
                <div className="font-semibold mb-2">Call Us</div>
                <div className="text-neutral-400">1-800-OLYM</div>
                <div className="text-sm text-neutral-500">
                  Mon-Fri 9am-9pm EST
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-neutral-800 rounded-lg">
                <Mail className="text-primary-400" size={20} />
              </div>
              <div>
                <div className="font-semibold mb-2">Email Us</div>
                <div className="text-neutral-400">support@olym.com</div>
                <div className="text-sm text-neutral-500">
                  Response within 2 hours
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-neutral-800 rounded-lg">
                <MessageCircle className="text-primary-400" size={20} />
              </div>
              <div>
                <div className="font-semibold mb-2">Live Chat</div>
                <div className="text-neutral-400">Chat Now</div>
                <div className="text-sm text-neutral-500">24/7 available</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-neutral-800">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Payment Methods */}
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-neutral-400 text-sm">We Accept:</span>
              <div className="flex flex-wrap gap-2">
                {paymentMethods.map((method) => (
                  <div
                    key={method.name}
                    className="px-3 py-1.5 bg-neutral-800 rounded text-xs font-medium"
                  >
                    {method.icon}
                  </div>
                ))}
              </div>
            </div>

            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-neutral-400 text-sm">
                © {new Date().getFullYear()} Olym. All rights reserved.
              </p>
            </div>

            {/* Store Certifications */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <Shield size={12} />
                SSL Secure
              </div>
              <div className="w-6 h-6 bg-neutral-800 rounded-full flex items-center justify-center">
                <span className="text-xs">✓</span>
              </div>
            </div>
          </div>

          {/* Mobile App Links */}
          <div className="mt-8 pt-8 border-t border-neutral-800 text-center">
            <p className="text-neutral-400 text-sm mb-4">
              Shop on the go with our app
            </p>
            <div className="flex justify-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors">
                <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                  <span className="text-black font-bold text-xs">A</span>
                </div>
                <div className="text-left">
                  <div className="text-xs text-neutral-400">
                    Download on the
                  </div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors">
                <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                  <span className="text-black font-bold text-xs">G</span>
                </div>
                <div className="text-left">
                  <div className="text-xs text-neutral-400">Get it on</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 p-3 bg-primary-500 text-white rounded-full shadow-lg hover:bg-primary-600 transition-colors z-50"
        aria-label="Back to top"
      >
        <ChevronRight className="rotate-270" size={20} />
      </button>
    </footer>
  );
};

export default Footer;
