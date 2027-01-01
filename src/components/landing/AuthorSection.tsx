import { BookOpen, GraduationCap, MapPin } from "lucide-react";
import { ResponsiveImage } from "@/components/landing/ResponsiveImage";
import authorPhoto from "@/assets/author.jpg";
import author256 from "@/assets/optimized/author-256.webp";

const AuthorSection = () => {
  return (
    <section id="author-bio" className="scroll-mt-24 bg-primary py-24">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
              Meet the Author
            </h2>
          </div>
          
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-xl">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Author Photo */}
              <div className="mx-auto md:mx-0">
                <div className="w-32 h-32 rounded-full overflow-hidden shadow-lg ring-4 ring-secondary/30">
                  <ResponsiveImage
                    src={authorPhoto}
                    webpSrcSet={`${author256} 256w`}
                    sizes="8rem"
                    alt="Michael Stirm II"
                    width={800}
                    height={800}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              
              {/* Author Bio */}
              <div className="flex-1">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4 text-center md:text-left">
                  Michael Stirm II
                </h3>
                
                <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
                  <p>
                    Michael Stirm II has always been fascinated by myths, heroes, and magical adventures. 
                    As a child, he loved reading books like <em>Timeless Myths</em> (illustrated by Roger Payne) 
                    and <em>Monster Stories</em> (illustrated by Jane Launchbury). The stories and their 
                    enchanting illustrations left a lasting mark on his imagination.
                  </p>
                  
                  <p>
                    Michael studied English in college and later earned a Master's degree in English. 
                    A semester spent in Rome was especially inspiring. In his Roman Mythology and Art of Rome 
                    courses—taught at museums, temples, and historic sites—he saw sculptures of gods and goddesses 
                    he had only read about before. Experiencing these works of art in real life helped shape the 
                    story that became this book.
                  </p>
                  
                  <p>
                    In college, he fell in love with epic poems like <em>The Odyssey</em>, <em>The Iliad</em>, 
                    and <em>The Aeneid</em>. He realized that if ancient cultures had epic heroes, America deserved 
                    its own.
                  </p>
                  
                  <p className="text-foreground font-medium">
                    Michael hopes that <em>The Call of Liberty: George Washington's Epic Journey</em> will help 
                    children learn about bravery, freedom, and the values that built America, while also taking 
                    them on an inspiring, magical adventure through history.
                  </p>
                </div>
                
                {/* Quick Facts */}
                <div className="flex flex-wrap gap-4 mt-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <GraduationCap className="w-4 h-4 text-secondary" />
                    <span>Master's in English</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-secondary" />
                    <span>Studied in Rome</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="w-4 h-4 text-secondary" />
                    <span>Epic Poetry Enthusiast</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthorSection;