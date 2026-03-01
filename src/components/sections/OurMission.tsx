// components/OurMission.tsx
"use client";

import {
  Target,
  Shield,
  Globe,
  Heart,
  CheckCircle,
  TrendingUp,
  Factory,
  Cog,
  Award,
  Users,
  Wrench,
  Hammer,
  Gem,
  Package,
  Truck,
  Headphones,
  Recycle,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import missionImage from "@/assets/mession.png";

const OurMission = () => {
  const [activePromise, setActivePromise] = useState(0);

  const promises = [
    {
      icon: Factory,
      title: "Manufacturing Excellence",
      description: "State-of-the-art 6,000m² facility with advanced automation",
      stats: "20+ years expertise",
      color: "from-amber-500 to-amber-600",
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Rigorous testing at every stage of production",
      stats: "99.8% quality score",
      color: "from-emerald-500 to-green-500",
    },
    {
      icon: Globe,
      title: "Global Partnership",
      description: "Trusted by clients in 30+ countries worldwide",
      stats: "30+ countries",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Wrench,
      title: "Turnkey Solutions",
      description: "Complete integration from design to installation",
      stats: "500+ projects",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Dedicated R&D, engineering, and support staff",
      stats: "100+ professionals",
      color: "from-orange-500 to-amber-500",
    },
    {
      icon: Recycle,
      title: "Sustainable Practices",
      description: "Eco-friendly processes and responsible manufacturing",
      stats: "95% waste recycled",
      color: "from-teal-500 to-emerald-500",
    },
  ];

  const milestones = [
    { year: "2003", achievement: "Company founded in Zhangjiagang" },
    { year: "2010", achievement: "Expanded to 6,000m² facility" },
    { year: "2015", achievement: "First international export" },
    { year: "2018", achievement: "R&D center established" },
    { year: "2024", achievement: "30+ countries served" },
  ];

  const qualityMetrics = [
    {
      label: "Manufacturing Precision",
      value: "99.9%",
      icon: Cog,
      color: "from-amber-500 to-amber-600",
    },
    {
      label: "Equipment Reliability",
      value: "98.5%",
      icon: Shield,
      color: "from-emerald-500 to-green-500",
    },
    {
      label: "Client Satisfaction",
      value: "97%",
      icon: Heart,
      color: "from-red-500 to-pink-500",
    },
    {
      label: "On-Time Delivery",
      value: "96%",
      icon: Truck,
      color: "from-blue-500 to-cyan-500",
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background with industrial pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 via-white to-amber-100/50 dark:from-neutral-950 dark:via-neutral-900 dark:to-amber-950/30">
        {/* Abstract shapes with metallic tones */}
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-amber-600/10 rounded-full blur-3xl" />

        {/* Industrial grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #b45309 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full text-sm font-medium mb-6">
            <Target size={16} />
            Purpose & Direction
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 dark:text-amber-300 mb-6">
            Our{" "}
            <span className="bg-gradient-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent">
              Mission
            </span>
          </h2>
          <p className="text-lg text-amber-700 dark:text-amber-400">
            Engineering excellence in beverage packaging solutions worldwide
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left Column - Image with Overlay Content */}
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative aspect-square rounded-3xl overflow-hidden group border-2 border-amber-200 dark:border-amber-800">
              {/* Image */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-200 to-amber-300 dark:from-amber-800 dark:to-amber-900">
                <Image
                  src={missionImage}
                  fill
                  alt="Our Manufacturing Facility"
                  className="object-cover w-full h-full"
                />
              </div>

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 via-amber-900/20 to-transparent" />

              {/* Floating Badge */}
              <div className="absolute top-6 left-6">
                <div className="px-4 py-2 bg-amber-500/20 backdrop-blur-sm border border-amber-400/30 rounded-full">
                  <span className="text-sm font-medium text-amber-100">
                    Since 2003
                  </span>
                </div>
              </div>

              {/* Facility Stats Overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-black/30 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                    <div className="text-white text-xl font-bold">6,000m²</div>
                    <div className="text-amber-200 text-xs">
                      Manufacturing Space
                    </div>
                  </div>
                  <div className="bg-black/30 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                    <div className="text-white text-xl font-bold">30+</div>
                    <div className="text-amber-200 text-xs">
                      Countries Served
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/10 transition-colors duration-500" />
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-12 -right-12 w-64 p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-amber-500/90 to-amber-600/90 border border-amber-400/50 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/20">
                  <TrendingUp className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">200+</div>
                  <div className="text-sm text-amber-100">
                    Projects Completed
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline Progress */}
            <div className="mt-20">
              <div className="flex items-center justify-between text-sm text-amber-700 dark:text-amber-400 mb-4">
                <span>Our Journey</span>
                <span>20+ Years of Excellence</span>
              </div>
              <div className="h-2 bg-amber-200 dark:bg-amber-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full w-4/5" />
              </div>
              <div className="flex justify-between mt-4">
                {milestones.map((milestone, index) => (
                  <div key={index} className="text-center">
                    <div className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                      {milestone.year}
                    </div>
                    <div className="text-xs text-amber-600 dark:text-amber-400 mt-1 max-w-20">
                      {milestone.achievement}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Mission Content */}
          <div className="space-y-10">
            {/* Mission Statement */}
            <div className="space-y-8">
              <div className="relative p-8 rounded-3xl bg-gradient-to-br from-amber-500/10 via-white to-amber-500/5 dark:from-amber-900/30 dark:via-neutral-900 dark:to-amber-900/20 backdrop-blur-sm border border-amber-200 dark:border-amber-800">
                <div className="absolute -top-4 left-8 px-6 py-2 bg-gradient-to-r from-amber-600 to-amber-500 text-white font-semibold rounded-full flex items-center gap-2">
                  <Factory size={16} />
                  Our Mission
                </div>

                <div className="pt-4 space-y-6">
                  <p className="text-2xl text-amber-800 dark:text-amber-300 leading-relaxed font-medium">
                    To provide innovative, reliable, and comprehensive packaging
                    solutions that enable beverage manufacturers worldwide to
                    achieve operational excellence.
                  </p>

                  <p className="text-xl text-amber-700 dark:text-amber-400 leading-relaxed">
                    We integrate R&D, manufacturing, and after-sales service to
                    deliver turnkey solutions from concept to production.
                  </p>
                </div>
              </div>

              {/* Vision Statement */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 to-amber-600/10 border border-amber-300 dark:border-amber-700">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-amber-500/20">
                    <Globe
                      className="text-amber-600 dark:text-amber-400"
                      size={24}
                    />
                  </div>
                  <h4 className="text-xl font-bold text-amber-800 dark:text-amber-300">
                    Our Vision
                  </h4>
                </div>
                <p className="text-amber-700 dark:text-amber-400">
                  To become the global leader in beverage packaging solutions,
                  recognized for technological innovation, uncompromising
                  quality, and lasting partnerships with clients across every
                  continent.
                </p>
              </div>
            </div>

            {/* Our Promises */}
            <div>
              <h3 className="text-2xl font-bold text-amber-800 dark:text-amber-300 mb-8">
                Our{" "}
                <span className="text-amber-600 dark:text-amber-400">
                  Commitments
                </span>{" "}
                to You
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                {promises.slice(0, 4).map((promise, index) => {
                  const Icon = promise.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => setActivePromise(index)}
                      className={`relative p-6 rounded-2xl text-left transition-all duration-300 ${
                        activePromise === index
                          ? "bg-gradient-to-br from-amber-500/20 to-amber-600/20 backdrop-blur-sm border-2 border-amber-500 shadow-lg"
                          : "bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border border-amber-200 dark:border-amber-800 hover:border-amber-500"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-3 rounded-xl transition-colors ${
                            activePromise === index
                              ? `bg-gradient-to-br ${promise.color} text-white`
                              : "bg-amber-100 dark:bg-amber-900/50 text-amber-600"
                          }`}
                        >
                          <Icon size={24} />
                        </div>
                        <div className="flex-1">
                          <h4
                            className={`font-bold mb-2 ${
                              activePromise === index
                                ? "text-amber-800 dark:text-amber-300"
                                : "text-amber-800 dark:text-amber-300"
                            }`}
                          >
                            {promise.title}
                          </h4>
                          <p className="text-sm text-amber-600 dark:text-amber-400 mb-2">
                            {promise.description}
                          </p>
                          <div className="text-xs font-medium text-amber-500 dark:text-amber-400">
                            {promise.stats}
                          </div>
                        </div>
                        {activePromise === index && (
                          <div className="p-1 rounded-full bg-amber-500">
                            <CheckCircle className="text-white" size={16} />
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Quality Commitment Section */}
        <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-amber-600/10 dark:from-amber-900/30 dark:via-neutral-900 dark:to-amber-900/30 rounded-3xl p-12 mb-16 border border-amber-200 dark:border-amber-800">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-amber-500" size={32} />
                <h3 className="text-2xl font-bold text-amber-800 dark:text-amber-300">
                  Quality{" "}
                  <span className="text-amber-600 dark:text-amber-400">
                    Standards
                  </span>
                </h3>
              </div>
              <p className="text-amber-700 dark:text-amber-400">
                Every piece of equipment undergoes rigorous testing and quality
                control to ensure peak performance and longevity.
              </p>
            </div>

            <div className="md:col-span-2">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {qualityMetrics.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className="text-center p-4 rounded-2xl bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border border-amber-200 dark:border-amber-800"
                    >
                      <Icon className="text-amber-500 w-6 h-6 mx-auto mb-2" />
                      <div
                        className={`text-2xl font-bold bg-gradient-to-br ${item.color} bg-clip-text text-transparent mb-1`}
                      >
                        {item.value}
                      </div>
                      <div className="text-xs font-medium text-amber-700 dark:text-amber-400">
                        {item.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurMission;
