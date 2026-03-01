"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.from(titleRef.current, {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    }).from(
      statsRef.current,
      {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      },
      "-=0.6",
    );
  }, []);

  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Background Layers */}
      <div className="absolute inset-0 z-0">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-800/90 to-slate-900/95" />

        {/* Grid Background */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(rgba(56,189,248,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(56,189,248,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Floating Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse -z-10" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse -z-10" />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 relative z-10 py-20 md:py-28">
        <div className="grid items-center gap-16 md:grid-cols-2 lg:gap-20">
          {/* LEFT SIDE */}
          <div>
            <h1
              ref={titleRef}
              className="text-4xl md:text-5xl font-bold leading-tight"
            >
              Build Modern Digital
              <span className="block bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Experiences
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-300 max-w-xl">
              We craft high-performance web applications and scalable digital
              platforms engineered for growth, performance, and enterprise
              reliability.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 transition rounded-xl font-semibold shadow-lg shadow-cyan-500/30">
                Get Started
              </button>

              <button className="px-6 py-3 border border-slate-600 hover:border-slate-400 transition rounded-xl font-semibold">
                Learn More
              </button>
            </div>
          </div>

          {/* RIGHT SIDE - STATS CARD */}
          <div ref={statsRef} className="relative">
            <div className="rounded-2xl bg-slate-800/60 backdrop-blur-xl border border-slate-700 p-8 shadow-2xl">
              <h3 className="text-xl font-semibold mb-6 text-slate-200">
                Performance Metrics
              </h3>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>Performance</span>
                    <span>98%</span>
                  </div>
                  <div className="h-2 mt-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full w-[98%] bg-cyan-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>SEO Score</span>
                    <span>95%</span>
                  </div>
                  <div className="h-2 mt-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full w-[95%] bg-purple-400 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>Accessibility</span>
                    <span>100%</span>
                  </div>
                  <div className="h-2 mt-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full w-full bg-green-400 rounded-full" />
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-6 text-center">
                <div>
                  <p className="text-3xl font-bold text-cyan-400">250+</p>
                  <p className="text-sm text-slate-400">Projects Delivered</p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-purple-400">120+</p>
                  <p className="text-sm text-slate-400">Global Clients</p>
                </div>
              </div>
            </div>
          </div>
          {/* END RIGHT */}
        </div>
      </div>
    </section>
  );
}
