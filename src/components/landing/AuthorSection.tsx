import { BookOpen, GraduationCap, MapPin, School } from "lucide-react";
import { ResponsiveImage } from "@/components/landing/ResponsiveImage";
import authorPhoto from "@/assets/author.jpg";
import author256 from "@/assets/optimized/author-256.webp";

const AuthorSection = () => {
  return (
    <section id="author-bio" className="scroll-mt-24 bg-primary py-24">
      <div className="container px-4">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
              Meet the Author
            </h2>
          </div>

          <div className="rounded-2xl bg-card p-8 shadow-xl md:p-12">
            <div className="flex flex-col items-start gap-8 md:flex-row">
              <div className="mx-auto md:mx-0">
                <div className="h-32 w-32 overflow-hidden rounded-full shadow-lg ring-4 ring-secondary/30">
                  <ResponsiveImage
                    src={authorPhoto}
                    webpSrcSet={`${author256} 256w`}
                    sizes="8rem"
                    alt="Michael Stirm II, author of The Call of Liberty"
                    width={800}
                    height={800}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex-1">
                <h3 className="mb-4 text-center font-serif text-2xl font-bold text-foreground md:text-left">
                  Michael Stirm II
                </h3>

                <div className="space-y-4 font-body leading-relaxed text-muted-foreground">
                  <p>
                    Michael Stirm II has always been fascinated by myths, heroes, and magical adventures.
                    As a child, he loved reading books like <em>Timeless Myths</em> (illustrated by Roger Payne)
                    and <em>Monster Stories</em> (illustrated by Jane Launchbury). The stories and their
                    enchanting illustrations left a lasting mark on his imagination.
                  </p>

                  <p>
                    Michael earned a BA in English from Saint Joseph&apos;s University and later earned
                    an MA in English and a Master of Information from Rutgers University. The Master of
                    Information is ALA-accredited and specialized in Information Technology. A semester
                    spent in Rome was especially inspiring. In his Roman Mythology and Art of Rome
                    courses—taught at museums, temples, and historic sites—he saw sculptures of gods and
                    goddesses he had only read about before. Experiencing these works of art in real life
                    helped shape the story that became this book.
                  </p>

                  <p>
                    He has taught college-level courses at Saint Joseph&apos;s University, Stockton University,
                    Atlantic Cape Community College, and Camden County College.
                  </p>

                  <p>
                    In college, he fell in love with epic poems like <em>The Odyssey</em>, <em>The Iliad</em>,
                    and <em>The Aeneid</em>. He realized that if ancient cultures had epic heroes, America deserved
                    its own.
                  </p>

                  <p className="font-medium text-foreground">
                    Michael hopes that <em>The Call of Liberty: George Washington&apos;s Epic Journey</em> will help
                    children learn about bravery, freedom, and the values that built America, while also taking
                    them on an inspiring, magical adventure through history.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <GraduationCap className="h-4 w-4 text-secondary" />
                    <span>MA in English, Rutgers University</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <GraduationCap className="h-4 w-4 text-secondary" />
                    <span>Master of Information, Rutgers University</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <School className="h-4 w-4 text-secondary" />
                    <span>BA in English, Saint Joseph&apos;s University</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-secondary" />
                    <span>Studied in Rome</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="h-4 w-4 text-secondary" />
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
