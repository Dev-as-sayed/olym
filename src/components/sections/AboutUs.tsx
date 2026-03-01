// components/AboutUs.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Factory,
  MapPin,
  Globe,
  Users,
  Award,
  CheckCircle,
  ArrowRight,
  Mail,
  Phone,
  Clock,
  Shield,
  Package,
  FlaskConical,
  Wrench,
  Truck,
  Headphones,
  Building2,
  Map,
  Plane,
  Cpu,
  Gauge,
  Cog,
  Box,
  Recycle,
} from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

const AboutUs = () => {
  const [activeTab, setActiveTab] = useState<"story" | "mission" | "values">(
    "story",
  );

  // Company stats
  const stats = [
    { label: "Years of Excellence", value: "20+", icon: Award },
    { label: "Countries Served", value: "30+", icon: Globe },
    { label: "Facility Size", value: "6,000m²", icon: Factory },
    { label: "Projects Completed", value: "500+", icon: CheckCircle },
  ];

  // Core values
  const values = [
    {
      title: "Innovation First",
      description:
        "Continuous R&D investment to deliver cutting-edge automation solutions",
      icon: Cpu,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Quality Assured",
      description:
        "Rigorous testing and quality control at every manufacturing stage",
      icon: Shield,
      color: "from-emerald-500 to-green-500",
    },
    {
      title: "Customer Partnership",
      description:
        "Building long-term relationships through trust and reliability",
      icon: Users,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Global Standards",
      description:
        "Meeting international certification and safety requirements",
      icon: Globe,
      color: "from-amber-500 to-orange-500",
    },
  ];

  // Services offered
  const services = [
    { icon: FlaskConical, label: "Water Treatment Systems" },
    { icon: Cpu, label: "Beverage Preparation" },
    { icon: Package, label: "Bottle Blowing Systems" },
    { icon: Cog, label: "Filling Equipment" },
    { icon: Box, label: "Secondary Packing" },
    { icon: Recycle, label: "Palletizing Systems" },
  ];

  // Global presence
  const regions = [
    "North America",
    "South America",
    "Africa",
    "Middle East",
    "Asia Pacific",
    "Europe",
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-neutral-900">
      <div className="container mx-auto px-4">
        {/* Header with location badge */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-6 border-primary-500/30 bg-primary-500/10 px-4 py-2 text-primary-600 dark:text-primary-400"
          >
            <MapPin className="mr-2 h-4 w-4" />
            Leyu Town, Zhangjiagang City, China
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6">
            Engineering the Future of{" "}
            <span className="bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
              Beverage Packaging
            </span>
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Located just 150km from Shanghai PVG Airport, we combine strategic
            location with manufacturing excellence to serve global clients.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="relative group bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-secondary-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon
                      className="text-primary-600 dark:text-primary-400"
                      size={24}
                    />
                  </div>
                  <div className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Left Column - Company Overview */}
          <div className="space-y-8">
            {/* Location Card */}
            <div className="bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-500/20 rounded-xl">
                  <Plane
                    className="text-primary-600 dark:text-primary-400"
                    size={24}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                    Strategic Location
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400">
                    Located in Leyu Town, Zhangjiagang City, just 150km from
                    Shanghai PVG International Airport, ensuring efficient
                    logistics and client visits.
                  </p>
                </div>
              </div>
            </div>

            {/* Company Description */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  Olym-Pack
                </span>{" "}
                is a comprehensive equipment manufacturing supplier integrating
                R&D, sales, manufacturing, engineering installation, and
                after-sales service. Our 6,000+ square meter facility houses
                state-of-the-art manufacturing capabilities.
              </p>
              <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mt-4">
                We provide turnkey solutions from material supply and liquid
                product process design to bottle shape design and complete
                factory layout planning. Our integrated approach ensures
                seamless implementation of water treatment, beverage
                preparation, bottle blowing, filling, secondary packing, and
                palletizing systems.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center gap-2 p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg"
                  >
                    <Icon className="text-primary-500" size={16} />
                    <span className="text-sm text-neutral-700 dark:text-neutral-300">
                      {service.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Image and Global Presence */}
          <div className="space-y-6">
            {/* Main Image Placeholder */}
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-gradient-to-r from-primary-500/20 to-secondary-500/20 border border-neutral-200 dark:border-neutral-800">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Factory className="text-primary-500 w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-neutral-700 dark:text-neutral-300">
                    Olym-Pack Facility
                  </h3>
                  <p className="text-sm text-neutral-500">
                    6,000+ m² Manufacturing Excellence
                  </p>
                </div>
              </div>
            </div>

            {/* Global Presence Card */}
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
                <Globe className="text-primary-500" size={20} />
                Global Reach
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {regions.map((region, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      {region}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  <span className="font-semibold text-primary-600">
                    30+ Countries
                  </span>{" "}
                  including USA, African nations, South America, and Middle East
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact CTA Section */}
        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-3xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            <div className="flex-1 p-8 lg:p-12 text-white">
              <h3 className="text-3xl font-bold mb-4">
                Ready to Optimize Your Production?
              </h3>
              <p className="text-primary-100 mb-6 max-w-xl">
                From water treatment to palletizing, we provide complete
                solutions tailored to your specific requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-white text-primary-600 hover:bg-neutral-100"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Contact Sales
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Request Consultation
                </Button>
              </div>
            </div>
            <div className="lg:w-1/3 bg-black/20 backdrop-blur-sm p-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="text-white" size={20} />
                  <div>
                    <div className="font-semibold text-white">Visit Us</div>
                    <div className="text-sm text-primary-100">
                      Leyu Town, Zhangjiagang City, China
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Headphones className="text-white" size={20} />
                  <div>
                    <div className="font-semibold text-white">24/7 Support</div>
                    <div className="text-sm text-primary-100">
                      Dedicated after-sales service
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Truck className="text-white" size={20} />
                  <div>
                    <div className="font-semibold text-white">
                      Global Shipping
                    </div>
                    <div className="text-sm text-primary-100">
                      To 30+ countries worldwide
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Welcome Message */}
        <div className="mt-12 text-center">
          <p className="text-lg text-neutral-700 dark:text-neutral-300">
            <span className="font-bold text-primary-600 dark:text-primary-400">
              Warmly welcome
            </span>{" "}
            new and old customers to contact us for future cooperation.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
