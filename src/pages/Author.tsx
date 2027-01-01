import { SiteLayout } from "@/components/landing/SiteLayout";
import AuthorSection from "@/components/landing/AuthorSection";
import { usePageMeta } from "@/hooks/use-page-meta";
import { PAGE_PATHS } from "@/lib/site";

const Author = () => {
  usePageMeta({
    title: "About the Author | The Call of Liberty",
    description:
      "Meet Michael Stirm II, author of The Call of Liberty. He holds an MA in English and a Master of Information from Rutgers University and a BA in English from Saint Joseph's University.",
    path: PAGE_PATHS.author,
  });

  return (
    <SiteLayout>
      <section className="bg-gradient-hero py-16">
        <div className="container px-4 text-center">
          <h1 className="font-serif text-4xl font-bold text-cream md:text-5xl">
            About the Author
          </h1>
        </div>
      </section>
      <AuthorSection />
    </SiteLayout>
  );
};

export default Author;
