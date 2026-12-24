import { useState } from "react";
import { submitNewsletter } from "../lib/newsletterApi";

export default function NewsletterSection() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") || "").trim();
    if (!email) return;

    setIsSubmitting(true);
    setStatus("Subscribing…");
    try {
      const result = await submitNewsletter(email);
      form.reset();
      setStatus(result.already_subscribed ? "This email is already subscribed." : "Thanks — you’re subscribed.");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form id="newsletter" className="footer-subscription" aria-label="Newsletter subscription"
      onSubmit={handleSubmit}>
      <span className="footer-label">Get our emails.</span>
      <p className="footer-newsletter-intro">Letters from our filmmakers, new trailers, podcasts, merch and more.</p>
      <label htmlFor="newsletter-email">Email address</label>
      <div className="footer-subscription-fields">
        <input id="newsletter-email" name="email" type="email" autoComplete="email"
          placeholder="you@example.com" required />
        <button type="submit" className="footer-signup-button" disabled={isSubmitting}>
          {isSubmitting ? "SENDING" : "SIGN UP"}
        </button>
      </div>
      <p className="footer-newsletter-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
