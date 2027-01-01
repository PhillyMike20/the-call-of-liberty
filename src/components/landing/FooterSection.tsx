import { Button } from "@/components/ui/button";
import { AmazonBuyLink } from "@/components/landing/AmazonBuyLink";
import { BOOK_ISBN, KINDLE_OFFER_NOTE, SAMPLE_PDF_URL } from "@/lib/site";
import { ExternalLink } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-16 bg-navy-dark">
      <div className="container px-4">
        {/* Final CTA */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream mb-4">
            Begin the Adventure Today
          </h2>
          <p className="text-cream/70 font-body mb-4 max-w-lg mx-auto">
            Join young readers discovering American history through epic poetry.
          </p>
          <p className="mb-6 text-sm text-cream/70">
            Paperback · 31 pages · ISBN {BOOK_ISBN} · Ages 7–12
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-secondary hover:bg-primary-foreground hover:text-primary text-secondary-foreground font-semibold text-lg px-8 py-6 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <AmazonBuyLink trackingId="buy-amazon-footer" location="footer">
                Buy paperback on Amazon
                <ExternalLink className="w-4 h-4 ml-2" />
              </AmazonBuyLink>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-cream/50 bg-transparent text-cream hover:bg-cream/20 hover:border-cream font-semibold text-lg px-8 py-6"
            >
              <AmazonBuyLink trackingId="buy-kindle-footer" location="footer" format="kindle">
                Get the Kindle edition
              </AmazonBuyLink>
            </Button>
          </div>
          <p className="mt-3 text-sm text-cream/70">{KINDLE_OFFER_NOTE}</p>
          <div className="mt-4">
            <a
              href={SAMPLE_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gold-light underline-offset-4 hover:underline"
            >
              Read a Sample
            </a>
          </div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-cream/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Book Title */}
            <div className="text-center md:text-left">
              <p className="font-serif text-lg text-cream">
                The Call of Liberty
              </p>
              <p className="text-cream/60 text-sm">
                George Washington's Epic Journey
              </p>
            </div>
            
            {/* Copyright */}
            <p className="text-cream/60 text-sm">
              © {new Date().getFullYear()} Michael Stirm II. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;