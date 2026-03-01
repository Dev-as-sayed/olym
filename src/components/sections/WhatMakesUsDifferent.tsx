// components/WhatMakesUsDifferent.tsx
"use client";

import {
  Sparkles,
  Palette,
  Ruler,
  Heart,
  Award,
  Zap,
  CheckCircle,
  TrendingUp,
  Factory,
  Cog,
  Shield,
  Wrench,
  Package,
  Globe,
  Hammer,
  Gem,
  Recycle,
  Clock,
  Users,
  Target,
  Cpu,
} from "lucide-react";
import { useState } from "react";

const WhatMakesUsDifferent = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const differentiators = [
    {
      icon: Factory,
      title: "State-of-the-Art Facility",
      description:
        "6,000m² manufacturing facility with advanced automation and precision engineering.",
      details: [
        "Fully integrated production lines",
        "ISO 9001 certified processes",
        "Real-time quality monitoring",
        "Continuous improvement culture",
      ],
      color: "from-amber-500 to-amber-600",
      stats: "99.8% production accuracy",
    },
    {
      icon: Cog,
      title: "Turnkey Solutions",
      description:
        "Complete integration from water treatment to palletizing systems.",
      details: [
        "Custom design & engineering",
        "End-to-end project management",
        "Seamless system integration",
        "Single-source responsibility",
      ],
      color: "from-blue-500 to-cyan-500",
      stats: "500+ successful projects",
    },
    {
      icon: Shield,
      title: "Uncompromising Quality",
      description:
        "Rigorous testing protocols at every stage of manufacturing.",
      details: [
        "Multi-point inspection system",
        "Performance validation testing",
        "Material certification",
        "Lifetime support commitment",
      ],
      color: "from-emerald-500 to-green-500",
      stats: "99.7% client satisfaction",
    },
    {
      icon: Globe,
      title: "Global Service Network",
      description: "Comprehensive after-sales support across 30+ countries.",
      details: [
        "24/7 technical support",
        "On-site service engineers",
        "Spare parts availability",
        "Remote diagnostics",
      ],
      color: "from-purple-500 to-pink-500",
      stats: "2-hour response time",
    },
    {
      icon: Recycle,
      title: "Sustainable Manufacturing",
      description: "Eco-conscious processes with zero-waste initiatives.",
      details: [
        "95% waste recycled",
        "Energy-efficient systems",
        "Water conservation",
        "Green packaging",
      ],
      color: "from-teal-500 to-emerald-500",
      stats: "40% energy reduction",
    },
    {
      icon: Users,
      title: "Expert Engineering Team",
      description:
        "Dedicated R&D and engineering professionals with decades of experience.",
      details: [
        "In-house design engineers",
        "Continuous training",
        "Industry certifications",
        "Collaborative approach",
      ],
      color: "from-orange-500 to-red-500",
      stats: "100+ skilled professionals",
    },
  ];

  const comparisonData = [
    {
      feature: "Manufacturing Facility",
      us: "6,000m² Integrated",
      others: "Outsourced",
    },
    {
      feature: "Quality Control",
      us: "Multi-point Testing",
      others: "Sample Testing",
    },
    {
      feature: "Customization",
      us: "Fully Customizable",
      others: "Limited Options",
    },
    { feature: "After-Sales Support", us: "24/7 Global", others: "9-5 Local" },
    {
      feature: "Project Timeline",
      us: "Guaranteed Delivery",
      others: "Subject to Delay",
    },
    {
      feature: "Sustainability",
      us: "Zero-Waste Goal",
      others: "Minimal Focus",
    },
    {
      feature: "R&D Investment",
      us: "40% Revenue Reinvested",
      others: "Minimal R&D",
    },
    {
      feature: "Certifications",
      us: "ISO 9001, CE",
      others: "Basic Compliance",
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Consultation & Design",
      description: "Understanding requirements and creating custom solutions",
      icon: Palette,
    },
    {
      step: "02",
      title: "Engineering & Prototyping",
      description: "Precision design with 3D modeling and testing",
      icon: Cpu,
    },
    {
      step: "03",
      title: "Manufacturing & Assembly",
      description: "State-of-the-art production with quality control",
      icon: Factory,
    },
    {
      step: "04",
      title: "Installation & Training",
      description: "On-site setup and operator training",
      icon: Wrench,
    },
    {
      step: "05",
      title: "Ongoing Support",
      description: "24/7 technical assistance and maintenance",
      icon: Shield,
    },
    {
      step: "06",
      title: "Continuous Improvement",
      description: "Regular upgrades and optimization",
      icon: TrendingUp,
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background with industrial pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/50 via-white to-amber-100/50 dark:from-neutral-950 dark:via-neutral-900 dark:to-amber-950/30">
        {/* Industrial grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1.5px 1.5px, #b45309 1.5px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        {/* Metallic floating elements */}
        <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-amber-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full text-sm font-medium mb-6">
            <Award size={16} />
            Competitive Advantage
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 dark:text-amber-300 mb-6">
            What Makes Us{" "}
            <span className="bg-gradient-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent">
              Different
            </span>
          </h2>
          <p className="text-lg text-amber-700 dark:text-amber-400">
            Discover why global beverage manufacturers choose us as their
            trusted partner
          </p>
        </div>

        {/* Main Differentiators Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeFeature === index;

            return (
              <div
                key={index}
                className="relative group"
                onMouseEnter={() => {
                  setHoveredCard(index);
                  setActiveFeature(index);
                }}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Card */}
                <div
                  className={`
                  relative h-full p-8 rounded-3xl transition-all duration-500
                  ${
                    isActive
                      ? "bg-gradient-to-br from-amber-500/10 to-amber-600/5 backdrop-blur-xl shadow-2xl scale-[1.02]"
                      : "bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm shadow-lg hover:shadow-xl"
                  }
                  border ${isActive ? "border-amber-500/50" : "border-amber-200 dark:border-amber-800"}
                `}
                >
                  {/* Icon */}
                  <div
                    className={`
                    relative mb-6 p-4 rounded-2xl w-16 h-16 flex items-center justify-center
                    bg-gradient-to-br ${item.color} text-white
                    transition-all duration-500 group-hover:scale-110 ${isActive ? "scale-110" : ""}
                    shadow-lg
                  `}
                  >
                    <Icon size={28} />
                    {/* Metallic sheen */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/30 to-transparent" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-3">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-amber-700 dark:text-amber-400 mb-6">
                    {item.description}
                  </p>

                  {/* Details (shown on hover/active) */}
                  <div
                    className={`
                    space-y-2 transition-all duration-300 overflow-hidden
                    ${isActive ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}
                  `}
                  >
                    {item.details.map((detail, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600" />
                        <span className="text-sm text-amber-600 dark:text-amber-400">
                          {detail}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div
                    className={`flex items-center gap-2 mt-6 transition-all duration-300 ${isActive ? "opacity-100" : "opacity-0"}`}
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-semibold text-amber-600 dark:text-amber-400">
                      {item.stats}
                    </span>
                  </div>

                  {/* Active indicator */}
                  {isActive && (
                    <div className="absolute top-4 right-4">
                      <div className="p-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600">
                        <CheckCircle className="text-white" size={16} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Background glow */}
                <div
                  className={`
                  absolute inset-0 rounded-3xl bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10
                  blur-xl transition-opacity duration-500 -z-10
                  ${isActive ? "opacity-10" : ""}
                `}
                />
              </div>
            );
          })}
        </div>

        {/* Comparison Section */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold text-amber-800 dark:text-amber-300 mb-4">
              Olym-Pack vs.{" "}
              <span className="text-amber-400 dark:text-amber-600">
                Conventional Suppliers
              </span>
            </h3>
            <p className="text-lg text-amber-700 dark:text-amber-400">
              See how our comprehensive approach outperforms standard industry
              practices
            </p>
          </div>

          <div className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm rounded-3xl overflow-hidden border border-amber-200 dark:border-amber-800 shadow-xl">
            {/* Header */}
            <div className="grid grid-cols-3 gap-6 p-6 border-b border-amber-200 dark:border-amber-800 bg-gradient-to-r from-amber-500/5 to-amber-600/5">
              <div className="font-bold text-amber-800 dark:text-amber-300">
                Feature
              </div>
              <div className="font-bold text-amber-600 dark:text-amber-400">
                Olym-Pack
              </div>
              <div className="font-bold text-amber-500 dark:text-amber-600">
                Others
              </div>
            </div>

            {/* Comparison rows */}
            <div className="divide-y divide-amber-200 dark:divide-amber-800">
              {comparisonData.map((row, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 gap-6 p-6 hover:bg-amber-50 dark:hover:bg-amber-950/30 transition-colors"
                >
                  <div className="font-medium text-amber-800 dark:text-amber-300">
                    {row.feature}
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-emerald-500" size={18} />
                    <span className="font-semibold text-amber-700 dark:text-amber-400">
                      {row.us}
                    </span>
                  </div>
                  <div className="text-amber-600 dark:text-amber-500">
                    {row.others}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Process Excellence */}
        <div className="bg-gradient-to-r from-amber-600/10 via-amber-500/5 to-amber-600/10 rounded-3xl p-12 mb-16 border border-amber-200 dark:border-amber-800">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-amber-800 dark:text-amber-300 mb-6">
                Our{" "}
                <span className="text-amber-600 dark:text-amber-400">
                  Turnkey Process
                </span>
              </h3>
              <p className="text-lg text-amber-700 dark:text-amber-400 mb-8">
                From initial consultation to ongoing support, we provide
                comprehensive solutions that ensure seamless implementation and
                optimal performance.
              </p>
              <button className="px-8 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white font-semibold rounded-xl hover:from-amber-700 hover:to-amber-600 transition-all shadow-lg">
                Request Consultation
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {processSteps.slice(0, 4).map((process, index) => {
                const Icon = process.icon;
                return (
                  <div
                    key={index}
                    className="p-6 rounded-2xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm border border-amber-200 dark:border-amber-800 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-2xl font-bold text-amber-500">
                        {process.step}
                      </div>
                      <Icon className="text-amber-500" size={20} />
                    </div>
                    <h4 className="font-bold text-amber-800 dark:text-amber-300 mb-2">
                      {process.title}
                    </h4>
                    <p className="text-sm text-amber-700 dark:text-amber-400">
                      {process.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Additional process steps */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            {processSteps.slice(4).map((process, index) => {
              const Icon = process.icon;
              return (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm border border-amber-200 dark:border-amber-800 hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-2xl font-bold text-amber-500">
                      {process.step}
                    </div>
                    <Icon className="text-amber-500" size={20} />
                  </div>
                  <h4 className="font-bold text-amber-800 dark:text-amber-300 mb-2">
                    {process.title}
                  </h4>
                  <p className="text-sm text-amber-700 dark:text-amber-400">
                    {process.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatMakesUsDifferent;
