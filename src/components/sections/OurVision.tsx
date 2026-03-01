"use client";

import {
  Eye,
  Globe,
  Sparkles,
  Target,
  Zap,
  Leaf,
  Users,
  ArrowRight,
  Factory,
  Cog,
  Award,
  Shield,
  Rocket,
  Recycle,
  Wrench,
  Package,
  TrendingUp,
  CheckCircle,
} from "lucide-react";
import { useState, useEffect } from "react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

const OurVision = () => {
  const [activeFuture, setActiveFuture] = useState(0);
  const [counter, setCounter] = useState({
    projects: 0,
    countries: 0,
    clients: 0,
    efficiency: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prev) => ({
        projects: prev.projects < 500 ? prev.projects + 5 : 500,
        countries: prev.countries < 30 ? prev.countries + 1 : 30,
        clients: prev.clients < 200 ? prev.clients + 2 : 200,
        efficiency: prev.efficiency < 40 ? prev.efficiency + 1 : 40,
      }));
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const futureGoals = [
    {
      year: "2026",
      icon: Factory,
      title: "Smart Factory Initiative",
      description: "Full automation integration across all production lines",
      progress: 75,
      color: "from-amber-500 to-amber-600",
    },
    {
      year: "2028",
      icon: Globe,
      title: "Global Service Network",
      description: "Direct service centers in 40+ countries",
      progress: 45,
      color: "from-blue-500 to-cyan-500",
    },
    {
      year: "2030",
      icon: Recycle,
      title: "Zero-Waste Manufacturing",
      description: "100% material recycling and circular production",
      progress: 30,
      color: "from-emerald-500 to-green-500",
    },
    {
      year: "2035",
      icon: Rocket,
      title: "Innovation Leadership",
      description: "World leader in beverage packaging technology",
      progress: 15,
      color: "from-purple-500 to-pink-500",
    },
  ];

  const visionPillars = [
    {
      icon: Cog,
      title: "Technological Innovation",
      description: "Continuous advancement in automation and precision",
    },
    {
      icon: Shield,
      title: "Uncompromising Quality",
      description: "Setting new standards in manufacturing excellence",
    },
    {
      icon: Recycle,
      title: "Sustainable Manufacturing",
      description: "Eco-conscious processes and responsible production",
    },
    {
      icon: Globe,
      title: "Global Partnership",
      description: "Building lasting relationships worldwide",
    },
  ];

  const impactStats = [
    {
      value: "95%",
      label: "Energy Efficiency",
      icon: Zap,
      color: "from-amber-500 to-amber-600",
    },
    {
      value: "5K+",
      label: "Tons Waste Recycled",
      icon: Recycle,
      color: "from-emerald-500 to-green-500",
    },
    {
      value: "30+",
      label: "Countries Served",
      icon: Globe,
      color: "from-blue-500 to-cyan-500",
    },
    {
      value: "500+",
      label: "Projects Completed",
      icon: CheckCircle,
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/50 to-white dark:from-neutral-950 dark:to-neutral-900 py-24">
      {/* Industrial background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #b45309 2px, transparent 0)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Floating metallic elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-amber-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <Badge
            variant="outline"
            className="mb-4 border-amber-600/30 bg-amber-500/10 px-3 py-1 text-amber-700 dark:text-amber-400"
          >
            <Eye className="mr-1.5 h-3.5 w-3.5" />
            Future Forward
          </Badge>
          <h2 className="mb-4 text-balance text-4xl font-bold tracking-tight text-amber-900 dark:text-amber-300 md:text-5xl">
            Our{" "}
            <span className="bg-gradient-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent">
              Vision
            </span>
          </h2>
          <p className="text-pretty text-lg text-amber-700 dark:text-amber-400">
            Shaping the future of beverage packaging through innovation and
            sustainability
          </p>
        </div>

        <div className="mb-20 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Vision Content */}
          <div className="space-y-10">
            {/* Main Vision Statement */}
            <div className="relative">
              <div className="absolute -left-4 bottom-0 top-0 w-1 rounded-full bg-gradient-to-b from-amber-500 to-amber-600" />

              <div className="space-y-8 pl-8">
                <div className="space-y-6">
                  <p className="text-balance text-2xl font-semibold leading-relaxed text-amber-800 dark:text-amber-300 md:text-3xl">
                    We envision a future where manufacturing is{" "}
                    <span className="text-amber-600">intelligent</span>,{" "}
                    <span className="text-emerald-600">sustainable</span>, and{" "}
                    <span className="text-blue-600">globally connected</span>.
                  </p>

                  <p className="text-pretty text-lg leading-relaxed text-amber-700 dark:text-amber-400">
                    Our goal is to lead the beverage packaging industry through
                    technological innovation, operational excellence, and
                    unwavering commitment to quality — delivering turnkey
                    solutions that empower our clients worldwide.
                  </p>
                </div>

                {/* Vision Pillars */}
                <div className="grid grid-cols-2 gap-4 pt-4">
                  {visionPillars.map((pillar, index) => {
                    const Icon = pillar.icon;
                    return (
                      <div
                        key={index}
                        className="rounded-xl border border-amber-200 dark:border-amber-800 bg-white dark:bg-neutral-900 p-4 transition-all hover:border-amber-500 hover:shadow-md"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-600/20">
                            <Icon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-semibold text-amber-800 dark:text-amber-300">
                              {pillar.title}
                            </h4>
                            <p className="text-sm text-amber-600 dark:text-amber-400">
                              {pillar.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Innovation Statement */}
            <div className="rounded-2xl bg-gradient-to-r from-amber-600/10 to-amber-500/10 p-6 border border-amber-200 dark:border-amber-800">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-500/20 rounded-xl">
                  <Rocket
                    className="text-amber-600 dark:text-amber-400"
                    size={24}
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-amber-800 dark:text-amber-300 mb-1">
                    Driving Industry 4.0
                  </h4>
                  <p className="text-sm text-amber-700 dark:text-amber-400">
                    Integrating AI, IoT, and automation to create intelligent
                    manufacturing ecosystems that optimize efficiency and
                    quality.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Future Goals Timeline */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-amber-800 dark:text-amber-300">
                Our{" "}
                <span className="text-amber-600 dark:text-amber-400">
                  Strategic Roadmap
                </span>
              </h3>
              <Badge
                variant="secondary"
                className="bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-700"
              >
                4 Milestones
              </Badge>
            </div>

            <div className="space-y-4">
              {futureGoals.map((goal, index) => {
                const Icon = goal.icon;
                const isActive = activeFuture === index;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveFuture(index)}
                    className={`w-full rounded-xl border p-5 text-left transition-all duration-200 ${
                      isActive
                        ? "border-amber-500 bg-gradient-to-br from-amber-500/10 to-amber-600/5 shadow-md"
                        : "border-amber-200 dark:border-amber-800 bg-white dark:bg-neutral-900 hover:border-amber-500/50"
                    }`}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${goal.color} text-white shadow-lg`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-amber-600 dark:text-amber-400">
                            {goal.year} Target
                          </div>
                          <h4
                            className={`font-semibold text-lg ${
                              isActive
                                ? "text-amber-800 dark:text-amber-300"
                                : "text-amber-800 dark:text-amber-300"
                            }`}
                          >
                            {goal.title}
                          </h4>
                        </div>
                      </div>
                      {isActive && (
                        <Badge className="bg-gradient-to-r from-amber-600 to-amber-500 text-white border-0">
                          In Progress
                        </Badge>
                      )}
                    </div>

                    <p className="mb-4 text-sm text-amber-700 dark:text-amber-400 pl-16">
                      {goal.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="space-y-1.5 pl-16">
                      <div className="flex justify-between text-xs text-amber-600 dark:text-amber-400">
                        <span>Progress</span>
                        <span>{goal.progress}% Complete</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-amber-200 dark:bg-amber-800">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${goal.color} transition-all duration-500`}
                          style={{ width: `${goal.progress}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Impact Section */}
        <div className="mb-16 rounded-2xl border border-amber-200 dark:border-amber-800 bg-white dark:bg-neutral-900 p-8 md:p-12">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-amber-500" size={32} />
                <h3 className="text-balance text-2xl font-bold text-amber-800 dark:text-amber-300 md:text-3xl">
                  Industrial{" "}
                  <span className="text-amber-600 dark:text-amber-400">
                    Impact
                  </span>
                </h3>
              </div>
              <p className="mb-6 text-pretty text-amber-700 dark:text-amber-400">
                Our vision extends beyond manufacturing. We're committed to
                reducing environmental footprint, empowering local communities,
                and setting new benchmarks for sustainable industrial practices.
              </p>
              <Button
                size="lg"
                className="group bg-gradient-to-r from-amber-600 to-amber-500 text-white hover:from-amber-700 hover:to-amber-600"
              >
                View Sustainability Report
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {impactStats.map((impact, index) => {
                const Icon = impact.icon;
                return (
                  <div
                    key={index}
                    className="rounded-xl border border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-white dark:from-neutral-900 dark:to-neutral-900 p-5 text-center hover:shadow-md transition-shadow"
                  >
                    <div
                      className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${impact.color} text-white`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="mb-1 text-2xl font-bold text-amber-800 dark:text-amber-300">
                      {impact.value}
                    </div>
                    <div className="text-sm text-amber-600 dark:text-amber-400">
                      {impact.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurVision;
