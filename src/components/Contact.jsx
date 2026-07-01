import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { listing } from "../data/listing";
import { REVEAL } from "../utils/motion";
import Button from "./Button";
import {
  HiOutlineArrowLongRight,
  HiOutlineCheckCircle,
  HiOutlineEnvelope,
  HiOutlinePhone,
} from "react-icons/hi2";

const SUBJECT = `Viewing request, Valley House, ${listing.ref}`;

const buildMailto = ({ name, email, phone, date, note }) => {
  const dash = "n/a";
  const body = [
    `Hi Aurelia,`,
    ``,
    `I'd like to request a private viewing of Valley House (${listing.ref}).`,
    ``,
    `Name:    ${name || dash}`,
    `Email:   ${email || dash}`,
    `Phone:   ${phone || dash}`,
    `Date:    ${date || dash}`,
    ``,
    `Notes:`,
    `${note || dash}`,
    ``,
    `Thank you,`,
    `${name || "(your name)"}`,
  ].join("\n");
  return `mailto:${listing.agent.email}?subject=${encodeURIComponent(
    SUBJECT
  )}&body=${encodeURIComponent(body)}`;
};

const Contact = () => {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const agentRef = useRef(null);
  const cardRef = useRef(null);
  const formRef = useRef(null);
  const successRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    note: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  useGSAP(
    () => {
      gsap.fromTo(
        headlineRef.current?.querySelectorAll("[data-rise]") ?? [],
        { y: REVEAL.y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: REVEAL.ease,
          duration: REVEAL.duration,
          stagger: REVEAL.stagger,
          scrollTrigger: {
            trigger: headlineRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.fromTo(
        agentRef.current,
        { x: -REVEAL.y, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: REVEAL.ease,
          duration: REVEAL.duration,
          scrollTrigger: {
            trigger: agentRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.fromTo(
        cardRef.current,
        { y: REVEAL.y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: REVEAL.ease,
          duration: REVEAL.duration,
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.fromTo(
        formRef.current?.querySelectorAll("[data-field]") ?? [],
        { y: REVEAL.y * 0.5, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: REVEAL.ease,
          duration: REVEAL.duration * 0.7,
          stagger: REVEAL.stagger,
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please share your name.";
    if (!form.email.trim()) next.email = "Please share an email.";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      next.email = "That email doesn't look quite right.";
    if (form.phone && !/^[+\d\s().-]{7,}$/.test(form.phone))
      next.phone = "Phone format looks off.";
    if (form.date) {
      const picked = new Date(form.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (picked < today) next.date = "Pick a date in the future.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    window.location.href = buildMailto(form);
    setSubmitted(true);
    if (successRef.current) {
      gsap.fromTo(
        successRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, ease: "power3.out", duration: 0.8 }
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-screen bg-paper-50 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-8 sm:px-14">
        <div ref={headlineRef} className="grid grid-cols-12 gap-6">
          <span data-rise className="text-eyebrow text-teal-500 md:col-span-3">
            06, Private viewing
          </span>
          <h2
            data-rise
            className="font-display text-4xl font-light leading-[1.05] tracking-[-0.02em] text-ink-900 sm:text-6xl md:col-span-9 md:text-7xl"
          >
            The house is ready.
            <br />
            <span data-rise className="italic text-teal-500">
              When you are, we&apos;ll walk it with you.
            </span>
          </h2>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Agent card */}
          <div
            ref={agentRef}
            className="relative overflow-hidden rounded-3xl border border-ink-500/10 bg-paper-100 p-10 lg:col-span-5"
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 0% 0%, rgba(107,129,89,0.16), transparent 60%)",
              }}
            />
            <div className="relative">
              <span className="text-eyebrow text-ink-500/65">Listing agent</span>
              <h3 className="font-display mt-3 text-4xl font-light leading-tight text-ink-900">
                {listing.agent.name}
              </h3>
              <p className="mt-1 text-sm font-normal text-ink-500/80">
                {listing.agent.role}
              </p>

              <div className="mt-10 flex items-center gap-5">
                <div className="relative size-24 overflow-hidden rounded-full border-2 border-teal-500/40 shadow-[0_8px_24px_-8px_rgba(35,87,92,0.35)]">
                  <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
                    <defs>
                      <radialGradient id="ava-bg" cx="0.35" cy="0.25" r="0.75">
                        <stop offset="0%" stopColor="#F2EDE4" />
                        <stop offset="55%" stopColor="#D9E1D0" />
                        <stop offset="100%" stopColor="#A89E8C" />
                      </radialGradient>
                      <linearGradient id="ava-hair" x1="0" x2="1" y1="0" y2="1">
                        <stop offset="0%" stopColor="#3D3A33" />
                        <stop offset="100%" stopColor="#25231F" />
                      </linearGradient>
                    </defs>
                    <rect width="100" height="100" fill="url(#ava-bg)" />
                    <ellipse cx="50" cy="88" rx="34" ry="22" fill="#6B8159" opacity="0.18" />
                    <path
                      d="M28 52 Q50 18 72 52 Q68 38 50 36 Q32 38 28 52 Z"
                      fill="url(#ava-hair)"
                    />
                    <ellipse cx="50" cy="48" rx="18" ry="20" fill="#E8E0D2" />
                    <ellipse cx="50" cy="50" rx="14" ry="16" fill="#D9CFC0" />
                    <circle cx="44" cy="48" r="2" fill="#25231F" opacity="0.7" />
                    <circle cx="56" cy="48" r="2" fill="#25231F" opacity="0.7" />
                    <path
                      d="M46 56 Q50 59 54 56"
                      stroke="#A85A3F"
                      strokeWidth="1.2"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M22 100 Q24 74 50 74 Q76 74 78 100 Z"
                      fill="#23575C"
                      opacity="0.88"
                    />
                  </svg>
                </div>
                <div className="space-y-1 text-sm">
                  <p className="font-display text-lg text-ink-900">
                    {listing.agent.name}
                  </p>
                  <p className="text-ink-500/80">{listing.agent.role}</p>
                  <p className="text-ink-500/80">{listing.agent.tenure}</p>
                </div>
              </div>

              <div className="mt-10 space-y-3">
                <a
                  href={listing.agent.phoneHref}
                  className="group flex items-center gap-3 rounded-xl border border-ink-500/10 bg-paper-50/80 px-4 py-3 text-sm text-ink-900 transition-all hover:border-teal-500/60 hover:bg-paper-50"
                >
                  <HiOutlinePhone className="size-4 text-teal-500" />
                  {listing.agent.phone}
                </a>
                <a
                  href={listing.agent.emailHref}
                  className="group flex items-center gap-3 rounded-xl border border-ink-500/10 bg-paper-50/80 px-4 py-3 text-sm text-ink-900 transition-all hover:border-teal-500/60 hover:bg-paper-50"
                >
                  <HiOutlineEnvelope className="size-4 text-teal-500" />
                  {listing.agent.email}
                </a>
              </div>

              <div className="mt-10 border-t border-ink-500/10 pt-6">
                <span className="text-eyebrow text-ink-500/65">Office</span>
                <p className="font-display mt-2 text-lg text-ink-900">
                  {listing.agent.office.line1}
                </p>
                <p className="text-sm font-normal text-ink-500/80">
                  {listing.agent.office.line2}
                </p>
              </div>
            </div>
          </div>

          {/* Inquiry card */}
          <div
            ref={cardRef}
            className="relative overflow-hidden rounded-3xl border border-ink-500/10 bg-paper-100 p-10 lg:col-span-7"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  "radial-gradient(circle at 100% 100%, rgba(168,90,63,0.20), transparent 60%)",
              }}
            />
            <div className="relative">
              <span className="text-eyebrow text-teal-500">
                Request a viewing
              </span>
              <h3 className="font-display mt-3 text-3xl font-light leading-tight tracking-[-0.015em] text-ink-900 sm:text-4xl">
                A viewing is private and unhurried, typically 90 minutes on site.
              </h3>

              {submitted ? (
                <div
                  ref={successRef}
                  className="mt-10 rounded-2xl border border-teal-500/40 bg-paper-50/70 p-8"
                  role="status"
                >
                  <div className="flex items-start gap-4">
                    <HiOutlineCheckCircle className="size-7 shrink-0 text-teal-500" />
                    <div>
                      <h4 className="font-display text-2xl text-ink-900">
                        Request opened in your mail client.
                      </h4>
                      <p className="mt-2 text-sm font-normal text-ink-500/80">
                        We&apos;ve drafted the email to{" "}
                        <span className="text-ink-900">{listing.agent.email}</span>
                        . Finish sending it from your mail app and Aurelia will
                        reply within 24 hours.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setForm({
                            name: "",
                            email: "",
                            phone: "",
                            date: "",
                            note: "",
                          });
                        }}
                        className="mt-6 text-sm text-teal-500 underline-offset-4 hover:underline"
                      >
                        Send another request
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  className="mt-10 space-y-6"
                  onSubmit={onSubmit}
                  noValidate
                >
                  <div data-field className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field
                      label="Name"
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={update("name")}
                      error={errors.name}
                      autoComplete="name"
                    />
                    <Field
                      label="Email"
                      type="email"
                      placeholder="you@email.com"
                      value={form.email}
                      onChange={update("email")}
                      error={errors.email}
                      autoComplete="email"
                    />
                  </div>
                  <div data-field className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field
                      label="Phone"
                      type="tel"
                      placeholder="+1 (555) 000 · 0000"
                      value={form.phone}
                      onChange={update("phone")}
                      error={errors.phone}
                      autoComplete="tel"
                    />
                    <Field
                      label="Preferred date"
                      type="date"
                      value={form.date}
                      onChange={update("date")}
                      error={errors.date}
                      min={new Date().toISOString().slice(0, 10)}
                    />
                  </div>
                  <label data-field className="block">
                    <span className="text-eyebrow text-ink-500/65">
                      Anything we should know?
                    </span>
                    <textarea
                      rows={3}
                      value={form.note}
                      onChange={update("note")}
                      placeholder="e.g. I'm travelling from London on the 14th, any flexibility?"
                      className="form-input mt-2 resize-none"
                    />
                  </label>
                  <div
                    data-field
                    className="flex flex-wrap items-center justify-between gap-4 pt-4"
                  >
                    <span className="text-eyebrow-muted max-w-xs">
                      We respond within 24 hours. Your details stay between
                      Aurelia and you.
                    </span>
                    <Button
                      type="submit"
                      title="Request the viewing"
                      variant="primary"
                      containerClass="px-7 py-4"
                      rightIcon={
                        <HiOutlineArrowLongRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                      }
                    />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-display text-2xl italic text-ink-500 sm:text-3xl">
            &ldquo;The first thing you hear, walking through the gate, is the wind.&rdquo;
          </p>
          <span className="text-eyebrow-muted">From the listing notes</span>
        </div>
      </div>
    </section>
  );
};

const Field = ({ label, type, value, onChange, placeholder, error, ...rest }) => (
  <label className="form-field block">
    <span className="text-eyebrow text-ink-500/65">{label}</span>
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      aria-invalid={Boolean(error)}
      className={error ? "form-input is-invalid" : "form-input"}
      {...rest}
    />
    {error && (
      <span className="form-error" role="alert">
        {error}
      </span>
    )}
  </label>
);

export default Contact;
