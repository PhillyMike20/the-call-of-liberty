import { Button } from "@/components/ui/button";
import { AmazonBuyLink } from "@/components/landing/AmazonBuyLink";
import {
  AMAZON_RATING_LABEL,
  AMAZON_REVIEWS_URL,
  SAMPLE_PDF_URL,
  SHORT_DESCRIPTION,
} from "@/lib/site";
import { ResponsiveImage } from "@/components/landing/ResponsiveImage";
import bookCover from "@/assets/book-cover-new.jpeg";
import cover480 from "@/assets/optimized/cover-480.webp";
import cover800 from "@/assets/optimized/cover-800.webp";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-sunset rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 flex flex-col lg:flex-row items-center justify-center gap-12 px-4 pb-20 pt-28 min-h-screen">
        <div className="animate-float">
          <div className="relative">
            <div className="absolute -inset-4 bg-gold/20 blur-2xl rounded-lg" />
            <ResponsiveImage
              src={bookCover}
              webpSrcSet={`${cover480} 480w, ${cover800} 800w`}
              sizes="(max-width: 768px) 18rem, 24rem"
              alt="The Call of Liberty: George Washington's Epic Journey - Book Cover"
              width={1199}
              height={1920}
              loading="eager"
              className="relative w-72 rounded-md border-[3px] border-gold shadow-2xl md:w-80 lg:w-96"
            />
          </div>
        </div>

        <div className="text-center lg:text-left max-w-xl">
          <p className="text-gold-light uppercase tracking-widest text-sm mb-4 font-body">
            An illustrated epic poem for ages 7–12
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-cream leading-tight mb-6">
            The Call of{" "}
            <span className="text-gradient-gold">Liberty</span>
          </h1>

          <p className="text-xl md:text-2xl text-gold-light font-serif mb-4">
            George Washington's Epic Journey
          </p>

          <p className="text-cream/80 text-lg mb-8 font-body leading-relaxed">
            {SHORT_DESCRIPTION}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button
              asChild
              size="lg"
              className="bg-gold text-navy hover:bg-cream hover:text-navy font-semibold text-lg px-8 py-6 transition-colors"
            >
              <AmazonBuyLink trackingId="buy-amazon-hero" location="hero">
                Buy on Amazon
              </AmazonBuyLink>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-cream/50 bg-transparent text-cream hover:bg-cream/20 hover:border-cream font-semibold text-lg px-8 py-6 transition-colors"
            >
              <a href={SAMPLE_PDF_URL} target="_blank" rel="noopener noreferrer">
                Read a Sample
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-cream/50 bg-transparent text-cream hover:bg-cream/20 hover:border-cream font-semibold text-lg px-8 py-6 transition-colors"
            >
              <a href="#trailer">Watch the Trailer</a>
            </Button>
          </div>

          <div className="mt-8 flex flex-col gap-2 text-cream/80 sm:flex-row sm:items-center sm:gap-6 justify-center lg:justify-start">
            <p className="text-sm font-body">
              Paperback · 31 pages · Ages 7–12 · Illustrated
            </p>
            <a
              href={AMAZON_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gold-light underline-offset-4 hover:underline"
            >
              {AMAZON_RATING_LABEL}
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce md:block">
        <div className="w-6 h-10 border-2 border-cream/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-cream/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
