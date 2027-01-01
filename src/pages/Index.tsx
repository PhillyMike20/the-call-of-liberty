import SiteHeader from "@/components/landing/SiteHeader";
import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import LookInsideSection from "@/components/landing/LookInsideSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import AuthorTeaserSection from "@/components/landing/AuthorTeaserSection";
import EducatorsSection from "@/components/landing/EducatorsSection";
import EducatorGuideSection from "@/components/landing/EducatorGuideSection";
import NewsletterSection from "@/components/landing/NewsletterSection";
import FooterSection from "@/components/landing/FooterSection";
import { StickyBuyBar } from "@/components/landing/StickyBuyBar";

const Index = () => {
  return (
    <>
      <SiteHeader />
      <main className="overflow-hidden">
        <HeroSection />
        <AboutSection />
        <LookInsideSection />
        <TestimonialsSection />
        <EducatorsSection />
        <EducatorGuideSection downloadLocation="homepage" />
        <AuthorTeaserSection />
        <NewsletterSection />
        <FooterSection />
      </main>
      <StickyBuyBar />
    </>
  );
};

export default Index;
