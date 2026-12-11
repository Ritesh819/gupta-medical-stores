"use client";

import React from "react";
import { ExternalLink, ShieldCheck, Star } from "lucide-react";
import { Reveal } from "./MotionPrimitives";
import { BUSINESS_INFO } from "@/lib/pharmacyData";

export default function GoogleReviewsSection() {
  return (
    <section
      id="reviews"
      className="section-anchor bg-[#F7FAF8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#087A55] px-6 py-12 text-white shadow-[0_28px_65px_-28px_rgba(8,122,85,0.55)] sm:px-12 sm:py-16 lg:px-16">
            {/* Subtle decorative radial highlights */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E8F7F0]/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Rating Showcase */}
              <div className="lg:col-span-5 flex flex-col items-start space-y-4 rounded-3xl border border-white/15 bg-white/10 p-7 backdrop-blur-sm">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#E8F7F0]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Verified Google Listing</span>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="font-heading text-5xl font-extrabold tracking-tight sm:text-6xl">
                    {BUSINESS_INFO.googleRating}
                  </span>
                  <span className="text-xl font-medium text-[#E8F7F0]/80">
                    / 5
                  </span>
                </div>

                <div
                  className="flex items-center gap-1.5"
                  aria-label="Rated 4.9 out of 5 stars on Google"
                >
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      className="h-5 w-5 fill-[#FBBF24] text-[#FBBF24]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="text-sm font-medium text-[#E8F7F0]">
                  Based on{" "}
                  <strong className="font-bold text-white">
                    {BUSINESS_INFO.googleReviewsCount} Google Reviews
                  </strong>{" "}
                  for {BUSINESS_INFO.name}, Tamkuhi Raj.
                </p>
              </div>

              {/* Editorial Copy & Direct Link */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                    Recognised by {BUSINESS_INFO.googleReviewsCount} Customers on Google
                  </h2>
                  <p className="max-w-xl text-base leading-relaxed text-[#E8F7F0]/90">
                    With a{" "}
                    <strong className="font-semibold text-white">
                      {BUSINESS_INFO.googleRatingOutOf} rating across{" "}
                      {BUSINESS_INFO.googleReviewsCount} reviews
                    </strong>
                    , GUPTA MEDICAL STORES has earned strong appreciation from people
                    visiting Tamkuhi Raj and Main Road. To maintain complete
                    authenticity, individual customer reviews are viewed directly on our
                    live Google Business listing rather than copied here.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <a
                    href={BUSINESS_INFO.googleMapsListingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#087A55] shadow-md transition-all hover:bg-[#E8F7F0] hover:-translate-y-0.5"
                  >
                    <span>View Google Reviews</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <span className="text-xs text-[#E8F7F0]/80">
                    Opens official Google Maps business listing in a new tab
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
