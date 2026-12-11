"use client";

import React from "react";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Truck,
} from "lucide-react";
import { Reveal } from "./MotionPrimitives";
import { BUSINESS_INFO, createWhatsAppUrl } from "@/lib/pharmacyData";

export default function ContactLocationSection() {
  return (
    <section
      id="contact"
      className="section-anchor bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl space-y-3">
          <span className="inline-flex items-center rounded-full bg-[#E8F7F0] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#087A55]">
            Visit or Contact Us
          </span>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-[#172B24] sm:text-4xl">
            Location & Direct Contact Details
          </h2>
          <p className="text-base leading-relaxed text-[#465E55]">
            Find us easily on Main Road right beside the CHC / Government Hospital in
            Tamkuhi Raj, or get in touch by phone and WhatsApp.
          </p>
        </Reveal>

        {/* Two-Column Contact Layout */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Complete Pharmacy Details */}
          <Reveal className="lg:col-span-6 flex flex-col justify-between rounded-3xl border border-[#CBE8D9] bg-[#F7FAF8] p-7 sm:p-9">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#087A55]">
                  Pharmacy Name
                </p>
                <h3 className="mt-1 font-heading text-2xl font-bold text-[#172B24]">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#465E55]">
                  {BUSINESS_INFO.localIdentity}
                </p>
              </div>

              <div className="space-y-5 border-t border-[#CBE8D9]/70 pt-6">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F0] text-[#087A55]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#465E55]">
                      Phone Number
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-0.5 inline-block font-heading text-lg font-bold text-[#172B24] transition-colors hover:text-[#087A55]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Full Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F0] text-[#087A55]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#465E55]">
                      Full Address
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed font-medium text-[#172B24]">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Listed Closing Time */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F0] text-[#087A55]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#465E55]">
                      Listed Closing Time
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#172B24]">
                      Closes at {BUSINESS_INFO.closingTimeShort} (10:00 PM)
                    </p>
                  </div>
                </div>

                {/* Delivery Enquiry Info */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F0] text-[#087A55]">
                    <Truck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#465E55]">
                      Delivery Enquiries
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#465E55]">
                      <strong className="font-semibold text-[#172B24]">
                        {BUSINESS_INFO.listedService}
                      </strong>{" "}
                      is listed as an available service. Please call or WhatsApp to
                      enquire about delivery availability for your location.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 border-t border-[#CBE8D9]/70 pt-6">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#087A55] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#066042]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={createWhatsAppUrl(
                  "Hello Gupta Medical Stores, I would like to enquire about medicine availability or delivery."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CBE8D9] bg-white px-5 py-3.5 text-sm font-semibold text-[#087A55] transition-colors hover:bg-[#E8F7F0]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </Reveal>

          {/* Right Column: Clean Editorial Location & Directions Card */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#CBE8D9] bg-[#E8F7F0]/45">
              {/* Architectural Landmark Map Visual */}
              <div className="relative flex-1 min-h-[300px] sm:min-h-[340px] p-6 sm:p-8 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#E8F7F0] via-[#F7FAF8] to-white">
                {/* Subtle architectural street grid lines */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id="tamkuhi-grid"
                      width="48"
                      height="48"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 48 0 L 0 0 0 48"
                        fill="none"
                        stroke="#CBE8D9"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#tamkuhi-grid)" />
                  {/* Stylized Main Road corridor */}
                  <path
                    d="M -20 220 Q 220 195 620 140"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="28"
                  />
                  <path
                    d="M -20 220 Q 220 195 620 140"
                    fill="none"
                    stroke="#087A55"
                    strokeOpacity="0.25"
                    strokeWidth="2"
                    strokeDasharray="8 6"
                  />
                </svg>

                {/* Top Landmark Tag */}
                <div className="relative flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#172B24] shadow-xs border border-[#CBE8D9]">
                    <Navigation className="h-3.5 w-3.5 text-[#087A55]" aria-hidden="true" />
                    <span>Tamkuhi Raj · PIN 274407</span>
                  </span>
                  <span className="rounded-full bg-[#087A55] px-3.5 py-1.5 text-xs font-semibold text-white">
                    Main Road Landmark
                  </span>
                </div>

                {/* Central Pin & Landmark Callout */}
                <div className="relative my-8 flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#087A55] text-white shadow-[0_12px_30px_rgba(8,122,85,0.4)] ring-8 ring-white">
                    <MapPin className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <div className="mt-4 max-w-sm rounded-2xl border border-[#CBE8D9] bg-white/95 backdrop-blur-xs px-5 py-4 shadow-md">
                    <p className="font-heading text-base font-bold text-[#172B24]">
                      {BUSINESS_INFO.name}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#087A55]">
                      Beside CHC / Government Hospital, Main Road
                    </p>
                    <p className="mt-1 text-xs text-[#465E55]">
                      {BUSINESS_INFO.cityStatePin}
                    </p>
                  </div>
                </div>

                {/* Bottom Directions Bar */}
                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#CBE8D9] bg-white p-4 shadow-xs">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#465E55]">
                      Google Maps Navigation
                    </p>
                    <p className="text-sm font-semibold text-[#172B24]">
                      Easy access from Main Road, Tamkuhi Raj
                    </p>
                  </div>
                  <a
                    href={BUSINESS_INFO.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#087A55] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#066042]"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
