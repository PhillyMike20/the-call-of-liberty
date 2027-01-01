import { Button } from "@/components/ui/button";
import { AmazonBuyLink } from "@/components/landing/AmazonBuyLink";

const SiteHeader = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/10 bg-navy-dark/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="container flex items-center justify-between gap-3 px-4 py-3"
      >
        <a
          href="/"
          className="font-serif text-base font-semibold tracking-tight text-cream sm:text-lg md:text-xl"
        >
          The Call of Liberty
        </a>
        <Button
          asChild
          size="sm"
          className="bg-gold px-4 py-2 font-semibold text-navy hover:bg-cream hover:text-navy sm:px-5"
        >
          <AmazonBuyLink trackingId="buy-amazon-header" location="header">
            Buy on Amazon
          </AmazonBuyLink>
        </Button>
      </nav>
    </header>
  );
};

export default SiteHeader;
