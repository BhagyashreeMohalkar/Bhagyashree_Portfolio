import { type FormEvent, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

const EMAIL = "mohalkarbhagyashri961@gmail.com";
const PHONE_DISPLAY = "+91 7620216120";
const PHONE_HREF = "tel:+917620216120";

const topics = [
  "AI / ML Role",
  "Backend / Software",
  "Research",
  "General Hello",
] as const;

type Topic = (typeof topics)[number];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const [copiedField, setCopiedField] = useState<"email" | "phone" | "draft" | null>(
    null,
  );
  const [topic, setTopic] = useState<Topic>("AI / ML Role");
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState(false);

  const copyValue = async (
    value: string,
    field: "email" | "phone" | "draft",
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently.
    }
  };

  const buildMailPayload = () => {
    const cleanName = name.trim() || "Visitor";
    const subject = `[Portfolio · ${topic}] Message from ${cleanName}`;
    const bodyLines = [
      `Hi Bhagyashree,`,
      ``,
      message.trim(),
      ``,
      `—`,
      `Name: ${cleanName}`,
      senderEmail.trim() ? `Reply to: ${senderEmail.trim()}` : null,
      `Topic: ${topic}`,
    ].filter((line): line is string => line !== null);

    return {
      subject,
      body: bodyLines.join("\n"),
    };
  };

  const mailtoUrl = () => {
    const { subject, body } = buildMailPayload();
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const gmailUrl = () => {
    const { subject, body } = buildMailPayload();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!senderEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError("Please enter a valid email address so I can reply.");
      return;
    }
    if (message.trim().length < 8) {
      setError("Please add a short message (at least a few words).");
      return;
    }

    setError(null);
    setPrepared(true);
    window.location.href = mailtoUrl();
  };

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.5, delay, ease: easeOutExpo },
        };

  return (
    <footer id="contact" className="section relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[.03] [background-image:linear-gradient(var(--primary)_1px,transparent_1px),linear-gradient(90deg,var(--primary)_1px,transparent_1px)] [background-size:36px_36px]"
      />

      <div className="site-container relative">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
          {/* Left: Direct Channels & Availability */}
          <div>
            <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-3">
              <p className="eyebrow flex items-center gap-2">
                <motion.span
                  className="h-px w-5 origin-left"
                  style={{ background: "var(--primary)" }}
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, ease: easeOutExpo }}
                />
                Contact
              </p>

              <span
                className="inline-flex items-center gap-1.5 rounded-full border bg-[var(--surface)] px-3 py-1 text-[11px] font-semibold"
                style={{ color: "var(--success)" }}
              >
                <span className="relative flex h-2 w-2">
                  {!reduceMotion && (
                    <span
                      className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70"
                      style={{ background: "var(--success)" }}
                    />
                  )}
                  <span
                    className="relative inline-flex h-2 w-2 rounded-full"
                    style={{ background: "var(--success)" }}
                  />
                </span>
                Open to Opportunities
              </span>
            </motion.div>

            <motion.h2 {...fadeUp(0.06)} className="section-title">
              Let’s build something meaningful.
            </motion.h2>
            <motion.p {...fadeUp(0.12)} className="section-copy">
              Looking for an AI &amp; Machine Learning engineer, backend developer, or
              research collaborator? Reach out directly or compose a message on the
              right.
            </motion.p>

            {/* Interactive Quick-Copy Contact Tiles */}
            <motion.div {...fadeUp(0.16)} className="mt-8 space-y-3">
              <div className="card group flex items-center justify-between gap-3 p-4 transition-[border-color] duration-200 hover:border-[var(--primary)]">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border bg-[var(--surface-alt)]"
                    style={{ color: "var(--primary)" }}
                  >
                    <Mail size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="mono text-[10px] uppercase tracking-[.1em]" style={{ color: "var(--muted)" }}>
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold">{EMAIL}</p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => copyValue(EMAIL, "email")}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-semibold transition-colors hover:border-[var(--primary)]"
                  style={{
                    color:
                      copiedField === "email" ? "var(--success)" : "var(--muted)",
                  }}
                >
                  {copiedField === "email" ? (
                    <>
                      <Check size={13} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="card group flex items-center justify-between gap-3 p-4 transition-[border-color] duration-200 hover:border-[var(--primary)]">
                <a
                  href={PHONE_HREF}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border bg-[var(--surface-alt)]"
                    style={{ color: "var(--primary)" }}
                  >
                    <Phone size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="mono text-[10px] uppercase tracking-[.1em]" style={{ color: "var(--muted)" }}>
                      Phone
                    </p>
                    <p className="truncate text-sm font-semibold">{PHONE_DISPLAY}</p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={() => copyValue(PHONE_DISPLAY, "phone")}
                  aria-label="Copy phone number"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-semibold transition-colors hover:border-[var(--primary)]"
                  style={{
                    color:
                      copiedField === "phone" ? "var(--success)" : "var(--muted)",
                  }}
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check size={13} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="card flex items-center gap-3.5 p-4">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border bg-[var(--surface-alt)]"
                  style={{ color: "var(--primary)" }}
                >
                  <MapPin size={17} />
                </span>
                <div>
                  <p className="mono text-[10px] uppercase tracking-[.1em]" style={{ color: "var(--muted)" }}>
                    Location · IST (UTC+5:30)
                  </p>
                  <p className="text-sm font-semibold">
                    Shrirampur, Maharashtra, India
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div {...fadeUp(0.2)} className="mt-6 flex flex-wrap gap-3">
              <motion.a
                whileHover={reduceMotion ? undefined : { y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                href="https://www.linkedin.com/in/bhagyashree-mohalkar/"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg border bg-[var(--surface)] px-4 py-2.5 text-xs font-bold transition-colors hover:border-[var(--primary)]"
                style={{ color: "var(--primary)" }}
              >
                <Linkedin size={15} />
                LinkedIn
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </motion.a>

              <motion.a
                whileHover={reduceMotion ? undefined : { y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                href="https://github.com/BhagyashreeMohalkar"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg border bg-[var(--surface)] px-4 py-2.5 text-xs font-bold transition-colors hover:border-[var(--primary)]"
              >
                <Github size={15} />
                GitHub
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </motion.a>
            </motion.div>
          </div>

          {/* Right: Working Message Composer */}
          <motion.form
            {...fadeUp(0.14)}
            onSubmit={handleSubmit}
            noValidate
            className="card relative overflow-hidden p-5 sm:p-8"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px]"
              style={{ background: "var(--primary)" }}
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="eyebrow">Quick Message</p>
                <h3 className="font-display mt-1 text-xl font-extrabold tracking-[-.02em]">
                  Send a note directly
                </h3>
              </div>
              <span className="mono text-[11px]" style={{ color: "var(--muted)" }}>
                Instant draft
              </span>
            </div>

            {/* Topic Selector */}
            <div className="mt-5">
              <label
                className="mono block text-[11px] font-semibold uppercase tracking-[.1em]"
                style={{ color: "var(--muted)" }}
              >
                Topic
              </label>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {topics.map((item) => {
                  const active = topic === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className="relative cursor-pointer rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors"
                      style={{
                        borderColor: active ? "var(--primary)" : "var(--border)",
                        color: active ? "#fff" : "var(--muted)",
                        background: active ? "transparent" : "var(--surface-alt)",
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId="contact-topic-pill"
                          className="absolute inset-0 z-0 rounded-[5px]"
                          style={{ background: "var(--primary)" }}
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 32 }
                          }
                        />
                      )}
                      <span className="relative z-10">{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mono block text-[11px] font-semibold uppercase tracking-[.1em]"
                  style={{ color: "var(--muted)" }}
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Alex Sharma"
                  className="mt-1.5 w-full rounded-lg border bg-[var(--surface-alt)] px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mono block text-[11px] font-semibold uppercase tracking-[.1em]"
                  style={{ color: "var(--muted)" }}
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => {
                    setSenderEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="alex@company.com"
                  className="mt-1.5 w-full rounded-lg border bg-[var(--surface-alt)] px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--primary)]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mono block text-[11px] font-semibold uppercase tracking-[.1em]"
                style={{ color: "var(--muted)" }}
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Tell me about the role, project, or collaboration..."
                className="mt-1.5 w-full resize-none rounded-lg border bg-[var(--surface-alt)] px-3.5 py-2.5 text-sm leading-6 outline-none transition-colors focus:border-[var(--primary)]"
              />
            </div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="mt-3 text-xs font-medium text-red-500"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <motion.button
                type="submit"
                whileHover={reduceMotion ? undefined : { y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                className="button-primary flex-1 cursor-pointer sm:flex-initial"
              >
                <Send size={15} />
                Open in Email App
              </motion.button>

              <a
                href={gmailUrl()}
                target="_blank"
                rel="noreferrer"
                className="button-secondary flex-1 bg-[var(--surface-alt)] sm:flex-initial"
              >
                Send via Gmail
                <ArrowUpRight size={15} />
              </a>
            </div>

            <AnimatePresence>
              {prepared && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-[var(--surface-alt)] px-4 py-3 text-xs"
                >
                  <span style={{ color: "var(--muted)" }}>
                    Email app didn’t open? Use{" "}
                    <strong style={{ color: "var(--text)" }}>Send via Gmail</strong> or
                    copy your formatted note:
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const { subject, body } = buildMailPayload();
                      copyValue(`To: ${EMAIL}\nSubject: ${subject}\n\n${body}`, "draft");
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 font-semibold"
                    style={{
                      color:
                        copiedField === "draft" ? "var(--success)" : "var(--primary)",
                    }}
                  >
                    {copiedField === "draft" ? (
                      <>
                        <Check size={13} /> Copied draft
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> Copy message
                      </>
                    )}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            © 2026 Bhagyashree Mohalkar. Built with care.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-1.5 rounded-md border bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold transition-colors hover:border-[var(--primary)]"
            style={{ color: "var(--muted)" }}
          >
            Back to top
            <ArrowUp
              size={13}
              style={{ color: "var(--primary)" }}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
