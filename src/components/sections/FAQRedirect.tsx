// components/FAQSection.tsx
"use client";

import {
  Search,
  ChevronRight,
  HelpCircle,
  Clock,
  MessageSquare,
  BookOpen,
  Factory,
  Cog,
  Wrench,
  FileText,
  Phone,
  Mail,
  Calendar,
  Download,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

const FAQSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openCategory, setOpenCategory] = useState<string | null>(
    "Equipment Specifications",
  );
  const [openFaqs, setOpenFaqs] = useState<Record<string, boolean>>({});

  const faqCategories = [
    {
      title: "Equipment Specifications",
      icon: Cog,
      color: "from-amber-500 to-amber-600",
      questions: [
        {
          q: "What are your equipment lead times?",
          a: "Standard equipment lead times are 4-6 weeks from order confirmation. Custom engineered solutions typically require 8-12 weeks. Express production is available for urgent orders at additional cost.",
        },
        {
          q: "Can you customize equipment for my specific needs?",
          a: "Yes, we specialize in custom engineering solutions. Our team will work with you to design equipment that meets your exact specifications, including capacity, bottle types, and integration with existing lines.",
        },
        {
          q: "What certifications do your machines have?",
          a: "All our equipment is CE certified and meets international safety standards. We also provide ISO 9001:2015 certified manufacturing processes and can provide additional certifications upon request.",
        },
        {
          q: "What is the power consumption of your filling machines?",
          a: "Power consumption varies by model. Typical filling lines consume between 15-50 kW depending on capacity. Detailed technical specifications are provided with each quotation.",
        },
      ],
    },
    {
      title: "Installation & Commissioning",
      icon: Wrench,
      color: "from-blue-500 to-cyan-500",
      questions: [
        {
          q: "Do you offer installation services?",
          a: "Yes, our engineering team provides full installation and commissioning services worldwide. We handle everything from equipment positioning to connection and testing.",
        },
        {
          q: "How long does installation take?",
          a: "Typical installation takes 5-10 days depending on equipment complexity. This includes setup, calibration, and full system testing before handover.",
        },
        {
          q: "Do you provide operator training?",
          a: "Yes, we include comprehensive operator training as part of our installation service. Training covers daily operations, maintenance procedures, and safety protocols.",
        },
        {
          q: "What are the site requirements before installation?",
          a: "We provide a detailed site preparation guide including floor loading, utility connections (power, water, compressed air), and space requirements. Our team can visit your facility for a pre-installation assessment.",
        },
      ],
    },
    {
      title: "Maintenance & Service",
      icon: Factory,
      color: "from-emerald-500 to-green-500",
      questions: [
        {
          q: "What is your preventive maintenance schedule?",
          a: "We recommend quarterly preventive maintenance for optimal performance. This includes inspection, lubrication, calibration, and replacement of wear parts.",
        },
        {
          q: "Do you offer service contracts?",
          a: "Yes, we offer flexible service contracts including basic (remote support), premium (quarterly visits), and enterprise (dedicated engineer) plans.",
        },
        {
          q: "What is your emergency service response time?",
          a: "For critical issues, our emergency support is available 24/7 with response within 4 hours. Remote diagnostics available immediately.",
        },
        {
          q: "Can you service equipment from other manufacturers?",
          a: "Yes, our technicians are experienced with various equipment brands. We can provide maintenance, repairs, and upgrades for most beverage packaging machinery.",
        },
      ],
    },
    {
      title: "Spare Parts & Warranty",
      icon: BookOpen,
      color: "from-purple-500 to-pink-500",
      questions: [
        {
          q: "How do I order genuine spare parts?",
          a: "Parts can be ordered through our online portal, email, or phone. Provide your equipment serial number and part number from the manual for fastest service.",
        },
        {
          q: "What is your warranty coverage?",
          a: "All equipment comes with a 2-year comprehensive warranty covering parts and labor. Extended warranty options available up to 5 years.",
        },
        {
          q: "How long does parts delivery take?",
          a: "In-stock parts ship within 24 hours. Express air freight available for urgent orders. Standard sea freight for bulk orders takes 2-3 weeks.",
        },
        {
          q: "Do you offer a warranty on spare parts?",
          a: "Yes, all genuine spare parts carry a 12-month warranty from date of purchase.",
        },
      ],
    },
    {
      title: "Technical Documentation",
      icon: FileText,
      color: "from-orange-500 to-red-500",
      questions: [
        {
          q: "How do I access equipment manuals?",
          a: "All manuals are available in our online customer portal. You can also request printed copies with your equipment order.",
        },
        {
          q: "Do you provide CAD drawings?",
          a: "Yes, we provide 2D and 3D CAD drawings for integration planning. Request these through your project manager or customer portal.",
        },
        {
          q: "Are there video tutorials available?",
          a: "We maintain a library of training videos covering common procedures, maintenance tasks, and troubleshooting. Access is provided with your equipment purchase.",
        },
        {
          q: "How do I get electrical schematics?",
          a: "Electrical schematics are included in the technical documentation package delivered with your equipment. Digital copies are available in the customer portal.",
        },
      ],
    },
    {
      title: "Shipping & Logistics",
      icon: Clock,
      color: "from-indigo-500 to-violet-500",
      questions: [
        {
          q: "What shipping methods do you use?",
          a: "We use specialized industrial freight forwarders for all equipment shipments. Options include sea freight (FCL/LCL), air freight, and door-to-door delivery.",
        },
        {
          q: "Do you handle customs clearance?",
          a: "Yes, we provide full customs clearance assistance. Our logistics team prepares all documentation and works with your local customs brokers.",
        },
        {
          q: "What is the cost of shipping?",
          a: "Shipping costs vary by destination, equipment size, and chosen method. We provide detailed shipping quotes as part of your equipment proposal.",
        },
        {
          q: "Is shipping insurance included?",
          a: "Yes, all shipments include comprehensive marine and transit insurance. Additional coverage can be arranged upon request.",
        },
      ],
    },
  ];

  const quickResources = [
    { title: "Product Catalogs", icon: Download, count: 12, link: "#catalogs" },
    { title: "Technical Manuals", icon: FileText, count: 24, link: "#manuals" },
    { title: "CAD Drawings", icon: Cog, count: 36, link: "#cad" },
    { title: "Service Videos", icon: HelpCircle, count: 18, link: "#videos" },
  ];

  const toggleCategory = (categoryTitle: string) => {
    setOpenCategory(openCategory === categoryTitle ? null : categoryTitle);
  };

  const toggleFaq = (faqKey: string) => {
    setOpenFaqs((prev) => ({
      ...prev,
      [faqKey]: !prev[faqKey],
    }));
  };

  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.a.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0);

  return (
    <section className="py-16 bg-gradient-to-b from-amber-50/50 to-white dark:from-neutral-950 dark:to-neutral-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full text-sm font-medium mb-4">
              <HelpCircle size={16} />
              Technical FAQs
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 dark:text-amber-300 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-amber-700 dark:text-amber-400 max-w-2xl mx-auto">
              Find answers to common technical questions about our equipment,
              installation, maintenance, and support services.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-12">
            <div className="relative max-w-2xl mx-auto">
              <div className="absolute left-6 top-1/2 -translate-y-1/2">
                <Search className="text-amber-400" size={20} />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search FAQs, technical documentation, manuals..."
                className="w-full pl-14 pr-6 py-4 bg-white dark:bg-neutral-900 border-2 border-amber-300 dark:border-amber-800 rounded-2xl text-amber-900 dark:text-amber-300 placeholder-amber-500/50 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Quick Resources */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {quickResources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <button
                  key={index}
                  onClick={() => setSearchQuery(resource.title)}
                  className="group p-4 rounded-xl bg-white dark:bg-neutral-900 border border-amber-200 dark:border-amber-800 hover:border-amber-500 hover:shadow-md transition-all text-center"
                >
                  <Icon className="text-amber-500 w-6 h-6 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <div className="font-medium text-amber-800 dark:text-amber-300 text-sm mb-1">
                    {resource.title}
                  </div>
                  <div className="text-xs text-amber-600 dark:text-amber-400">
                    {resource.count} items
                  </div>
                </button>
              );
            })}
          </div>

          {/* FAQ Categories Accordion */}
          <div className="space-y-4 mb-12">
            {filteredCategories.map((category, idx) => {
              const Icon = category.icon;
              const isOpen = openCategory === category.title;

              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-neutral-900 rounded-2xl border border-amber-200 dark:border-amber-800 overflow-hidden"
                >
                  {/* Category Header */}
                  <button
                    onClick={() => toggleCategory(category.title)}
                    className="w-full p-6 flex items-center justify-between hover:bg-amber-50 dark:hover:bg-amber-950/30 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-br ${category.color} text-white shadow-md`}
                      >
                        <Icon size={20} />
                      </div>
                      <div className="text-left">
                        <h3 className="font-bold text-amber-800 dark:text-amber-300">
                          {category.title}
                        </h3>
                        <p className="text-sm text-amber-600 dark:text-amber-400">
                          {category.questions.length} questions
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`text-amber-500 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      size={20}
                    />
                  </button>

                  {/* Questions */}
                  {isOpen && (
                    <div className="px-6 pb-6 border-t border-amber-200 dark:border-amber-800">
                      {category.questions.map((faq, qIdx) => {
                        const faqKey = `${category.title}-${qIdx}`;
                        const isFaqOpen = openFaqs[faqKey];

                        return (
                          <div
                            key={qIdx}
                            className="border-b border-amber-100 dark:border-amber-800 last:border-0"
                          >
                            <button
                              onClick={() => toggleFaq(faqKey)}
                              className="w-full py-4 flex items-center justify-between text-left hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                            >
                              <span className="font-medium text-amber-800 dark:text-amber-300 pr-8">
                                {faq.q}
                              </span>
                              <ChevronDown
                                className={`text-amber-500 flex-shrink-0 transition-transform duration-300 ${
                                  isFaqOpen ? "rotate-180" : ""
                                }`}
                                size={16}
                              />
                            </button>

                            {isFaqOpen && (
                              <div className="pb-4 text-amber-700 dark:text-amber-400 text-sm leading-relaxed">
                                {faq.a}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {filteredCategories.length === 0 && (
              <div className="text-center py-12 bg-white dark:bg-neutral-900 rounded-2xl border border-amber-200 dark:border-amber-800">
                <HelpCircle className="text-amber-400 w-12 h-12 mx-auto mb-4" />
                <p className="text-amber-700 dark:text-amber-400">
                  No FAQs found matching "{searchQuery}"
                </p>
                <button
                  onClick={() => setSearchQuery("")}
                  className="mt-4 text-amber-600 dark:text-amber-400 underline hover:no-underline"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>

          {/* Still Need Help */}
          <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 rounded-3xl p-8 border border-amber-200 dark:border-amber-800">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-amber-500/20">
                  <Phone className="text-amber-500" size={28} />
                </div>
                <div>
                  <div className="font-bold text-amber-800 dark:text-amber-300 text-lg">
                    Still have questions?
                  </div>
                  <div className="text-sm text-amber-700 dark:text-amber-400">
                    Our technical support team is ready to help
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="mailto:support@olym-pak.com"
                  className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white font-semibold rounded-xl hover:from-amber-700 hover:to-amber-600 transition-all shadow-lg"
                >
                  <Mail size={18} />
                  Email Support
                </a>
                <a
                  href="tel:+8651212345678"
                  className="group flex items-center gap-3 px-6 py-3 bg-white dark:bg-neutral-900 border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-400 font-semibold rounded-xl hover:bg-amber-50 dark:hover:bg-amber-950/50 transition-colors"
                >
                  <Phone size={18} />
                  Call Us
                </a>
              </div>
            </div>
            <div className="mt-4 text-center text-sm text-amber-600 dark:text-amber-400">
              <p>
                Response time: within 4 hours | 24/7 emergency support available
              </p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-amber-100 dark:bg-amber-900/50 rounded-full">
              <Clock className="text-amber-500" size={14} />
              <span className="text-sm text-amber-700 dark:text-amber-400">
                Mon-Sat, 9am-7pm CT
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-amber-100 dark:bg-amber-900/50 rounded-full">
              <MessageSquare className="text-amber-500" size={14} />
              <span className="text-sm text-amber-700 dark:text-amber-400">
                Live chat available
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
