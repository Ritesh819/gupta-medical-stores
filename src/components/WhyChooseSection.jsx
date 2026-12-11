"use client";

import React from "react";
import {
  Award,
  HeartHandshake,
  MapPin,
  PhoneCall,
  Truck,
} from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";
import { BUSINESS_INFO, WHY_CHOOSE_ITEMS } from "@/lib/pharmacyData";

const WHY_ICONS = {
  mapPin: MapPin,
  heartHandshake: HeartHandshake,
  phoneCall: PhoneCall,
  truck: Truck,
  award: Award,
};

export default function WhyChooseSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Heading Column */}
          <Reveal className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center rounded-full bg-[#E8F7F0] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#087A55]">
              Why Choose Us
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#172B24] sm:text-4xl lg:leading-[1.15]">
              Dependable Neighbourhood Support When It Matters Most
            </h2>
            <p className="text-base leading-relaxed text-[#465E55]">
              When you need medicines quickly, clarity and convenience matter.{" "}
              <strong className="font-semibold text-[#172B24]">
                {BUSINESS_INFO.name}
              </strong>{" "}
              combines an easy-to-reach Main Road location with direct phone enquiries
              and strong local trust.
            </p>

            <div className="rounded-2xl border border-[#CBE8D9] bg-[#E8F7F0]/60 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087A55]">
                Verified Neighbourhood Presence
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-[#172B24]">
                {BUSINESS_INFO.localIdentity}
              </p>
              <p className="mt-1 text-sm text-[#465E55]">
                {BUSINESS_INFO.shortAddress}
              </p>
            </div>
          </Reveal>

          {/* Structured Highlights List */}
          <StaggerContainer className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[item.iconName] || MapPin;
              const isWide = idx === WHY_CHOOSE_ITEMS.length - 1;
              return (
                <StaggerItem
                  key={item.id}
                  className={`rounded-2xl border border-[#CBE8D9]/80 bg-[#F7FAF8] p-6 transition-colors hover:border-[#087A55]/40 hover:bg-white ${
                    isWide ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F0] text-[#087A55]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-heading text-lg font-bold text-[#172B24]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#465E55]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
