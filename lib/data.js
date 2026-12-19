export const profile = {
  name: "Susil Chand",
  role: "Full Stack Developer",
  location: "Phyu Township, Bago, Myanmar",
  shortLocation: "Myanmar",
  email: "susilkyan1@gmail.com",
  availability: "Available for opportunities",
  socials: [
    { label: "GitHub", short: "GH", href: "https://github.com/susilchand" },
    {
      label: "LinkedIn",
      short: "IN",
      href: "https://www.linkedin.com/in/susil-kyan-724546250/",
    },
    { label: "X", short: "X", href: "https://x.com/SusilChand7" },
  ],
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience"},
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "06", suffix: "+", label: "Months building" },
  { value: "10", suffix: "+", label: "Projects shipped" },
  { value: "12", suffix: "", label: "Tools in the stack" },
];

export const principles = [
  {
    index: "01",
    title: "Clarity over cleverness",
    copy: "The best solution is usually the one people understand without thinking about it.",
  },
  {
    index: "02",
    title: "Details people feel",
    copy: "Spacing, motion and language quietly shape how a product feels to use.",
  },
  {
    index: "03",
    title: "Build to learn",
    copy: "Every project is a chance to sharpen the craft and ask a better question.",
  },
];

export const skillGroups = [
  {
    name: "Frontend",
    note: "Interfaces that feel effortless",
    skills: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Backend",
    note: "Logic that holds up",
    skills: ["Node.js", "PHP(Laravel)", "Java"],
  },
  {
    name: "Data",
    note: "Structure behind the screen",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    name: "Tooling",
    note: "Shipping made repeatable",
    skills: ["Docker"],
  },
];

export const projectFilters = [
  { id: "all", label: "All work" },
  { id: "web", label: "Web" },
  { id: "ai", label: "AI" },
  { id: "desktop", label: "Desktop" },
  { id: "cms", label: "CMS" },
];

export const projects = [
  {
    number: "01",
    category: "Financial Technology",
    title: "Loan Management System",
    description:
      "A multi-role platform for loan applications, approvals, repayments, guarantors and savings — bringing the full lending journey into one place.",
    tech: ["Node.js", "JavaScript", "PostgreSQL"],
    type: "web",
    visual: "loan",
    liveUrl: "",
    sourceUrl: "",
  },
  {
    number: "02",
    category: "Social Impact",
    title: "Donation Service Platform",
    description:
      "A fundraising experience where people can launch campaigns, support causes, follow donation progress and claim collected funds.",
    tech: ["PHP(Laravel)", "JavaScript", "MySQL"],
    type: "web",
    visual: "donation",
    liveUrl: "",
    sourceUrl: "",
  },
  {
    number: "03",
    category: "Artificial Intelligence",
    title: "Image Based Quiz Generator",
    description:
      "An AI-powered learning tool that turns images into interactive quizzes, with image enhancement, adaptive difficulty and performance tracking.",
    tech: ["Python", "BLIP AI", "MySQL"],
    type: "ai",
    visual: "quiz",
    liveUrl: "",
    sourceUrl: "",
  },
  {
    number: "04",
    category: "Healthcare",
    title: "Dental Clinic Management",
    description:
      "A desktop application that helps clinics manage patients, appointments, treatments, inventory, prescriptions and staff records.",
    tech: ["C#", "MySQL"],
    type: "desktop",
    visual: "dental",
    liveUrl: "",
    sourceUrl: "",
  },
  {
    number: "05",
    category: "Knowledge Sharing",
    title: "SmartShare Platform",
    description:
      "A community knowledge platform with topic categories, member profiles, favourites, likes and an administration panel.",
    tech: ["Node.js", "JavaScript", "MySQL"],
    type: "web",
    visual: "smartshare",
    liveUrl: "",
    sourceUrl: "",
  },
  {
    number: "06",
    category: "Digital Heritage",
    title: "Pagoda Digital Directory",
    description:
      "A regional directory created with university and government partners to modernize information management for pagodas and religious sites.",
    tech: ["WordPress", "MySQL"],
    type: "cms",
    visual: "pagoda",
    liveUrl: "",
    sourceUrl: "",
  },
];

export const processSteps = [
  {
    index: "01",
    title: "Understand",
    copy: "Start with the people, the constraints and the real problem worth solving.",
  },
  {
    index: "02",
    title: "Shape",
    copy: "Sketch the flow, simplify the interface and decide what belongs on the screen.",
  },
  {
    index: "03",
    title: "Build",
    copy: "Write dependable code with an eye on performance, accessibility and detail.",
  },
  {
    index: "04",
    title: "Refine",
    copy: "Test, listen, polish and leave the product better than it started.",
  },
];
