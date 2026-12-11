import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustStrip from "@/components/TrustStrip";
import AboutSection from "@/components/AboutSection";
import MedicineCategories from "@/components/MedicineCategories";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import ContactLocationSection from "@/components/ContactLocationSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7FAF8] text-[#172B24]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrustStrip />
        <AboutSection />
        <MedicineCategories />
        <ServicesSection />
        <WhyChooseSection />
        <GoogleReviewsSection />
        <ContactLocationSection />
      </main>
      <Footer />
    </div>
  );
}
