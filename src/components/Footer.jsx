import { site } from "../data/site";
import { Link } from "lucide-react";

const socialIcons = { Link };

export function Footer() {
  return (
    <footer className="bg-navy py-10 text-white/80">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5">
        <p>
          © {new Date().getUTCFullYear()} {site.name}. All rights reserved.
        </p>
        <ul className="flex gap-3">
          {site.social.map(({ label, href, icon }) => {
            const I = socialIcons[icon] || Link;
            return (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/30 transition hover:bg-sky hover:text-navy"
                >
                  <I size={18} />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
