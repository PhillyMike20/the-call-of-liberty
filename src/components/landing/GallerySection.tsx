import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import scene1 from "@/assets/scene1.png";
import scene14 from "@/assets/scene14.png";
import scene3 from "@/assets/scene3.png";

const images = [
  {
    src: scene1,
    alt: "Young George Washington's adventure begins",
    caption: "Oh Muse",
  },
  {
    src: scene3,
    alt: "Washington meets Lady Liberty in a mystical garden",
    caption: "The Call",
  },
  {
    src: scene14,
    alt: "Washington gazing at Lady Liberty at sunset",
    caption: "Liberty Honored",
  },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<typeof images[0] | null>(null);

  return (
    <section id="sample" className="py-24 bg-primary">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-6">
            See Inside the Book
          </h2>
          <p className="text-lg text-primary-foreground/80 font-body leading-relaxed">
            Stunning, cinematic illustrations bring each verse to life. Every page is a work 
            of art that captures the wonder and drama of America's founding story.
          </p>
        </div>
        
        {/* Image Gallery */}
        <div className="grid md:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={image.alt}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <div className="relative overflow-hidden rounded-xl shadow-xl">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <p className="text-cream font-serif text-xl">{image.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Lightbox Dialog */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
            <VisuallyHidden>
              <DialogTitle>Image Preview</DialogTitle>
            </VisuallyHidden>
            {selectedImage && (
              <div className="relative">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="w-full rounded-xl"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-navy-dark to-transparent rounded-b-xl">
                  <p className="text-cream font-serif text-2xl">{selectedImage.caption}</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default GallerySection;