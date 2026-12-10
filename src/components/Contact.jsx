import { useState } from "react";
import emailjs from "@emailjs/browser";
import { content, profile } from "../data";
import { useLang } from "../i18n";

const EMAILJS = {
  service: "service_9on1k5r",
  template: "template_u6g7kqw",
  publicKey: "WGAYBiKP9h1P3dIsC",
};

const empty = { name: "", email: "", message: "" };
const inputClass =
  "mt-2 w-full rounded-[10px] border border-line bg-white px-4 py-3 text-[16px] text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-mint";

const Contact = () => {
  const { lang, t } = useLang();
  const c = t.contact;
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS.service,
        EMAILJS.template,
        {
          from_name: form.name,
          to_name: content.en.name,
          from_email: form.email,
          to_email: profile.email,
          // Tell Sherif which version of the site the message came from.
          message: lang === "ar" ? `[AR] ${form.message}` : form.message,
        },
        EMAILJS.publicKey
      );
      setForm(empty);
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  const links = [
    { label: c.email, value: profile.email, href: `mailto:${profile.email}`, ltr: true },
    profile.linkedin ? { label: "LinkedIn", value: c.linkedinValue, href: profile.linkedin } : null,
    { label: "GitHub", value: "sherifftaha", href: profile.github, ltr: true },
  ].filter(Boolean);

  const row = "grid grid-cols-[96px_1fr] py-4 text-[16px]";

  return (
    <section id="contact" className="section border-t border-line bg-white">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 className="section-title">{c.title}</h2>
          <p className="mt-4 max-w-[460px] text-[16px] leading-[1.75] sm:text-[18px]">{c.lead}</p>

          <dl className="mt-8 divide-y divide-line border-y border-line">
            {links.map((link) => (
              <div key={link.href} className={row}>
                <dt className="text-muted">{link.label}</dt>
                <dd>
                  <a
                    href={link.href}
                    dir={link.ltr ? "ltr" : undefined}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="break-all font-medium text-ink underline decoration-mint decoration-2 underline-offset-4 hover:decoration-brand"
                  >
                    {link.value}
                  </a>
                </dd>
              </div>
            ))}
            <div className={row}>
              <dt className="text-muted">{c.locationLabel}</dt>
              <dd className="font-medium text-ink">{t.location}</dd>
            </div>
          </dl>

          {profile.cv ? (
            <a href={profile.cv} download className="btn-secondary mt-6">{c.downloadCv}</a>
          ) : null}
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-line bg-paper p-5 sm:p-8">
          <label className="block text-[15px] font-medium text-ink">
            {c.name}
            <input type="text" name="name" required autoComplete="name" value={form.name} onChange={handleChange} className={inputClass} />
          </label>
          <label className="mt-5 block text-[15px] font-medium text-ink">
            {c.yourEmail}
            <input type="email" name="email" dir="ltr" required autoComplete="email" value={form.email} onChange={handleChange} className={`${inputClass} text-start`} />
          </label>
          <label className="mt-5 block text-[15px] font-medium text-ink">
            {c.message}
            <textarea name="message" required rows="6" value={form.message} onChange={handleChange} placeholder={c.placeholder} className={inputClass} />
          </label>

          <button type="submit" disabled={status === "sending"} className="btn-primary mt-6 w-full disabled:opacity-60 sm:w-auto">
            {status === "sending" ? c.sending : c.send}
          </button>

          <p role="status" aria-live="polite" className="mt-4 min-h-[24px] text-[15px]">
            {status === "sent" ? <span className="text-brand">{c.sent}</span> : null}
            {status === "error" ? <span className="text-[#a33a2a]">{c.error}</span> : null}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
