"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSubmitted(true); }

  if (submitted) {
    return <div className="contact-success" role="status"><span>✓</span><h3>Message received.</h3><p>Thanks for reaching out. We&apos;ll be in touch within one business day.</p><button type="button" onClick={() => setSubmitted(false)}>Send another message</button></div>;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Name<input name="name" type="text" placeholder="Your name" autoComplete="name" required /></label>
        <label>Work email<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required /></label>
      </div>
      <label>What can we help you build?<select name="projectType" defaultValue=""><option value="" disabled>Select a service</option><option>Web or SaaS product</option><option>Mobile application</option><option>AI integration or agent</option><option>Business automation</option><option>Cloud or API integration</option></select></label>
      <label>Tell us a little about the project<textarea name="message" placeholder="What are you looking to create, and why now?" rows={4} required /></label>
      <div className="form-footer"><span>By submitting, you agree to our privacy policy.</span><button className="button button-primary" type="submit">Send inquiry <i aria-hidden="true">↗</i></button></div>
    </form>
  );
}
