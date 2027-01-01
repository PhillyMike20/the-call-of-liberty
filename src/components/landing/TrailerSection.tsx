import { useState } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { TRAILER_YOUTUBE_ID } from "@/lib/site";

const TrailerSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);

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

        <div className="mx-auto max-w-4xl overflow-hidden rounded-xl shadow-2xl">
          <AspectRatio ratio={16 / 9}>
            {isLoaded ? (
              <iframe
                src={`https://www.youtube.com/embed/${TRAILER_YOUTUBE_ID}?autoplay=1`}
                title="The Call of Liberty Book Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsLoaded(true)}
                className="flex h-full w-full items-center justify-center bg-night text-cream"
              >
                <span className="rounded-md bg-gold px-6 py-3 font-semibold text-night">
                  Play the trailer
                </span>
              </button>
            )}
          </AspectRatio>
        </div>
      </div>
    </section>
  );
};

export default TrailerSection;
