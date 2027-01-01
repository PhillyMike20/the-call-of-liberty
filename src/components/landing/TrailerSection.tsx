import { AspectRatio } from "@/components/ui/aspect-ratio";

const TrailerSection = () => {
  return (
    <section id="trailer" className="scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h3 className="mb-3 font-serif text-2xl text-primary-foreground md:text-3xl">
            Watch the Book Trailer
          </h3>
          <p className="mx-auto max-w-2xl text-lg text-primary-foreground/80">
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
