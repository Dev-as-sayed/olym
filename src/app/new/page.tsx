"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import ProductDisplay from "@/components/products/ProductDisplay";
import { useGetNewArrivalsQuery } from "@/store/api/productApi";
import {
  Sparkles,
  Clock,
  ArrowRight,
  TrendingUp,
  ChevronRight,
  Calendar,
  Star,
  Award,
  Gem,
  Eye,
  Heart,
  ShoppingBag,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton ";

export default function NewPage() {
  const [timeframe, setTimeframe] = useState<"week" | "month" | "season">(
    "month",
  );
  const { data: products = [], isLoading } = useGetNewArrivalsQuery({
    limit: 12,
  });

  // Featured new arrival for hero section
  const featuredProduct = products[0];

  // Timeframe options
  const timeframeOptions = [
    { value: "week", label: "This Week", icon: Clock },
    { value: "month", label: "This Month", icon: Calendar },
    { value: "season", label: "New Season", icon: Sparkles },
  ];

  // Stats for new arrivals
  const stats = [
    {
      label: "Fresh Drops",
      value: products.length,
      icon: Sparkles,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Limited Editions",
      value: products.filter((p: any) => p.tags?.includes("limited")).length,
      icon: Award,
      color: "from-amber-500 to-orange-500",
    },
    {
      label: "Early Bird Discount",
      value: "20% OFF",
      icon: Clock,
      color: "from-emerald-500 to-teal-500",
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-neutral-900">
        {/* Hero Skeleton */}
        <div className="relative overflow-hidden bg-gradient-to-r from-primary-500/10 via-primary-400/5 to-primary-500/10 border-b border-neutral-200 dark:border-neutral-800">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="max-w-3xl mx-auto text-center">
              <Skeleton className="h-8 w-48 mx-auto mb-6" />
              <Skeleton className="h-16 w-full max-w-2xl mx-auto mb-4" />
              <Skeleton className="h-6 w-96 mx-auto mb-8" />
              <div className="flex justify-center gap-4">
                <Skeleton className="h-12 w-32" />
                <Skeleton className="h-12 w-32" />
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid Skeleton */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-square w-full rounded-2xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-neutral-900">
      {/* Hero Section with Animated Background */}
      <div className="relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 via-secondary-500/10 to-primary-500/10 animate-gradient-x"></div>

        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-secondary-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <Badge
              variant="outline"
              className="mb-6 border-primary-500/30 bg-primary-500/10 px-4 py-2 text-primary-600 dark:text-primary-400 animate-fade-in"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Just Landed
            </Badge>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
              <span className="bg-gradient-to-r from-primary-600 via-secondary-500 to-primary-600 bg-clip-text text-transparent bg-300% animate-gradient-x">
                Fresh Arrivals
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-8 max-w-2xl mx-auto animate-slide-up delay-100">
              Be the first to discover our newest collection. Hand-picked pieces
              that set the trends for the season.
            </p>

            {/* Timeframe Selector */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-12 animate-slide-up delay-200">
              {timeframeOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    onClick={() => setTimeframe(option.value as any)}
                    className={`
                      group relative px-6 py-3 rounded-full font-medium transition-all duration-300
                      flex items-center gap-2 overflow-hidden
                      ${
                        timeframe === option.value
                          ? "text-white"
                          : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                      }
                    `}
                  >
                    {/* Background with hover effect */}
                    <span
                      className={`
                        absolute inset-0 transition-all duration-300 rounded-full
                        ${
                          timeframe === option.value
                            ? "bg-gradient-to-r from-primary-500 to-secondary-500 scale-100"
                            : "bg-neutral-200 dark:bg-neutral-800 scale-100 group-hover:scale-105"
                        }
                      `}
                    />

                    {/* Content */}
                    <span className="relative z-10 flex items-center gap-2">
                      <Icon size={18} />
                      {option.label}
                    </span>

                    {/* Shine effect on active */}
                    {timeframe === option.value && (
                      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shine" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto animate-slide-up delay-300">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 hover:shadow-xl transition-all duration-300 group"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon size={24} />
                    </div>
                    <div className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
          >
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              className="fill-white dark:fill-neutral-900"
            />
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className=" bg-white mx-auto px-4 bg-transparent py-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 mb-2">
              <TrendingUp size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">
                Trending Now
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
              Latest Additions
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mt-2">
              Curated just for you. Fresh styles dropping every week.
            </p>
          </div>

          {/* View All Link */}
          <Link
            href="/shop?sort=newest"
            className="group flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold hover:gap-3 transition-all"
          >
            View All New Arrivals
            <ChevronRight
              className="transition-transform group-hover:translate-x-1"
              size={20}
            />
          </Link>
        </div>

        {/* Featured Product (if available) */}
        {featuredProduct && (
          <div className="mb-16 bg-gradient-to-r from-primary-500/5 via-secondary-500/5 to-primary-500/5 rounded-3xl p-8 border border-neutral-200 dark:border-neutral-800">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Featured Image */}
              <div className="relative aspect-square rounded-2xl overflow-hidden group">
                <Image
                  src={featuredProduct.images?.[0] || "/placeholder.jpg"}
                  alt={featuredProduct.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <Badge className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">
                  <Award className="mr-1 h-3 w-3" />
                  Featured New Arrival
                </Badge>
              </div>

              {/* Featured Content */}
              <div className="space-y-6">
                <Badge
                  variant="outline"
                  className="border-primary-500/30 bg-primary-500/10 text-primary-600 dark:text-primary-400"
                >
                  <Clock className="mr-1 h-3 w-3" />
                  Just Added
                </Badge>

                <h3 className="text-3xl font-bold text-neutral-900 dark:text-white">
                  {featuredProduct.name}
                </h3>

                <p className="text-lg text-neutral-600 dark:text-neutral-400">
                  {featuredProduct.description ||
                    "Experience the perfect blend of style and comfort with our newest arrival."}
                </p>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className={
                          i < 4
                            ? "fill-amber-400 text-amber-400"
                            : "text-neutral-300"
                        }
                      />
                    ))}
                    <span className="ml-2 text-sm text-neutral-600 dark:text-neutral-400">
                      (4.8 · 128 reviews)
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Button
                    size="lg"
                    className="group bg-primary-500 hover:bg-primary-600"
                  >
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Shop Now
                  </Button>
                  <Button variant="outline" size="lg" className="group">
                    <Eye className="mr-2 h-5 w-5" />
                    Quick View
                  </Button>
                </div>

                {/* Social Proof */}
                <div className="flex items-center gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 border-2 border-white dark:border-neutral-900"
                        />
                      ))}
                    </div>
                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      24 people viewing
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-red-500">
                    <Heart size={16} fill="currentColor" />
                    <span className="text-sm">98% love this</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <ProductDisplay
          products={products}
          view="grid"
          isLoading={isLoading}
          showCategory={true}
          showStats={true}
          showActions={true}
          className="min-h-125"
        />

        {/* Bottom CTA */}
        <div className=" py-4 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-100 dark:bg-neutral-800 rounded-full text-neutral-600 dark:text-neutral-400 mb-4">
            <Clock size={16} />
            <span>New items added every Monday</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              className="group bg-gradient-to-r from-primary-500 to-secondary-500 text-white"
            >
              <Bell className="mr-2 h-5 w-5" />
              Notify Me of New Arrivals
            </Button>
            <Button variant="outline" size="lg">
              <Calendar className="mr-2 h-5 w-5" />
              View Release Calendar
            </Button>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="py-5 bg-gradient-to-r from-primary-500/10 via-secondary-500/10 to-primary-500/10 border-t border-neutral-200 dark:border-neutral-800">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
              Be the First to Know
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 mb-8">
              Subscribe to get early access to new arrivals and exclusive
              previews.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <Button size="lg" className="whitespace-nowrap">
                Subscribe
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Add Bell icon since it's not imported
const Bell = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);
