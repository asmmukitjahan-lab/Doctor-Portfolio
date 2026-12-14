import { Award, Building2, CalendarDays, GraduationCap } from "lucide-react";
import { Section } from "./Sections";

const expert = [
  {
    hospital: "Dhaka Medical College & Hospital (DMCH)",
    title: "Honorary Medical Officer",
    experience: "1st July 2024 – 31st July 2026 (2 years)",
    badge: "Neurology & Medicine",
  },
  {
    hospital: "HomeCare Specialised Hospital",
    title: "Resident Medical Officer",
    experience: "1st January 2023 – 30th June 2024 (1.5 years)",
    badge: "Inpatient & Emergency",
  },
  {
    hospital: "Millennium Specialised Hospital",
    title: "Senior Medical Officer",
    experience: "1st January 2024 – 30th July 2024 (1 year)",
    badge: "Clinical Care",
  },
];

const train = [
  {
    training: "Communication Skills (Workshop)",
    institution: "Bangladesh College of Physicians and Surgeons (BCPS)",
  },
  {
    training: "Research Methodology (Workshop)",
    institution: "Bangladesh College of Physicians and Surgeons (BCPS)",
  },
  {
    training: "Information And Communication Technology (ICT) Training",
    institution: "Bangladesh College of Physicians and Surgeons (BCPS)",
  },
  {
    training: "Basic Life Support (BLS) Training",
    institution: "Bangladesh College of Physicians and Surgeons (BCPS)",
  },
];

const glass =
  "rounded-3xl border border-royal/10 bg-white/85 p-5 sm:p-6 shadow-glass backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-xl";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Clinical Journey"
      title="Experience & professional training"
      tint
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="mb-5 flex items-center gap-2.5 font-display text-xl font-semibold text-navy sm:text-2xl">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-royal/10 text-royal">
              <Building2 size={20} aria-hidden="true" />
            </span>
            Professional Experience
          </h3>
          <div className="space-y-3.5">
            {expert.map(({ hospital, title, experience, badge }, index) => (
              <div key={`${hospital}-${title}-${index}`} className={glass}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-base font-bold text-navy sm:text-lg">
                    {title}
                  </p>
                  <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-royal">
                    {badge}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-navy/75 sm:text-base">
                  {hospital}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-navy/60">
                  <CalendarDays size={14} className="text-royal" aria-hidden="true" />
                  {experience}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 flex items-center gap-2.5 font-display text-xl font-semibold text-navy sm:text-2xl">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-royal/10 text-royal">
              <GraduationCap size={20} aria-hidden="true" />
            </span>
            Professional Training
          </h3>
          <div className="space-y-3.5">
            {train.map(({ training, institution }, index) => (
              <div
                key={`${training}-${institution}-${index}`}
                className={`${glass} flex items-start gap-3.5`}
              >
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-mist text-royal">
                  <Award size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-base font-bold text-navy sm:text-[17px]">
                    {training}
                  </p>
                  <p className="mt-1 text-sm font-medium text-navy/60">
                    {institution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
