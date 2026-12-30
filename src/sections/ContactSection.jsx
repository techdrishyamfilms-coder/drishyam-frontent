import { useState } from "react";
import { contactEmail as defaultContactEmail } from "../data/siteData";
import TicketButton from "../components/TicketButton";
import Arrow from "../components/Arrow";
import { submitEnquiry } from "../lib/enquiryApi";

export default function ContactSection({ onNavigate, content = {} }) {
  const email = content.email || defaultContactEmail;
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setIsSubmitting(true);
    setStatus("Sending your enquiry...");

    try {
      await submitEnquiry({
        topic: data.get("purpose"),
        name: data.get("fullName"),
        email: data.get("email"),
        phone: data.get("phone"),
        message: data.get("message"),
      });
      form.reset();
      setStatus("Thank you. Your enquiry has been submitted successfully.");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section contact-short-section">
      <div className="contact-short-inner">
        <p>{content.label || "CONTACT US"}</p>
        <div className="contact-short-copy">
          <h2>{content.heading || "Let's"} <em>{content.emphasis || "connect."}</em></h2>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        <form className="contact-short-form" onSubmit={handleSubmit}>
          <label>Your name<input name="fullName" autoComplete="name" placeholder="Name" required /></label>
          <label>Email address<input type="email" name="email" autoComplete="email" placeholder="Email" required /></label>
          <label>
            Purpose
            <select name="purpose" defaultValue="" required>
              <option value="" disabled>Please Select</option>
              <option value="Film or series proposal">Film or series proposal</option>
              <option value="Partnership">Partnership</option>
              <option value="Press or media">Press or media</option>
              <option value="General enquiry">General enquiry</option>
            </select>
          </label>
          <label>Phone number<input type="tel" name="phone" autoComplete="tel" placeholder="Phone number" required /></label>
          <label className="contact-message-field">Your message<textarea name="message" rows="2" placeholder="Tell us a little about your story" required /></label>
          <TicketButton type="submit" disabled={isSubmitting} className="contact-short-link discover"><span className="ticket-label">{isSubmitting ? "Sending..." : "Send Message"}</span><Arrow /></TicketButton>
          <p className="contact-form-status" role="status" aria-live="polite">{status}</p>
        </form>
      </div>
    </section>
  );
}
