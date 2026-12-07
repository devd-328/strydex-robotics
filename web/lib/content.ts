// Brand assets: hotlinked from the live site until the client OKs copying them in (brain/06-open-questions.md).
export const IMG = {
  logo: "https://www.strydex.tech/assets/Strydex2-DXC6-aC2.webp",
  hero: "https://www.strydex.tech/assets/Man_walking_in_stryder-Be_wwfN_.webp",
  exo: "https://www.strydex.tech/assets/real_exo-CnDejjFI.webp",
};

// In page order. `id` = homepage section it highlights, `joint` = exoskeleton joint lit in the full-screen menu.
export const NAV = [
  { id: "product", href: "/#product", label: "Product", joint: "AI_CORE" },
  { id: "recovery", href: "/#recovery", label: "Recovery", joint: "KNEE_ACTUATOR" },
  { id: "conditions", href: "/#conditions", label: "Conditions", joint: "HIP_ACTUATOR" },
  { id: "story", href: "/#story", label: "Our Story", joint: "FULL_SYSTEM" },
  { id: "clinics", href: "/clinics", label: "For Clinics", joint: "FOOT_SENSORS" },
] as const;

// Every section the navbar readout can report, in page order.
export const READOUT = [
  { id: "top", name: "Home" },
  { id: "product", name: "Product tour" },
  { id: "recovery", name: "Recovery" },
  { id: "conditions", name: "Conditions" },
  { id: "story", name: "Our story" },
  { id: "clinics", name: "For clinics" },
  { id: "start", name: "Get started" },
];

// Positions (% of real_exo image) measured on the full-size photo. Used by the product tour and the menu.
export const JOINTS = [
  { name: "AI_CORE", left: "51%", top: "11%" },
  { name: "HIP_ACTUATOR", left: "28%", top: "28%" },
  { name: "KNEE_ACTUATOR", left: "40%", top: "59%" },
  { name: "FOOT_SENSORS", left: "56%", top: "89%" },
];

export const CONTACT = {
  email: "hadi@strydex.tech",
  phone: "+92 345 8288723",
  tel: "+923458288723",
  hq: "Pakistan & United Kingdom",
};
