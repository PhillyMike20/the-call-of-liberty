import { forwardRef, type AnchorHTMLAttributes } from "react";
import { AMAZON_BOOK_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

interface AmazonBuyLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  trackingId: string;
  location: string;
}

export const AmazonBuyLink = forwardRef<HTMLAnchorElement, AmazonBuyLinkProps>(
  ({ trackingId, location, className, children, ...props }, ref) => {
    return (
      <a
        ref={ref}
        id={trackingId}
        data-buy-link="amazon"
        data-buy-location={location}
        href={AMAZON_BOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(className)}
        {...props}
      >
        {children}
      </a>
    );
  },
);

AmazonBuyLink.displayName = "AmazonBuyLink";
