import { motion } from "framer-motion";
import { Activity, Brain, ClipboardList, Stethoscope } from "lucide-react";
import { site } from "../data/site";

const serviceIcons = { Activity, Brain, ClipboardList, Stethoscope };

export const Section = ({ id, title, children, tint }) => (
  <section id={id} className={`py-20 ${tint ? "bg-mist" : "bg-white"}`}>
    <div className="mx-auto max-w-6xl px-5">
      <h2 className="mb-10 max-w-2xl font-display text-3xl md:text-4xl">
        {title}
      </h2>
      {children}
    </div>
  </section>
);
const glass =
  "rounded-3xl border border-royal/10 bg-white/70 p-6 shadow-glass backdrop-blur-md";
export function About() {
  return (
    <Section id="about" title="About the doctor">
      <div className="max-w-full space-y-4 text-lg leading-relaxed text-navy/80">
        {site.bio.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}
export function Credentials() {
  const rows = [
    ["Qualifications", site.qualifications.join(", ")],
    ["Medical registration no.", site.registration],
    ["Specializations", site.specializations.join(" & ")],
  ];
  return (
    <Section id="credentials" title="Qualifications and registration" tint>
      <dl className="grid gap-4 md:grid-cols-3">
        {rows.map(([k, v]) => (
          <div key={k} className={glass}>
            <dt className="text-sm text-royal">{k}</dt>
            <dd className="mt-1 text-xl font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Services() {
  return (
    <Section id="services" title="Specializations and services">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {site.services.map(({ icon, title, text }) => {
          const I = serviceIcons[icon] || Brain;
          return (
            <motion.li
              key={title}
              whileHover={{ y: -8, rotateX: 6, rotateY: -6 }}
              style={{ transformPerspective: 800 }}
              className={`${glass} transition-shadow hover:shadow-2xl`}
            >
              <motion.span
                animate={{ y: [0, -5, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.5,
                  ease: "easeInOut",
                }}
                className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-royal to-sky text-white"
              >
                <I size={24} aria-hidden="true" />
              </motion.span>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-navy/70">{text}</p>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}

export function Schedule() {
  return (
    <Section id="schedule" title="Visiting schedule">
      <p className="-mt-6 mb-6 text-sm text-navy/60">
        Sample schedule. Please confirm by phone before visiting.
      </p>
      <ul className="max-w-xl divide-y divide-royal/10 overflow-hidden rounded-3xl border border-royal/10 bg-white/70 shadow-glass">
        {site.schedule.map(([d, t]) => (
          <li key={d} className="flex justify-between px-6 py-4">
            <span className="font-medium">{d}</span>
            <span className={t ? "text-royal" : "text-navy/50"}>
              {t || "Closed"}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
