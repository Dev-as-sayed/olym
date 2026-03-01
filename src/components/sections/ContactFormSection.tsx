"use client";

import React from "react";
import { useState } from "react";
import {
  Send,
  User,
  Mail,
  Package,
  MessageCircle,
  Factory,
  Phone,
  FileText,
  HelpCircle,
} from "lucide-react";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        projectType: "",
        message: "",
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const projectTypes = [
    { value: "", label: "Select project type" },
    { value: "water-treatment", label: "Water Treatment System" },
    { value: "filling-line", label: "Filling Line" },
    { value: "bottle-blowing", label: "Bottle Blowing System" },
    { value: "packaging", label: "Secondary Packaging" },
    { value: "palletizing", label: "Palletizing System" },
    { value: "turnkey", label: "Complete Turnkey Solution" },
    { value: "upgrade", label: "Equipment Upgrade" },
    { value: "spare-parts", label: "Spare Parts" },
    { value: "service", label: "Service & Maintenance" },
    { value: "other", label: "Other Inquiry" },
  ];

  return (
    <section className="bg-gradient-to-b from-amber-50/50 to-white dark:from-neutral-950 dark:to-neutral-900 py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          {/* Section Header */}
          <div className="mb-12 text-center">
            <Badge
              variant="outline"
              className="mb-4 border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-amber-700 dark:text-amber-400"
            >
              <MessageCircle className="mr-1.5 h-4 w-4" />
              Engineering Consultation
            </Badge>
            <h2 className="mb-4 text-balance text-3xl font-bold text-amber-900 dark:text-amber-300 md:text-4xl">
              Request a Quote
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg text-amber-700 dark:text-amber-400">
              Tell us about your project requirements and our engineering team
              will provide a customized solution within 24 hours.
            </p>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-amber-200 dark:border-amber-800 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm p-8 shadow-xl md:p-12">
            {submitStatus === "success" ? (
              <div className="py-12 text-center">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20">
                  <Send className="h-8 w-8 text-emerald-500" />
                </div>
                <h3 className="mb-3 text-2xl font-bold text-amber-800 dark:text-amber-300">
                  Inquiry Sent Successfully!
                </h3>
                <p className="mb-8 text-amber-700 dark:text-amber-400">
                  Thank you for contacting us. Our engineering team will review
                  your requirements and respond within 4 hours.
                </p>
                <Button
                  onClick={() => setSubmitStatus("idle")}
                  className="bg-gradient-to-r from-amber-600 to-amber-500 text-white hover:from-amber-700 hover:to-amber-600"
                >
                  Submit Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Name & Company */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-amber-800 dark:text-amber-300">
                      Contact Name *
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2">
                        <User className="h-5 w-5 text-amber-500" />
                      </div>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 py-3 pl-12 pr-4 text-amber-800 dark:text-amber-300 placeholder:text-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        placeholder="John Smith"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-amber-800 dark:text-amber-300">
                      Company Name *
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2">
                        <Factory className="h-5 w-5 text-amber-500" />
                      </div>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 py-3 pl-12 pr-4 text-amber-800 dark:text-amber-300 placeholder:text-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        placeholder="Your Company Ltd."
                      />
                    </div>
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-amber-800 dark:text-amber-300">
                      Email Address *
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2">
                        <Mail className="h-5 w-5 text-amber-500" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 py-3 pl-12 pr-4 text-amber-800 dark:text-amber-300 placeholder:text-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-amber-800 dark:text-amber-300">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2">
                        <Phone className="h-5 w-5 text-amber-500" />
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 py-3 pl-12 pr-4 text-amber-800 dark:text-amber-300 placeholder:text-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        placeholder="+86 (512) 1234-5678"
                      />
                    </div>
                  </div>
                </div>

                {/* Project Type */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-amber-800 dark:text-amber-300">
                    Project Type *
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2">
                      <Package className="h-5 w-5 text-amber-500" />
                    </div>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 py-3 pl-12 pr-4 text-amber-800 dark:text-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 appearance-none"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23b45309' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                        backgroundPosition: "right 1rem center",
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "1.5em 1.5em",
                      }}
                    >
                      {projectTypes.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-amber-800 dark:text-amber-300">
                    Project Details *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full resize-none rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20 px-4 py-3 text-amber-800 dark:text-amber-300 placeholder:text-amber-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Please describe your requirements, production capacity, bottle types, etc."
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full gap-3 text-lg bg-gradient-to-r from-amber-600 to-amber-500 text-white hover:from-amber-700 hover:to-amber-600 shadow-lg"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Submitting Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Request Quote
                      </>
                    )}
                  </Button>
                </div>

                {/* Response Time Note */}
                <div className="flex items-center justify-center gap-2 text-sm text-amber-600 dark:text-amber-400">
                  <HelpCircle size={16} />
                  <span>Average response time: 4 hours</span>
                </div>

                {/* Privacy Note */}
                <p className="text-center text-sm text-amber-600 dark:text-amber-400">
                  By submitting this form, you agree to our privacy policy. Your
                  information is secure and will only be used for this inquiry.
                </p>
              </form>
            )}
          </div>

          {/* Additional Contact Options */}
          <div className="mt-8 text-center">
            <p className="text-amber-700 dark:text-amber-400">
              Need immediate assistance? Call our engineering team directly:{" "}
              <a
                href="tel:+8651212345678"
                className="font-semibold text-amber-600 dark:text-amber-400 hover:underline"
              >
                +86 (512) 1234-5678
              </a>
            </p>
            <p className="text-sm text-amber-600 dark:text-amber-400 mt-2">
              Available Monday-Saturday, 9:00 AM – 7:00 PM (China Time)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
