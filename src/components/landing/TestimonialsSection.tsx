import { Quote, Star } from "lucide-react";
import { AMAZON_RATING_LABEL, AMAZON_REVIEWS_URL, SHOW_READER_QUOTES } from "@/lib/site";

const testimonials = [
  {
    name: "Dr. Melody",
    quote:
      "The Call of Liberty is a wonderfully written and visually rich book that brings American history to life in a way that feels magical rather than dry. The poetic language makes it a joy to read aloud, and the story feels both educational and inspiring without ever feeling like a lesson. This is not just a children's book—it's an invitation to curiosity, imagination, and a deeper appreciation of history. Highly recommended.",
    rating: 5,
  },
  {
    name: "Brenda F.",
    quote:
      "I purchased this book with the hope of giving my 2 grandsons a taste of history that they can enjoy—and boy it did not disappoint! Written in poetic form, it is an easy read and teaches the child about the history of George Washington in a magical rather than boring way. And the illustrations are phenomenal!",
    rating: 5,
  },
  {
    name: "VS",
    quote:
      "Excellent for families and kids with an interest in learning American History in a fun, new and creative way. Excited to see what else comes from this author.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  if (!SHOW_READER_QUOTES) {
    return (
      <section className="py-24 bg-gradient-warm">
        <div className="container px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-serif font-bold text-primary md:text-4xl">
              Reader Reviews
            </h2>
            <p className="mb-8 text-lg font-body leading-relaxed text-muted-foreground">
              See what readers are saying about The Call of Liberty on Amazon.
            </p>
            <a
              href={AMAZON_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-8 py-3 font-semibold text-primary-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
            >
              Read reader reviews on Amazon
            </a>
            <p className="mt-4 text-sm text-muted-foreground">{AMAZON_RATING_LABEL}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-gradient-warm">
      <div className="container px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-serif font-bold text-primary md:text-4xl">
            What Readers Are Saying
          </h2>
          <p className="text-lg font-body leading-relaxed text-muted-foreground">
            Notes from readers, shown only after sources are confirmed.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="relative rounded-xl bg-card p-8 shadow-lg">
              <Quote className="absolute right-6 top-6 h-10 w-10 text-secondary/20" />
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="mb-6 font-body italic leading-relaxed text-foreground/90">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/20">
                  <span className="font-serif font-bold text-secondary">{testimonial.name[0]}</span>
                </div>
                <span className="font-serif font-semibold text-foreground">{testimonial.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
