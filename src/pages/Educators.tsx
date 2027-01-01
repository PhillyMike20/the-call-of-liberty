import { SiteLayout } from "@/components/landing/SiteLayout";
import EducatorsSection from "@/components/landing/EducatorsSection";
import EducatorGuideSection from "@/components/landing/EducatorGuideSection";
import { AmazonBuyLink } from "@/components/landing/AmazonBuyLink";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
import { PAGE_PATHS } from "@/lib/site";

const Educators = () => {
  usePageMeta({
    title: "For Educators & Homeschoolers | The Call of Liberty",
    description:
      "Resources for families, librarians, teachers, and homeschoolers reading The Call of Liberty with children ages 7–12.",
    path: PAGE_PATHS.educators,
  });

  return (
    <SiteLayout>
      <section className="bg-gradient-hero py-20">
        <div className="container max-w-3xl px-4 text-center">
          <p className="mb-3 font-body text-sm uppercase tracking-widest text-gold-light">
            For educators, librarians & homeschool families
          </p>
          <h1 className="mb-6 font-serif text-4xl font-bold text-cream md:text-5xl">
            Read the epic together
          </h1>
          <p className="font-body text-lg leading-relaxed text-cream/85">
            The Call of Liberty is written for read-alouds, classroom discussion, and
            homeschool history and literature. The poetic form and illustrations give
            adults a shared text for talking about courage, perseverance, freedom, and
            sacrifice with readers ages 7–12.
          </p>
        </div>
      </section>
      <EducatorGuideSection downloadLocation="educators-page" />
      <EducatorsSection />
      <section className="bg-primary py-16">
        <div className="container px-4 text-center">
          <Button asChild size="lg" className="bg-gold px-8 py-6 text-navy hover:bg-cream">
            <AmazonBuyLink trackingId="buy-amazon-educators-page" location="educators-page">
              Buy on Amazon
            </AmazonBuyLink>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Educators;
