import { useState } from "react";
import { enquiryTopics } from "../data/contactData";
import { submitEnquiry } from "../lib/enquiryApi";

const fieldIcons = {
  name: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2z M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
  email: "M3 5h18v14H3z M3 6l9 7 9-7 M3 19l6-6m12 6-6-6",
  phone: "M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2z",
  organisation: "M3 21h18M6 21V3h8v18m0-14h4v14M9 7h2m-2 4h2m-2 4h2m-1 6v-3",
  message: "M4 4h16v12H9l-5 4z M8 8h8m-8 4h5",
};

function FieldIcon({ name }) {
  return (
    <svg className="cu-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={fieldIcons[name]} />
    </svg>
  );
}

export default function ContactEnquiryForm({ topic, setTopic }) {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !message) {
      setStatus("Please enter your name and a message.");
      return;
    }

    setIsSubmitting(true);
    setStatus("Sending your enquiry…");

    try {
      await submitEnquiry({
        topic,
        name,
        email: String(data.get("email") || "").trim(),
        phone: String(data.get("phone") || "").trim(),
        organisation: String(data.get("organisation") || "").trim(),
        message,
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
    <form className="cu-form" onSubmit={handleSubmit}>
      <fieldset>
        <legend className="cu-label">ENQUIRY TYPE</legend>
        <div className="cu-topics">
          {enquiryTopics.map((item) => (
            <label key={item} className={topic === item ? "is-selected" : ""}>
              <input type="radio" name="topic" value={item} checked={topic === item} onChange={() => setTopic(item)} />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="cu-fields">
        <label>
          <span className="visually-hidden">Full name</span>
          <FieldIcon name="name" />
          <input name="name" autoComplete="name" placeholder="Your full name" maxLength={100} required />
        </label>
        <label>
          <span className="visually-hidden">Email address</span>
          <FieldIcon name="email" />
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={150} required />
        </label>
        <label>
          <span className="visually-hidden">Phone number</span>
          <FieldIcon name="phone" />
          <input name="phone" type="tel" autoComplete="tel" placeholder="Your contact number" maxLength={30} />
        </label>
        <label>
          <span className="visually-hidden">Organisation</span>
          <FieldIcon name="organisation" />
          <input name="organisation" autoComplete="organization" placeholder="Organisation" maxLength={120} />
        </label>
        <label className="cu-message">
          <span className="visually-hidden">Your message</span>
          <FieldIcon name="message" />
          <textarea name="message" placeholder="A little about your idea, project or enquiry…" rows={4} maxLength={3000} required />
        </label>
      </div>
      <p className="cu-form-help" id="enquiry-email-help">Your enquiry is sent securely to the Drishyam Films team.</p>
      <button className="cu-send" type="submit" disabled={isSubmitting} aria-describedby="enquiry-email-help">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 2 2 10l7 3 2 7 4-4 4 3zM9 13 19 5l-8 10-1 3z" /></svg>
        {isSubmitting ? "Sending…" : "Send enquiry"}
      </button>
      <p className="cu-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
