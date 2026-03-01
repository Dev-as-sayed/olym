// components/OrderSupportHelp.tsx
"use client";

import {
  Package,
  RefreshCw,
  CreditCard,
  HelpCircle,
  Ruler,
  Truck,
  AlertCircle,
  Factory,
  Cog,
  Wrench,
  Headphones,
  FileText,
  Calendar,
  Shield,
  Clock,
} from "lucide-react";
import { useState } from "react";

const OrderSupportHelp = () => {
  const [activeHelp, setActiveHelp] = useState(0);

  const supportTopics = [
    {
      icon: Factory,
      title: "Equipment Installation",
      description: "Guidance for setup and installation of your machinery",
      color: "from-amber-500 to-amber-600",
      steps: [
        "Review installation manual provided",
        "Schedule on-site technician visit",
        "Complete pre-installation checklist",
        "Commissioning and testing",
      ],
    },
    {
      icon: Wrench,
      title: "Maintenance & Service",
      description: "Preventive maintenance and repair services",
      color: "from-blue-500 to-cyan-500",
      steps: [
        "Schedule regular maintenance",
        "Access maintenance guides",
        "Order genuine spare parts",
        "Remote diagnostics available",
      ],
    },
    {
      icon: Cog,
      title: "Technical Support",
      description: "Expert assistance for operational issues",
      color: "from-emerald-500 to-green-500",
      steps: [
        "Contact technical support line",
        "Provide equipment serial number",
        "Describe issue in detail",
        "Receive troubleshooting guidance",
      ],
    },
    {
      icon: Package,
      title: "Spare Parts Ordering",
      description: "Order genuine replacement parts",
      color: "from-purple-500 to-pink-500",
      steps: [
        "Identify part number from manual",
        "Check parts availability",
        "Place order with part reference",
        "Express shipping available",
      ],
    },
    {
      icon: Calendar,
      title: "Warranty Claims",
      description: "File and track warranty requests",
      color: "from-orange-500 to-red-500",
      steps: [
        "Verify warranty coverage",
        "Submit claim documentation",
        "Include proof of purchase",
        "Track claim status online",
      ],
    },
    {
      icon: FileText,
      title: "Technical Documentation",
      description: "Manuals, specs, and engineering drawings",
      color: "from-indigo-500 to-violet-500",
      steps: [
        "Access online documentation portal",
        "Download CAD drawings",
        "View operation manuals",
        "Request custom specifications",
      ],
    },
  ];

  const quickLinks = [
    {
      icon: Headphones,
      label: "24/7 Support Line",
      value: "+86 (512) 1234-5678",
    },
    { icon: Clock, label: "Response Time", value: "Within 2 hours" },
    { icon: Shield, label: "Warranty Status", value: "Check Coverage" },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-amber-50/50 to-white dark:from-neutral-950 dark:to-neutral-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full text-sm font-medium mb-4">
              <Headphones size={16} />
              After-Sales Support
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 dark:text-amber-300 mb-4">
              Technical & Order Support
            </h2>
            <p className="text-lg text-amber-700 dark:text-amber-400 max-w-2xl mx-auto">
              Need assistance with your equipment? Our technical support team is
              ready to help with installation, maintenance, and parts.
            </p>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {quickLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-neutral-900 border border-amber-200 dark:border-amber-800 hover:shadow-md transition-all"
                >
                  <div className="p-2 rounded-lg bg-amber-500/20">
                    <Icon className="text-amber-500" size={20} />
                  </div>
                  <div>
                    <div className="text-sm text-amber-600 dark:text-amber-400">
                      {link.label}
                    </div>
                    <div className="font-semibold text-amber-800 dark:text-amber-300">
                      {link.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Support Topics Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {supportTopics.map((topic, index) => {
              const Icon = topic.icon;
              const isActive = activeHelp === index;

              return (
                <div
                  key={index}
                  onClick={() => setActiveHelp(index)}
                  onMouseEnter={() => setActiveHelp(index)}
                  className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-br from-amber-500/20 to-amber-600/10 backdrop-blur-xl shadow-xl border-2 border-amber-500"
                      : "bg-white dark:bg-neutral-900 border border-amber-200 dark:border-amber-800 hover:shadow-lg hover:border-amber-300 dark:hover:border-amber-700"
                  }`}
                >
                  {/* Icon */}
                  <div
                    className={`mb-4 p-3 rounded-xl w-14 h-14 flex items-center justify-center bg-gradient-to-br ${topic.color} text-white transition-transform duration-300 ${isActive ? "scale-110" : ""} shadow-lg`}
                  >
                    <Icon size={24} />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-lg font-bold text-amber-800 dark:text-amber-300 mb-2">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-amber-700 dark:text-amber-400 mb-4">
                      {topic.description}
                    </p>
                  </div>

                  {/* Steps (shown on active) */}
                  {isActive && (
                    <div className="mt-4 pt-4 border-t border-amber-200 dark:border-amber-700">
                      <ul className="space-y-2">
                        {topic.steps.map((step, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2 text-sm text-amber-700 dark:text-amber-400"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Equipment Number Help */}
          <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 rounded-2xl p-8 border border-amber-200 dark:border-amber-800">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-amber-500/20">
                  <Factory className="text-amber-500" size={32} />
                </div>
                <div>
                  <div className="font-bold text-amber-800 dark:text-amber-300 text-lg">
                    Need Equipment Support?
                  </div>
                  <div className="text-sm text-amber-700 dark:text-amber-400">
                    Have your equipment serial number ready for faster
                    assistance. You can find it on the machine nameplate or in
                    your documentation.
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white font-semibold rounded-xl hover:from-amber-700 hover:to-amber-600 transition-all shadow-lg">
                  Register Equipment
                </button>
                <button className="px-6 py-3 bg-white dark:bg-neutral-900 border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-400 font-semibold rounded-xl hover:bg-amber-50 dark:hover:bg-amber-950/50 transition-colors">
                  View Service History
                </button>
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-6 pt-6 border-t border-amber-200 dark:border-amber-700">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <Clock className="text-amber-500" size={16} />
                  <span className="text-sm text-amber-700 dark:text-amber-400">
                    Support available 24/7 for emergencies
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Truck className="text-amber-500" size={16} />
                  <span className="text-sm text-amber-700 dark:text-amber-400">
                    Spare parts shipped within 24 hours
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Wrench className="text-amber-500" size={16} />
                  <span className="text-sm text-amber-700 dark:text-amber-400">
                    On-site service available worldwide
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Methods */}
          <div className="mt-8 text-center">
            <p className="text-amber-700 dark:text-amber-400">
              For immediate technical assistance:{" "}
              <a
                href="tel:+8651212345678"
                className="font-semibold text-amber-600 dark:text-amber-400 hover:underline"
              >
                +86 (512) 1234-5678
              </a>{" "}
              or{" "}
              <a
                href="mailto:support@olym-pak.com"
                className="font-semibold text-amber-600 dark:text-amber-400 hover:underline"
              >
                support@olym-pak.com
              </a>
            </p>
            <p className="text-sm text-amber-600 dark:text-amber-400 mt-2">
              For critical issues, our emergency support line is available 24/7
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderSupportHelp;
