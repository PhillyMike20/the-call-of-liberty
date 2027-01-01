import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Button } from "@/components/ui/button";
import { AmazonBuyLink } from "@/components/landing/AmazonBuyLink";
import TrailerSection from "@/components/landing/TrailerSection";
import { SAMPLE_PDF_URL } from "@/lib/site";
import { ResponsiveImage } from "@/components/landing/ResponsiveImage";
import scene1 from "@/assets/scene1.png";
import scene14 from "@/assets/scene14.png";
import scene3 from "@/assets/scene3.png";
import scene1_768 from "@/assets/optimized/scene1-768.webp";
import scene1_1280 from "@/assets/optimized/scene1-1280.webp";
import scene3_640 from "@/assets/optimized/scene3-640.webp";
import scene3_1024 from "@/assets/optimized/scene3-1024.webp";
import scene14_768 from "@/assets/optimized/scene14-768.webp";
import scene14_1280 from "@/assets/optimized/scene14-1280.webp";

const images = [
  {
    src: scene1,
    webpSrcSet: `${scene1_768} 768w, ${scene1_1280} 1280w`,
    width: 1536,
    height: 1024,
    alt: "Young George Washington's adventure begins",
    caption: "Oh Muse",
  },
  {
    src: scene3,
    webpSrcSet: `${scene3_640} 640w, ${scene3_1024} 1024w`,
    width: 1024,
    height: 1536,
    alt: "Washington meets Libertas in a mystical garden",
    caption: "The Call",
  },
  {
    src: scene14,
    webpSrcSet: `${scene14_768} 768w, ${scene14_1280} 1280w`,
    width: 1536,
    height: 1024,
    alt: "Washington gazing at Libertas at sunset",
    caption: "Liberty Honored",
  },
];

const LookInsideSection = () => {
  const [selectedImage, setSelectedImage] = useState<(typeof images)[0] | null>(null);

  return (
    <section id="book" className="bg-primary py-24">
      <div className="container px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-6 font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
            Look Inside the Book
          </h2>
          <p className="font-body text-lg leading-relaxed text-primary-foreground/80">
            See the illustrations, read the opening verse, and watch the trailer before you buy.
          </p>
        </div>

        <div className="mb-12 rounded-xl border border-gold/40 bg-card p-8 shadow-lg">
          <p className="mb-3 font-body text-xs uppercase tracking-widest text-warm-brown">
            From the opening
          </p>
          <blockquote className="gold-rule pt-4 font-body text-xl italic leading-relaxed text-foreground">
            Oh Muse, I beseech your helping hand,
            <br />
            As I weave this story, bold and grand.
          </blockquote>
          <p className="mt-3 text-sm text-muted-foreground">
            Quoted from the published preview sample.
          </p>
          <div className="mt-6">
            <Button asChild variant="outline" className="border-navy-dark text-navy-dark">
              <a href={SAMPLE_PDF_URL} target="_blank" rel="noopener noreferrer">
                Read the full sample (PDF)
              </a>
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {images.map((image) => (
            <button
              key={image.alt}
              type="button"
              className="group cursor-pointer text-left"
              onClick={() => setSelectedImage(image)}
            >
              <div className="relative overflow-hidden rounded-xl shadow-xl">
                <ResponsiveImage
                  src={image.src}
                  webpSrcSet={image.webpSrcSet}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-navy-dark/80 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="font-serif text-xl text-cream">{image.caption}</p>
                </div>
              </div>
              <p className="mt-3 text-center font-serif text-lg text-primary-foreground">
                {image.caption}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-16">
          <TrailerSection />
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="bg-gold px-8 py-6 text-lg font-semibold text-navy hover:bg-cream">
            <AmazonBuyLink trackingId="buy-amazon-look-inside" location="look-inside">
              Buy on Amazon
            </AmazonBuyLink>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-cream/50 bg-transparent px-8 py-6 text-lg text-cream hover:bg-cream/20">
            <a href={SAMPLE_PDF_URL} target="_blank" rel="noopener noreferrer">
              Read a Sample
            </a>
          </Button>
        </div>
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl border-none bg-transparent p-0">
          <VisuallyHidden>
            <DialogTitle>Image Preview</DialogTitle>
          </VisuallyHidden>
          {selectedImage && (
            <div className="relative">
              <ResponsiveImage
                src={selectedImage.src}
                webpSrcSet={selectedImage.webpSrcSet}
                sizes="100vw"
                alt={selectedImage.alt}
                width={selectedImage.width}
                height={selectedImage.height}
                className="w-full rounded-xl"
              />
              <div className="absolute bottom-0 left-0 right-0 rounded-b-xl bg-gradient-to-t from-navy-dark to-transparent p-6">
                <p className="font-serif text-2xl text-cream">{selectedImage.caption}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default LookInsideSection;
