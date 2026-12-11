"use client";

import React, { useState } from "react";
import {
  HeartHandshake,
  MessageCircle,
  Phone,
  SearchCheck,
  Truck,
} from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";
import {
  BUSINESS_INFO,
  SERVICES_LIST,
  createWhatsAppUrl,
} from "@/lib/pharmacyData";

const SERVICE_ICONS = {
  searchCheck: SearchCheck,
  heartHandshake: HeartHandshake,
  truck: Truck,
};

export default function ServicesSection() {
  const [enquiryType, setEnquiryType] = useState("availability");

  const quickMessage =
    enquiryType === "delivery"
      ? "Hello Gupta Medical Stores, I would like to enquire about Medicine Delivery in Tamkuhi Raj."
      : "Hello Gupta Medical Stores, I would like to check medicine availability before visiting the store.";

  return (
    <section
      id="services"
      className="section-anchor bg-[#F7FAF8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center space-y-3">
          <span className="inline-flex items-center rounded-full bg-[#E8F7F0] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#087A55]">
            How We Help
          </span>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-[#172B24] sm:text-4xl">
            Pharmacy Services Designed for Local Convenience
          </h2>
          <p className="text-base leading-relaxed text-[#465E55]">
            Simple, direct ways to reach GUPTA MEDICAL STORES for medicine checks,
            in-store assistance, and delivery enquiries.
          </p>
        </Reveal>

        {/* Three Premium Service Blocks */}
        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES_LIST.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName] || SearchCheck;
            const isFeatured = Boolean(service.featured);
            const actionHref =
              service.ctaType === "phone"
                ? BUSINESS_INFO.phoneHref
                : createWhatsAppUrl(service.whatsappMessage);

            return (
              <StaggerItem
                key={service.id}
                className={`relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 transition-all duration-300 ${
                  isFeatured
                    ? "border-2 border-[#087A55] bg-[#087A55] text-white shadow-[0_22px_50px_-20px_rgba(8,122,85,0.45)]"
                    : "border border-[#CBE8D9] bg-white text-[#172B24] hover:border-[#087A55]/40 hover:shadow-[0_18px_40px_-24px_rgba(23,43,36,0.16)]"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isFeatured
                          ? "bg-white/15 text-white"
                          : "bg-[#E8F7F0] text-[#087A55]"
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span
                      className={`font-heading text-sm font-bold tracking-wider ${
                        isFeatured ? "text-[#E8F7F0]" : "text-[#087A55]/60"
                      }`}
                    >
                      {service.step}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                        isFeatured
                          ? "bg-white/15 text-[#E8F7F0]"
                          : "bg-[#E8F7F0] text-[#087A55]"
                      }`}
                    >
                      {service.highlight}
                    </span>
                    <h3 className="font-heading text-xl font-bold sm:text-2xl">
                      {service.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isFeatured ? "text-[#E8F7F0]/90" : "text-[#465E55]"
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-current/10">
                  <a
                    href={actionHref}
                    target={service.ctaType === "whatsapp" ? "_blank" : undefined}
                    rel={
                      service.ctaType === "whatsapp"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                      isFeatured
                        ? "bg-white text-[#087A55] hover:bg-[#E8F7F0]"
                        : "bg-[#087A55] text-white hover:bg-[#066042]"
                    }`}
                  >
                    {service.ctaType === "phone" ? (
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{service.ctaLabel}</span>
                  </a>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Direct Enquiry Action Strip */}
        <Reveal delay={0.12} className="mt-10">
          <div className="flex flex-col gap-5 rounded-3xl border border-[#CBE8D9] bg-white p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="font-heading text-lg font-bold text-[#172B24] sm:text-xl">
                Quick WhatsApp or Phone Enquiry
              </p>
              <p className="text-sm text-[#465E55]">
                Choose your enquiry type to start a prefilled WhatsApp message, or call us
                directly at {BUSINESS_INFO.phoneDisplay}.
              </p>
              <div
                className="inline-flex rounded-full border border-[#CBE8D9] bg-[#F7FAF8] p-1 mt-1"
                role="group"
                aria-label="Select WhatsApp enquiry topic"
              >
                <button
                  type="button"
                  onClick={() => setEnquiryType("availability")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    enquiryType === "availability"
                      ? "bg-[#087A55] text-white"
                      : "text-[#465E55] hover:text-[#172B24]"
                  }`}
                >
                  Availability Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => setEnquiryType("delivery")}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    enquiryType === "delivery"
                      ? "bg-[#087A55] text-white"
                      : "text-[#465E55] hover:text-[#172B24]"
                  }`}
                >
                  Delivery Enquiry
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={createWhatsAppUrl(quickMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#087A55] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#066042]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {enquiryType === "delivery"
                    ? "WhatsApp Delivery Enquiry"
                    : "WhatsApp Availability Check"}
                </span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CBE8D9] bg-[#E8F7F0] px-6 py-3.5 text-sm font-semibold text-[#087A55] transition-colors hover:bg-[#d8f1e4]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
