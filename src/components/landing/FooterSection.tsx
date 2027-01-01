import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-16 bg-navy-dark">
      <div className="container px-4">
        {/* Final CTA */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-cream mb-4">
            Begin the Adventure Today
          </h2>
          <p className="text-cream/70 font-body mb-6 max-w-lg mx-auto">
            Join young readers everywhere discovering the magic of American history 
            through the power of epic poetry.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-secondary hover:bg-primary-foreground hover:text-primary text-secondary-foreground font-semibold text-lg px-8 py-6 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <a
              href="https://www.amazon.com/Call-Liberty-George-Washingtons-Journey/dp/B0GBRFMQX7"
              target="_blank"
              rel="noopener noreferrer"
            >
              Buy on Amazon
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </div>
        
        {/* Divider */}
        <div className="border-t border-cream/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Book Title */}
            <div className="text-center md:text-left">
              <p className="font-serif text-lg text-cream">
                The Call of Liberty
              </p>
              <p className="text-cream/60 text-sm">
                George Washington's Epic Journey
              </p>
            </div>
            
            {/* Copyright */}
            <p className="text-cream/60 text-sm">
              © {new Date().getFullYear()} Michael Stirm II. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;