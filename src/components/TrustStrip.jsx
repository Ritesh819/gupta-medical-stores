"use client";

import React from "react";
import { MapPin, Star, Truck, Users } from "lucide-react";
import { StaggerContainer, StaggerItem } from "./MotionPrimitives";
import { TRUST_ITEMS } from "@/lib/pharmacyData";

const ICON_MAP = {
  star: Star,
  users: Users,
  mapPin: MapPin,
  truck: Truck,
};

export default function TrustStrip() {
  return (
    <section
      aria-label="Key Pharmacy Highlights"
      className="border-y border-[#CBE8D9]/70 bg-white py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#CBE8D9]/70">
          {TRUST_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.iconName] || Star;
            return (
              <StaggerItem
                key={item.id}
                className="flex items-start gap-4 lg:px-7 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8F7F0] text-[#087A55]">
                  <Icon
                    className={`h-5 w-5 ${
                      item.iconName === "star" ? "fill-[#087A55]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-0.5">
                  <p className="font-heading text-lg font-bold text-[#172B24]">
                    {item.value}
                  </p>
                  <p className="text-sm font-semibold text-[#087A55]">{item.label}</p>
                  <p className="text-xs leading-relaxed text-[#465E55]">
                    {item.detail}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
