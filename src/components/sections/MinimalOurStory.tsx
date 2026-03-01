// components/MinimalOurStory.tsx
"use client";

import {
  Factory,
  Target,
  Award,
  Globe,
  Shield,
  Cog,
  Users,
  Recycle,
  Clock,
  MapPin,
  Hammer,
  Gem,
  Wrench,
  Headphones,
} from "lucide-react";

const MinimalOurStory = () => {
  const values = [
    {
      icon: Factory,
      title: "Manufacturing Excellence",
      description: "6,000m² facility with state-of-the-art equipment",
      color: "from-amber-500 to-amber-600",
    },
    {
      icon: Shield,
      title: "Quality Assured",
      description: "Rigorous testing at every production stage",
      color: "from-emerald-500 to-green-500",
    },
    {
      icon: Globe,
      title: "Global Partner",
      description: "Trusted by clients in 30+ countries worldwide",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Recycle,
      title: "Sustainable Solutions",
      description: "Eco-friendly processes and responsible manufacturing",
      color: "from-teal-500 to-emerald-500",
    },
  ];

  const milestones = [
    { year: "2003", event: "Company founded in Zhangjiagang", icon: Factory },
    { year: "2010", event: "Expanded to 6,000m² facility", icon: Cog },
    { year: "2015", event: "First international export", icon: Globe },
    { year: "2024", event: "Serving 30+ countries globally", icon: Award },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-amber-50/50 to-white dark:from-neutral-950 dark:to-neutral-900">
      <div className="container mx-auto px-4">
        {/* Header with location badge */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full text-sm font-medium mb-6">
            <MapPin size={16} />
            Leyu Town, Zhangjiagang City, China
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 dark:text-amber-300 mb-4">
            Our Journey in
            <span className="bg-gradient-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent block mt-2">
              Manufacturing Excellence
            </span>
          </h2>
          <p className="text-lg text-amber-700 dark:text-amber-400">
            Two decades of innovation, precision, and global partnership
          </p>
        </div>

        {/* Location highlight */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 rounded-2xl p-6 border border-amber-200 dark:border-amber-800">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-500/20 rounded-xl">
                <MapPin
                  className="text-amber-600 dark:text-amber-400"
                  size={24}
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-300 mb-2">
                  Strategically Located
                </h3>
                <p className="text-amber-700 dark:text-amber-400">
                  Just 150km from Shanghai PVG International Airport, our
                  facility enables efficient logistics and easy access for
                  global clients.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Story Content */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left side - Quote */}
            <div className="space-y-6">
              <div className="relative">
                <div className="absolute -top-4 -left-4 text-6xl text-amber-500/20">
                  "
                </div>
                <p className="text-2xl text-amber-800 dark:text-amber-300 italic relative z-10">
                  From a single workshop to a comprehensive manufacturing
                  solution provider — our journey reflects unwavering commitment
                  to quality and innovation.
                </p>
                <div className="absolute -bottom-4 -right-4 text-6xl text-amber-500/20 rotate-180">
                  "
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <div className="w-16 h-px bg-gradient-to-r from-amber-500 to-transparent" />
                <span className="text-amber-600 dark:text-amber-400 font-medium">
                  Since 2003
                </span>
              </div>
            </div>

            {/* Right side - Description */}
            <div className="space-y-4">
              <p className="text-lg text-amber-700 dark:text-amber-400 leading-relaxed">
                Olym-Pack integrates R&D, sales, manufacturing, engineering
                installation, and after-service as a professional equipment
                manufacturing supplier. Our 6,000+ square meter facility houses
                advanced automation capabilities.
              </p>
              <p className="text-lg text-amber-700 dark:text-amber-400 leading-relaxed">
                We provide turnkey solutions from material supply and liquid
                product process design to complete factory layout planning —
                serving clients across America, Africa, Middle East, and beyond.
              </p>
            </div>
          </div>
        </div>

        {/* Milestones Timeline */}
        <div className="max-w-4xl mx-auto mb-20">
          <h3 className="text-2xl font-bold text-center text-amber-900 dark:text-amber-300 mb-12">
            Our Path to Excellence
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              return (
                <div key={index} className="relative">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 text-white mb-4 shadow-lg">
                      <Icon size={24} />
                    </div>
                    <div className="text-xl font-bold text-amber-800 dark:text-amber-300 mb-2">
                      {milestone.year}
                    </div>
                    <p className="text-sm text-amber-600 dark:text-amber-400">
                      {milestone.event}
                    </p>
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-full h-px bg-gradient-to-r from-amber-500 to-transparent" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {[
            { label: "Years of Excellence", value: "20+", icon: Clock },
            { label: "Global Reach", value: "30+", icon: Globe },
            { label: "Facility Size", value: "6,000m²", icon: Factory },
            { label: "Expert Team", value: "100+", icon: Users },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-6 bg-white dark:bg-neutral-900 rounded-xl border border-amber-200 dark:border-amber-800"
              >
                <Icon className="text-amber-500 w-8 h-8 mx-auto mb-3" />
                <div className="text-2xl font-bold text-amber-800 dark:text-amber-300 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-amber-600 dark:text-amber-400">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="group relative bg-white dark:bg-neutral-900 rounded-2xl p-8 border border-amber-200 dark:border-amber-800 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${value.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`}
                />
                <div className="relative">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r ${value.color} text-white mb-4 shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <Icon size={28} />
                  </div>
                  <h4 className="text-lg font-semibold text-amber-900 dark:text-amber-300 mb-2">
                    {value.title}
                  </h4>
                  <p className="text-amber-700 dark:text-amber-400">
                    {value.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Welcome Message */}
        <div className="mt-16 text-center p-8 bg-gradient-to-r from-amber-500/10 to-amber-600/10 rounded-3xl border border-amber-200 dark:border-amber-800">
          <p className="text-xl text-amber-800 dark:text-amber-300">
            <span className="font-bold text-amber-600 dark:text-amber-400">
              Warmly welcome
            </span>{" "}
            new and old customers to contact us for future cooperation.
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-amber-600 dark:text-amber-400">
                30+ Countries
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="text-amber-500" size={16} />
              <span className="text-amber-600 dark:text-amber-400">
                ISO Certified
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Headphones className="text-amber-500" size={16} />
              <span className="text-amber-600 dark:text-amber-400">
                24/7 Support
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MinimalOurStory;
