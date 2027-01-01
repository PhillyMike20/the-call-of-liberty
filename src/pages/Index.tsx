import SiteHeader from "@/components/landing/SiteHeader";
import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import LookInsideSection from "@/components/landing/LookInsideSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import AuthorTeaserSection from "@/components/landing/AuthorTeaserSection";
import AuthorSection from "@/components/landing/AuthorSection";
import EducatorsSection from "@/components/landing/EducatorsSection";
import NewsletterSection from "@/components/landing/NewsletterSection";
import FooterSection from "@/components/landing/FooterSection";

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
        <AuthorTeaserSection />
        <AuthorSection />
        <NewsletterSection />
        <FooterSection />
      </main>
    </>
  );
};

export default Index;
