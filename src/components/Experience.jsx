

const expert = [
  {
    hospital: "Dhaka Medical College & Hospital (DMCH)",
    title: "Honorary Medical Officer",
    experience: "1st July 2024 – 31st July 2026 (2 years)",
  },
  {
    hospital: "HomeCare Specialised Hospital",
    title: "Resident Medical Officer",
    experience: "1st January 2023 – 30th June 2024 (1.5 years)",
  },
  {
    hospital: "Millennium Specialised Hospital",
    title: "Senior Medical Officer",
    experience: "1st January 2024 – 30th July 2024 (1 year)",
  },
];

const train = [
  {
    Training: "Communication Skills (Workshop)",
    institution: "Bangladesh College of Physicians and Surgeons (BCPS)", 
  },
  {
    Training: "Research Methodology (Workshop)",
    institution: "Bangladesh College of Physicians and Surgeons (BCPS)",
  },
  {
    Training: "Information And Communication Technology (ICT) Training",
    institution: "Bangladesh College of Physicians and Surgeons (BCPS)",
  },
  {
    Training: "Basic Life Support Training",
    institution: "Bangladesh College of Physicians and Surgeons (BCPS)",
  },
];

const glass =
  "rounded-3xl border border-royal/10 bg-white/70 p-6 shadow-glass backdrop-blur-md";

const box =
  "rounded-3xl border border-royal/10 bg-white/70 p-4 shadow-glass backdrop-blur-md transition-shadow hover:shadow-2xl";
export function Experience() {
  return (
    <section id="experience" className="bg-mist py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="mb-6 font-display text-3xl md:text-2xl">
              Professional Experience
            </h2>
            <div className="space-y-3">
              {expert.map(({ hospital, title, experience }, index) => (
                <div
                  key={`${hospital}-${title}-${index}`}
                  className={`${glass} transition-shadow hover:shadow-2xl`}
                >
                  <p className="text-[18px] font-bold">{title}</p>
                  <p className="mt-1 text-[16px] font-medium text-black/70">
                    {hospital}
                  </p>
                  <p className="mt-1 text-[12px] text-navy/70">{experience}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-6 font-display text-3xl md:text-2xl">
              Professional Training
            </h2>
            <div className="space-y-3">
              {train.map(({ Training, institution }, index) => (
                <div
                  key={`${Training}-${institution}-${index}`}
                  className={`${box} transition-shadow hover:shadow-2xl`}
                >
                  <p className="text-[18px] font-bold">{Training}</p>
                  <p className="mt-1 text-[16px] font-medium text-black/50">
                     {institution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
