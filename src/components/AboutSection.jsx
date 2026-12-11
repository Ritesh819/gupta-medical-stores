"use client";

import React from "react";
import Image from "next/image";
import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Reveal } from "./MotionPrimitives";
import { BUSINESS_INFO } from "@/lib/pharmacyData";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="section-anchor bg-[#F7FAF8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photography Column */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#CBE8D9] bg-white shadow-[0_20px_50px_-24px_rgba(23,43,36,0.18)]">
                <Image
                  src="/images/about-pharmacy.jpg"
                  alt="Warm, clean pharmacy counter at GUPTA MEDICAL STORES in Tamkuhi Raj"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>

              {/* Subtle architectural badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-6 rounded-2xl border border-[#CBE8D9] bg-white px-5 py-3.5 shadow-md">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#087A55]">
                  Local Identity
                </p>
                <p className="font-heading text-sm font-bold text-[#172B24]">
                  {BUSINESS_INFO.localIdentity}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Narrative Column */}
          <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F7F0] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#087A55]">
                About Our Pharmacy
              </span>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-[#172B24] sm:text-4xl lg:leading-[1.15]">
                Your Neighbourhood Pharmacy, Built Around Care.
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#465E55]">
              <p>
                Located on Main Road beside the CHC / Government Hospital in Tamkuhi Raj,{" "}
                <strong className="font-semibold text-[#172B24]">
                  GUPTA MEDICAL STORES
                </strong>{" "}
                — widely recognized in the community as{" "}
                <strong className="font-semibold text-[#172B24]">
                  Master Sahab / Motilal Ji Ka Dwaakhana
                </strong>{" "}
                — serves local families, patients, and hospital visitors with accessible,
                attentive pharmacy support.
              </p>
              <p>
                Whether you are visiting the store in person on Main Road or calling ahead
                to check medicine availability and delivery possibilities, our focus remains
                simple: respectful guidance, clear communication, and dependable everyday
                care until {BUSINESS_INFO.closingTimeShort}.
              </p>
            </div>

            {/* Key Verified Facts Strip */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-[#CBE8D9]/80 bg-white p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#087A55]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#172B24]">
                    Beside CHC / Govt. Hospital
                  </p>
                  <p className="text-xs text-[#465E55]">
                    Main Road, Tamkuhi Raj – 274407
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#CBE8D9]/80 bg-white p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#087A55]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#172B24]">
                    {BUSINESS_INFO.listedClosingTime}
                  </p>
                  <p className="text-xs text-[#465E55]">
                    Evening access for urgent family needs
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#087A55] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#066042]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#465E55]">
                <ShieldCheck className="h-4 w-4 text-[#087A55]" aria-hidden="true" />
                <span>4.9/5 Google Rating across 85 Reviews</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
