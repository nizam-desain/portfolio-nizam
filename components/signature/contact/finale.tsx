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

export function SignatureContact() {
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
    <section className="finale" id="contact" aria-labelledby="ct-h">
      <svg className="fin-z" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true" data-in="draw"><path d="M0,40 H1100 L120,190 H1200" /></svg>
      <div className="wrap fin-in">
        <div className="fin-a">
          <p className="kick fin-k">06 · Contact</p>
          <h2 id="ct-h" className="fin-h" data-in="mask">Let’s <em>talk.</em></h2>
          <p className="fin-p">Open to business analyst internships and graduate roles. Email is the fastest way to reach me.</p>
          <div className="mail">
            <a href={`mailto:${profile.email}`} data-email>{profile.email}</a>
            <button type="button" className={`copy mag${copied ? " copied" : ""}`} onClick={copyEmail}>
              <svg className="zchk" viewBox="0 0 22 22" aria-hidden="true"><path d="M4.5 5.5H17.5L4.5 16.5H17.5" /></svg>
              <span className="cl">{copied ? "Copied" : "Copy email"}</span>
            </button>
          </div>
          <p className="sr" role="status" aria-live="polite">{copied ? "Email address copied to the clipboard." : ""}</p>
          <ul className="soc">
            <li><a className="si" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg><span>LinkedIn</span><span className="sr"> (opens in a new tab)</span></a></li>
            <li><a className="si" href={profile.github} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg><span>GitHub</span><span className="sr"> (opens in a new tab)</span></a></li>
            <li><a className="si" href={profile.resumeUrl}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5M10 13h6M10 17h6" /></svg><span>Résumé (PDF)</span></a></li>
          </ul>
        </div>
        <div className="fin-b">
          <div className="clock" data-jkt>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle className="cf" cx="50" cy="50" r="44" />
              {Array.from({ length: 12 }, (_, i) => <line key={i} className="tk" x1="50" y1="9" x2="50" y2={i % 3 ? 13 : 16} transform={`rotate(${i * 30} 50 50)`} />)}
              <line className="hh" x1="50" y1="50" x2="50" y2="28" /><line className="mm" x1="50" y1="50" x2="50" y2="16" /><line className="ss" x1="50" y1="56" x2="50" y2="12" /><circle className="cc" cx="50" cy="50" r="2.6" />
            </svg>
            <div><p className="kick">Cikarang · West Java</p><p className="jt-w"><span className="jt">WIB</span> <span className="tz">GMT+7</span></p><p className="dn mut" /><p className="geo mut">6.3° S · 107.2° E</p></div>
          </div>
          <div className="fin-form">
            <button type="button" className="form-toggle" aria-expanded={formOpen} aria-controls="fform" onClick={() => setFormOpen((o) => !o)}>Send a message</button>
            <form id="fform" className={`form${formOpen ? " open" : ""}`} onSubmit={onSubmit} noValidate aria-label="Message form">
              {!live ? <p className="test-note" data-test-mode>Test mode on this preview: the form is validated, but nothing is sent or stored.</p> : null}
              <label htmlFor="cf-name">Name</label>
              <input ref={refs.name} autoComplete="name" maxLength={120} {...field("name")} />
              {errors.name ? <p className="err" id="cf-name-err">{errors.name}</p> : null}
              <label htmlFor="cf-email">Email</label>
              <input ref={refs.email} type="email" autoComplete="email" maxLength={200} {...field("email")} />
              {errors.email ? <p className="err" id="cf-email-err">{errors.email}</p> : null}
              <label htmlFor="cf-message">Message</label>
              <textarea ref={refs.message} rows={4} maxLength={4000} {...field("message")} />
              {errors.message ? <p className="err" id="cf-message-err">{errors.message}</p> : null}
              <div className="hp" aria-hidden="true">
                <label htmlFor="cf-company">Company</label>
                <input id="cf-company" tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              </div>
              <button type="submit" className="btn btn-g mag" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
              <p className="form-st" role="status" aria-live="polite">
                {status === "sent" ? "Thank you. Your message has been sent." : null}
                {status === "test" ? "Test mode: the message passed validation. Nothing was sent or stored." : null}
                {status === "mailto" ? "Your email app should open with the message ready to send." : null}
                {status === "error" ? `Something went wrong. Please email me directly at ${profile.email}.` : null}
              </p>
            </form>
          </div>
        </div>
      </div>
      <div className="fin-foot wrap">
        <button type="button" className="fin-sig" data-in="draw">
          <svg className="nzsig" viewBox="0 0 420 120" aria-hidden="true"><path className="s1" d="M18,92 C26,60 34,30 40,22 C44,40 58,76 70,96 C76,70 84,40 92,22" /><path className="s2" d="M112,30 H170 L108,96 H176 C196,96 214,78 236,70" /><path className="s3" d="M236,70 C268,58 310,62 404,56" /><circle className="s4" cx="404" cy="56" r="4" /></svg>
          <span className="sig-cap">Nizam Zahrani · personal mark<span className="sr">: replay the signature</span></span>
        </button>
        <span className="fin-car" aria-hidden="true"><span className="jw-sprite" /></span>
      </div>
    </section>
  );
}
