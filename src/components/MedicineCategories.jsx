"use client";

import React from "react";
import Image from "next/image";
import { Info, MessageCircle, Phone } from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";
import {
  BUSINESS_INFO,
  MEDICINE_CATEGORIES,
  createWhatsAppUrl,
} from "@/lib/pharmacyData";

export default function MedicineCategories() {
  return (
    <section
      id="medicines"
      className="section-anchor bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center rounded-full bg-[#E8F7F0] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#087A55]">
              Healthcare Categories
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-[#172B24] sm:text-4xl">
              Everyday Categories You Can Enquire About
            </h2>
            <p className="text-base leading-relaxed text-[#465E55]">
              Explore the core healthcare categories available for enquiry at GUPTA MEDICAL
              STORES. Reach out directly by phone or WhatsApp to confirm availability before
              visiting.
            </p>
          </div>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start lg:self-auto rounded-full border border-[#CBE8D9] bg-[#F7FAF8] px-5 py-2.5 text-sm font-semibold text-[#087A55] transition-colors hover:bg-[#E8F7F0]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Confirm Stock: {BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </Reveal>

        {/* Transparent Demonstration Data Notice */}
        <Reveal delay={0.08} className="mt-8">
          <div
            role="note"
            className="flex items-start gap-3.5 rounded-2xl border border-[#CBE8D9] bg-[#E8F7F0]/70 px-5 py-4 text-sm text-[#172B24]"
          >
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#087A55]"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <strong className="font-semibold">Demonstration Catalogue Notice:</strong>{" "}
              Category cards and sample item labels below are presented strictly as{" "}
              <span className="font-semibold underline decoration-[#087A55]/40 underline-offset-2">
                demonstration data
              </span>{" "}
              to illustrate website layout. They do not represent live store inventory or
              guarantee stock. Please call{" "}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-semibold text-[#087A55] hover:underline"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>{" "}
              or message on WhatsApp to confirm actual availability.
            </p>
          </div>
        </Reveal>

        {/* 6 Editorial Category Cards */}
        <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MEDICINE_CATEGORIES.map((category) => (
            <StaggerItem
              key={category.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#CBE8D9]/80 bg-[#F7FAF8] transition-all duration-300 hover:border-[#087A55]/40 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(8,122,85,0.28)]"
            >
              {/* Image Header */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8F7F0]">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute top-3 left-3 rounded-full bg-white/92 backdrop-blur-xs px-3 py-1 text-[11px] font-semibold text-[#087A55] shadow-xs">
                  Demo Preview
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-3">
                  <h3 className="font-heading text-xl font-bold text-[#172B24]">
                    {category.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#465E55]">
                    {category.description}
                  </p>

                  {/* Clearly labeled Sample Demonstration Examples */}
                  <div className="pt-2">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#465E55]">
                      Sample Examples (Demo Only)
                    </p>
                    <ul className="space-y-1.5">
                      {category.sampleExamples.map((sample) => (
                        <li
                          key={sample}
                          className="flex items-center gap-2 text-xs text-[#465E55]"
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#087A55]/60"
                            aria-hidden="true"
                          />
                          <span>{sample}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Enquiry Action */}
                <div className="mt-6 border-t border-[#CBE8D9]/70 pt-4">
                  <a
                    href={createWhatsAppUrl(category.enquiryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white border border-[#CBE8D9] px-4 py-2.5 text-sm font-semibold text-[#087A55] transition-colors group-hover:bg-[#087A55] group-hover:border-[#087A55] group-hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire Availability</span>
                  </a>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
