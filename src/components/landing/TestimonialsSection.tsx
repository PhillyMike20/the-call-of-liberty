import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Melody",
    quote: "The Call of Liberty is a wonderfully written and visually rich book that brings American history to life in a way that feels magical rather than dry. The poetic language makes it a joy to read aloud, and the story feels both educational and inspiring without ever feeling like a lesson. This is not just a children's book—it's an invitation to curiosity, imagination, and a deeper appreciation of history. Highly recommended.",
    rating: 5,
  },
  {
    name: "Brenda F.",
    quote: "I purchased this book with the hope of giving my 2 grandsons a taste of history that they can enjoy—and boy it did not disappoint! Written in poetic form, it is an easy read and teaches the child about the history of George Washington in a magical rather than boring way. And the illustrations are phenomenal!",
    rating: 5,
  },
  {
    name: "VS",
    quote: "Excellent for families and kids with an interest in learning American History in a fun, new and creative way. Excited to see what else comes from this author.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-gradient-warm">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
            What Readers Are Saying
          </h2>
          <p className="text-lg text-muted-foreground font-body leading-relaxed">
            Parents, educators, and families are discovering the magic of epic poetry.
          </p>
        </div>
        
        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="bg-card rounded-xl p-8 shadow-lg relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-secondary/20" />
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              
              {/* Quote */}
              <p className="text-foreground/90 font-body leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center">
                  <span className="text-secondary font-serif font-bold">
                    {testimonial.name[0]}
                  </span>
                </div>
                <span className="font-serif font-semibold text-foreground">
                  {testimonial.name}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Amazon Badge */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground text-sm">
            Reviews from Amazon customers
          </p>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;