// components/ContactHero.tsx
"use client";

import { HelpCircle, Factory, Phone } from "lucide-react";

const ContactHero = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background with manufacturing tones */}
      <div className="absolute inset-0">
        {/* Metallic gradient blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl" />
        </div>

        {/* Industrial grid pattern */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03]">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#b45309_1px,transparent_1px),linear-gradient(180deg,#b45309_1px,transparent_1px)] bg-[size:80px_80px]" />
        </div>

        {/* Subtle radial gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-50/5 to-amber-100/10 dark:from-transparent dark:via-amber-950/10 dark:to-amber-900/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400">
            <Phone size={16} />
            <span className="text-sm font-medium">Get in Touch</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-amber-900 dark:text-amber-300">
            Let’s Engineer Your <br />
            <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 bg-clip-text text-transparent">
              Next Solution
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg md:text-xl text-amber-700 dark:text-amber-400 leading-relaxed max-w-2xl">
            Need a custom packaging solution? Have technical questions about our
            equipment? Our engineering team is ready to provide expert guidance
            and reliable support.
          </p>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-amber-50/80 to-transparent dark:from-amber-950/80 dark:to-transparent" />
    </section>
  );
};

export default ContactHero;
