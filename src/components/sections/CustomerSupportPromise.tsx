// components/CustomerSupportPromise.tsx
"use client";

import {
  Heart,
  Clock,
  MessageSquare,
  Shield,
  Award,
  Users,
  Headphones,
  Wrench,
  CheckCircle,
  Globe,
  Factory,
  Phone,
  Mail,
  FileText,
  Calendar,
} from "lucide-react";
import { useState } from "react";

const CustomerSupportPromise = () => {
  const [hoveredPromise, setHoveredPromise] = useState<number | null>(null);

  const promises = [
    {
      icon: Headphones,
      title: "24/7 Technical Support",
      description: "Round-the-clock assistance for critical issues",
      color: "from-amber-500 to-amber-600",
    },
    {
      icon: Clock,
      title: "4-Hour Response",
      description: "Guaranteed response time for all inquiries",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Wrench,
      title: "On-Site Service",
      description: "Engineers available for on-location support",
      color: "from-emerald-500 to-green-500",
    },
    {
      icon: Shield,
      title: "Extended Warranty",
      description: "Comprehensive coverage for your equipment",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Globe,
      title: "Global Coverage",
      description: "Support network across 30+ countries",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Factory,
      title: "Genuine Parts",
      description: "OEM-certified spare parts guaranteed",
      color: "from-indigo-500 to-violet-500",
    },
  ];

  const supportLevels = [
    {
      level: "Basic Support",
      features: ["Email support", "Documentation access", "Software updates"],
      response: "24 hours",
    },
    {
      level: "Premium Support",
      features: ["24/7 phone support", "On-site service", "Priority parts"],
      response: "4 hours",
    },
    {
      level: "Enterprise Support",
      features: ["Dedicated engineer", "Quarterly maintenance", "Training"],
      response: "2 hours",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-amber-50/50 to-white dark:from-neutral-950 dark:to-neutral-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full text-sm font-medium mb-4">
              <Shield size={16} />
              Our Service Commitment
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 dark:text-amber-300 mb-4">
              Customer Support Promise
            </h2>
            <p className="text-lg text-amber-700 dark:text-amber-400 max-w-3xl mx-auto">
              We stand behind every machine we deliver. Our comprehensive
              support network ensures your operations run smoothly, 24/7,
              anywhere in the world.
            </p>
          </div>

          {/* Support Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {[
              { value: "99.7%", label: "Uptime Guarantee" },
              { value: "4h", label: "Response Time" },
              { value: "24/7", label: "Technical Support" },
              { value: "500+", label: "Projects Supported" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-amber-600 dark:text-amber-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-amber-700 dark:text-amber-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Promise Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {promises.map((promise, index) => {
              const Icon = promise.icon;
              const isHovered = hoveredPromise === index;

              return (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredPromise(index)}
                  onMouseLeave={() => setHoveredPromise(null)}
                  className="relative group"
                >
                  <div
                    className={`relative p-6 rounded-2xl transition-all duration-300 h-full ${
                      isHovered
                        ? "bg-gradient-to-br from-amber-500/20 to-amber-600/10 backdrop-blur-xl shadow-xl border-2 border-amber-500"
                        : "bg-white dark:bg-neutral-900 border border-amber-200 dark:border-amber-800 hover:shadow-lg hover:border-amber-300 dark:hover:border-amber-700"
                    }`}
                  >
                    {/* Icon */}
                    <div
                      className={`mb-4 p-3 rounded-xl w-14 h-14 flex items-center justify-center bg-gradient-to-br ${promise.color} text-white transition-transform duration-300 ${isHovered ? "scale-110" : ""} shadow-lg`}
                    >
                      <Icon size={24} />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-bold text-amber-800 dark:text-amber-300 mb-2">
                      {promise.title}
                    </h3>
                    <p className="text-sm text-amber-700 dark:text-amber-400">
                      {promise.description}
                    </p>

                    {/* Hover effect */}
                    {isHovered && (
                      <div className="absolute top-3 right-3">
                        <CheckCircle className="text-amber-500" size={16} />
                      </div>
                    )}
                  </div>

                  {/* Background glow on hover */}
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${promise.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-300 -z-10`}
                  />
                </div>
              );
            })}
          </div>

          {/* Support Levels */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center text-amber-800 dark:text-amber-300 mb-8">
              Support Plans
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {supportLevels.map((level, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-amber-200 dark:border-amber-800 hover:shadow-lg transition-all"
                >
                  <h4 className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-4">
                    {level.level}
                  </h4>
                  <div className="mb-4">
                    <span className="text-sm text-amber-600 dark:text-amber-400">
                      Response time:
                    </span>
                    <div className="text-2xl font-bold text-amber-500">
                      {level.response}
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {level.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle
                          className="text-emerald-500 flex-shrink-0 mt-0.5"
                          size={16}
                        />
                        <span className="text-sm text-amber-700 dark:text-amber-400">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 rounded-3xl p-8 md:p-12 border border-amber-200 dark:border-amber-800">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/3 text-center">
                <div className="text-6xl text-amber-500/20 mb-4">"</div>
                <div className="text-4xl font-bold text-amber-600 dark:text-amber-400">
                  4.9/5
                </div>
                <div className="text-sm text-amber-700 dark:text-amber-400">
                  Technical Support Rating
                </div>
              </div>
              <div className="md:w-2/3">
                <p className="text-xl text-amber-800 dark:text-amber-300 italic mb-6">
                  "When our filling line went down at 2 AM, the Olym-Pack
                  support team responded within an hour and guided us through
                  the repair remotely. That's what I call true commitment to
                  customer success."
                </p>
                <div>
                  <div className="font-bold text-amber-900 dark:text-amber-300">
                    Michael Chen
                  </div>
                  <div className="text-sm text-amber-700 dark:text-amber-400">
                    Production Manager, BeverageCorp
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Channels */}
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-3 px-4 py-2 bg-amber-100 dark:bg-amber-900/50 rounded-full">
              <Phone className="text-amber-500" size={16} />
              <span className="text-amber-700 dark:text-amber-400">
                +86 (512) 1234-5678
              </span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-amber-100 dark:bg-amber-900/50 rounded-full">
              <Mail className="text-amber-500" size={16} />
              <span className="text-amber-700 dark:text-amber-400">
                support@olym-pak.com
              </span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-amber-100 dark:bg-amber-900/50 rounded-full">
              <Calendar className="text-amber-500" size={16} />
              <span className="text-amber-700 dark:text-amber-400">
                Schedule a call
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerSupportPromise;
