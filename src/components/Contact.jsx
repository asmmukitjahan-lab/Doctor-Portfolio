import { useState } from "react";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { site } from "../data/site";
import { Section } from "./Sections";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const rows = [
    [Mail, "Email", site.email, `mailto:${site.email}`],
    [
      Phone,
      "Phone",
      site.phone,
      `tel:${site.phone.replace(/\s|-/g, "")}`,
    ],
    [MapPin, site.hospital, site.address],
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(
          Object.values(data.errors || {})[0] ||
            data.error ||
            "Could not send message."
        );
        return;
      }
      setSent(true);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setError("Could not reach the server. Please try calling or emailing directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Location & Inquiries"
      title="Contact & clinic location"
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <ul className="space-y-3.5">
            {rows.map(([Icon, l, t, h]) => (
              <li
                key={l}
                className="flex items-start gap-4 rounded-2xl border border-royal/10 bg-mist/80 p-4 transition hover:shadow-md"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-royal shadow-sm">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-navy/60">
                    {l}
                  </p>
                  {h ? (
                    <a
                      className="mt-0.5 block font-medium text-navy hover:text-royal"
                      href={h}
                    >
                      {t}
                    </a>
                  ) : (
                    <p className="mt-0.5 font-medium text-navy">{t}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {/* Quick Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-royal/10 bg-white p-5 shadow-glass sm:p-6"
          >
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-navy">
              <MessageSquare size={18} className="text-royal" aria-hidden="true" />
              Send a Quick Message
            </h3>

            {sent && (
              <p
                role="status"
                className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700"
              >
                <CheckCircle2 size={16} />
                Message received! The clinic team will get back to you soon.
              </p>
            )}

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Your Name *"
                value={form.name}
                onChange={(e) => {
                  setSent(false);
                  setForm({ ...form, name: e.target.value });
                }}
                required
                className="rounded-xl border border-royal/20 px-3.5 py-2.5 text-sm outline-none focus:border-royal"
              />
              <input
                type="text"
                placeholder="Phone or Email *"
                value={form.phone || form.email}
                onChange={(e) => {
                  const val = e.target.value;
                  setSent(false);
                  if (val.includes("@")) {
                    setForm({ ...form, email: val, phone: "" });
                  } else {
                    setForm({ ...form, phone: val, email: "" });
                  }
                }}
                required
                className="rounded-xl border border-royal/20 px-3.5 py-2.5 text-sm outline-none focus:border-royal"
              />
              <textarea
                rows={3}
                placeholder="Your question or message *"
                value={form.message}
                onChange={(e) => {
                  setSent(false);
                  setForm({ ...form, message: e.target.value });
                }}
                required
                className="rounded-xl border border-royal/20 px-3.5 py-2.5 text-sm outline-none focus:border-royal sm:col-span-2"
              />
            </div>

            {error && (
              <p role="alert" className="mt-2 text-xs text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-royal px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-navy disabled:opacity-60"
            >
              {sending ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Send size={15} />
              )}
              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        <iframe
          title={`Map of ${site.hospital}`}
          loading="lazy"
          className="h-80 w-full rounded-3xl border border-royal/10 shadow-glass lg:h-full lg:min-h-[420px]"
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
        />
      </div>
    </Section>
  );
}
