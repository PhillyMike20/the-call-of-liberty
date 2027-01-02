import { ResponsiveImage } from "@/components/landing/ResponsiveImage";
import { PAGE_PATHS } from "@/lib/site";
import authorPhoto from "@/assets/author.jpg";
import author256 from "@/assets/optimized/author-256.webp";

const AuthorTeaserSection = () => {
  return (
    <section id="author" className="bg-primary py-24">
      <div className="container px-4">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-2xl bg-card p-8 shadow-xl md:flex-row md:p-12">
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
          <div className="flex-1 text-center md:text-left">
            <p className="mb-2 font-body text-sm uppercase tracking-widest text-warm-brown">
              About the Author
            </p>
            <h2 className="mb-4 font-serif text-3xl font-bold text-foreground">
              Michael Stirm II
            </h2>
            <p className="mb-6 font-body leading-relaxed text-muted-foreground">
              Michael holds an MA in English and a Master of Information from Rutgers University
              and a BA in English from Saint Joseph&apos;s University. He has taught college-level
              courses and wrote The Call of Liberty so young readers could meet an American epic
              of their own.
            </p>
            <a
              href={PAGE_PATHS.author}
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Read the full author story
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthorTeaserSection;
