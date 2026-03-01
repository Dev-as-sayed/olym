"use client";

import { useRef, useEffect } from "react";
import {
  Headphones,
  Layers,
  Settings,
  Wrench,
  ArrowRight,
  Shield,
  Clock,
  Award,
  CheckCircle,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const servicePillars = [
  {
    icon: Settings,
    title: "Custom Packaging Solutions",
    description:
      "Tailored consulting on product positioning, packaging design, production capacity planning, and investment strategy for your specific market needs.",
    features: [
      "Product Positioning",
      "Capacity Planning",
      "Investment Strategy",
    ],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Layers,
    title: "Turnkey Project Configuration",
    description:
      "Complete process evaluation, equipment selection, and optimal line matching to maximize efficiency and return on investment.",
    features: ["Process Evaluation", "Equipment Selection", "ROI Optimization"],
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Wrench,
    title: "Engineering & R&D Design",
    description:
      "Expert engineering team with proven factory layout design and professional installation services backed by decades of industry experience.",
    features: ["Factory Layout", "Installation", "R&D Support"],
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Headphones,
    title: "Training & After-Sales Support",
    description:
      "Comprehensive operator training, equipment maintenance guidance, spare parts supply, and prompt global after-sales service.",
    features: ["Operator Training", "Spare Parts", "24/7 Support"],
    gradient: "from-green-500 to-emerald-500",
  },
];

const Service = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        {
          opacity: 0,
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            end: "top 50%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Card animations with enhanced 3D effect
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        // Main card animation
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 100,
            scale: 0.9,
            rotateX: 15,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 0.8,
            delay: index * 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              end: "top 60%",
              toggleActions: "play none none reverse",
            },
          },
        );

        // Icon container animation
        const iconContainer = card.querySelector(".icon-container");
        if (iconContainer) {
          gsap.fromTo(
            iconContainer,
            { scale: 0, rotate: -180 },
            {
              scale: 1,
              rotate: 0,
              duration: 0.8,
              delay: index * 0.15 + 0.3,
              ease: "elastic.out(1, 0.5)",
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                toggleActions: "play none none reverse",
              },
            },
          );
        }

        // Feature items animation
        const features = card.querySelectorAll(".feature-item");
        gsap.fromTo(
          features,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.1,
            delay: index * 0.15 + 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      // Stats animation
      gsap.fromTo(
        statsRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Horizontal line decoration animation
      const lines = sectionRef.current?.querySelectorAll(".accent-line");
      lines?.forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-gradient-to-b from-muted via-muted to-muted/50 overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Floating Glow Effects */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Our Services
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Complete Solutions,{" "}
            <span className="bg-gradient-to-r from-primary to-secondary ">
              Not Just Machines
            </span>
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From initial consultation to after-sales support, we deliver
            comprehensive turnkey solutions for your packaging needs.
          </p>

          <div className="flex justify-center gap-2 mt-6">
            <div className="accent-line h-1 w-16 rounded-full bg-primary origin-center" />
            <div className="accent-line h-1 w-8 rounded-full bg-secondary origin-center" />
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicePillars.map((pillar, index) => (
            <div
              key={index}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="group relative bg-background rounded-2xl border border-border hover:border-transparent transition-all duration-500 will-change-transform"
            >
              {/* Card Gradient Border on Hover */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${pillar.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm`}
              />

              <div className="relative h-full p-8 rounded-2xl bg-background border border-border group-hover:border-transparent transition-colors duration-500">
                {/* Icon Container */}
                <div className="icon-container w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <div
                    className={`absolute inset-0 rounded-xl bg-gradient-to-r ${pillar.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                  />
                  <pillar.icon className="w-8 h-8 text-primary group-hover:text-secondary transition-colors duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {pillar.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed mb-6">
                  {pillar.description}
                </p>

                {/* Feature List */}
                <ul className="space-y-2 mb-6">
                  {pillar.features.map((feature, i) => (
                    <li
                      key={i}
                      className="feature-item flex items-center gap-2 text-sm"
                    >
                      <CheckCircle
                        className={`h-4 w-4 text-transparent bg-gradient-to-r ${pillar.gradient} bg-clip-text`}
                      />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Learn More Link */}
                <div className="flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span
                    className={`bg-gradient-to-r ${pillar.gradient} bg-clip-text text-transparent`}
                  >
                    Learn More
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 text-transparent bg-gradient-to-r ${pillar.gradient} bg-clip-text group-hover:translate-x-1 transition-transform`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div
          ref={statsRef}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { icon: Award, label: "Years Experience", value: "20+" },
            { icon: Shield, label: "Projects Completed", value: "500+" },
            { icon: Clock, label: "Support Hours", value: "24/7" },
            { icon: Headphones, label: "Expert Engineers", value: "50+" },
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 group-hover:scale-110 transition-transform">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-3 rounded-full bg-primary/10 px-6 py-3">
            <span className="text-sm font-medium text-primary">
              Ready to start your project?
            </span>
            <button className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition">
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;
