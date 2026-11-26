
// EDIT EVERYTHING HERE. All components read from this file.
export const site = {
  name: "Dr. Sharmin Jahan Mim",
  title: "Senior Medical Officer",
  qualifications: ["MBBS", "FCPS-Neurology (Final Part)", "CMU"],
  registration: "A-119413",
  specializations: ["Medicine", "Neuromedicine"],
  experience: "4.5 years",
  hospital: "KG General Hospital",
  email: "sharminzaara8@gmail.com",
  phone: "+880 1407-289911", // PLACEHOLDER: replace with the real number
  address: "61 Noor Box Ln, Armanitola, Dhaka 1100", // PLACEHOLDER
  mapQuery: "KG General Hospital", // Google Maps search text; make it more specific if needed
  photo: "/doctor.png", // set to "/images/doctor.jpg" after adding the original photo
  social: [
    { label: "Email", href: "mailto:sharminzaara8@gmail.com", icon: "Mail" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dr-sharmin-jahan-mim-33b423336/", icon: "/linkedin.png" },
  ], // add real profile links
  // Temporary sample schedule. Use null for closed days.
  schedule: [
    ["Saturday", "5:00 PM – 8:00 PM"],
    ["Sunday", "5:00 PM – 8:00 PM"],
    ["Monday", "5:00 PM – 8:00 PM"],
    ["Tuesday", "5:00 PM – 8:00 PM"],
    ["Wednesday", "5:00 PM – 8:00 PM"],
    ["Thursday", null],
    ["Friday", "5:00 PM – 8:00 PM"],
  ],
  consultationTypes: [
    "In-person consultation",
    "Follow-up visit",
    "Neuromedicine consultation",
    "General medicine consultation",
  ],
  bio: [
    "Dr. Sharmin Jahan Mim is a medical professional with a strong interest in Neurology and the diagnosis and management of neurological disorders. She completed her MBBS and is currently pursuing FCPS in Neurology (Final Part) at Dhaka Medical College and Hospital. With a dedication to advancing her knowledge and clinical expertise in neurology, she continues to develop her skills in the evaluation, treatment, and care of patients with neurological conditions. Her commitment to continuous learning and patient-centered care reflects her passion for providing compassionate, evidence-based medical services and improving the quality of life of patients.",
  ],
  services: [
    {
      icon: "Brain",
      title: "Neuromedicine",
      text: "Consultation for conditions of the brain, nerves and spine.",
    },
    {
      icon: "Stethoscope",
      title: "General medicine",
      text: "Assessment and care for adult medical conditions.",
    },
    {
      icon: "ClipboardList",
      title: "Follow-up care",
      text: "Review of progress, reports and ongoing treatment.",
    },
    {
      icon: "Activity",
      title: "Hospital consultation",
      text: "Inpatient and outpatient care at AG Specialised Hospital.",
    },
  ],
};
