// Edit this one file to make the site yours. Every page reads from here.

export const profile = {
  name: "PRITHVICHAND S KUNJURAYAR",
  role: "Computer Science student and web developer",
  tagline: "I build small, useful web apps and I'm looking for an internship where I can ship real features.",
  location: "Mangaluru, Karnataka",
  education: "B.E. Computer Science,Sahyadri College of Engineering and Management (2025 – 2029)",
  status: "Open to internships and hackathon teams",
  email: "skprithvichand@gmail.com",
  github: "https://github.com/callmepc99",
  linkedin: "https://www.linkedin.com/in/your-username",
};

export const about = {
  paragraphs: [
    "I'm a 2nd-year computer science student who learns by building. I started with small C programs, moved to web development, and now spend most weekends turning ideas into working apps.",
    "I like projects where the code solves a problem I can see: a campus tool, a study planner, a bus tracker. I care about clean components, readable code and interfaces that work on a phone as well as a laptop.",
  ],
  interests: ["Web development", "Open source", "Hackathons", "UI design", "Cricket", "Photography"],
  goals: [
    "Join a product team as a frontend or full-stack intern.",
    "Contribute to at least one open source project this year.",
    "Learn system design and become comfortable with backend services.",
  ],
};

export const projects = [
  {
    title: "CampusConnect",
    description: "A noticeboard for college clubs to post events, collect RSVPs and send reminders to members.",
    tech: ["Next.js", "React", "Node.js", "MongoDB"],
    github: "https://github.com/your-username/campusconnect",
    live: "https://campusconnect.vercel.app",
  },
  {
    title: "StudyPlanner",
    description: "Turns an exam timetable and syllabus into a daily revision plan and tracks what you've finished.",
    tech: ["React", "CSS", "LocalStorage"],
    github: "https://github.com/your-username/studyplanner",
    live: "https://studyplanner.vercel.app",
  },
  {
    title: "BusTrack",
    description: "Shows live bus timings for local routes so students stop guessing when the next bus arrives.",
    tech: ["JavaScript", "Express", "Leaflet"],
    github: "https://github.com/your-username/bustrack",
    live: "",
  },
  {
    title: "Expense Splitter",
    description: "Splits shared hostel and trip expenses and shows who owes whom with the fewest payments.",
    tech: ["Next.js", "Tailwind-free CSS", "Vercel"],
    github: "https://github.com/your-username/expense-splitter",
    live: "https://expense-splitter.vercel.app",
  },
];


export const skills = [
  { group: "Languages", items: [["JavaScript", 85], ["Python", 70], ["Java", 65], ["C", 70]] },
  { group: "Frontend", items: [["React", 85], ["Next.js", 75], ["HTML & CSS", 90]] },
  { group: "Backend and data", items: [["Node.js", 70], ["Express", 65], ["MongoDB", 60], ["SQL", 60]] },
  { group: "Tools", items: [["Git and GitHub", 80], ["VS Code", 90], ["Figma", 55], ["Vercel", 75]] },
];

export const achievements = {
  certifications: [
    { title: "Advanced Python", issuer: "Codechef", year: "2024" },
    { title: "JavaScript Algorithms and Data Structures", issuer: "Codechef", year: "2024" },
    { title: "Introduction to Git and GitHub", issuer: "Coursera", year: "2024" },
  ]
};
