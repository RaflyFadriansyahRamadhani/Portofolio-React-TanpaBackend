import { useState } from "react";
import { useLang } from "../i18n/LanguageContext";

const fieldClass =
  "w-full border-0 border-b border-line bg-transparent px-0 py-2 text-[15px] text-ink placeholder:text-faint focus:border-accent focus:outline-none focus:ring-0";
const labelClass =
  "block text-[11px] uppercase tracking-[0.18em] text-faint";

export default function ContactForm() {
  const { t } = useLang();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({
    submitted: false,
    submitting: false,
    info: { error: false, msg: null },
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus((prevState) => ({
      ...prevState,
      submitting: true,
      info: { error: false, msg: null },
    }));

    try {
      const response = await fetch("https://formspree.io/f/xblyaggd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        handleServerResponse(true, t.contact.success);
      } else {
        handleServerResponse(false, t.contact.error);
      }
    } catch (error) {
      console.error("Submit Error:", error);
      handleServerResponse(false, t.contact.errorCatch);
    }
  };

  const handleServerResponse = (ok, msg) => {
    if (ok) {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setStatus({
        submitted: true,
        submitting: false,
        info: { error: false, msg },
      });
    } else {
      setStatus({
        submitted: false,
        submitting: false,
        info: { error: true, msg },
      });
    }
  };

  return (
    <div className="mx-auto w-full max-w-[54rem] px-6 pb-24 pt-14">
      <header className="max-w-xl">
        <h1 className="font-display text-4xl font-medium tracking-tight text-ink md:text-5xl">
          {t.contact.title}
        </h1>
        <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-muted">
          {t.contact.introBefore}{" "}
          <a
            href="mailto:fadriansyah1911@gmail.com"
            className="u-link font-medium text-accent"
          >
            fadriansyah1911@gmail.com
          </a>
          .
        </p>
      </header>

      <form onSubmit={handleSubmit} className="mt-12 max-w-xl space-y-8">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelClass}>
              {t.contact.labels.name}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder={t.contact.placeholders.name}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              {t.contact.labels.email}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder={t.contact.placeholders.email}
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="subject" className={labelClass}>
            {t.contact.labels.subject}
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            placeholder={t.contact.placeholders.subject}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            {t.contact.labels.message}
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            placeholder={t.contact.placeholders.message}
            className={`${fieldClass} resize-none`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <button
            type="submit"
            disabled={status.submitting}
            className="u-focus inline-flex items-center gap-2 bg-accent px-5 py-3 text-[13px] font-medium tracking-wide text-accent-ink transition-colors duration-200 ease-out hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status.submitting ? t.contact.sending : t.contact.submit}
            {!status.submitting && <span aria-hidden="true">→</span>}
          </button>
          {status.info.msg && (
            <p
              className={`text-[13px] ${
                status.info.error ? "text-accent" : "text-muted"
              }`}
            >
              {status.info.msg}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
