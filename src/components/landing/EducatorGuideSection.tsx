import { MailchimpSignupForm } from "@/components/landing/MailchimpSignupForm";
import { EDUCATOR_GUIDE_PATH } from "@/lib/site";

const activities = [
  {
    title: "Discuss",
    description: "Before-, during-, and after-reading questions, with story and history kept distinct.",
  },
  {
    title: "Write",
    description: "Invoke the Muse: children write a four-line invocation of their own.",
  },
  {
    title: "Explore",
    description: "Meet the mythological figures with a glossary matching activity.",
  },
  {
    title: "Map",
    description: "Map the epic journey stop by stop, then create a journey of their own.",
  },
];

interface EducatorGuideSectionProps {
  downloadLocation: string;
}

const EducatorGuideSection = ({ downloadLocation }: EducatorGuideSectionProps) => {
  return (
    <section id="guide" className="bg-gradient-warm py-20">
      <div className="container px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 font-body text-sm uppercase tracking-widest text-warm-brown">
            For adults reading with children ages 7–12
          </p>
          <h2 className="mb-4 font-serif text-3xl font-bold text-primary md:text-4xl">
            Family & Educator Discussion Guide
          </h2>
          <p className="font-body text-lg leading-relaxed text-muted-foreground">
            A free guide with discussion questions and four printable activities for sharing
            this illustrated epic poem. Download it directly. No signup is required.
          </p>
        </div>

        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((activity) => (
            <div key={activity.title} className="rounded-xl bg-card p-6 shadow-lg">
              <h3 className="mb-2 font-serif text-xl text-primary">{activity.title}</h3>
              <p className="font-body text-sm leading-relaxed text-muted-foreground">
                {activity.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-card p-8 text-center shadow-lg">
            <h3 className="mb-4 font-serif text-2xl text-foreground">
              Download the free guide
            </h3>
            <a
              href={EDUCATOR_GUIDE_PATH}
              download="the-call-of-liberty-educator-guide.pdf"
              data-download="educator-guide"
              data-download-location={downloadLocation}
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-gold px-8 py-3 font-semibold text-night hover:bg-cream"
            >
              Download the free guide (PDF)
            </a>
            <p className="mt-4 text-sm text-muted-foreground">
              Free PDF. No email required.
            </p>
          </div>

          <div className="rounded-xl bg-card p-8 text-center shadow-lg">
            <h3 className="mb-4 font-serif text-2xl text-foreground">
              Get updates and new resources
            </h3>
            <MailchimpSignupForm
              submitLabel="Get updates"
              successMessage="Thank you. You are on the adult list for updates and new resources."
            />
            <p className="mt-4 text-sm text-muted-foreground">
              Optional signup for adults 18+. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducatorGuideSection;
