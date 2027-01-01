import { Button } from "@/components/ui/button";
import bookCover from "@/assets/book-cover-new.jpeg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-sunset rounded-full blur-3xl" />
      </div>
      
      <div className="container relative z-10 flex flex-col lg:flex-row items-center justify-center gap-12 py-20 px-4 min-h-screen">
        {/* Book Cover */}
        <div className="animate-float">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-gold to-sunset opacity-30 blur-2xl rounded-lg" />
            <img
              src={bookCover}
              alt="The Call of Liberty: George Washington's Epic Journey - Book Cover"
              className="relative w-72 md:w-80 lg:w-96 rounded-lg shadow-2xl"
            />
          </div>
        </div>
        
        {/* Hero Content */}
        <div className="text-center lg:text-left max-w-xl">
          <p className="text-gold-light uppercase tracking-widest text-sm mb-4 font-body">
            An Epic Poem for Young Readers
          </p>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-cream leading-tight mb-6">
            The Call of{" "}
            <span className="text-gradient-gold">Liberty</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gold-light font-serif mb-4">
            George Washington's Epic Journey
          </p>
          
          <p className="text-cream/80 text-lg mb-8 font-body leading-relaxed">
            Reimagine America's founding as a mythic adventure through lyrical verse. 
            Perfect for ages 7–12 and families who want history that comes alive.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button
              asChild
              size="lg"
              className="bg-gold text-navy hover:bg-cream hover:text-navy font-semibold text-lg px-8 py-6 transition-colors"
            >
              <a
                href="https://www.amazon.com/Call-Liberty-George-Washingtons-Journey/dp/B0GBRFMQX7"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy the Book
              </a>
            </Button>
            
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-cream/50 bg-transparent text-cream hover:bg-cream/20 hover:border-cream font-semibold text-lg px-8 py-6 transition-colors"
            >
              <a
                href="https://drive.google.com/file/d/1VjA1eDE4jJfgtxUQ0oKBF5Y-axCF82Q1/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read a Sample
              </a>
            </Button>
          </div>
          
          <div className="flex items-center gap-6 mt-8 justify-center lg:justify-start text-cream/70">
            <div className="flex items-center gap-2">
              <span className="text-gold">★★★★★</span>
              <span className="text-sm">5-Star Reviews</span>
            </div>
            <div className="text-sm">Ages 7-12</div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cream/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-cream/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;