export const profile = {
  name: "Susil Chand",
  role: "Frontend Developer | Aspiring Full Stack Developer",
  location: "Phyu Township, Bago, Myanmar",
  shortLocation: "Myanmar",
  email: "susilkyan1@gmail.com",
  availability: "Frontend Developer Intern",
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
  { id: "home", label: "Home", index: "01" },
  { id: "about", label: "About", index: "02" },
  { id: "skills", label: "Skills", index: "03" },
  { id: "work", label: "Work", index: "04" },
  { id: "experience", label: "Experience", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
];

export const stats = [
  { value: "03", suffix: "", label: "Month internship" },
  { value: "React", suffix: "", label: "Primary frontend" },
  { value: "CMS", suffix: "", label: "Dynamic content" },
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
    name: "Frontend Development",
    note: "Responsive interfaces",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "React Router",
    ],
  },
  {
    name: "Backend Development",
    note: "API and server-side work",
    skills: ["Node.js", "PHP", "Laravel", "REST API Integration"],
  },
  {
    name: "Database",
    note: "Application data",
    skills: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    name: "Development Tools",
    note: "Build and collaboration",
    skills: ["Git", "GitHub", "Docker", "VS Code", "Postman"],
  },
  {
    name: "Additional Technologies",
    note: "Used in project work",
    skills: [
      "React Query",
      "React Hook Form",
      "Zod",
      "Socket.IO",
      "Lucide React",
    ],
  },
];

export const projectFilters = [
  { id: "all", label: "All work" },
  { id: "professional", label: "Professional" },
  { id: "personal", label: "Personal" },
  { id: "academic", label: "Academic" },
];

const techHavenCmsScreenshots = [
  "181302",
  "181339",
  "181400",
  "181427",
  "181445",
  "181502",
  "181522",
  "181543",
  "181612",
  "181631",
  "181656",
  "181713",
  "181735",
  "181755",
  "181854",
  "181913",
  "181931",
  "181951",
  "182020",
  "182041",
  "182105",
  "182122",
  "182201",
  "182238",
  "182307",
  "182338",
].map(
  (time) =>
    `/projects/Ecom&CMS Dashboard ss/Screenshot 2026-12-20 ${time}.png`,
);

const techHavenStoreScreenshots = [
  "193934",
  "194734",
  "194757",
  "194820",
  "194834",
  "194849",
  "194904",
  "194939",
  "195034",
  "195057",
  "195150",
  "195204",
  "195220",
].map(
  (time) =>
    `/projects/Ecom&CMS Landing Page/Screenshot 2026-12-20 ${time}.png`,
);

const donationScreenshots = [
  "082102",
  "082140",
  "083054",
  "083253",
  "083403",
  "083518",
  "083553",
  "084511",
  "084816",
  "084843",
  "084919",
  "085006",
  "085035",
  "090029",
  "090120",
  "090146",
  "090238",
  "090310",
  "090344",
  "090408",
  "090459",
  "090606",
  "090724",
  "090811",
  "090910",
  "172249",
  "173407",
].map(
  (time) =>
    `/projects/Donation Service Provider/Screenshot 2024-10-08 ${time}.png`,
);

export const projects = [
  {
    number: "01",
    category: "Professional / Internship",
    title: "Tech Haven — E-commerce Website",
    description:
      "The customer-facing storefront for a collaborative technology e-commerce project. My contributions included the About Us and Contact Us pages, responsive reusable UI components, the website footer and frontend integration with backend functionality.",
    tech: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    type: "professional",
    visual: "techhaven-store",
    role: "Frontend Developer Intern · Collaborative project",
    previewImage: techHavenStoreScreenshots[0],
    screenshots: techHavenStoreScreenshots,
    liveUrl: "https://cms-landing-page-pi.vercel.app/",
    liveLabel: "Open live storefront",
    sourceUrl: "",
  },
  {
    number: "02",
    category: "Professional / Internship",
    title: "Tech Haven — CMS Dashboard",
    description:
      "The content-management dashboard for the collaborative Tech Haven project. I worked on header logo and footer content management, editing dynamic CMS documents, sections and items, integrating APIs, and managing server data with React Query. Drag-and-drop ordering was implemented where applicable.",
    tech: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui", "React Query"],
    type: "professional",
    visual: "techhaven-cms",
    role: "Frontend Developer Intern · Collaborative project",
    previewImage: techHavenCmsScreenshots[1],
    screenshots: techHavenCmsScreenshots,
    featureLabel: "Dashboard highlights",
    features: [
      "Store analytics and date-range reports",
      "Product catalog, orders, brands and categories",
      "User management, roles and permissions",
      "Editable storefront pages and global header/footer",
    ],
    liveUrl: "https://cms-dashboard-dun.vercel.app/",
    liveLabel: "Open live dashboard",
    accessNote: "Login required. Access is limited to authorized users.",
    sourceUrl: "",
  },
  {
    number: "03",
    category: "Academic Project",
    title: "Loan Management System",
    description:
      "A multi-role platform for loan applications, approvals, repayments, guarantors and savings — bringing the full lending journey into one place.",
    tech: ["Node.js", "JavaScript", "PostgreSQL"],
    type: "academic",
    visual: "loan",
    role: "Project development",
    liveUrl: "",
    sourceUrl: "",
  },
  {
    number: "04",
    category: "Academic Project",
    title: "Donation Service Platform",
    description:
      "A fundraising experience where people can launch campaigns, support causes, follow donation progress and claim collected funds.",
    tech: ["PHP", "Laravel", "JavaScript", "MySQL"],
    type: "academic",
    visual: "donation",
    role: "Project development",
    previewImage: donationScreenshots[0],
    screenshots: donationScreenshots,
    liveUrl: "",
    sourceUrl: "https://github.com/susilchand/donation_service_provider",
  },
  {
    number: "05",
    category: "Academic Project",
    title: "Image Based Quiz Generator",
    description:
      "An AI-powered learning tool that turns images into interactive quizzes, with image enhancement, adaptive difficulty and performance tracking.",
    tech: ["Python", "BLIP AI", "MySQL"],
    type: "academic",
    visual: "quiz",
    role: "Project development",
    liveUrl: "",
    sourceUrl: "",
  },
  {
    number: "06",
    category: "Academic Project",
    title: "Dental Clinic Management",
    description:
      "A desktop application that helps clinics manage patients, appointments, treatments, inventory, prescriptions and staff records.",
    tech: ["C#", "MySQL"],
    type: "academic",
    visual: "dental",
    role: "Project development",
    liveUrl: "",
    sourceUrl: "",
  },
  {
    number: "07",
    category: "Personal Project",
    title: "SmartShare Platform",
    description:
      "A community knowledge platform with topic categories, member profiles, favourites, likes and an administration panel.",
    tech: ["Node.js", "JavaScript", "MySQL"],
    type: "personal",
    visual: "smartshare",
    role: "Project development",
    liveUrl: "",
    sourceUrl: "",
  },
  {
    number: "08",
    category: "Academic Project",
    title: "Pagoda Digital Directory",
    description:
      "A regional directory created with university and government partners to modernize information management for pagodas and religious sites.",
    tech: ["WordPress", "MySQL"],
    type: "academic",
    visual: "pagoda",
    role: "Project development",
    liveUrl: "",
    sourceUrl: "",
  },
  {
    number: "09",
    category: "Personal Learning Project",
    title: "WebSocket Notification System",
    description:
      "A practical learning project exploring real-time communication, WebSocket connections and browser notification workflows.",
    tech: ["React", "TypeScript", "Socket.IO"],
    type: "personal",
    visual: "websocket",
    role: "Personal implementation",
    liveUrl: "",
    sourceUrl: "",
  },
  {
    number: "10",
    category: "Personal Learning Project",
    title: "Authentication Learning Project",
    description:
      "A hands-on project for exploring authentication integration, user sessions and sign-in and sign-out workflows.",
    tech: ["React", "TypeScript", "Clerk"],
    type: "personal",
    visual: "auth",
    role: "Personal implementation",
    liveUrl: "",
    sourceUrl: "",
  },
  {
    number: "11",
    category: "Personal Learning Project",
    title: "Docker Full-Stack Learning Project",
    description:
      "A practical containerization project for running a React frontend and Laravel backend with PostgreSQL in a Dockerized environment.",
    tech: ["Docker", "React", "Laravel", "PostgreSQL"],
    type: "personal",
    visual: "docker",
    role: "Personal implementation",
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
