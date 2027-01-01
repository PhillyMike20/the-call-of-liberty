import { Star } from "lucide-react";
import { AMAZON_RATING_LABEL, AMAZON_REVIEWS_URL, SHOW_READER_QUOTES } from "@/lib/site";

const verifiedAmazonReviews = [
  {
    name: "Brenda F.",
    title: "The Call of Liberty: George Washington's Epic Journey is AWESOME!",
    text: "I highly recommend The Call of Liberty! Growing up I hated history class, but I purchased this book with the hope of giving my 2 grandsons (when they're a little older -- now 3-years-old and 7 months-old) a taste of history that they can enjoy and boy it did not disappoint! Written in poetic form, it is an easy read and teaches the child about the history of George Washington in a magical rather than boring way. And the illustrations are phenomenal! So well written that I can't wait until my grandsons are older and they can enjoy reading it.",
    rating: 5,
    format: "Paperback",
    date: "December 30, 2025",
  },
  {
    name: "Cathy R",
    title: "Very Nice!",
    text: "This book has great poetry and illustrations. It's good for any age, young or old, to enjoy. It will be added to my 250 America (Simiquincentennial) memorabilia collection.",
    rating: 5,
    format: "Paperback",
    date: "March 7, 2026",
  },
];

const pendingQuotes = [
  {
    name: "Dr. Melody",
    quote:
      "The Call of Liberty is a wonderfully written and visually rich book that brings American history to life in a way that feels magical rather than dry. The poetic language makes it a joy to read aloud, and the story feels both educational and inspiring without ever feeling like a lesson. This is not just a children's book—it's an invitation to curiosity, imagination, and a deeper appreciation of history. Highly recommended.",
  },
  {
    name: "VS",
    quote:
      "Excellent for families and kids with an interest in learning American History in a fun, new and creative way. Excited to see what else comes from this author.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="bg-gradient-warm py-24">
      <div className="container px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="mb-4 font-serif text-3xl font-bold text-primary md:text-4xl">
            From readers on Amazon
          </h2>
          <p className="font-body text-lg leading-relaxed text-muted-foreground">
            {AMAZON_RATING_LABEL}
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {verifiedAmazonReviews.map((review) => (
            <article key={review.name} className="rounded-xl bg-card p-8 shadow-lg">
              <div className="mb-3 flex gap-1" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>
              <h3 className="mb-3 font-serif text-xl font-semibold text-foreground">
                {review.title}
              </h3>
              <p className="mb-6 font-body leading-relaxed text-foreground/90">
                {review.text}
              </p>
              <p className="font-serif font-semibold text-foreground">{review.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Verified Purchase · Amazon · {review.format} · {review.date}
              </p>
              <a
                href={AMAZON_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                Read this review on Amazon
              </a>
            </article>
          ))}
        </div>

        {SHOW_READER_QUOTES && (
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2">
            {pendingQuotes.map((quote) => (
              <article key={quote.name} className="rounded-xl border border-dashed border-border bg-card/70 p-8">
                <p className="mb-4 font-body italic leading-relaxed text-foreground/90">
                  "{quote.quote}"
                </p>
                <p className="font-serif font-semibold text-foreground">{quote.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Source pending author confirmation
                </p>
              </article>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <a
            href={AMAZON_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-8 py-3 font-semibold text-primary-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
          >
            Read all reviews on Amazon
          </a>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
