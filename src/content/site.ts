// ─────────────────────────────────────────────────────────────
//  ALL of the site's words live in this file.
//  To update the site, edit the text here — no other code needed.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Vedhanth Magesh Babu",
  nickname: "Ved",
  tagline: "I build robots, 3D models, and web apps.",
  subline: ["Sophomore", "Foothill High School", "Class of 2029", "Pleasanton, CA"],
  photo: "/ved.png",
  about: [
    "I'm a high school sophomore who likes building things that actually work — competition robots, 3D-printed parts, and web apps people use every day.",
    "I'm most interested in the space where engineering and software meet: designing the hardware, then writing the code that brings it to life.",
  ],
  // Quick facts shown next to the About text
  facts: [
    { label: "Based in", value: "Pleasanton, CA" },
    { label: "Graduating", value: "Class of 2029" },
    { label: "Focus", value: "Engineering × Software" },
    { label: "Speaks", value: "English · Tamil" },
  ],
  // The email is stored in two pieces so spam bots can't easily read it from the page
  emailParts: { user: "vedhanthmababu", domain: "gmail.com" },
  contactBlurb:
    "I'm open to internships, summer programs, research, and team projects in engineering or software. The best way to reach me is email.",
  footerLine: "Designed and built by Ved, somewhere between the workshop and the stars.",
  links: {
    linkedin: "https://www.linkedin.com/in/vedhanth-magesh-babu-6b18b5381/",
    github: "https://github.com/veddym",
  },
  // Set to true once a phone-free résumé is saved as public/resume.pdf
  hasResume: false,
};

export type Experience = {
  id: string;
  role: string;
  org: string;
  program?: string;
  team?: string;
  location: string;
  dates: string;
  current: boolean;
  highlight?: string;
  summary: string; // one line shown on the card
  bullets: string[]; // full details shown in the popup
};

export const experience: Experience[] = [
  {
    id: "foothill-robotics",
    role: "Co-Builder & Engineering Notebook Lead",
    org: "Foothill Robotics",
    program: 'VEX V5 "Override"',
    location: "Pleasanton, CA",
    dates: "2025 – Present",
    current: true,
    summary: "Co-build competition hardware and lead the engineering notebook for Foothill's VEX V5 team.",
    bullets: [
      "Co-design and build competition robot hardware to solve each season's game challenge",
      "Lead the team's engineering notebook, documenting designs, tests, and iterations",
      "Work with teammates to troubleshoot problems and try out new ideas",
    ],
  },
  {
    id: "3d-printerz",
    role: "Founder & President → Advisor",
    org: "The 3D Printerz",
    program: "School club",
    location: "Pleasanton, CA",
    dates: "Aug 2024 – Present",
    current: true,
    highlight: "Cut design errors by 35%",
    summary: "Started a 3D modeling and printing club, taught members CAD, and cut design errors by 35%.",
    bullets: [
      "Founded and led a school club focused on 3D modeling and printing (President, Aug 2024 – May 2025)",
      "Taught new members CAD basics in Tinkercad while designing my own projects in Onshape",
      "Worked with a team to create lessons, hands-on activities, and design competitions",
      "Reduced design errors by 35% by introducing standardized CAD procedures",
      "Partnered with school staff to plan and host club events",
      "Now return as an advisor to recruit the next leaders and run occasional lessons",
    ],
  },
  {
    id: "dublin-robotics",
    role: "Builder & Engineering Notebook Lead",
    org: "Dublin Robotics Club",
    program: 'VEX V5 "High Stakes"',
    team: "Team 3457Z",
    location: "Dublin, CA",
    dates: "2024 – 2025",
    current: false,
    highlight: "Top 10 at most competitions",
    summary: "Built and documented a VEX V5 robot for a team that placed top 10 at most competitions.",
    bullets: [
      "Placed top 10 overall at most competitions of the season",
      "Built a competition robot with VEX V5 components to meet game specifications",
      "Designed and implemented collision detection for reliable autonomous runs",
      "Kept the engineering notebook: digital journals, daily logs, and test procedures",
    ],
  },
  {
    id: "ftc-chargers",
    role: "Builder & Driver",
    org: "Robolabs",
    program: "FIRST Tech Challenge",
    team: "The Chargers",
    location: "Fremont, CA",
    dates: "2023 – 2024",
    current: false,
    highlight: "15th overall",
    summary: "Built and drove the robot for an FTC team that placed 15th overall in a league competition.",
    bullets: [
      "Built and drove the team's competition robot",
      "Placed 15th overall in a league competition",
    ],
  },
  {
    id: "vex-iq-3203f",
    role: "Builder & Engineering Notebook Lead",
    org: "Robolabs",
    program: 'VEX IQ "Slapshot"',
    team: "Team 3203F",
    location: "Fremont, CA",
    dates: "2022 – 2023",
    current: false,
    highlight: "2 Design Awards",
    summary: "Built and documented a VEX IQ robot that earned two Design Awards, including one at a Signature Event.",
    bullets: [
      "Helped the team earn two Design Awards, including a Signature Design Award at the VEX IQ Pacific Open",
      "Built VEX IQ robots to meet competition specifications",
      "Documented the team's design process in the engineering notebook",
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  oneLiner: string;
  status: string;
  url?: string;
  tech: string[];
  description: string[];
  highlights: string[];
};

export const projects: Project[] = [
  {
    id: "retrograde",
    name: "RetroGrade",
    oneLiner: "A retro-game-style grade viewer that makes checking your grades fun.",
    status: "Live",
    url: "https://retrograde-five.vercel.app",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Redis (Upstash)", "Vercel"],
    description: [
      "RetroGrade connects to StudentVUE, the grade portal my school district uses, and turns it into a retro handheld-game experience.",
      "I planned, built, and launched it myself, then kept improving it based on feedback from friends who use it.",
    ],
    highlights: [
      "Grades, assignments, and teacher feedback in one place",
      "UC GPA calculator that fills itself in from your transcript",
      "Attendance, schedule, calendar, and school mail",
      "Privacy-first friend leaderboards (no grades ever shown)",
      "Installable on phones like a real app",
    ],
  },
];

export type Award = {
  id: string;
  name: string;
  event: string;
  team: string;
  season: string;
  detail: string;
};

export const awards: Award[] = [
  {
    id: "signature-design",
    name: "VEX IQ Signature Design Award",
    event: "VEX IQ Pacific Open Signature Event",
    team: "Team 3203F",
    season: "2022 – 2023",
    detail:
      "Signature Events are among the biggest VEX IQ competitions. The Design Award is judged on the engineering notebook and the team's design process.",
  },
  {
    id: "design",
    name: "VEX IQ Design Award",
    event: "Dublin Robotics Club tournament",
    team: "Team 3203F",
    season: "2022 – 2023",
    detail:
      "Awarded for an organized, well-documented engineering design process.",
  },
];

export type Education = {
  id: string;
  school: string;
  what: string;
  dates: string;
  location: string;
  details: string[];
};

export const education: Education[] = [
  {
    id: "foothill",
    school: "Foothill High School",
    what: "10th grade · Class of 2029",
    dates: "2025 – Present",
    location: "Pleasanton, CA",
    details: ["Taking multiple Honors classes and AP World History"],
  },
  {
    id: "byu",
    school: "BYU Independent Study",
    what: "Biology",
    dates: "2025 – 2026",
    location: "Online",
    details: ["Completed with full marks"],
  },
  {
    id: "uc-scout",
    school: "UC Scout",
    what: "Geometry",
    dates: "2024 – 2025",
    location: "Online",
    details: ["Completed with full marks"],
  },
];

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  verifyUrl?: string;
};

// Add certifications here — the section appears automatically once this list has one.
export const certifications: Certification[] = [];

export type SkillGroup = {
  id: string;
  name: string;
  // note = optional extra line shown in the skill's popup
  skills: { name: string; usedIn: string[]; note?: string }[];
};

// usedIn = ids from experience / projects above
export const skillGroups: SkillGroup[] = [
  {
    id: "engineering",
    name: "Engineering",
    skills: [
      { name: "Onshape", usedIn: ["3d-printerz"] },
      { name: "Autodesk Inventor", usedIn: ["foothill"], note: "My go-to CAD tool for school engineering projects." },
      { name: "Tinkercad", usedIn: ["3d-printerz"], note: "What I used to teach new club members the basics." },
      { name: "SolidWorks (learning)", usedIn: [], note: "Currently teaching myself SolidWorks to add to my CAD toolkit." },
      { name: "3D Printing", usedIn: ["3d-printerz"] },
      { name: "VEX V5 & IQ", usedIn: ["foothill-robotics", "dublin-robotics", "vex-iq-3203f"] },
      { name: "FIRST Tech Challenge", usedIn: ["ftc-chargers"] },
      { name: "Engineering Notebooks", usedIn: ["foothill-robotics", "dublin-robotics", "vex-iq-3203f"] },
    ],
  },
  {
    id: "software",
    name: "Software",
    skills: [
      { name: "TypeScript", usedIn: ["retrograde"] },
      { name: "React", usedIn: ["retrograde"] },
      { name: "Next.js", usedIn: ["retrograde"] },
      { name: "Tailwind CSS", usedIn: ["retrograde"] },
      { name: "Git & GitHub", usedIn: ["retrograde"] },
      { name: "Vercel", usedIn: ["retrograde"] },
      { name: "Redis", usedIn: ["retrograde"] },
    ],
  },
  {
    id: "leadership",
    name: "Leadership",
    skills: [
      { name: "Founding a club", usedIn: ["3d-printerz"] },
      { name: "Teaching", usedIn: ["3d-printerz"] },
      { name: "Communication", usedIn: ["3d-printerz", "foothill-robotics"] },
      { name: "Running competitions", usedIn: ["3d-printerz"] },
    ],
  },
  {
    id: "languages",
    name: "Languages",
    skills: [
      { name: "English (fluent)", usedIn: [], note: "Fluent speaker, reader, and writer." },
      { name: "Tamil (fluent)", usedIn: [], note: "Fluent speaker." },
    ],
  },
];
