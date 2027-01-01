import { forwardRef, type AnchorHTMLAttributes } from "react";
import { AMAZON_BOOK_URL, AMAZON_KINDLE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

interface AmazonBuyLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  trackingId: string;
  location: string;
  format?: "paperback" | "kindle";
}

export const AmazonBuyLink = forwardRef<HTMLAnchorElement, AmazonBuyLinkProps>(
  ({ trackingId, location, format = "paperback", className, children, ...props }, ref) => {
    return (
      <a
        ref={ref}
        id={trackingId}
        data-buy-link="amazon"
        data-buy-format={format}
        data-buy-location={location}
        href={format === "kindle" ? AMAZON_KINDLE_URL : AMAZON_BOOK_URL}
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
