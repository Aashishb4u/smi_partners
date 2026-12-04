"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "./ui";

const FIELDS = [
  { name: "name", label: "Name", placeholder: "Your name", type: "text", autoComplete: "name" },
  { name: "organisation", label: "Organisation", placeholder: "Your organisation", type: "text", autoComplete: "organization" },
  { name: "email", label: "Email", placeholder: "your.email@organisation.com", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", placeholder: "What would you like to discuss?", type: "text", autoComplete: "off" },
];

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  return (
    <form className="cform" onSubmit={onSubmit}>
      {FIELDS.map((f) => (
        <div key={f.name} className="cfield">
          <label htmlFor={`c-${f.name}`}>{f.label}</label>
          <input id={`c-${f.name}`} name={f.name} type={f.type} placeholder={f.placeholder} autoComplete={f.autoComplete} required={f.name !== "organisation"} maxLength={200} />
        </div>
      ))}
      <div className="cfield cfield--full">
        <label htmlFor="c-message">Message</label>
        <textarea id="c-message" name="message" placeholder="Please tell us briefly about your initiative." required maxLength={5000} />
      </div>
      <button className="btn btn--dark" type="submit" disabled={state === "sending"} style={{ width: "calc(171 * var(--u))" }}>
        {state === "sending" ? "Sending" : "Send message"} <Arrow />
      </button>
      <p className="form-note" role="status">
        {state === "sent" && "Thank you. Your message has been received."}
        {state === "error" && "Sorry, your message could not be sent. Please try again."}
      </p>
    </form>
  );
}
