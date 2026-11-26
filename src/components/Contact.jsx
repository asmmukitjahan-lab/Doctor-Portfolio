import { Link, Mail, MapPin, Phone } from "lucide-react";
import { site } from "../data/site";
import { Section } from "./Sections";

const socialIcons = { Mail, Link };

export function Contact() {
  const rows = [
    [Mail, "Email", site.email, `mailto:${site.email}`],
    [
      Phone,
      "Phone (placeholder)",
      site.phone,
      `tel:${site.phone.replace(/\s|-/g, "")}`,
    ],
    [MapPin, site.hospital, site.address],
  ];
  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-8 md:grid-cols-2">
        <ul className="space-y-4">
          {rows.map(([I, l, t, h]) => (
            <li
              key={l}
              className="flex gap-4 rounded-2xl border border-royal/10 bg-mist p-4"
            >
              <I
                className="mt-1 shrink-0 text-royal"
                size={20}
                aria-hidden="true"
              />
              <div>
                <p className="text-sm text-navy/60">{l}</p>
                {h ? (
                  <a className="font-medium hover:text-royal" href={h}>
                    {t}
                  </a>
                ) : (
                  <p className="font-medium">{t}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
        <iframe
          title={`Map of ${site.hospital}`}
          loading="lazy"
          className="h-72 w-full rounded-3xl border-0 shadow-glass"
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
        />
      </div>
    </Section>
  );
}
