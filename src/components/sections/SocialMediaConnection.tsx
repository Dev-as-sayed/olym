// components/SocialMediaConnection.tsx
"use client";

import {
  Instagram,
  Facebook,
  Users,
  Twitter,
  Youtube,
  Heart,
  Share2,
  TrendingUp,
  ChevronRight,
  Linkedin,
  MessageCircle,
  QrCode,
} from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const SocialMediaConnection = () => {
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);
  const [showWechatQR, setShowWechatQR] = useState(false);

  const socialMedia = [
    {
      platform: "LinkedIn",
      icon: Linkedin,
      handle: "Olym-Pak Machinery",
      followers: "15K+",
      description: "Industry news & B2B updates",
      color: "from-blue-600 to-blue-700",
      gradient: "bg-gradient-to-br from-blue-600 to-blue-700",
      url: "https://linkedin.com/company/olym-pak",
    },
    {
      platform: "YouTube",
      icon: Youtube,
      handle: "Olym-Pak TV",
      followers: "8K+",
      description: "Machine demos & tutorials",
      color: "from-red-500 to-red-600",
      gradient: "bg-gradient-to-br from-red-500 to-red-600",
      url: "https://youtube.com/@olympak",
    },
    {
      platform: "Twitter",
      icon: Twitter,
      handle: "@OlymPak",
      followers: "5K+",
      description: "Company updates & announcements",
      color: "from-sky-500 to-blue-400",
      gradient: "bg-gradient-to-br from-sky-500 to-blue-400",
      url: "https://twitter.com/olympak",
    },
    {
      platform: "Facebook",
      icon: Facebook,
      handle: "Olym-Pak",
      followers: "12K+",
      description: "Community & events",
      color: "from-blue-500 to-blue-600",
      gradient: "bg-gradient-to-br from-blue-500 to-blue-600",
      url: "https://facebook.com/olympak",
    },
    {
      platform: "WeChat",
      icon: MessageCircle,
      handle: "OlymPak_Official",
      followers: "25K+",
      description: "Chinese market & instant support",
      color: "from-green-500 to-emerald-600",
      gradient: "bg-gradient-to-br from-green-500 to-emerald-600",
      url: "#",
      hasQR: true,
    },
    {
      platform: "Instagram",
      icon: Instagram,
      handle: "@olympak_machinery",
      followers: "7K+",
      description: "Behind the scenes & facility tours",
      color: "from-pink-500 to-rose-500",
      gradient: "bg-gradient-to-br from-pink-500 to-rose-500",
      url: "https://instagram.com/olympak",
    },
  ];

  const features = [
    { icon: TrendingUp, text: "Industry insights & market trends" },
    { icon: Users, text: "B2B networking opportunities" },
    { icon: Share2, text: "New product announcements" },
    { icon: Heart, text: "Customer success stories" },
  ];

  const b2bFeatures = [
    "Equipment demonstration videos",
    "Technical webinar announcements",
    "Industry event invitations",
    "Exclusive white papers",
    "Live Q&A with engineers",
    "Early access to new models",
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-amber-50/50 to-white dark:from-neutral-950 dark:to-neutral-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full text-sm font-medium mb-4">
              <Share2 size={16} />
              Connect With Us
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 dark:text-amber-300 mb-4">
              Follow Our Journey
            </h2>
            <p className="text-lg text-amber-700 dark:text-amber-400 max-w-2xl mx-auto">
              Stay updated with the latest machinery innovations, industry news,
              and company announcements across our social channels.
            </p>
          </div>

          {/* Social Media Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {socialMedia.map((social, index) => {
              const Icon = social.icon;
              const isHovered = hoveredSocial === index;

              return (
                <div key={index} className="relative">
                  <a
                    href={social.url}
                    target={social.hasQR ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    onMouseEnter={() => setHoveredSocial(index)}
                    onMouseLeave={() => setHoveredSocial(null)}
                    onClick={(e) => {
                      if (social.hasQR) {
                        e.preventDefault();
                        setShowWechatQR(true);
                      }
                    }}
                    className="group relative block"
                  >
                    <div
                      className={`relative p-6 rounded-2xl transition-all duration-300 ${
                        isHovered
                          ? "shadow-2xl scale-105"
                          : "shadow-lg hover:shadow-xl"
                      } ${social.gradient}`}
                    >
                      {/* Icon */}
                      <div className="mb-6 p-3 rounded-xl bg-white/20 backdrop-blur-sm w-14 h-14 flex items-center justify-center">
                        <Icon className="text-white" size={28} />
                      </div>

                      {/* Content */}
                      <div className="text-white">
                        <h3 className="text-xl font-bold mb-2">
                          {social.platform}
                        </h3>
                        <p className="text-white/90 font-medium mb-2">
                          {social.handle}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-white/80">
                            {social.followers} followers
                          </div>
                          <div
                            className={`p-1 rounded-lg bg-white/20 transition-transform duration-300 ${
                              isHovered ? "translate-x-1" : ""
                            }`}
                          >
                            <ChevronRight className="text-white" size={16} />
                          </div>
                        </div>
                      </div>

                      {/* Hover overlay */}
                      <div className="absolute inset-0 rounded-2xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Description tooltip */}
                    <div
                      className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-4 py-2 rounded-lg bg-amber-900 text-white text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20 ${
                        isHovered ? "" : "hidden"
                      }`}
                    >
                      {social.description}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-amber-900 rotate-45" />
                    </div>
                  </a>

                  {/* QR Code for WeChat */}
                  {social.platform === "WeChat" && showWechatQR && (
                    <div
                      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                      onClick={() => setShowWechatQR(false)}
                    >
                      <div
                        className="bg-white dark:bg-neutral-900 rounded-2xl p-8 max-w-sm w-full"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="text-center">
                          <div className="flex justify-end">
                            <button
                              onClick={() => setShowWechatQR(false)}
                              className="text-amber-500 hover:text-amber-600"
                            >
                              ✕
                            </button>
                          </div>
                          <MessageCircle className="text-green-500 w-16 h-16 mx-auto mb-4" />
                          <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-2">
                            Scan with WeChat
                          </h3>
                          <p className="text-amber-600 dark:text-amber-400 mb-6">
                            Follow us for instant support and updates
                          </p>

                          {/* QR Code Placeholder */}
                          <div className="w-48 h-48 mx-auto mb-6 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                            <QrCode className="text-white w-32 h-32" />
                          </div>

                          <p className="text-sm text-amber-600 dark:text-amber-400">
                            WeChat ID:{" "}
                            <span className="font-bold">OlymPak_Official</span>
                          </p>
                          <button
                            onClick={() => setShowWechatQR(false)}
                            className="mt-6 px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white rounded-xl hover:from-amber-700 hover:to-amber-600 transition-all"
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* B2B Features */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-center text-amber-800 dark:text-amber-300 mb-8">
              Why Connect With Us?
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                {b2bFeatures.slice(0, 3).map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-neutral-900 border border-amber-200 dark:border-amber-800"
                  >
                    <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-600/20">
                      <TrendingUp className="text-amber-500" size={20} />
                    </div>
                    <span className="text-amber-700 dark:text-amber-400">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                {b2bFeatures.slice(3).map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-neutral-900 border border-amber-200 dark:border-amber-800"
                  >
                    <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-600/20">
                      <Users className="text-amber-500" size={20} />
                    </div>
                    <span className="text-amber-700 dark:text-amber-400">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="bg-gradient-to-r from-amber-500/10 via-white/50 to-amber-600/10 dark:from-amber-900/30 dark:via-neutral-900 dark:to-amber-900/30 rounded-3xl p-8 border border-amber-200 dark:border-amber-800">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-amber-800 dark:text-amber-300 mb-4">
                  Subscribe to Industry Updates
                </h3>
                <p className="text-amber-700 dark:text-amber-400 mb-6">
                  Get technical insights, new product announcements, and
                  industry news delivered to your inbox monthly.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Business email"
                    className="flex-1 px-4 py-3 bg-white dark:bg-neutral-900 border border-amber-300 dark:border-amber-700 rounded-xl text-amber-900 dark:text-amber-300 placeholder-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <button className="px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white font-semibold rounded-xl hover:from-amber-700 hover:to-amber-600 transition-all shadow-lg whitespace-nowrap">
                    Subscribe
                  </button>
                </div>
                <p className="text-xs text-amber-500 dark:text-amber-400 mt-2">
                  We respect your privacy. Unsubscribe anytime.
                </p>
              </div>

              <div className="text-center">
                <div className="inline-flex flex-col items-center gap-4">
                  <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-300 dark:border-amber-700">
                    <Users className="text-amber-500" size={20} />
                    <span className="font-medium text-amber-800 dark:text-amber-300">
                      50K+ Professional Network
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400">
                    <span>🌏 Global community</span>
                    <span>•</span>
                    <span>🏭 B2B focused</span>
                    <span>•</span>
                    <span>📊 Industry insights</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Contact */}
          <div className="mt-8 text-center">
            <p className="text-amber-700 dark:text-amber-400">
              For business inquiries:{" "}
              <a
                href="mailto:marketing@olym-pak.com"
                className="text-amber-600 dark:text-amber-400 font-semibold hover:underline"
              >
                marketing@olym-pak.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialMediaConnection;
