import { SiteLayout } from "@/components/landing/SiteLayout";
import { AmazonBuyLink } from "@/components/landing/AmazonBuyLink";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  BOOK_ISBN,
  BOOK_PAGE_COUNT,
  BOOK_PRICE_USD,
  KINDLE_ISBN,
  KINDLE_OFFER_NOTE,
  PAGE_PATHS,
  SAMPLE_PDF_URL,
} from "@/lib/site";
import { ResponsiveImage } from "@/components/landing/ResponsiveImage";
import bookCover from "@/assets/book-cover-new.jpeg";
import cover480 from "@/assets/optimized/cover-480.webp";
import cover800 from "@/assets/optimized/cover-800.webp";

const Buy = () => {
  usePageMeta({
    title: "Buy The Call of Liberty | Paperback and Kindle",
    description:
      "Buy The Call of Liberty: George Washington's Epic Journey as a paperback or Kindle edition on Amazon.",
    path: PAGE_PATHS.buy,
  });

  return (
    <SiteLayout>
      <section className="bg-gradient-warm py-20">
        <div className="container grid items-center gap-12 px-4 lg:grid-cols-2">
          <ResponsiveImage
            src={bookCover}
            webpSrcSet={`${cover480} 480w, ${cover800} 800w`}
            sizes="(max-width: 768px) 16rem, 20rem"
            alt="The Call of Liberty: George Washington's Epic Journey - Book Cover"
            width={1199}
            height={1920}
            loading="eager"
            className="mx-auto w-64 rounded-lg shadow-2xl md:w-80"
          />
          <div>
            <h1 className="mb-4 font-serif text-4xl font-bold text-primary md:text-5xl">
              Buy the Book
            </h1>
            <p className="mb-8 font-body text-lg leading-relaxed text-muted-foreground">
              Choose paperback or Kindle. Both editions are available on Amazon.
            </p>

            <div className="mb-6 rounded-xl bg-card p-6 shadow-lg">
              <h2 className="mb-2 font-serif text-2xl text-foreground">Paperback</h2>
              <p className="mb-4 font-body text-muted-foreground">
                ${BOOK_PRICE_USD} · {BOOK_PAGE_COUNT} pages · ISBN {BOOK_ISBN}
              </p>
              <Button asChild size="lg" className="bg-gold px-8 py-6 text-navy hover:bg-cream">
                <AmazonBuyLink trackingId="buy-amazon-buy-page" location="buy-page">
                  Buy paperback on Amazon
                </AmazonBuyLink>
              </Button>
            </div>

            <div className="rounded-xl bg-card p-6 shadow-lg">
              <h2 className="mb-2 font-serif text-2xl text-foreground">Kindle</h2>
              <p className="mb-4 font-body text-muted-foreground">
                {KINDLE_OFFER_NOTE} · ISBN {KINDLE_ISBN}
              </p>
              <Button asChild size="lg" variant="outline">
                <AmazonBuyLink trackingId="buy-kindle-buy-page" location="buy-page" format="kindle">
                  Get the Kindle edition
                </AmazonBuyLink>
              </Button>
            </div>

            <p className="mt-6">
              <a
                href={SAMPLE_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Read a Sample first
              </a>
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Buy;
