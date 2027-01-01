import { MailchimpSignupForm } from "@/components/landing/MailchimpSignupForm";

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

const EducatorGuideSection = () => {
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
            this illustrated epic poem. Join the adult list to receive it when it is ready.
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

        <div className="mx-auto max-w-xl rounded-xl bg-card p-8 text-center shadow-lg">
          <h3 className="mb-4 font-serif text-2xl text-foreground">
            Get the free guide
          </h3>
          <MailchimpSignupForm
            submitLabel="Send me the guide"
            successMessage="Thank you. You are on the adult list for educator updates."
          />
          <p className="mt-4 text-sm text-muted-foreground">
            For adults 18+. Optional signup. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default EducatorGuideSection;
