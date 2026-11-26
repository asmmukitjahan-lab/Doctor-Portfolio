import { useState } from "react";
import { Brain, Menu, X } from "lucide-react";
import { site } from "../data/site";
const links = [
  ["About", "about"],
  ["Credentials", "credentials"],
  ["Services", "services"],
  ["Experience", "experience"],
  ["Schedule", "schedule"],
  ["Contact", "contact"],
];
export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-navy/70 backdrop-blur-xl text-white">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"
      >
        <a href="#top" className="flex items-center gap-2 font-display text-lg">
          <Brain className="text-sky" size={22} aria-hidden="true" />
          {site.name}
        </a>
        <ul className="hidden items-center gap-7 text-sm md:flex">
          {links.map(([l, id]) => (
            <li key={id}>
              <a
                className="text-white/80 transition hover:text-white"
                href={`#${id}`}
              >
                {l}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#appointment"
              className="rounded-full bg-sky px-5 py-2 font-semibold text-navy transition hover:bg-white"
            >
              Book appointment
            </a>
          </li>
        </ul>
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="space-y-1 bg-navy px-5 pb-5 md:hidden">
          {[...links, ["Book appointment", "appointment"]].map(([l, id]) => (
            <li key={id}>
              <a
                onClick={() => setOpen(false)}
                className="block py-2 text-white/90"
                href={`#${id}`}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
