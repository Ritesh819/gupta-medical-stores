"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin, Phone, Star, Truck } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/pharmacyData";

const EASE = [0.22, 1, 0.36, 1];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F7FAF8] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle ambient mint radial accent */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#E8F7F0] opacity-80 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#CBE8D9] bg-white px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#172B24] shadow-xs"
            >
              <MapPin className="h-3.5 w-3.5 text-[#087A55]" aria-hidden="true" />
              <span>Tamkuhi Raj, Uttar Pradesh</span>
              <span className="text-[#CBE8D9]" aria-hidden="true">
                •
              </span>
              <span className="text-[#087A55] font-semibold">
                Beside CHC / Govt. Hospital
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
              className="space-y-4"
            >
              <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[#172B24] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                Your Health Deserves{" "}
                <span className="text-[#087A55]">Care You Can Trust.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#465E55] sm:text-lg">
                Welcome to <strong className="font-semibold text-[#172B24]">GUPTA MEDICAL STORES</strong>,
                your neighbourhood pharmacy in Tamkuhi Raj. Discover convenient pharmacy services
                and contact us for medicine availability and delivery enquiries.
              </p>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#087A55] px-7 py-4 text-base font-semibold text-white shadow-[0_12px_28px_-10px_rgba(8,122,85,0.55)] transition-all duration-200 hover:bg-[#066042] hover:-translate-y-0.5 active:translate-y-0"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Our Pharmacy</span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CBE8D9] bg-white px-7 py-4 text-base font-semibold text-[#172B24] transition-all duration-200 hover:border-[#087A55]/40 hover:bg-[#E8F7F0]/60"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4 text-[#087A55]" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Hero Trust Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 border-t border-[#CBE8D9]/70"
            >
              <a
                href="#reviews"
                className="group inline-flex items-center gap-3 rounded-2xl py-1 pr-2 transition-opacity hover:opacity-90"
              >
                <div className="flex items-center gap-1 rounded-xl bg-[#E8F7F0] px-2.5 py-1.5">
                  <Star
                    className="h-4 w-4 fill-[#087A55] text-[#087A55]"
                    aria-hidden="true"
                  />
                  <span className="font-heading text-sm font-bold text-[#172B24]">
                    {BUSINESS_INFO.googleRating}
                  </span>
                </div>
                <div className="text-sm">
                  <span className="font-semibold text-[#172B24] group-hover:text-[#087A55] transition-colors">
                    {BUSINESS_INFO.googleRating} Google Rating
                  </span>
                  <span className="mx-1.5 text-[#CBE8D9]">•</span>
                  <span className="text-[#465E55]">
                    {BUSINESS_INFO.googleReviewsCount} Reviews
                  </span>
                </div>
              </a>

              <div className="hidden sm:flex items-center gap-2 text-sm text-[#465E55]">
                <Truck className="h-4 w-4 text-[#087A55]" aria-hidden="true" />
                <span>{BUSINESS_INFO.listedService}</span>
              </div>
            </motion.div>
          </div>

          {/* Visual Composition Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="relative">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] w-full overflow-hidden rounded-3xl border border-[#CBE8D9]/80 bg-white shadow-[0_24px_60px_-24px_rgba(23,43,36,0.2)]">
                <Image
                  src="/images/hero-pharmacy.jpg"
                  alt="Clean, bright modern pharmacy interior representing GUPTA MEDICAL STORES in Tamkuhi Raj"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#172B24]/55 via-transparent to-transparent"
                  aria-hidden="true"
                />

                {/* Overlaid editorial identity card */}
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 rounded-2xl border border-white/25 bg-white/92 backdrop-blur-md p-4 shadow-lg">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#087A55]">
                      Recognised Locally As
                    </p>
                    <p className="font-heading text-sm sm:text-base font-bold text-[#172B24]">
                      {BUSINESS_INFO.localIdentity}
                    </p>
                    <p className="text-xs text-[#465E55]">
                      Main Road, Beside CHC / Government Hospital
                    </p>
                  </div>
                  <div className="inline-flex shrink-0 items-center gap-1.5 self-start sm:self-auto rounded-full bg-[#E8F7F0] px-3 py-1.5 text-xs font-semibold text-[#087A55]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{BUSINESS_INFO.listedClosingTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
