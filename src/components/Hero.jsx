import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, CalendarCheck } from "lucide-react";
import { site } from "../data/site";
import NeuralBackground from "./NeuralBackground";
export default function Hero() {
  const reduce = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imgOk, setImgOk] = useState(Boolean(site.photo));
  const initials = "SJM";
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
    transition: { delay: i * 0.12, duration: 0.7 },
  });
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-navy via-[#12388F] to-royal pt-28 pb-20 text-white"
    >
      <div className="absolute inset-0 opacity-70">
        <NeuralBackground />
      </div>
      <div
        className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-sky/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.1fr_.9fr]">
        <div>
          <motion.p {...item(0)} className="text-sky">
            {site.title}, {site.hospital}
          </motion.p>
          <motion.h1
            {...item(1)}
            className="mt-3 font-display text-5xl leading-tight md:text-7xl"
          >
            {site.name}
          </motion.h1>
          <motion.p
            {...item(2)}
            className="mt-5 max-w-xl text-lg text-white/85"
          >
            {site.qualifications.join(", ")}.
          </motion.p>
          <motion.dl
            {...item(3)}
            className="mt-8 grid max-w-md grid-cols-2 gap-3"
          >
            <div className="rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur-md">
              <dt className="text-xs text-white/70">Medical registration</dt>
              <dd className="font-semibold">{site.registration}</dd>
            </div>
            <div className="rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur-md">
              <dt className="text-xs text-white/70">Experience</dt>
              <dd className="font-semibold">{site.experience}</dd>
            </div>
          </motion.dl>
          <motion.div {...item(4)} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#appointment"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-navy shadow-glass transition hover:bg-sky"
            >
              <CalendarCheck size={18} aria-hidden="true" />
              Book an appointment
            </a>
            <a
              href="#schedule"
              className="rounded-full border border-white/40 px-6 py-3 transition hover:bg-white/10"
            >
              View visiting hours
            </a>
          </motion.div>
        </div>
        <motion.div
          {...item(2)}
          onMouseMove={move}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          style={{ perspective: 900 }}
          className="mx-auto w-full max-w-sm"
        >
          <div
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: "transform .15s",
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
                  aria-label="Photo placeholder"
                  className="grid h-full place-items-center px-6 text-center"
                >
                  <div>
                    <p className="font-display text-6xl text-white/80">
                      {initials}
                    </p>
                    <p className="mt-2 text-sm text-white/70">
                      Add her original photo at{" "}
                      <code>public/images/doctor.jpg</code>
                    </p>
                  </div>
                </div>
              )}
            </div>
            <div className="absolute -bottom-6 left-6 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-glass">
              <BadgeCheck size={16} className="text-royal" aria-hidden="true" />
              Reg. {site.registration}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
