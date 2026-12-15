"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/content";

/** Only these hosts may send real messages. Everywhere else (local builds,
 *  Vercel preview deployments) the form runs in test mode: it validates and
 *  confirms, but nothing is transmitted or stored. */
const PRODUCTION_HOSTS = ["portfolio-nizam-zgvx.vercel.app", "portfolio-nizam.vercel.app"];

type Status = "idle" | "sending" | "sent" | "mailto" | "error" | "test";
type Field = "name" | "email" | "message";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [live, setLive] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const refs = { name: useRef<HTMLInputElement>(null), email: useRef<HTMLInputElement>(null), message: useRef<HTMLTextAreaElement>(null) };

  useEffect(() => {
    setLive(PRODUCTION_HOSTS.includes(window.location.hostname));
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const t = document.createElement("textarea");
      t.value = profile.email;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const validate = () => {
    const e: Partial<Record<Field, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!EMAIL.test(form.email.trim())) e.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
    setErrors(e);
    const first = (["name", "email", "message"] as Field[]).find((k) => e[k]);
    if (first) refs[first].current?.focus();
    return !first;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (form.company) return; // honeypot
    if (!validate()) return;

    if (!live) {
      // Test mode: no network request, no database write, no email.
      setStatus("test");
      setForm({ name: "", email: "", message: "", company: "" });
      return;
    }

    // Unchanged production behaviour: stores the message in Supabase
    // `messages` when the public env vars are set; otherwise opens the
    // visitor's mail app.
    const { getSupabase } = await import("@/lib/supabase");
    const supabase = getSupabase();
    if (!supabase) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("mailto");
      return;
    }
    setStatus("sending");
    const { error } = await supabase.from("messages").insert([{ name: form.name.trim(), email: form.email.trim(), message: form.message.trim() }]);
    if (error) {
      console.error("Contact form submission failed:", error.message);
      setStatus("error");
      return;
    }
    setStatus("sent");
    setForm({ name: "", email: "", message: "", company: "" });
  };

  const field = (k: Field) => ({
    id: `cf-${k}`,
    value: form[k],
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `cf-${k}-err` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm({ ...form, [k]: e.target.value });
      if (errors[k]) setErrors({ ...errors, [k]: undefined });
    },
  });

  return (
    <section className="sec" id="contact" aria-labelledby="contact-h">
      <div className="wrap con">
        <div>
          <h2 id="contact-h">Get in touch</h2>
          <p className="mut" style={{ maxWidth: "30em", fontSize: "1.125rem" }}>
            Open to business analyst internships and graduate roles. Email is the fastest way to reach me.
          </p>
          <div className="mail">
            <a href={`mailto:${profile.email}`} data-email>
              {profile.email}
            </a>
            <button type="button" className="copy" onClick={copyEmail}>
              {copied ? "Copied" : "Copy"}
              <span className="sr-only"> email address</span>
            </button>
          </div>
          <p className="mut" role="status" aria-live="polite" style={{ fontSize: "0.875rem", minHeight: "1.5em", margin: 0 }}>
            {copied ? "Email address copied to the clipboard." : ""}
          </p>
          <p className="acts" style={{ marginTop: "0.75rem" }}>
            <a className="tl" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a className="tl" href={profile.resumeUrl}>
              Résumé (PDF)
            </a>
            <a className="tl" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
              <span aria-hidden="true">↗</span>
            </a>
          </p>
        </div>
        <div className="form-d">
          {/* Collapsible on small screens only; always open from 900px, so the page height never changes after load. */}
          <h3 className="form-h">Send a message</h3>
          <button type="button" className="form-toggle" aria-expanded={formOpen} aria-controls="contact-form" onClick={() => setFormOpen((o) => !o)}>
            Send a message
          </button>
          <form id="contact-form" className={`form${formOpen ? " is-open" : ""}`} onSubmit={onSubmit} noValidate aria-label="Message form">
            {!live ? (
              <p className="test-note" data-test-mode>
                Test mode on this preview: the form is validated, but nothing is sent or stored.
              </p>
            ) : null}
            <div>
              <label htmlFor="cf-name">Name</label>
              <input ref={refs.name} autoComplete="name" maxLength={120} {...field("name")} />
              {errors.name ? (
                <p className="err" id="cf-name-err">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="cf-email">Email</label>
              <input ref={refs.email} type="email" autoComplete="email" maxLength={200} {...field("email")} />
              {errors.email ? (
                <p className="err" id="cf-email-err">
                  {errors.email}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="cf-message">Message</label>
              <textarea ref={refs.message} rows={5} maxLength={4000} {...field("message")} />
              {errors.message ? (
                <p className="err" id="cf-message-err">
                  {errors.message}
                </p>
              ) : null}
            </div>
            <div className="hp" aria-hidden="true">
              <label htmlFor="cf-company">Company</label>
              <input id="cf-company" tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            </div>
            <div>
              <button type="submit" className="btn btn-p" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </div>
            <p className={`form-status${status === "sent" || status === "test" ? " ok" : status === "error" ? " bad" : ""}`} role="status" aria-live="polite">
              {status === "sent" ? "Thank you. Your message has been sent." : null}
              {status === "test" ? "Test mode: the message passed validation. Nothing was sent or stored." : null}
              {status === "mailto" ? "Your email app should open with the message ready to send." : null}
              {status === "error" ? `Something went wrong. Please email me directly at ${profile.email}.` : null}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
