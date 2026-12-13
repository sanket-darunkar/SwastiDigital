import { useEffect, useState, useMemo } from "react";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, CheckCircle } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "../data/business";
import { SERVICES } from "../data/services";
import { useScrollReveal } from "../hooks/useScrollReveal";

type FormState = {
  firstName: string;
  lastName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
};

const initialForm: FormState = {
  firstName: "",
  lastName: "",
  businessName: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  message: "",
};

const BUDGET_OPTIONS = [
  "Under ₹5,000/month",
  "₹5,000 – ₹15,000/month",
  "₹15,000 – ₹30,000/month",
  "₹30,000 – ₹50,000/month",
  "₹50,000+/month",
  "One-time project",
];

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  useScrollReveal(".reveal");

  useEffect(() => {
    document.title = "Contact – Swastidigital";
    window.scrollTo(0, 0);
  }, []);

  const canSubmit = useMemo(
    () =>
      form.firstName.trim() &&
      form.phone.trim() &&
      form.service.trim() &&
      form.message.trim(),
    [form]
  );

  function buildWhatsAppMessage(): string {
    const lines = [
      "Hi Swastidigital! 👋 I'd like to discuss a project.",
      "",
      `*Name:* ${form.firstName} ${form.lastName}`.trim(),
      form.businessName ? `*Business:* ${form.businessName}` : "",
      form.email ? `*Email:* ${form.email}` : "",
      `*Phone:* ${form.phone}`,
      `*Service Required:* ${form.service}`,
      form.budget ? `*Budget:* ${form.budget}` : "",
      "",
      `*Project Details:*`,
      form.message,
    ]
      .filter((l) => l !== undefined)
      .join("\n");

    return lines;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    const msg = buildWhatsAppMessage();
    const url = getWhatsAppUrl(msg);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setForm(initialForm);
  }

  const inputClass =
    "w-full h-12 px-4 text-sm text-white bg-white/5 border border-white/10 rounded-xl placeholder:text-white/30 focus:border-accent/40 focus:outline-none transition-colors";

  const selectClass =
    "w-full h-12 px-4 text-sm text-white bg-white/5 border border-white/10 rounded-xl focus:border-accent/40 focus:outline-none transition-colors appearance-none cursor-pointer";

  return (
    <main className="pt-32 pb-20">
      <div className="container-site">
        {/* Header */}
        <div className="reveal mb-14">
          <div className="text-eyebrow mb-4">Contact Us</div>
          <h1 className="text-h1 text-white mb-5">
            Your Vision,{" "}
            <span className="text-accent">Our Strategy</span>
          </h1>
          <p className="text-body-lg max-w-xl">
            Fill in the form below and we'll connect with you on WhatsApp to discuss your project.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">
          {/* Form */}
          <div className="reveal">
            {submitted ? (
              <div className="glass-card p-10 text-center flex flex-col items-center gap-5">
                <CheckCircle size={48} className="text-accent" />
                <h2 className="text-h3 text-white">Message Sent!</h2>
                <p className="text-body text-white/60 max-w-sm">
                  Your enquiry has been sent to our WhatsApp. We'll reply within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline text-xs py-2.5 px-5"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="glass-card p-7 md:p-9 flex flex-col gap-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    className={inputClass}
                    placeholder="First Name *"
                    value={form.firstName}
                    onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
                    autoComplete="given-name"
                    required
                  />
                  <input
                    className={inputClass}
                    placeholder="Last Name"
                    value={form.lastName}
                    onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))}
                    autoComplete="family-name"
                  />
                </div>

                <input
                  className={inputClass}
                  placeholder="Business / Brand Name"
                  value={form.businessName}
                  onChange={(e) => setForm((p) => ({ ...p, businessName: e.target.value }))}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    className={inputClass}
                    placeholder="Phone Number *"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    autoComplete="tel"
                    required
                  />
                  <input
                    className={inputClass}
                    placeholder="Email Address"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    autoComplete="email"
                  />
                </div>

                <div className="relative">
                  <select
                    className={`${selectClass} ${!form.service ? "text-white/30" : ""}`}
                    value={form.service}
                    onChange={(e) => setForm((p) => ({ ...p, service: e.target.value }))}
                    required
                  >
                    <option value="" disabled>Service Required *</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title} className="bg-dark-200 text-white">
                        {s.title}
                      </option>
                    ))}
                    <option value="Multiple Services" className="bg-dark-200 text-white">Multiple Services</option>
                    <option value="Not Sure Yet" className="bg-dark-200 text-white">Not Sure Yet</option>
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/40">
                    ▾
                  </div>
                </div>

                <div className="relative">
                  <select
                    className={`${selectClass} ${!form.budget ? "text-white/30" : ""}`}
                    value={form.budget}
                    onChange={(e) => setForm((p) => ({ ...p, budget: e.target.value }))}
                  >
                    <option value="" className="bg-dark-200 text-white/40">Budget Range (Optional)</option>
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b} className="bg-dark-200 text-white">
                        {b}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/40">
                    ▾
                  </div>
                </div>

                <textarea
                  className="w-full px-4 py-3 text-sm text-white bg-white/5 border border-white/10 rounded-xl placeholder:text-white/30 focus:border-accent/40 focus:outline-none transition-colors min-h-[120px] resize-y"
                  placeholder="Tell us about your project — goals, timeline, any specific requirements *"
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  required
                />

                <button
                  type="submit"
                  disabled={!canSubmit}
                  className={`btn-primary w-full text-sm py-3.5 group ${!canSubmit ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <MessageCircle size={16} />
                  Send via WhatsApp
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>

                <p className="text-xs text-white/30 text-center">
                  Clicking "Send" opens WhatsApp with your details pre-filled. No backend involved.
                </p>
              </form>
            )}
          </div>

          {/* Contact info sidebar */}
          <div className="reveal flex flex-col gap-5">
            {/* Quick contact */}
            <div className="glass-card p-6 flex flex-col gap-4">
              <h3 className="text-sm font-bold text-white">Get in Touch</h3>

              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition">
                  <Phone size={16} className="text-accent" />
                </div>
                <div>
                  <div className="text-xs text-white/40 font-medium">Call Us</div>
                  <div className="text-sm font-semibold text-white">{BUSINESS.phone}</div>
                </div>
              </a>

              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition">
                  <Mail size={16} className="text-accent" />
                </div>
                <div>
                  <div className="text-xs text-white/40 font-medium">Email Us</div>
                  <div className="text-sm font-semibold text-white break-all">{BUSINESS.email}</div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <MapPin size={16} className="text-accent" />
                </div>
                <div>
                  <div className="text-xs text-white/40 font-medium">Location</div>
                  <div className="text-sm font-semibold text-white">Nagpur, Maharashtra</div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={getWhatsAppUrl("Hi Swastidigital! I'd like to connect and discuss my digital marketing needs.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-sm py-4 w-full justify-center"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>

            {/* Response time */}
            <div className="glass-card p-5 text-center">
              <div className="text-accent text-2xl font-extrabold mb-1">24H</div>
              <div className="text-xs text-white/40 font-medium tracking-widest uppercase">
                Response Time
              </div>
              <p className="text-xs text-white/35 mt-2">
                We reply to all enquiries within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
