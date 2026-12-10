export const sections = [
  { id: "projects", number: "01", label: "Work" },
  { id: "skills", number: "02", label: "Stack" },
  { id: "experience", number: "03", label: "Experience" },
  { id: "contact", number: "04", label: "Contact" },
];

export const sectionIds = ["home", ...sections.map((s) => s.id)];
