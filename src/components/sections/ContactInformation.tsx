// components/ContactInformation.tsx
"use client";

import {
  Mail,
  Phone,
  Clock,
  MapPin,
  MessageCircle,
  ChevronRight,
  Factory,
  Headphones,
  Globe,
  FileText,
} from "lucide-react";
import { useState } from "react";

const ContactInformation = () => {
  const [activeMethod, setActiveMethod] = useState(0);

  const contactDetails = [
    {
      icon: Mail,
      title: "Sales Inquiries",
      value: "sales@olym-pak.com",
      description: "Response within 4 hours",
      color: "from-amber-500 to-amber-600",
      action: "mailto:sales@olym-pak.com",
    },
    {
      icon: Phone,
      title: "24/7 Technical Support",
      value: "+86 (512) 1234-5678",
      description: "Available 24/7 for emergencies",
      color: "from-emerald-500 to-green-500",
      action: "tel:+8651212345678",
    },
    {
      icon: Clock,
      title: "Business Hours",
      value: "Monday – Saturday",
      description: "9:00 AM – 7:00 PM (China Time)",
      color: "from-blue-500 to-cyan-500",
      action: null,
    },
    {
      icon: MapPin,
      title: "Factory Location",
      value: "Leyu Town, Zhangjiagang",
      description: "Jiangsu Province, China 215600",
      color: "from-purple-500 to-pink-500",
      action: "https://maps.google.com/?q=Zhangjiagang+Jiangsu+China",
    },
    {
      icon: Factory,
      title: "Facility Tour",
      value: "Schedule a Visit",
      description: "6,000m² manufacturing facility",
      color: "from-orange-500 to-amber-500",
      action: "/schedule-tour",
    },
    {
      icon: Headphones,
      title: "After-Sales Service",
      value: "service@olym-pak.com",
      description: "Spare parts & maintenance",
      color: "from-red-500 to-rose-500",
      action: "mailto:service@olym-pak.com",
    },
  ];

  const departmentContacts = [
    {
      department: "Engineering & Design",
      email: "engineering@olym-pak.com",
      phone: "+86 (512) 1234-5679",
      icon: FileText,
    },
    {
      department: "Project Management",
      email: "projects@olym-pak.com",
      phone: "+86 (512) 1234-5680",
      icon: Globe,
    },
    {
      department: "Spare Parts",
      email: "parts@olym-pak.com",
      phone: "+86 (512) 1234-5681",
      icon: Factory,
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-amber-50/50 to-white dark:from-neutral-950 dark:to-neutral-900">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full text-sm font-medium mb-4">
              <MessageCircle size={16} />
              Get in Touch
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 dark:text-amber-300 mb-4">
              Contact Information
            </h2>
            <p className="text-lg text-amber-700 dark:text-amber-400">
              Reach our engineering and support teams directly
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {contactDetails.map((detail, index) => {
              const Icon = detail.icon;
              const isActive = activeMethod === index;

              return (
                <div
                  key={index}
                  onClick={() =>
                    detail.action &&
                    window.open(
                      detail.action,
                      detail.action.startsWith("http") ? "_blank" : "_self",
                    )
                  }
                  onMouseEnter={() => setActiveMethod(index)}
                  className={`relative group p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-br from-amber-500/20 to-amber-600/10 backdrop-blur-xl shadow-xl scale-[1.02] border-2 border-amber-500"
                      : "bg-white dark:bg-neutral-900 border border-amber-200 dark:border-amber-800 hover:shadow-lg hover:border-amber-300 dark:hover:border-amber-700"
                  } ${detail.action ? "hover:cursor-pointer" : "cursor-default"}`}
                >
                  {/* Icon */}
                  <div
                    className={`mb-4 p-3 rounded-xl w-14 h-14 flex items-center justify-center bg-gradient-to-br ${detail.color} text-white transition-transform duration-300 group-hover:scale-110 shadow-lg`}
                  >
                    <Icon size={24} />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-sm font-medium text-amber-700 dark:text-amber-400 mb-2">
                      {detail.title}
                    </h3>
                    <p
                      className={`text-lg font-semibold mb-2 ${
                        detail.action
                          ? "text-amber-800 dark:text-amber-300"
                          : "text-amber-900 dark:text-amber-300"
                      }`}
                    >
                      {detail.value}
                    </p>
                    <p className="text-sm text-amber-600 dark:text-amber-400">
                      {detail.description}
                    </p>
                  </div>

                  {/* Click Indicator */}
                  {detail.action && (
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="p-1 rounded-lg bg-amber-500/20">
                        <ChevronRight className="text-amber-500" size={16} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Department Contacts */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-amber-800 dark:text-amber-300 mb-6 text-center">
              Department Contacts
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {departmentContacts.map((dept, index) => {
                const Icon = dept.icon;
                return (
                  <div
                    key={index}
                    className="p-6 rounded-xl bg-white dark:bg-neutral-900 border border-amber-200 dark:border-amber-800 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-amber-500/20">
                        <Icon className="text-amber-500" size={20} />
                      </div>
                      <h4 className="font-semibold text-amber-800 dark:text-amber-300">
                        {dept.department}
                      </h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Mail size={14} className="text-amber-500" />
                        <a
                          href={`mailto:${dept.email}`}
                          className="text-amber-600 dark:text-amber-400 hover:underline"
                        >
                          {dept.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone size={14} className="text-amber-500" />
                        <a
                          href={`tel:${dept.phone}`}
                          className="text-amber-600 dark:text-amber-400 hover:underline"
                        >
                          {dept.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Chat & Support */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Live Chat Indicator */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-300 dark:border-amber-700">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-amber-500/20">
                    <MessageCircle className="text-amber-500" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-amber-800 dark:text-amber-300">
                      Live Technical Support
                    </div>
                    <div className="text-sm text-amber-700 dark:text-amber-400">
                      Chat with our engineers in real-time
                    </div>
                  </div>
                </div>
                <button className="px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-500 text-white font-semibold rounded-xl hover:from-amber-700 hover:to-amber-600 transition-all whitespace-nowrap shadow-lg">
                  Start Live Chat
                </button>
              </div>
            </div>

            {/* Emergency Support */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-red-500/10 to-rose-500/10 border border-red-300 dark:border-red-800">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-red-500/20">
                    <Phone className="text-red-500" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-red-700 dark:text-red-400">
                      Emergency Support
                    </div>
                    <div className="text-sm text-red-600 dark:text-red-400">
                      24/7 for critical issues
                    </div>
                  </div>
                </div>
                <a
                  href="tel:+8651212345678"
                  className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-500 text-white font-semibold rounded-xl hover:from-red-700 hover:to-red-600 transition-all whitespace-nowrap shadow-lg"
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>

          {/* Business Hours Note */}
          <div className="mt-8 text-center">
            <p className="text-sm text-amber-600 dark:text-amber-400">
              <Clock className="inline mr-1" size={14} />
              Our engineering team is available during business hours. For
              urgent technical issues, please use the emergency support line.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInformation;
