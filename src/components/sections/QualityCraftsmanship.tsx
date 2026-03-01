// components/QualityCraftsmanship.tsx
"use client";

import {
  Gem,
  Eye,
  Scissors,
  Ruler,
  CheckCircle,
  Target,
  Shield,
  Clock,
  Award,
  Sparkles,
  Layers,
  Users,
  Factory,
  Cog,
  Hammer,
  Wrench,
  Flame,
  Droplets,
  Cpu,
  Gauge,
  Microscope,
  HardHat,
  Package,
  Zap,
} from "lucide-react";
import { useState } from "react";

const QualityCraftsmanship = () => {
  const [activeProcess, setActiveProcess] = useState(0);
  const [hoveredQuality, setHoveredQuality] = useState<number | null>(null);

  const qualityProcess = [
    {
      step: "01",
      icon: Eye,
      title: "Engineering & Design",
      description:
        "Custom engineering solutions tailored to client specifications and production requirements.",
      details: [
        "3D modeling & CAD design",
        "Process flow optimization",
        "Material specification",
        "Performance simulation",
      ],
      duration: "2-4 weeks",
      color: "from-amber-500 to-amber-600",
    },
    {
      step: "02",
      icon: Gem,
      title: "Material Certification",
      description:
        "Sourcing premium metals with full traceability and certification.",
      details: [
        "Spectrometer analysis",
        "Composition verification",
        "Strength testing",
        "Corrosion resistance validation",
      ],
      duration: "1-2 weeks",
      color: "from-blue-500 to-cyan-500",
    },
    {
      step: "03",
      icon: Flame,
      title: "Precision Casting",
      description:
        "Advanced casting techniques for superior metal integrity and consistency.",
      details: [
        "Investment casting",
        "Temperature-controlled furnaces",
        "Grain structure optimization",
        "Defect-free production",
      ],
      duration: "3-5 days",
      color: "from-orange-500 to-red-500",
    },
    {
      step: "04",
      icon: Hammer,
      title: "Skilled Forging",
      description:
        "Traditional forging techniques combined with modern precision machinery.",
      details: [
        "Hot forging process",
        "Hydraulic pressing",
        "Surface refinement",
        "Density enhancement",
      ],
      duration: "5-7 days",
      color: "from-purple-500 to-pink-500",
    },
    {
      step: "05",
      icon: Cpu,
      title: "CNC Machining",
      description:
        "Computer-controlled precision machining for exact specifications.",
      details: [
        "5-axis CNC milling",
        "Tolerance within ±0.01mm",
        "Automated tool paths",
        "Surface finishing",
      ],
      duration: "3-5 days",
      color: "from-emerald-500 to-green-500",
    },
    {
      step: "06",
      icon: Microscope,
      title: "Quality Assurance",
      description: "Multi-stage inspection and testing before final approval.",
      details: [
        "Dimensional verification",
        "Non-destructive testing",
        "Pressure testing",
        "Final certification",
      ],
      duration: "2-3 days",
      color: "from-amber-600 to-amber-700",
    },
  ];

  const qualityStandards = [
    {
      icon: Target,
      title: "±0.01mm",
      description: "Machining tolerance",
      color: "text-blue-500",
    },
    {
      icon: Shield,
      title: "100%",
      description: "Inspection rate",
      color: "text-emerald-500",
    },
    {
      icon: Clock,
      title: "20+ Years",
      description: "Average artisan experience",
      color: "text-purple-500",
    },
    {
      icon: Award,
      title: "ISO 9001",
      description: "Certified quality management",
      color: "text-amber-500",
    },
  ];

  const materialFeatures = [
    {
      feature: "Brass Purity",
      value: "90/10",
      quality: "Premium",
      grade: "95%",
    },
    {
      feature: "Copper Content",
      value: "99.9%",
      quality: "Exceptional",
      grade: "98%",
    },
    {
      feature: "Bronze Strength",
      value: "450 MPa",
      quality: "Superior",
      grade: "92%",
    },
    {
      feature: "Surface Finish",
      value: "Ra 0.4μm",
      quality: "Premium",
      grade: "94%",
    },
    {
      feature: "Hardness Rating",
      value: "HRB 85",
      quality: "Excellent",
      grade: "90%",
    },
    {
      feature: "Corrosion Resistance",
      value: "Grade 5",
      quality: "Exceptional",
      grade: "96%",
    },
  ];

  const facilityMetrics = [
    {
      icon: Factory,
      label: "Manufacturing Area",
      value: "6,000m²",
      color: "from-amber-500 to-amber-600",
    },
    {
      icon: Cog,
      label: "CNC Machines",
      value: "25+",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Users,
      label: "Skilled Technicians",
      value: "100+",
      color: "from-emerald-500 to-green-500",
    },
    {
      icon: Award,
      label: "Years Excellence",
      value: "20+",
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Industrial Premium Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/50 via-white to-amber-100/50 dark:from-neutral-950 dark:via-neutral-900 dark:to-amber-950/30">
        {/* Metallic texture */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, #b45309 2px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Industrial floating elements */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-amber-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full text-sm font-medium mb-6">
            <Gem size={16} />
            Industrial Excellence
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 dark:text-amber-300 mb-6">
            <span className="bg-gradient-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent">
              Quality & Craftsmanship
            </span>
          </h2>
          <p className="text-lg text-amber-700 dark:text-amber-400">
            Where precision engineering meets traditional metalworking mastery
          </p>
        </div>

        {/* Hero Statement */}
        <div className="max-w-4xl mx-auto mb-24">
          <div className="relative p-12 rounded-3xl bg-gradient-to-br from-amber-500/10 via-white to-amber-500/5 dark:from-amber-900/30 dark:via-neutral-900 dark:to-amber-900/20 backdrop-blur-xl border border-amber-200 dark:border-amber-800">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-xl">
                <HardHat size={32} />
              </div>
            </div>

            <div className="pt-8 space-y-8 text-center">
              <p className="text-3xl md:text-4xl font-bold text-amber-800 dark:text-amber-300 leading-relaxed">
                Precision at Every Stage, Excellence in Every Detail
              </p>

              <p className="text-xl text-amber-700 dark:text-amber-400 leading-relaxed max-w-3xl mx-auto">
                Every component undergoes rigorous engineering, precise
                machining, and comprehensive quality control. Our commitment to
                excellence ensures that each piece meets the highest industrial
                standards.
              </p>

              {/* Facility Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
                {facilityMetrics.map((metric, index) => {
                  const Icon = metric.icon;
                  return (
                    <div key={index} className="text-center p-4">
                      <div
                        className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${metric.color} text-white mb-3`}
                      >
                        <Icon size={24} />
                      </div>
                      <div className="text-2xl font-bold text-amber-800 dark:text-amber-300 mb-1">
                        {metric.value}
                      </div>
                      <div className="text-sm text-amber-700 dark:text-amber-400">
                        {metric.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quality Standards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4">
                {qualityStandards.map((standard, index) => {
                  const Icon = standard.icon;
                  return (
                    <div key={index} className="text-center p-4">
                      <Icon
                        className={`w-8 h-8 mx-auto mb-3 ${standard.color}`}
                      />
                      <div className="text-2xl font-bold text-amber-800 dark:text-amber-300 mb-1">
                        {standard.title}
                      </div>
                      <div className="text-sm text-amber-700 dark:text-amber-400">
                        {standard.description}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Quality Process Timeline */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h3 className="text-3xl font-bold text-amber-800 dark:text-amber-300 mb-4">
              Our{" "}
              <span className="text-amber-600 dark:text-amber-400">
                Manufacturing Process
              </span>
            </h3>
            <p className="text-lg text-amber-700 dark:text-amber-400">
              Every product undergoes a meticulous 6-stage quality journey
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gradient-to-r from-amber-500 via-amber-400 to-transparent hidden lg:block" />

            {/* Process Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-6 gap-6">
              {qualityProcess.map((process, index) => {
                const Icon = process.icon;
                const isActive = activeProcess === index;

                return (
                  <div
                    key={index}
                    onClick={() => setActiveProcess(index)}
                    className="relative"
                  >
                    {/* Step Card */}
                    <div
                      className={`
                      relative p-6 rounded-2xl transition-all duration-500 cursor-pointer h-full
                      ${
                        isActive
                          ? "bg-gradient-to-br from-amber-500/20 to-amber-600/10 backdrop-blur-xl shadow-2xl scale-105 border-2 border-amber-500"
                          : "bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm shadow-lg hover:shadow-xl border border-amber-200 dark:border-amber-800"
                      }
                    `}
                    >
                      {/* Step Number */}
                      <div
                        className={`
                        absolute -top-3 -left-3 w-10 h-10 rounded-xl flex items-center justify-center
                        font-bold text-sm transition-all duration-500
                        ${
                          isActive
                            ? "bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-lg"
                            : "bg-amber-100 dark:bg-amber-900 border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-400"
                        }
                      `}
                      >
                        {process.step}
                      </div>

                      {/* Icon */}
                      <div
                        className={`
                        mb-4 p-3 rounded-xl w-14 h-14 flex items-center justify-center
                        bg-gradient-to-br ${process.color} text-white
                        transition-transform duration-500 ${isActive ? "scale-110" : ""}
                      `}
                      >
                        <Icon size={24} />
                      </div>

                      {/* Content */}
                      <h4
                        className={`text-lg font-bold mb-2 transition-colors ${
                          isActive
                            ? "text-amber-700 dark:text-amber-400"
                            : "text-amber-800 dark:text-amber-300"
                        }`}
                      >
                        {process.title}
                      </h4>

                      <p className="text-sm text-amber-700 dark:text-amber-400 mb-3">
                        {process.description}
                      </p>

                      {/* Duration */}
                      <div className="flex items-center gap-2 text-xs text-amber-600 dark:text-amber-500">
                        <Clock size={12} />
                        <span>{process.duration}</span>
                      </div>

                      {/* Details on Active */}
                      {isActive && (
                        <div className="mt-4 pt-4 border-t border-amber-200 dark:border-amber-700">
                          <ul className="space-y-2">
                            {process.details.map((detail, i) => (
                              <li key={i} className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600" />
                                <span className="text-xs text-amber-700 dark:text-amber-400">
                                  {detail}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Material Quality Metrics */}
        <div className="mb-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-amber-800 dark:text-amber-300 mb-6">
                Material{" "}
                <span className="text-amber-600 dark:text-amber-400">
                  Excellence
                </span>
              </h3>
              <p className="text-lg text-amber-700 dark:text-amber-400 mb-8">
                We use only the finest metals - pure copper, high-grade brass,
                and premium silicon bronze. Each batch is tested and certified
                for composition and quality.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  {
                    icon: Gem,
                    title: "Premium Metals",
                    description: "99.9% pure copper, certified brass",
                  },
                  {
                    icon: Shield,
                    title: "Longevity",
                    description: "Built to last generations",
                  },
                  {
                    icon: Flame,
                    title: "Heat Treatment",
                    description: "Optimized grain structure",
                  },
                  {
                    icon: Droplets,
                    title: "Tarnish Resistant",
                    description: "Special protective coating",
                  },
                ].map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={index}
                      onMouseEnter={() => setHoveredQuality(index)}
                      onMouseLeave={() => setHoveredQuality(null)}
                      className="p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 to-amber-600/5 backdrop-blur-sm border border-amber-200 dark:border-amber-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`p-3 rounded-xl transition-colors ${
                            hoveredQuality === index
                              ? "bg-gradient-to-br from-amber-500 to-amber-600 text-white"
                              : "bg-amber-100 dark:bg-amber-900/50 text-amber-600"
                          }`}
                        >
                          <Icon size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-amber-800 dark:text-amber-300 mb-1">
                            {feature.title}
                          </h4>
                          <p className="text-sm text-amber-700 dark:text-amber-400">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quality Metrics Table */}
            <div className="bg-gradient-to-br from-amber-500/10 via-white to-amber-500/5 dark:from-amber-900/30 dark:via-neutral-900 dark:to-amber-900/20 backdrop-blur-xl rounded-3xl p-8 border border-amber-200 dark:border-amber-800">
              <h4 className="text-2xl font-bold text-amber-800 dark:text-amber-300 mb-6">
                Material Specifications
              </h4>

              <div className="space-y-4">
                {materialFeatures.map((metric, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-amber-800 dark:text-amber-300">
                        {metric.feature}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-amber-900 dark:text-amber-300">
                          {metric.value}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            metric.quality === "Premium"
                              ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                              : metric.quality === "Exceptional"
                                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                : metric.quality === "Superior"
                                  ? "bg-purple-500/10 text-purple-600 dark:text-purple-400"
                                  : "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                          }`}
                        >
                          {metric.quality}
                        </span>
                      </div>
                    </div>
                    <div className="h-2 bg-amber-200 dark:bg-amber-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"
                        style={{ width: metric.grade }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Craftsmanship Showcase */}
        <div className="bg-gradient-to-r from-amber-600/10 via-amber-500/5 to-amber-600/10 rounded-3xl p-12 mb-16 border border-amber-200 dark:border-amber-800">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-amber-800 dark:text-amber-300 mb-6">
                Master{" "}
                <span className="text-amber-600 dark:text-amber-400">
                  Craftsmanship
                </span>
              </h3>
              <p className="text-lg text-amber-700 dark:text-amber-400 mb-8">
                Our master craftsmen combine decades of experience with modern
                technology. Each piece undergoes meticulous hand-finishing and
                inspection by skilled artisans.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-amber-500/20">
                    <Award className="text-amber-500" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-amber-800 dark:text-amber-300">
                      20+ Years Average Experience
                    </div>
                    <div className="text-sm text-amber-700 dark:text-amber-400">
                      Master craftsmen with generations of knowledge
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-amber-500/20">
                    <Wrench className="text-amber-500" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-amber-800 dark:text-amber-300">
                      Apprenticeship Program
                    </div>
                    <div className="text-sm text-amber-700 dark:text-amber-400">
                      Preserving traditional techniques
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Artisan Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  number: "50+",
                  label: "Master Craftsmen",
                  color: "from-amber-500 to-amber-600",
                },
                {
                  number: "20+",
                  label: "Years Experience",
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  number: "100+",
                  label: "Techniques Mastered",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  number: "100%",
                  label: "Hand-Finished",
                  color: "from-emerald-500 to-green-500",
                },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-6 rounded-2xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm border border-amber-200 dark:border-amber-800"
                >
                  <div
                    className={`text-3xl font-bold bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-2`}
                  >
                    {stat.number}
                  </div>
                  <div className="text-sm font-medium text-amber-700 dark:text-amber-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualityCraftsmanship;
