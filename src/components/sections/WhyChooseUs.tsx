// components/WhyChooseUs.tsx
"use client";

import {
  Truck,
  RefreshCw,
  Shield,
  CreditCard,
  Award,
  Headphones,
  Leaf,
  Clock,
  Hammer,
  Gem,
  Sparkles,
  Droplets,
  Flame,
  Wrench,
  Factory,
  Palette,
} from "lucide-react";
import { useState } from "react";

const WhyChooseUs = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const features = [
    {
      icon: Hammer,
      title: "Master Artisans",
      description:
        "Each piece handcrafted by skilled artisans with 20+ years of experience in metalworking.",
      stats: "3rd generation craftsmen",
      color: "from-amber-600 to-amber-700",
      details: [
        "Traditional techniques",
        "Hand-hammered finishes",
        "Apprenticeship program",
      ],
    },
    {
      icon: Gem,
      title: "Premium Materials",
      description:
        "We use only the finest metals - pure copper, high-grade brass, and premium silicon bronze.",
      stats: "99.9% pure materials",
      color: "from-yellow-600 to-amber-600",
      details: [
        "Certified metal sources",
        "No fillers or alloys",
        "Ethically mined",
      ],
    },
    {
      icon: Shield,
      title: "Lifetime Guarantee",
      description:
        "Our metalwork is built to last generations. Full warranty against manufacturing defects.",
      stats: "100-year craftsmanship promise",
      color: "from-amber-700 to-orange-700",
      details: [
        "Anti-tarnish protection",
        "Structural integrity",
        "Finish preservation",
      ],
    },
    {
      icon: Droplets,
      title: "Tarnish-Resistant",
      description:
        "Special protective coating ensures your brass and copper pieces maintain their luster.",
      stats: "5x longer shine",
      color: "from-blue-600 to-cyan-600",
      details: [
        "Nano-coating technology",
        "Easy maintenance",
        "Food-safe sealants",
      ],
    },
    {
      icon: Flame,
      title: "Traditional Forging",
      description:
        "Each piece is forged using time-honored techniques that enhance metal density and beauty.",
      stats: "800°C precision forging",
      color: "from-orange-600 to-red-600",
      details: [
        "Heat-treated strength",
        "Grain structure optimization",
        "Traditional annealing",
      ],
    },
    {
      icon: Wrench,
      title: "Custom Restoration",
      description:
        "Expert restoration services for antique and heirloom metal pieces, regardless of origin.",
      stats: "500+ pieces restored",
      color: "from-stone-600 to-neutral-600",
      details: [
        "Patina preservation",
        "Structural repairs",
        "Museum-quality work",
      ],
    },
    {
      icon: Palette,
      title: "Custom Finishes",
      description:
        "Choose from polished, brushed, hammered, or antique patina finishes for your pieces.",
      stats: "12 unique finishes",
      color: "from-purple-600 to-violet-600",
      details: [
        "Custom patinas",
        "Matte to mirror polish",
        "Color-matched aging",
      ],
    },
    {
      icon: Leaf,
      title: "Sustainable Practices",
      description:
        "We recycle metal scraps and use eco-friendly packaging for all shipments.",
      stats: "95% waste recycled",
      color: "from-emerald-600 to-green-600",
      details: [
        "Zero-waste foundry",
        "Recycled packaging",
        "Carbon-neutral shipping",
      ],
    },
    {
      icon: Truck,
      title: "Secure Worldwide Shipping",
      description:
        "Specialized packaging ensures your metal pieces arrive pristine, anywhere in the world.",
      stats: "50+ countries served",
      color: "from-sky-600 to-blue-600",
      details: [
        "Custom foam inserts",
        "Insurance included",
        "Real-time tracking",
      ],
    },
  ];

  return (
    <section className="py-20 bg-linear-to-b from-amber-50/50 to-white dark:from-neutral-950 dark:to-neutral-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full text-sm font-medium mb-6">
            <Factory size={16} />
            Craftsmanship Since 1972
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6">
            Why Connoisseurs Choose{" "}
            <span className="bg-linear-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent">
              Our Metalwork
            </span>
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            For over five decades, we've perfected the art of metal crafting.
            Every piece carries our commitment to excellence, durability, and
            timeless beauty.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="relative group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`
                  relative bg-white dark:bg-neutral-900 border-2 border-amber-200 dark:border-amber-900/50 
                  rounded-2xl p-8 h-full transition-all duration-500
                  ${
                    hoveredIndex === index
                      ? "shadow-2xl scale-[1.02] border-amber-400 dark:border-amber-600"
                      : "shadow-lg hover:shadow-xl"
                  }
                `}
                >
                  {/* Icon with metal gradient */}
                  <div
                    className={`
                    relative mb-6 p-4 rounded-2xl w-16 h-16 flex items-center justify-center
                    bg-linear-to-br ${feature.color} text-white
                    transition-transform duration-500 group-hover:scale-110
                    shadow-lg
                  `}
                  >
                    <Icon size={28} />
                    {/* Metallic sheen effect */}
                    <div className="absolute inset-0 bg-linear-to-tr from-white/30 to-transparent rounded-2xl" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                    {feature.description}
                  </p>

                  {/* Stats with metal accent */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-2 h-2 bg-linear-to-r from-amber-500 to-amber-600 rounded-full animate-pulse" />
                    <span className="text-sm font-semibold text-amber-700 dark:text-amber-400">
                      {feature.stats}
                    </span>
                  </div>

                  {/* Details (Shown on hover) */}
                  <div
                    className={`
                    space-y-2 transition-all duration-300 overflow-hidden
                    ${hoveredIndex === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}
                  `}
                  >
                    {feature.details.map((detail, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                        <span className="text-sm text-neutral-600 dark:text-neutral-400">
                          {detail}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Hover Border Animation */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-amber-500/30 pointer-events-none transition-all duration-500" />
                </div>

                {/* Floating Shadow Effect */}
                <div
                  className={`
                  absolute inset-0 bg-linear-to-br ${feature.color} rounded-2xl 
                  opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 -z-10
                `}
                />
              </div>
            );
          })}
        </div>

        {/* Trust Badges - Metal Industry Metrics */}
        <div className="bg-white dark:bg-neutral-900 border-2 border-amber-200 dark:border-amber-900/50 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 dark:text-amber-400 mb-2">
                5K+
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Heirloom Pieces Created
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 dark:text-amber-400 mb-2">
                50+
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Master Artisans
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 dark:text-amber-400 mb-2">
                1972
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Established
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 dark:text-amber-400 mb-2">
                100%
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Handcrafted
              </div>
            </div>
          </div>
        </div>

        {/* Guarantee Banner - Metal Specific */}
        <div className="mt-16 bg-linear-to-r from-amber-700 via-amber-600 to-amber-700 rounded-3xl overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="flex-1 p-8 lg:p-12 text-white">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles size={32} className="text-white" />
                <span className="text-2xl font-bold">
                  The Metalworker's Promise
                </span>
              </div>
              <h3 className="text-3xl font-bold mb-4">
                Your Piece, Our Passion
              </h3>
              <p className="text-amber-100 mb-6">
                Every creation carries our signature and a lifetime of
                dedication to perfection. If your piece ever needs attention,
                our craftsmen are always here.
              </p>
              <button className="px-8 py-3 bg-white text-amber-700 font-semibold rounded-xl hover:bg-amber-50 transition-colors">
                View Our Craftsmanship
              </button>
            </div>
            <div className="lg:w-1/3 p-8 bg-black/20 backdrop-blur-sm">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Hammer className="text-white" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-white">
                      Lifetime Care
                    </div>
                    <div className="text-sm text-amber-100">
                      Free polishing service
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Shield className="text-white" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-white">
                      Authenticity Card
                    </div>
                    <div className="text-sm text-amber-100">
                      Certificate of origin
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <RefreshCw className="text-white" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-white">
                      Patina Evolution
                    </div>
                    <div className="text-sm text-amber-100">
                      Guide to natural aging
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Material Quality Badge */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center gap-4 px-6 py-3 bg-amber-100 dark:bg-amber-900/30 rounded-full">
            <Gem className="text-amber-600 dark:text-amber-400" size={20} />
            <span className="text-amber-800 dark:text-amber-300 font-medium">
              Certified • Premium Metals • Ethically Sourced
            </span>
            <Award className="text-amber-600 dark:text-amber-400" size={20} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
