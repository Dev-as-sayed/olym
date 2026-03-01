// components/BrandIntroduction.tsx
"use client";

import {
  Sparkles,
  Target,
  Heart,
  Shield,
  Award,
  Users,
  Globe,
  Star,
} from "lucide-react";
import { useState } from "react";

const BrandIntroduction = () => {
  const [activeStat, setActiveStat] = useState<number | null>(null);

  const coreValues = [
    {
      icon: Target,
      title: "Purpose-Driven",
      description: "Every design serves a purpose in your daily life",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Heart,
      title: "People-First",
      description: "Created with real people and real needs in mind",
      color: "from-rose-500 to-pink-500",
    },
    {
      icon: Shield,
      title: "Quality-Centric",
      description: "Uncompromising standards in every detail",
      color: "from-emerald-500 to-green-500",
    },
    {
      icon: Globe,
      title: "Globally Minded",
      description: "Designed for diverse lifestyles worldwide",
      color: "from-purple-500 to-violet-500",
    },
  ];

  const brandStats = [
    { number: "10K+", label: "Happy Customers", icon: Users },
    { number: "50+", label: "Countries Served", icon: Globe },
    { number: "4.8★", label: "Average Rating", icon: Star },
    { number: "2020", label: "Established", icon: Award },
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background with subtle texture */}
      <div className="absolute inset-0 bg-linear-to-b from-white via-neutral-50 to-white dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950">
        {/* Abstract pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-500 rounded-full mix-blend-multiply filter blur-3xl" />
        </div>

        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-linear(90deg,transparent_98%,rgba(0,0,0,0.03)_100%),linear-linear(180deg,transparent_98%,rgba(0,0,0,0.03)_100%)] bg-[size:60px_60px] dark:bg-[linear-linear(90deg,transparent_98%,rgba(255,255,255,0.03)_100%),linear-linear(180deg,transparent_98%,rgba(255,255,255,0.03)_100%)]" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full text-sm font-medium mb-8">
            <Sparkles size={16} />
            Welcome to Our World
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8">
            <span className="block text-neutral-900 dark:text-white mb-3">
              Redefining
            </span>
            <span className="bg-linear-to-r from-primary-600 via-secondary-500 to-primary-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-linear">
              Everyday Style
            </span>
          </h1>

          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Where comfort meets confidence, and quality becomes a lifestyle
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left Column - Main Content */}
          <div className="space-y-10">
            {/* Introduction Text */}
            <div className="space-y-8">
              <div className="relative pl-8">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-linear-to-b from-primary-500 via-secondary-500 to-transparent" />

                <div className="space-y-6">
                  <p className="text-2xl md:text-3xl text-neutral-800 dark:text-neutral-200 leading-relaxed">
                    We are a modern fashion brand dedicated to delivering
                    high-quality clothing, footwear, and lifestyle essentials.
                  </p>

                  <p className="text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    Our collections are designed for comfort, durability, and
                    effortless style — perfect for everyday wear and special
                    moments alike.
                  </p>

                  <p className="text-xl text-neutral-700 dark:text-neutral-300 leading-relaxed font-medium">
                    We believe fashion should be accessible, reliable, and
                    confidently worn by everyone.
                  </p>
                </div>
              </div>
            </div>

            {/* Brand Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {brandStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    onMouseEnter={() => setActiveStat(index)}
                    onMouseLeave={() => setActiveStat(null)}
                    className={`text-center p-4 rounded-2xl transition-all duration-300 ${
                      activeStat === index
                        ? "bg-linear-to-br from-white/90 to-white/40 dark:from-neutral-900/90 dark:to-neutral-900/40 backdrop-blur-xl shadow-lg scale-105"
                        : "bg-white/70 dark:bg-neutral-900/70 backdrop-blur-sm border border-neutral-200/50 dark:border-neutral-700/50"
                    }`}
                  >
                    <div
                      className={`mb-3 transition-colors ${
                        activeStat === index
                          ? "text-primary-500"
                          : "text-neutral-600 dark:text-neutral-400"
                      }`}
                    >
                      <Icon size={24} className="mx-auto" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Core Values */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mb-8">
              Built on{" "}
              <span className="text-primary-600 dark:text-primary-400">
                Core Values
              </span>
            </h3>

            <div className="space-y-6">
              {coreValues.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="group relative">
                    <div className="relative p-6 rounded-2xl bg-linear-to-br from-white/80 to-white/40 dark:from-neutral-900/80 dark:to-neutral-900/40 backdrop-blur-sm border border-neutral-200/50 dark:border-neutral-700/50 hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-start gap-4">
                        {/* Icon */}
                        <div
                          className={`p-3 rounded-xl bg-linear-to-br ${value.color} text-white transition-transform duration-300 group-hover:scale-110`}
                        >
                          <Icon size={24} />
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                            {value.title}
                          </h4>
                          <p className="text-neutral-600 dark:text-neutral-400">
                            {value.description}
                          </p>
                        </div>
                      </div>

                      {/* Hover Border Effect */}
                      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary-500/20 pointer-events-none transition-all duration-300" />
                    </div>

                    {/* Background Glow */}
                    <div
                      className={`absolute inset-0 rounded-2xl bg-linear-to-br ${value.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-300 -z-10`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Brand Promise */}
        <div className="mb-24">
          <div className="bg-linear-to-r from-primary-500/5 via-white/50 to-secondary-500/5 dark:from-primary-500/10 dark:via-neutral-900/50 dark:to-secondary-500/10 rounded-3xl p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mb-6">
                  Our{" "}
                  <span className="text-primary-600 dark:text-primary-400">
                    Promise
                  </span>{" "}
                  to You
                </h3>
                <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
                  We commit to creating fashion that not only looks good but
                  feels right — products that become trusted companions in your
                  daily life, designed with care and crafted with purpose.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="px-8 py-3 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-colors">
                    Discover Our Collections
                  </button>
                  <button className="px-8 py-3 bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 font-semibold rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
                    Meet Our Team
                  </button>
                </div>
              </div>

              {/* Promise Highlights */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  {
                    title: "Sustainable",
                    description: "Eco-conscious materials & practices",
                    color: "text-emerald-500",
                  },
                  {
                    title: "Inclusive",
                    description: "Designed for all body types",
                    color: "text-blue-500",
                  },
                  {
                    title: "Timeless",
                    description: "Style that lasts beyond trends",
                    color: "text-purple-500",
                  },
                  {
                    title: "Reliable",
                    description: "Consistent quality & service",
                    color: "text-amber-500",
                  },
                ].map((highlight, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-2xl bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border border-white/50 dark:border-neutral-700/50"
                  >
                    <div
                      className={`text-2xl font-bold ${highlight.color} mb-2`}
                    >
                      {highlight.title}
                    </div>
                    <div className="text-sm text-neutral-600 dark:text-neutral-400">
                      {highlight.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Brand Evolution */}
        <div className="text-center">
          <div className="inline-flex flex-col items-center gap-8 max-w-2xl mx-auto">
            <div className="p-4 rounded-full bg-linear-to-br from-primary-500/10 to-secondary-500/10">
              <Sparkles className="text-primary-500" size={48} />
            </div>

            <div>
              <h3 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">
                More Than Fashion — A Movement
              </h3>
              <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-8">
                We're building a community around conscious consumption, quality
                craftsmanship, and authentic self-expression through style.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-4 py-2 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full text-sm font-medium">
                Quality Craftsmanship
              </div>
              <div className="px-4 py-2 bg-secondary-500/10 text-secondary-600 dark:text-secondary-400 rounded-full text-sm font-medium">
                Modern Design
              </div>
              <div className="px-4 py-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full text-sm font-medium">
                Sustainable Future
              </div>
              <div className="px-4 py-2 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium">
                Inclusive Community
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating dots */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-linear-to-br from-primary-500/20 to-secondary-500/20"
            style={{
              width: `${12 * 8 + 4}px`,
              height: `${12 * 8 + 4}px`,
              left: `${12 * 100}%`,
              top: `${12 * 100}%`,
              animation: `float ${12 * 20 + 10}s infinite ease-in-out`,
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default BrandIntroduction;
