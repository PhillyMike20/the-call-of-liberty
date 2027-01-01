import { AspectRatio } from "@/components/ui/aspect-ratio";

const TrailerSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Watch the Book Trailer
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience a glimpse of George Washington's epic journey
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto rounded-xl overflow-hidden shadow-2xl">
          <AspectRatio ratio={16 / 9}>
            <iframe
              src="https://www.youtube.com/embed/RNUJRn6WOf8?si=dxESF1rlZSeIt5lb"
              title="The Call of Liberty Book Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            />
          </AspectRatio>
        </div>
      </div>
    </section>
  );
};

export default TrailerSection;
