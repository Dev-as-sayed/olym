// components/MinimalCTA.tsx
"use client";

import {
  ArrowRight,
  ChevronRight,
  Factory,
  Phone,
  Mail,
  Calendar,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const MinimalCTA = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-20 bg-gradient-to-b from-amber-50/50 to-white dark:from-neutral-950 dark:to-neutral-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-amber-900 dark:text-amber-300">
            Precision Engineering.
            <br />
            <span className="bg-gradient-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent">
              Turnkey Solutions.
            </span>
          </h2>
          {/* Subtext */}
          <p className="text-xl text-amber-700 dark:text-amber-400 max-w-3xl mx-auto leading-relaxed">
            From water treatment to palletizing systems — complete beverage
            packaging solutions tailored to your production needs.
          </p>
          {/* Key Benefits */}
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <Factory size={18} />
              <span className="text-sm font-medium">6,000m² Facility</span>
            </div>
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <span className="text-sm font-medium">•</span>
              <span className="text-sm font-medium">30+ Countries</span>
            </div>
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <span className="text-sm font-medium">•</span>
              <span className="text-sm font-medium">ISO 9001 Certified</span>
            </div>
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <span className="text-sm font-medium">•</span>
              <span className="text-sm font-medium">24/7 Support</span>
            </div>
          </div>
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link
              href="/contact"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-500 text-white font-semibold rounded-xl hover:from-amber-700 hover:to-amber-600 transition-all shadow-lg hover:shadow-xl"
            >
              <Mail size={20} />
              Contact Sales Team
              <ArrowRight
                className={`transition-transform ${isHovered ? "translate-x-1" : ""}`}
                size={20}
              />
            </Link>

            <Link
              href="/request-quote"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white dark:bg-neutral-900 border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-400 font-semibold rounded-xl hover:bg-amber-50 dark:hover:bg-amber-950/50 transition-all"
            >
              <Calendar size={20} />
              Schedule Consultation
              <ChevronRight size={20} />
            </Link>
          </div>
          Let’s Talk About
        </div>
      </div>
    </section>
  );
};

export default MinimalCTA;
