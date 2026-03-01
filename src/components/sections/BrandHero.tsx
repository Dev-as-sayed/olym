// components/BrandHero.tsx
"use client";

import {
  ArrowRight,
  ChevronDown,
  Sparkles,
  CheckCircle,
  Star,
  Hammer,
  Gem,
  Award,
  Clock,
  Shield,
  Flame,
  Droplets,
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import section_bg from "@/assets/brand-hero.png";

const BrandHero = () => {
  const [loaded, setLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setLoaded(true);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const features = [
    { icon: Gem, text: "Premium Metals" },
    { icon: Hammer, text: "Master Artisans" },
    { icon: Flame, text: "Traditional Forging" },
  ];

  const metalFinishes = [
    { name: "Polished Brass", color: "from-yellow-400 to-amber-600" },
    { name: "Antique Copper", color: "from-orange-600 to-red-700" },
    { name: "Bronze Patina", color: "from-amber-700 to-stone-700" },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with enhanced gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-50/95 via-amber-50/85 to-transparent dark:from-neutral-950/95 dark:via-neutral-950/85" />
        <div className="absolute inset-0">
          <Image
            src={section_bg}
            alt="Artisan Metal Craft - Traditional brass and copper work"
            fill
            className="object-cover scale-105"
            style={{
              transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
              transition: "transform 0.3s ease-out",
            }}
            priority
            sizes="100vw"
          />
        </div>
        {/* Enhanced gradient overlay with metal tones */}
        <div className="absolute inset-0 bg-gradient-to-r from-amber-100/20 via-amber-50/40 to-transparent dark:from-amber-950/70 dark:via-amber-900/50" />
      </div>

      {/* Glass Overlayer Elements with metallic sheen */}
      <div className="absolute inset-0">
        {/* Animated floating glass elements with metal gradients */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-amber-500/10 to-amber-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-tr from-amber-700/10 to-amber-800/5 rounded-full blur-3xl" />

        {/* Metallic grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_95%,rgba(245,158,11,0.1)_100%),linear-gradient(0deg,transparent_95%,rgba(245,158,11,0.1)_100%)] bg-[size:60px_60px] dark:bg-[linear-gradient(90deg,transparent_95%,rgba(245,158,11,0.1)_100%),linear-gradient(0deg,transparent_95%,rgba(245,158,11,0.1)_100%)]" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Content with Glass Effect */}
          <div
            className={`
            relative space-y-8 p-8 md:p-12 rounded-3xl backdrop-blur-xl
            bg-gradient-to-br from-amber-50/80 via-white/80 to-amber-50/80 dark:from-amber-950/70 dark:via-neutral-900/70 dark:to-amber-950/70
            border border-amber-200/50 dark:border-amber-800/50
            shadow-[0_8px_32px_0_rgba(217,119,6,0.1)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]
            transition-all duration-1000
            ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
          `}
          >
            {/* Metallic border effect */}
            <div className="absolute inset-0 rounded-3xl border border-amber-300/50 dark:border-amber-700/50 pointer-events-none" />

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-amber-500/50 rounded-tl-3xl" />
            <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-amber-500/50 rounded-tr-3xl" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-amber-500/50 rounded-bl-3xl" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-amber-500/50 rounded-br-3xl" />

            {/* Tagline with metallic badge */}
            <div className="flex items-center gap-3">
              <div className="w-16 h-px bg-gradient-to-r from-amber-500 to-transparent" />
              <div className="px-4 py-2 rounded-full backdrop-blur-sm bg-amber-500/10 dark:bg-amber-800/40 border border-amber-300/30 dark:border-amber-700/30">
                <span className="text-sm font-medium text-amber-700 dark:text-amber-400 uppercase tracking-wider flex items-center gap-2">
                  <Hammer size={14} />
                  Since 1972
                </span>
              </div>
            </div>

            {/* Headline with metal gradient */}
            <h1 className="text-5xl md:text-6xl lg:text-6xl font-bold">
              <span className="block text-amber-900 dark:text-amber-300 mb-3">
                Mastercraft in
              </span>
              <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                Premium Metals
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-xl text-amber-800 dark:text-amber-300 leading-relaxed">
              For five decades, we've perfected the art of metal crafting. Each
              piece tells a story of tradition, precision, and timeless beauty —
              forged by fire, finished by hand.
            </p>

            {/* Features list with metallic cards */}
            <div className="grid grid-cols-3 gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="relative p-4 rounded-2xl backdrop-blur-sm bg-gradient-to-br from-amber-500/10 to-amber-600/5 dark:from-amber-800/20 dark:to-amber-900/10 border border-amber-300/30 dark:border-amber-700/30 hover:scale-105 transition-transform duration-300"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-2 p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-600/20">
                        <Icon
                          className="text-amber-600 dark:text-amber-400"
                          size={20}
                        />
                      </div>
                      <span className="text-sm font-medium text-amber-800 dark:text-amber-300">
                        {feature.text}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Metal Finishes Preview */}
            <div className="flex items-center gap-4 pt-2">
              <span className="text-sm text-amber-600 dark:text-amber-400">
                Available in:
              </span>
              <div className="flex gap-2">
                {metalFinishes.map((finish, index) => (
                  <div
                    key={index}
                    className="group relative"
                    title={finish.name}
                  >
                    <div
                      className={`w-8 h-8 rounded-full bg-gradient-to-br ${finish.color} ring-2 ring-offset-2 ring-amber-200 dark:ring-amber-800 cursor-pointer hover:scale-110 transition-transform`}
                    />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 whitespace-nowrap text-xs bg-amber-900 text-white px-2 py-1 rounded">
                      {finish.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons with metallic finish */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/shop"
                className="group relative overflow-hidden inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl"
              >
                {/* Metallic button background */}
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-700 rounded-xl" />
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-amber-600/20 backdrop-blur-sm rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                {/* Shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                <span className="relative text-white font-semibold flex items-center gap-2">
                  <Hammer size={18} />
                  Explore Collection
                </span>
                <ArrowRight
                  className="relative group-hover:translate-x-2 transition-transform text-white"
                  size={20}
                />
              </Link>

              <Link
                href="/craftsmanship"
                className="group relative overflow-hidden inline-flex items-center justify-center px-8 py-4 rounded-xl"
              >
                {/* Glass button background */}
                <div className="absolute inset-0 bg-amber-500/10 dark:bg-amber-800/20 backdrop-blur-sm rounded-xl border border-amber-300/50 dark:border-amber-700/50" />
                <span className="relative text-amber-800 dark:text-amber-300 font-semibold group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors flex items-center gap-2">
                  <Award size={18} />
                  Our Craft
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column - Floating Metallic Elements */}
          <div className="relative hidden lg:block">
            {/* Large floating metal card */}
            <div className="absolute -top-12 right-8 w-80 p-8 rounded-3xl backdrop-blur-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 dark:from-amber-800/30 dark:to-amber-900/20 border border-amber-300/50 dark:border-amber-700/50 shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600">
                    <Award className="text-white" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-amber-900 dark:text-amber-300">
                      Heritage Craft
                    </div>
                    <div className="text-sm text-amber-700 dark:text-amber-400">
                      3rd generation artisans
                    </div>
                  </div>
                </div>
                <p className="text-amber-800 dark:text-amber-300">
                  "Each piece carries the soul of our craft — timeless,
                  authentic, and made to last generations."
                </p>
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="fill-amber-500 text-amber-500"
                      size={16}
                    />
                  ))}
                  <span className="text-sm text-amber-600 dark:text-amber-400 ml-2">
                    4.9/5
                  </span>
                </div>
              </div>
            </div>

            {/* Small floating metal card with stats */}
            <div className="absolute bottom-12 left-8 w-64 p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 dark:from-amber-800/30 dark:to-amber-900/20 border border-amber-300/50 dark:border-amber-700/50 shadow-xl">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-2">
                  5K+
                </div>
                <div className="text-sm text-amber-800 dark:text-amber-300 flex items-center justify-center gap-2">
                  <Gem size={16} />
                  Heirloom Pieces
                </div>
              </div>
            </div>

            {/* Rotating metallic element */}
            <div className="absolute top-1/2 left-1/4 w-32 h-32">
              <div className="w-full h-full rounded-full backdrop-blur-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/30 animate-spin-slow" />
            </div>

            {/* Additional floating badge */}
            <div className="absolute top-20 left-0 p-4 rounded-xl backdrop-blur-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-300/50">
              <div className="flex items-center gap-2">
                <Droplets className="text-amber-500" size={20} />
                <span className="text-sm text-amber-800 dark:text-amber-300">
                  Tarnish-Resistant
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Glass Overlay Gradient with metal tones */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-amber-50/80 via-amber-50/30 to-transparent dark:from-amber-950/80 dark:via-amber-950/30" />

      {/* Scroll Indicator with metallic finish */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="p-3 rounded-full backdrop-blur-xl bg-amber-500/20 dark:bg-amber-800/30 border border-amber-300/50 dark:border-amber-700/50 shadow-lg">
          <ChevronDown
            className="text-amber-600 dark:text-amber-400 animate-bounce"
            size={24}
          />
        </div>
      </div>

      {/* Floating Metallic Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full backdrop-blur-sm bg-amber-500/20 dark:bg-amber-700/30"
            style={{
              width: `${Math.random() * 60 + 20}px`,
              height: `${Math.random() * 60 + 20}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 10}s infinite ease-in-out ${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Add floating animation keyframes */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
      `}</style>
    </section>
  );
};

export default BrandHero;
