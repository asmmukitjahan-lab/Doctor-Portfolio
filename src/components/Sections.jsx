import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Award,
  Brain,
  Calendar,
  ClipboardList,
  Clock,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { site } from "../data/site";

const serviceIcons = {
  Activity,
  Brain,
  ClipboardList,
  HeartPulse,
  Stethoscope,
};

const cardClass =
  "rounded-3xl border border-royal/10 bg-white/80 p-6 shadow-glass backdrop-blur-md";

export const Section = ({ id, eyebrow, title, subtitle, children, tint }) => (
  <section
    id={id}
    className={`py-16 sm:py-20 ${tint ? "bg-mist/70" : "bg-white"}`}
  >
    <div className="mx-auto max-w-6xl px-5">
      <div className="mb-10 max-w-2xl">
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-royal">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-3xl font-semibold tracking-tight text-navy md:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2.5 text-sm text-navy/65 sm:text-base">{subtitle}</p>
        )}
      </div>
      {children}
    </div>
  </section>
);

export function About() {
  const reduce = useReducedMotion();

  return (
    <Section
      id="about"
      eyebrow="Biography"
      title="About the doctor"
      subtitle="Dedicated to compassionate, evidence-based neurological and adult medical care."
    >
      <div className="grid gap-8 lg:grid-cols-[1.45fr_.85fr] lg:items-start">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="space-y-4 text-base leading-relaxed text-navy/80 sm:text-lg"
        >
          {site.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </motion.div>

        <div className="grid grid-cols-2 gap-3.5">
          {site.highlights.map((h) => (
            <div
              key={h.label}
              className="rounded-2xl border border-royal/10 bg-mist/60 p-4 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="font-display text-2xl font-bold text-royal sm:text-3xl">
                {h.value}
              </p>
              <p className="mt-1 text-xs font-medium text-navy/70 sm:text-sm">
                {h.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Credentials() {
  const rows = [
    {
      Icon: GraduationCap,
      label: "Qualifications",
      value: site.qualifications.join(", "),
    },
    {
      Icon: ShieldCheck,
      label: "BMDC Registration No.",
      value: site.registration,
    },
    {
      Icon: Award,
      label: "Specializations",
      value: site.specializations.join(" & "),
    },
  ];

  return (
    <Section
      id="credentials"
      eyebrow="Verified Profile"
      title="Qualifications & registration"
      tint
    >
      <dl className="grid gap-4 md:grid-cols-3">
        {rows.map(({ Icon, label, value }) => (
          <div
            key={label}
            className={`${cardClass} flex items-start gap-4 transition hover:-translate-y-1 hover:shadow-xl`}
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-royal to-sky text-white">
              <Icon size={22} aria-hidden="true" />
            </span>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-royal">
                {label}
              </dt>
              <dd className="mt-1 text-lg font-semibold text-navy sm:text-xl">
                {value}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Clinical Care"
      title="Specializations & services"
      subtitle="Focused diagnostic and therapeutic care for brain, nerve, spine, and general medical conditions."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {site.services.map(({ icon, title, text, tags = [] }) => {
          const Icon = serviceIcons[icon] || Brain;
          return (
            <motion.li
              key={title}
              whileHover={{ y: -6 }}
              className={`${cardClass} flex flex-col justify-between transition-shadow hover:shadow-xl`}
            >
              <div>
                <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-royal to-sky text-white shadow-sm">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/70">
                  {text}
                </p>
              </div>
              {tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-medium text-royal"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function Schedule() {
  const todayName = DAY_NAMES[new Date().getDay()];

  return (
    <Section
      id="schedule"
      eyebrow="Chamber Hours"
      title="Visiting schedule"
      subtitle={`Outpatient chamber at ${site.hospital}. Please confirm availability or book online before visiting.`}
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-start">
        <ul className="divide-y divide-royal/10 overflow-hidden rounded-3xl border border-royal/10 bg-white shadow-glass">
          {site.schedule.map(([d, t]) => {
            const isToday = d === todayName;
            return (
              <li
                key={d}
                className={`flex flex-wrap items-center justify-between gap-2 px-5 py-4 sm:px-6 ${
                  isToday ? "bg-mist/80" : ""
                }`}
              >
                <span className="flex items-center gap-2.5 font-medium text-navy">
                  <Calendar
                    size={16}
                    className={t ? "text-royal" : "text-navy/40"}
                    aria-hidden="true"
                  />
                  {d}
                  {isToday && (
                    <span className="rounded-full bg-royal px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                      Today
                    </span>
                  )}
                </span>
                <span
                  className={`flex items-center gap-1.5 text-sm font-medium sm:text-base ${
                    t ? "text-royal" : "text-red-500"
                  }`}
                >
                  <Clock size={15} aria-hidden="true" />
                  {t || "Closed"}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="rounded-3xl border border-royal/15 bg-gradient-to-br from-navy to-royal p-6 text-white shadow-glass sm:p-8">
          <h3 className="font-display text-xl font-semibold">
            Need a consultation?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-white/80">
            Book your preferred date online to get a serial number instantly, or
            call the clinic directly for urgent inquiries.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href="#appointment"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition hover:bg-sky"
            >
              Book Online Now
            </a>
            <a
              href={`tel:${site.phone.replace(/\s|-/g, "")}`}
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
