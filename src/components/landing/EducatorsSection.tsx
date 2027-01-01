import { GraduationCap, Home, BookOpen, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AmazonBuyLink } from "@/components/landing/AmazonBuyLink";
import { PAGE_PATHS } from "@/lib/site";

const benefits = [
  {
    icon: GraduationCap,
    title: "Classroom Ready",
    description: "Perfect for literature and history units. The poetic format engages students and sparks discussion.",
  },
  {
    icon: Home,
    title: "Homeschool Favorite",
    description: "An ideal read-aloud that combines English and American History in one beautiful package.",
  },
  {
    icon: BookOpen,
    title: "Read-Aloud Magic",
    description: "The lyrical verse is designed to be read aloud, creating memorable family moments.",
  },
  {
    icon: Heart,
    title: "Gift-Worthy",
    description: "A meaningful gift that inspires young readers with timeless values and beautiful art.",
  },
];

const EducatorsSection = () => {
  return (
    <section id="educators" className="scroll-mt-24 bg-gradient-warm py-24">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
            For Educators & Homeschool Families
          </h2>
          <p className="text-lg text-muted-foreground font-body leading-relaxed">
            Transform how children experience American history. The Call of Liberty makes 
            learning engaging, imaginative, and unforgettable.
          </p>
        </div>
        
        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-card rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground font-body">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
        
        {/* CTA */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-secondary hover:text-secondary-foreground text-primary-foreground font-semibold text-lg px-8 py-6 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <a href={PAGE_PATHS.educators}>For Educators & Homeschoolers</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="font-semibold text-lg px-8 py-6"
          >
            <AmazonBuyLink trackingId="buy-amazon-educators" location="educators">
              Get Your Copy Today
            </AmazonBuyLink>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EducatorsSection;