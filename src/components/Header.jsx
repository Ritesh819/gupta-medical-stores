"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X, MessageCircle, Clock } from "lucide-react";
import PharmacyLogo from "./PharmacyLogo";
import { BUSINESS_INFO, NAV_LINKS, createWhatsAppUrl } from "@/lib/pharmacyData";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/92 backdrop-blur-md border-b border-[#CBE8D9]/70 shadow-[0_6px_24px_-12px_rgba(23,43,36,0.12)]"
          : "bg-[#F7FAF8]/90 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#087A55]"
          aria-label="GUPTA MEDICAL STORES - Home"
        >
          <PharmacyLogo />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[#172B24]/85 transition-colors hover:bg-[#E8F7F0] hover:text-[#087A55]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="hidden xl:flex items-center gap-1.5 rounded-full bg-[#E8F7F0] px-3.5 py-1.5 text-xs font-medium text-[#087A55]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{BUSINESS_INFO.listedClosingTime}</span>
          </div>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#087A55] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#066042] hover:shadow-md active:scale-[0.98]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </div>

        {/* Mobile Call + Menu Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#087A55] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#066042]"
            aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBE8D9] bg-white text-[#172B24] transition-colors hover:bg-[#E8F7F0]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#CBE8D9]/70 bg-white shadow-lg"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 space-y-4">
              <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    className="rounded-xl px-4 py-3 text-base font-medium text-[#172B24] transition-colors hover:bg-[#E8F7F0] hover:text-[#087A55]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="border-t border-[#E8F7F0] pt-4 space-y-2.5">
                <div className="flex items-center justify-between px-2 text-xs text-[#465E55]">
                  <span>Tamkuhi Raj · Beside CHC/Govt. Hospital</span>
                  <span className="font-semibold text-[#087A55]">
                    {BUSINESS_INFO.listedClosingTime}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    onClick={handleNavClick}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087A55] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#066042]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={createWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavClick}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBE8D9] bg-[#E8F7F0] px-4 py-3 text-sm font-semibold text-[#087A55] transition-colors hover:bg-[#d7f0e3]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
