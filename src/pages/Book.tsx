import { SiteLayout } from "@/components/landing/SiteLayout";
import LookInsideSection from "@/components/landing/LookInsideSection";
import { AmazonBuyLink } from "@/components/landing/AmazonBuyLink";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  BOOK_ISBN,
  BOOK_PAGE_COUNT,
  KINDLE_ISBN,
  KINDLE_OFFER_NOTE,
  PAGE_PATHS,
  SAMPLE_PDF_URL,
} from "@/lib/site";
import { ResponsiveImage } from "@/components/landing/ResponsiveImage";
import bookCover from "@/assets/book-cover-new.jpeg";
import cover480 from "@/assets/optimized/cover-480.webp";
import cover800 from "@/assets/optimized/cover-800.webp";

const Book = () => {
  usePageMeta({
    title: "About the Book | The Call of Liberty",
    description:
      "Preview The Call of Liberty: George Washington's Epic Journey, an illustrated epic poem for ages 7–12 with sample pages, illustrations, trailer, and book details.",
    path: PAGE_PATHS.book,
  });

  return (
    <SiteLayout>
      <section className="bg-gradient-hero py-20">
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
            <p className="mb-3 font-body text-sm uppercase tracking-widest text-gold-light">
              About the Book
            </p>
            <h1 className="mb-4 font-serif text-4xl font-bold text-cream md:text-5xl">
              The Call of Liberty
            </h1>
            <p className="mb-6 font-serif text-xl text-gold-light">
              George Washington's Epic Journey
            </p>
            <div className="space-y-4 font-body leading-relaxed text-cream/85">
              <p>A mythic journey. A legendary hero. The birth of a nation.</p>
              <p>
                What if America's founding were told the way the ancients told their greatest
                stories? The Call of Liberty: George Washington's Epic Journey is an illustrated
                epic poem for children ages 7–12 that reimagines George Washington's journey and
                the birth of the United States through the traditions of classical epic poetry.
              </p>
              <p>
                Guided by Libertas, the Roman goddess of freedom, George embarks on a
                myth-inspired adventure where history and legend intertwine. Along the way he
                meets legendary figures, faces daunting trials, and learns the virtues of
                courage, perseverance, freedom, and sacrifice.
              </p>
              <p>
                Written in lyrical verse inspired by The Odyssey, The Iliad, and The Aeneid, and
                paired with cinematic illustrations, this myth-inspired work of historical
                fiction turns American history into an epic that young readers can enjoy and
                families can share aloud. A glossary introduces the mythological figures in the
                story.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-warm py-16">
        <div className="container px-4">
          <h2 className="mb-6 text-center font-serif text-3xl font-bold text-primary">
            Book details
          </h2>
          <dl className="mx-auto grid max-w-2xl gap-4 font-body text-foreground sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted-foreground">Paperback ISBN</dt>
              <dd>{BOOK_ISBN}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Kindle ISBN</dt>
              <dd>{KINDLE_ISBN}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Length</dt>
              <dd>{BOOK_PAGE_COUNT} pages</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Intended readers</dt>
              <dd>Ages 7–12</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-gold px-8 py-6 text-navy hover:bg-cream">
              <AmazonBuyLink trackingId="buy-amazon-book" location="book">
                Buy paperback on Amazon
              </AmazonBuyLink>
            </Button>
            <Button asChild size="lg" variant="outline">
              <AmazonBuyLink trackingId="buy-kindle-book" location="book" format="kindle">
                Get the Kindle edition
              </AmazonBuyLink>
            </Button>
          </div>
          <p className="mt-3 text-center text-sm text-muted-foreground">{KINDLE_OFFER_NOTE}</p>
          <p className="mt-4 text-center">
            <a
              href={SAMPLE_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Read the sample PDF
            </a>
          </p>
        </div>
      </section>

      <LookInsideSection />
    </SiteLayout>
  );
};

export default Book;
