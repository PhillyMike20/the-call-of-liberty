import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";
import { toast } from "sonner";

const MAILCHIMP_URL =
  "https://mikestirm2.us18.list-manage.com/subscribe/post?u=ec62d73e65cea6e9df5e95eea&id=25819a4c67&f_id=0028b2e6f0";

interface MailchimpSignupFormProps {
  submitLabel?: string;
  successMessage?: string;
}

export function MailchimpSignupForm({
  submitLabel = "Subscribe",
  successMessage = "Thank you for subscribing! Check your inbox for updates.",
}: MailchimpSignupFormProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email address");
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("EMAIL", email);

      await fetch(MAILCHIMP_URL, {
        method: "POST",
        body: formData,
        mode: "no-cors",
      });

      toast.success(successMessage);
      setEmail("");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row">
      <div className="relative flex-1">
        <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Parent or educator email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-12 bg-card pl-10 font-body"
          required
        />
      </div>
      <Button
        type="submit"
        disabled={isSubmitting}
        className="h-12 bg-secondary px-8 font-semibold text-secondary-foreground hover:bg-primary-foreground hover:text-primary"
      >
        {isSubmitting ? "Sending..." : submitLabel}
      </Button>
    </form>
  );
}
