import SiteHeader from "@/components/landing/SiteHeader";
import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import TrailerSection from "@/components/landing/TrailerSection";
import GallerySection from "@/components/landing/GallerySection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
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
        <TrailerSection />
        <GallerySection />
        <TestimonialsSection />
        <AuthorSection />
        <EducatorsSection />
        <NewsletterSection />
        <FooterSection />
      </main>
    </>
  );
};

export default Index;