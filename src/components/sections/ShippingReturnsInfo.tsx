// components/ShippingReturnsInfo.tsx
"use client";

import {
  Truck,
  RefreshCw,
  Clock,
  Shield,
  ArrowRight,
  Package,
  Globe,
  Wrench,
  Factory,
  FileText,
  Headphones,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const ShippingReturnsInfo = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const shippingInfo = [
    {
      icon: Package,
      title: "Global Equipment Shipping",
      description: "Secure worldwide delivery for all machinery and components",
      details: [
        "Specialized crating for heavy equipment",
        "Door-to-door delivery service",
        "Customs clearance assistance",
        "Real-time shipment tracking",
        "Insurance included on all shipments",
      ],
      color: "from-amber-500 to-amber-600",
      stats: "30+ countries served",
    },
    {
      icon: Wrench,
      title: "Installation & Commissioning",
      description: "Professional on-site setup and training",
      details: [
        "Expert installation team",
        "Operator training included",
        "Performance testing",
        "Documentation handover",
        "Remote support during startup",
      ],
      color: "from-blue-500 to-cyan-500",
      stats: "100% successful commissioning",
    },
    {
      icon: RefreshCw,
      title: "Warranty & Returns Policy",
      description: "Comprehensive coverage for your equipment",
      details: [
        "Lifetime technical support",
        "2-year parts warranty",
        "Extended warranty available",
        "Easy claims process",
        "Genuine replacement parts",
      ],
      color: "from-emerald-500 to-green-500",
      stats: "98% satisfaction rate",
    },
    {
      icon: Clock,
      title: "Delivery Timelines",
      description: "Clear and realistic shipping schedules",
      details: [
        "Processing: 2-4 weeks custom build",
        "Air freight: 3-5 business days",
        "Sea freight: 4-6 weeks",
        "Express parts: 24-48 hours",
        "Project milestone tracking",
      ],
      color: "from-purple-500 to-pink-500",
      stats: "On-time delivery guarantee",
    },
  ];

  const shippingZones = [
    { region: "North America", time: "4-6 weeks", via: "Sea freight" },
    { region: "South America", time: "5-7 weeks", via: "Sea freight" },
    { region: "Africa", time: "4-6 weeks", via: "Sea freight" },
    { region: "Middle East", time: "3-5 weeks", via: "Sea/Air" },
    { region: "Asia Pacific", time: "2-4 weeks", via: "Land/Sea" },
    { region: "Europe", time: "4-6 weeks", via: "Sea freight" },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-amber-50/50 to-white dark:from-neutral-950 dark:to-neutral-900">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full text-sm font-medium mb-4">
              <Truck size={16} />
              Global Logistics & Support
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 dark:text-amber-300 mb-4">
              Shipping & Installation
            </h2>
            <p className="text-lg text-amber-700 dark:text-amber-400 max-w-2xl mx-auto">
              Complete logistics solutions for your equipment — from factory
              floor to your production line.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {shippingInfo.map((info, index) => {
              const Icon = info.icon;
              const isHovered = hoveredCard === index;

              return (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className="relative group"
                >
                  <div
                    className={`relative p-6 rounded-2xl transition-all duration-300 h-full ${
                      isHovered
                        ? "bg-gradient-to-br from-amber-500/20 to-amber-600/10 backdrop-blur-xl shadow-xl scale-[1.02] border-2 border-amber-500"
                        : "bg-white dark:bg-neutral-900 border border-amber-200 dark:border-amber-800 hover:shadow-lg hover:border-amber-300 dark:hover:border-amber-700"
                    }`}
                  >
                    {/* Icon */}
                    <div
                      className={`mb-4 p-3 rounded-xl w-14 h-14 flex items-center justify-center bg-gradient-to-br ${info.color} text-white transition-transform duration-300 ${isHovered ? "scale-110" : ""} shadow-lg`}
                    >
                      <Icon size={24} />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-bold text-amber-800 dark:text-amber-300 mb-2">
                      {info.title}
                    </h3>
                    <p className="text-sm text-amber-700 dark:text-amber-400 mb-4">
                      {info.description}
                    </p>

                    {/* Stats */}
                    {info.stats && (
                      <div className="mb-3 flex items-center gap-2">
                        <CheckCircle className="text-emerald-500" size={14} />
                        <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                          {info.stats}
                        </span>
                      </div>
                    )}

                    {/* Details (shown on hover) */}
                    <div
                      className={`space-y-2 transition-all duration-300 overflow-hidden ${
                        isHovered ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="pt-2 border-t border-amber-200 dark:border-amber-700">
                        {info.details.map((detail, i) => (
                          <div key={i} className="flex items-start gap-2 py-1">
                            <div className="w-1.5 h-1.5 mt-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 flex-shrink-0" />
                            <span className="text-xs text-amber-700 dark:text-amber-400">
                              {detail}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hover indicator */}
                    <div className="absolute top-3 right-3">
                      <div
                        className={`text-xs font-medium px-2 py-1 rounded-full transition-opacity ${
                          isHovered ? "opacity-100" : "opacity-0"
                        } bg-amber-500/20 text-amber-600 dark:text-amber-400`}
                      >
                        More details
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Shipping Zones Table */}
          <div className="mb-12 bg-white dark:bg-neutral-900 rounded-2xl border border-amber-200 dark:border-amber-800 overflow-hidden">
            <div className="p-6 border-b border-amber-200 dark:border-amber-800 bg-gradient-to-r from-amber-500/5 to-amber-600/5">
              <div className="flex items-center gap-3">
                <Globe className="text-amber-500" size={24} />
                <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300">
                  Estimated Shipping Times by Region
                </h3>
              </div>
            </div>
            <div className="divide-y divide-amber-200 dark:divide-amber-800">
              {shippingZones.map((zone, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 gap-4 p-4 hover:bg-amber-50 dark:hover:bg-amber-950/30 transition-colors"
                >
                  <div className="font-medium text-amber-800 dark:text-amber-300">
                    {zone.region}
                  </div>
                  <div className="text-amber-700 dark:text-amber-400">
                    {zone.time}
                  </div>
                  <div className="text-amber-600 dark:text-amber-400">
                    {zone.via}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-amber-50 dark:bg-amber-950/30 border-t border-amber-200 dark:border-amber-800">
              <p className="text-sm text-amber-700 dark:text-amber-400 flex items-center gap-2">
                <AlertCircle size={16} className="text-amber-500" />
                Times are estimates and may vary based on customs clearance and
                local conditions
              </p>
            </div>
          </div>

          {/* Installation & Training CTA */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 rounded-2xl p-6 border border-amber-200 dark:border-amber-800">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-amber-500/20">
                  <Wrench className="text-amber-500" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-2">
                    On-Site Installation Available
                  </h3>
                  <p className="text-sm text-amber-700 dark:text-amber-400 mb-4">
                    Our engineering team can travel to your facility for
                    professional installation, commissioning, and operator
                    training.
                  </p>
                  <Link
                    href="/installation-services"
                    className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-400 font-medium hover:gap-3 transition-all"
                  >
                    Learn about installation
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-emerald-500/10 to-green-500/10 rounded-2xl p-6 border border-emerald-200 dark:border-emerald-800">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/20">
                  <Shield className="text-emerald-500" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-emerald-800 dark:text-emerald-300 mb-2">
                    Extended Warranty Options
                  </h3>
                  <p className="text-sm text-emerald-700 dark:text-emerald-400 mb-4">
                    Protect your investment with our comprehensive warranty
                    packages, including preventive maintenance and priority
                    support.
                  </p>
                  <Link
                    href="/warranty"
                    className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium hover:gap-3 transition-all"
                  >
                    View warranty plans
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-amber-600/10 to-amber-500/10 rounded-2xl p-8 border border-amber-200 dark:border-amber-800">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-amber-500/20">
                  <Headphones className="text-amber-500" size={32} />
                </div>
                <div>
                  <div className="font-bold text-amber-800 dark:text-amber-300 text-lg">
                    Need Logistics Assistance?
                  </div>
                  <div className="text-sm text-amber-700 dark:text-amber-400">
                    Our supply chain team can help with shipping coordination
                    and customs documentation
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white font-semibold rounded-xl hover:from-amber-700 hover:to-amber-600 transition-all shadow-lg"
                >
                  Contact Logistics Team
                  <ArrowRight
                    className="group-hover:translate-x-1 transition-transform"
                    size={20}
                  />
                </Link>
                <Link
                  href="/quote"
                  className="group flex items-center gap-3 px-6 py-3 bg-white dark:bg-neutral-900 border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-400 font-semibold rounded-xl hover:bg-amber-50 dark:hover:bg-amber-950/50 transition-colors"
                >
                  Request Shipping Quote
                </Link>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center text-sm text-amber-600 dark:text-amber-400">
            <p>
              All shipments are fully insured and include real-time tracking.
              For urgent parts delivery, express air freight options are
              available.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShippingReturnsInfo;
