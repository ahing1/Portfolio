import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { heroFacts } from "../data/hero.js";
import { VenomButton } from "./VenomButton.jsx";
import "./Contact.css";

const LINKS = [
  ["GitHub", "https://github.com/ahing1"],
  ["LinkedIn", "https://www.linkedin.com/in/andrew-hing21/"],
  ["Email", "mailto:ahing910@gmail.com"],
  ["Resume.pdf", heroFacts.resume],
];

export const ContactSection = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState({ sending: false, ok: false, err: null });

  const sendEmail = async (e) => {
    e.preventDefault();
    if (!formRef.current) return;
    // honeypot: real users never see the hidden "subject" field
    if (formRef.current.elements.subject?.value) {
      setStatus({ sending: false, ok: true, err: null });
      return;
    }
    try {
      setStatus({ sending: true, ok: false, err: null });
      await emailjs.sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        formRef.current,
        { publicKey: import.meta.env.VITE_PUBLIC_KEY }
      );
      setStatus({ sending: false, ok: true, err: null });
      formRef.current.reset();
    } catch (err) {
      setStatus({ sending: false, ok: false, err: err?.text || "Failed to send" });
      console.error(err);
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <div className="eyebrow eyebrow-center"><b>04</b> Contact</div>
        <h2 className="contact-title">Let's build<br />something <em>real.</em></h2>

        {status.ok ? (
          <p className="contact-ok" role="status">Sent — I'll get back to you soon.</p>
        ) : (
          <form ref={formRef} onSubmit={sendEmail} className="contact-form">
            <div className="row">
              <Field label="Name" name="user_name" autoComplete="name" />
              <Field label="Email" name="user_email" type="email" autoComplete="email" />
            </div>
            <Field label="Message" name="message" as="textarea" />
            <input type="text" name="subject" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <VenomButton size="lg" type="submit" disabled={status.sending}>
              {status.sending ? "Sending…" : "Send me a message →"}
            </VenomButton>
            {status.err && <p className="contact-err" role="alert">{String(status.err)}</p>}
          </form>
        )}

        <div className="links">
          {LINKS.map(([label, href]) => (
            <a key={label} href={href} {...(href.startsWith("http") || href.endsWith(".pdf") ? { target: "_blank", rel: "noreferrer" } : {})}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

const Field = ({ label, name, type = "text", as = "input", autoComplete }) => {
  const id = `f-${name}`;
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      {as === "textarea" ? (
        <textarea id={id} name={name} rows={5} required />
      ) : (
        <input id={id} name={name} type={type} autoComplete={autoComplete} required />
      )}
    </label>
  );
};
