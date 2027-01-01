import { Sparkles } from "lucide-react";
import { MailchimpSignupForm } from "@/components/landing/MailchimpSignupForm";

const NewsletterSection = () => {
  return (
    <section className="bg-primary py-24">
      <div className="container px-4">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/20">
            <Sparkles className="h-8 w-8 text-secondary" />
          </div>

          <h2 className="mb-4 font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
            Get updates and new resources
          </h2>
          <p className="mb-8 font-body text-lg leading-relaxed text-primary-foreground/80">
            Optional signup for adults 18+ who want news about The Call of Liberty
            and future resources for families, homeschoolers, librarians, and teachers.
          </p>

          <MailchimpSignupForm
            submitLabel="Get updates"
            successMessage="Thank you. You are on the adult list for updates and new resources."
          />

          <p className="mt-4 text-sm text-primary-foreground/60">
            For adults 18+. No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
