import { useState } from "react";
import { Brain, CalendarCheck, Menu, X } from "lucide-react";
import { site } from "../data/site";

const links = [
  ["About", "about"],
  ["Credentials", "credentials"],
  ["Services", "services"],
  ["Experience", "experience"],
  ["Schedule", "schedule"],
  ["Contact", "contact"],
];

export default function Nav({ onOpenAdmin }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-navy/80 text-white backdrop-blur-xl">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight sm:text-lg"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky/15 text-sky ring-1 ring-sky/30">
            <Brain size={20} aria-hidden="true" />
          </span>
          <span className="truncate">{site.name}</span>
        </a>

        <ul className="hidden items-center gap-6 text-sm lg:flex">
          {links.map(([l, id]) => (
            <li key={id}>
              <a
                className="text-white/80 transition hover:text-sky"
                href={`#${id}`}
              >
                {l}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="cursor-pointer text-white/75 transition hover:text-sky"
            >
              Doctor Portal
            </button>
          </li>
          <li>
            <a
              href="#appointment"
              className="inline-flex items-center gap-2 rounded-full bg-sky px-5 py-2 font-semibold text-navy shadow-sm transition hover:bg-white"
            >
              <CalendarCheck size={16} aria-hidden="true" />
              Book appointment
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/5 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-navy/95 px-5 pb-5 pt-3 backdrop-blur-xl lg:hidden">
          <ul className="space-y-1">
            {links.map(([l, id]) => (
              <li key={id}>
                <a
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-white/90 transition hover:bg-white/10"
                  href={`#${id}`}
                >
                  {l}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenAdmin?.();
                }}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-sky transition hover:bg-white/10"
              >
                Doctor Portal
              </button>
            </li>
            <li className="pt-2">
              <a
                onClick={() => setOpen(false)}
                href="#appointment"
                className="flex items-center justify-center gap-2 rounded-full bg-sky px-5 py-3 text-sm font-semibold text-navy"
              >
                <CalendarCheck size={16} aria-hidden="true" />
                Book appointment
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
