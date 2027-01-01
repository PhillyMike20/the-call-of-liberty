import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Sparkles } from "lucide-react";
import { toast } from "sonner";

const MAILCHIMP_URL = "https://mikestirm2.us18.list-manage.com/subscribe/post?u=ec62d73e65cea6e9df5e95eea&id=25819a4c67&f_id=0028b2e6f0";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Create form data for Mailchimp
      const formData = new FormData();
      formData.append("EMAIL", email);
      
      // Submit to Mailchimp (no-cors since we can't read cross-origin response)
      await fetch(MAILCHIMP_URL, {
        method: "POST",
        body: formData,
        mode: "no-cors",
      });
      
      toast.success("Thank you for subscribing! Check your inbox for updates.");
      setEmail("");
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 bg-primary">
      <div className="container px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Icon */}
          <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-8 h-8 text-secondary" />
          </div>
          
          {/* Header */}
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
            For Parents and Educators
          </h2>
          <p className="text-lg text-primary-foreground/80 font-body mb-8 leading-relaxed">
            Join the list for news about The Call of Liberty and future resources
            for families, homeschoolers, librarians, and teachers. This signup is for adults.
          </p>
          
          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 bg-card border-border h-12 font-body"
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-secondary hover:bg-primary-foreground hover:text-primary text-secondary-foreground font-semibold h-12 px-8 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              {isSubmitting ? "Subscribing..." : "Subscribe"}
            </Button>
          </form>
          
          <p className="text-primary-foreground/60 text-sm mt-4">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;