"use client";

import { useState, type FormEvent } from "react";

type ApiMessage = { detail?: string; message?: string; status?: string };

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setStatus("");
    setError("");
    setSending(true);

    const form = new FormData(formElement);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      subject: String(form.get("subject") ?? ""),
      message: String(form.get("message") ?? ""),
      inquiry_type: String(form.get("inquiry_type") ?? "General"),
      website: String(form.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/v1/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      let result: ApiMessage = {};
      if (response.headers.get("content-type")?.includes("application/json")) {
        result = await response.json();
      }
      if (!response.ok) {
        setError(
          typeof result.detail === "string"
            ? result.detail
            : `Message delivery failed (HTTP ${response.status}).`,
        );
      } else if (result.status === "sent" && typeof result.message === "string") {
        setStatus(result.message);
        formElement.reset();
      } else {
        setError("The contact service did not confirm delivery. Please try again.");
      }
    } catch (requestError) {
      if (!(requestError instanceof TypeError)) {
        throw requestError;
      }
      setError("The contact service could not be reached. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>
          <span>Name</span>
          <input
            autoComplete="name"
            maxLength={100}
            minLength={2}
            name="name"
            placeholder="Your name"
            required
          />
        </label>
        <label>
          <span>Email</span>
          <input
            autoComplete="email"
            maxLength={254}
            name="email"
            placeholder="you@company.com"
            required
            type="email"
          />
        </label>
      </div>
      <label>
        <span>Inquiry type</span>
        <select defaultValue="Hiring" name="inquiry_type">
          <option>Hiring</option>
          <option>Collaboration</option>
          <option>General</option>
        </select>
      </label>
      <label>
        <span>Subject</span>
        <input
          maxLength={160}
          minLength={3}
          name="subject"
          placeholder="Java Backend Developer Opportunity"
          required
        />
      </label>
      <label>
        <span>Message</span>
        <textarea
          maxLength={5000}
          minLength={10}
          name="message"
          placeholder="Share role details, team context, or preferred interview slots..."
          required
          rows={5}
        />
      </label>
      <label className="honeypot" aria-hidden="true">
        Leave this field empty
        <input
          autoComplete="off"
          name="website"
          tabIndex={-1}
          type="text"
        />
      </label>
      {error && <p className="form-message form-error" role="alert">{error}</p>}
      {status && <p className="form-message form-success" role="status">{status}</p>}
      <button className="button button-primary" disabled={sending} type="submit">
        {sending ? "Sending..." : "Send message"}
      </button>
      <p className="form-note">
        Your message is sent by email. The form reports an error if delivery is
        not configured or fails.
      </p>
    </form>
  );
}
