import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  BadgeCheck,
  Brain,
  CalendarCheck,
  Clock,
  Stethoscope,
} from "lucide-react";
import { site } from "../data/site";
import NeuralBackground from "./NeuralBackground";

export default function Hero() {
  const reduce = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imgOk, setImgOk] = useState(Boolean(site.photo));

  const isThursdayToday = new Date().getDay() === 4;

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((e.clientY - r.top) / r.height - 0.5) * -10,
      y: ((e.clientX - r.left) / r.width - 0.5) * 10,
    });
  };

  const item = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: i * 0.1, duration: 0.65 },
  });

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#06132C] via-[#0F2F76] to-[#1746C4] pb-20 pt-28 text-white sm:pb-24 sm:pt-32"
    >
      {/* Animated Medicine & Neuromedicine Canvas */}
      <div className="pointer-events-none absolute inset-0 opacity-85">
        <NeuralBackground />
      </div>

      {/* Ambient medical glow orbs */}
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-sky/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan-300/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.12fr_.88fr]">
        <div>
          {/* Live Specialty + Chamber Status Pill */}
          <motion.div
            {...item(0)}
            className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-sky backdrop-blur-md sm:text-sm"
          >
            <span className="inline-flex items-center gap-1.5 text-white">
              <Brain size={15} className="text-sky" aria-hidden="true" />
              Neuromedicine
            </span>
            <span className="text-white/40">•</span>
            <span className="inline-flex items-center gap-1.5 text-white">
              <Stethoscope size={15} className="text-sky" aria-hidden="true" />
              Internal Medicine
            </span>
            <span className="hidden text-white/40 sm:inline">•</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-300">
              <span
                className={`h-2 w-2 rounded-full ${
                  isThursdayToday ? "bg-amber-400" : "animate-pulse bg-emerald-400"
                }`}
              />
              {isThursdayToday ? "Closed Today (Thu)" : "Chamber Open 5–8 PM"}
            </span>
          </motion.div>

          <motion.p
            {...item(1)}
            className="mt-5 text-sm font-medium tracking-wide text-sky/95 sm:text-base"
          >
            {site.title} • {site.hospital}
          </motion.p>

          <motion.h1
            {...item(2)}
            className="mt-2 font-display text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {site.name}
          </motion.h1>

          <motion.p
            {...item(3)}
            className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            {site.qualifications.join(" · ")} — Compassionate, evidence-based
            diagnosis & care for neurological and adult medical conditions.
          </motion.p>

          <motion.dl
            {...item(4)}
            className="mt-8 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-3"
          >
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
              <dt className="flex items-center gap-1.5 text-xs text-white/70">
                <BadgeCheck size={14} className="text-sky" />
                BMDC Reg.
              </dt>
              <dd className="mt-1 font-semibold">{site.registration}</dd>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
              <dt className="flex items-center gap-1.5 text-xs text-white/70">
                <Activity size={14} className="text-sky" />
                Experience
              </dt>
              <dd className="mt-1 font-semibold">{site.experience}</dd>
            </div>
            <div className="col-span-2 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md sm:col-span-1">
              <dt className="flex items-center gap-1.5 text-xs text-white/70">
                <Clock size={14} className="text-sky" />
                Chamber
              </dt>
              <dd className="mt-1 font-semibold">Sat–Wed, Fri</dd>
            </div>
          </motion.dl>

          <motion.div
            {...item(5)}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#appointment"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-navy shadow-glass transition hover:-translate-y-0.5 hover:bg-sky sm:text-base"
            >
              <CalendarCheck size={18} aria-hidden="true" />
              Book an appointment
            </a>
            <a
              href="#schedule"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-medium backdrop-blur-sm transition hover:bg-white/15 sm:text-base"
            >
              View visiting hours
            </a>
          </motion.div>
        </div>

        {/* Portrait Card */}
        <motion.div
          {...item(2)}
          onMouseMove={move}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          style={{ perspective: 900 }}
          className="mx-auto w-full max-w-sm"
        >
          <div
            style={{
              transform: reduce
                ? "none"
                : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: "transform .15s ease-out",
            }}
            className="relative rounded-[2rem] border border-white/30 bg-white/10 p-3 shadow-glass backdrop-blur-xl"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-b from-sky/40 to-navy">
              {imgOk ? (
                <img
                  src={site.photo}
                  alt={`Portrait of ${site.name}`}
                  onError={() => setImgOk(false)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Doctor portrait placeholder"
                  className="grid h-full place-items-center px-6 text-center"
                >
                  <div>
                    <p className="font-display text-6xl text-white/80">SJM</p>
                    <p className="mt-2 text-sm text-white/70">
                      {site.name}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom floating verification badge */}
            <div className="absolute -bottom-5 left-5 right-5 flex items-center justify-between gap-2 rounded-2xl bg-white px-4 py-2.5 text-xs font-semibold text-navy shadow-glass sm:text-sm">
              <span className="flex items-center gap-1.5">
                <BadgeCheck size={17} className="text-royal" aria-hidden="true" />
                Reg. {site.registration}
              </span>
              <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-royal">
                Medicine & Neuromedicine
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
