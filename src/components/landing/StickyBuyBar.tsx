import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AmazonBuyLink } from "@/components/landing/AmazonBuyLink";

export function StickyBuyBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight * 0.7);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-gold bg-cream/95 px-4 py-3 backdrop-blur md:hidden">
      <div className="flex items-center justify-between gap-3">
        <p className="font-body text-sm text-navy-dark">Paperback · Amazon</p>
        <Button asChild className="min-h-11 bg-gold px-5 font-semibold text-night hover:bg-cream">
          <AmazonBuyLink trackingId="buy-amazon-sticky" location="sticky-bar">
            Buy
          </AmazonBuyLink>
        </Button>
      </div>
    </div>
  );
}
