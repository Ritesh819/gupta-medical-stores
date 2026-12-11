import React from "react";
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import PharmacyLogo from "./PharmacyLogo";
import {
  BUSINESS_INFO,
  NAV_LINKS,
  createWhatsAppUrl,
} from "@/lib/pharmacyData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#172B24] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Branding Column */}
          <div className="lg:col-span-5 space-y-5">
            <PharmacyLogo light showSubtitle />
            <p className="max-w-sm text-sm leading-relaxed text-[#E8F7F0]/80">
              Your neighbourhood pharmacy on Main Road, Tamkuhi Raj, beside CHC /
              Government Hospital. Reach out by phone or WhatsApp for medicine
              availability and delivery enquiries.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#E8F7F0]">
              <Clock className="h-3.5 w-3.5 text-[#5CE1AE]" aria-hidden="true" />
              <span>{BUSINESS_INFO.listedClosingTime}</span>
              <span className="text-white/30">•</span>
              <span>{BUSINESS_INFO.listedService}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#E8F7F0]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E8F7F0]/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#reviews"
                  className="text-[#E8F7F0]/80 transition-colors hover:text-white"
                >
                  Google Reviews ({BUSINESS_INFO.googleRatingOutOf})
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Address Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#E8F7F0]">
              Contact & Address
            </h3>
            <ul className="space-y-3.5 text-sm text-[#E8F7F0]/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5CE1AE]" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#5CE1AE]" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-white hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#5CE1AE]"
                  aria-hidden="true"
                />
                <a
                  href={createWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li className="flex items-center gap-3">
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-[#5CE1AE]"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  Get Google Maps Directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-7 text-xs text-[#E8F7F0]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {BUSINESS_INFO.name}, Tamkuhi Raj. All rights reserved.
          </p>
          <p>
            Sample category examples shown on this site are demonstration placeholders only.
          </p>
        </div>
      </div>
    </footer>
  );
}
