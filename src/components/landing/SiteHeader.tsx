import { Button } from "@/components/ui/button";
import { AmazonBuyLink } from "@/components/landing/AmazonBuyLink";

const navLinks = [
  { href: "/#book", label: "The Book" },
  { href: "/#educators", label: "Educators" },
  { href: "/#author", label: "Author" },
];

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
        <div className="flex items-center gap-4 md:gap-6">
          <div className="hidden items-center gap-5 font-body text-sm text-cream md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-gold-light">
                {link.label}
              </a>
            ))}
          </div>
          <Button
            asChild
            size="sm"
            className="bg-gold px-4 py-2 font-semibold text-navy hover:bg-cream hover:text-navy sm:px-5"
          >
            <AmazonBuyLink trackingId="buy-amazon-header" location="header">
              Buy on Amazon
            </AmazonBuyLink>
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default SiteHeader;
