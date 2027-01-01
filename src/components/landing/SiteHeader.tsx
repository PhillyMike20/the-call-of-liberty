import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AmazonBuyLink } from "@/components/landing/AmazonBuyLink";
import { PAGE_PATHS } from "@/lib/site";

const navLinks = [
  { href: PAGE_PATHS.book, label: "The Book" },
  { href: PAGE_PATHS.educators, label: "Educators" },
  { href: PAGE_PATHS.author, label: "Author" },
];

const SiteHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/30 bg-night/95 backdrop-blur-md">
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
        <div className="flex items-center gap-3 md:gap-6">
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
            className="min-h-11 bg-gold px-4 py-2 font-semibold text-navy hover:bg-cream hover:text-navy sm:px-5"
          >
            <AmazonBuyLink trackingId="buy-amazon-header" location="header">
              Buy on Amazon
            </AmazonBuyLink>
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-cream md:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-night text-cream">
              <SheetHeader>
                <SheetTitle className="text-cream">Menu</SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-4 font-body text-lg">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="min-h-11 py-2 hover:text-gold-light"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};

export default SiteHeader;
