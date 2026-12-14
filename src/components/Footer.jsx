import { Brain, Link as LinkIcon, Linkedin, Mail, Phone } from "lucide-react";
import { site } from "../data/site";

const socialIcons = {
  Mail,
  Linkedin,
  Phone,
  Link: LinkIcon,
};

export function Footer({ onOpenAdmin }) {
  return (
    <footer className="bg-navy py-10 text-white/85">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="flex items-center justify-center gap-2 font-display text-base font-semibold text-white sm:justify-start">
            <Brain size={18} className="text-sky" aria-hidden="true" />
            {site.name}
          </p>
          <p className="mt-1 text-xs text-white/60">
            © {new Date().getFullYear()} {site.name} • {site.hospital}. All
            rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="cursor-pointer rounded-full border border-white/25 px-4 py-1.5 text-xs font-medium text-white/85 transition hover:border-sky hover:text-sky"
          >
            Doctor Portal
          </button>

          <ul className="flex items-center gap-3">
            {site.social.map(({ label, href, icon }) => {
              const Icon = socialIcons[icon] ?? LinkIcon;
              const isExternal = href.startsWith("http");
              return (
                <li key={label}>
                  <a
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                    aria-label={label}
                    title={label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-white/5 text-white transition hover:border-sky hover:bg-sky hover:text-navy"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
