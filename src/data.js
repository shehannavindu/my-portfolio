

export const profile = {
  name: "Navindu Shehan",
  initials: "NS",
  role: "Web development enthusiast",
  intro:
    "Second-year Computer Science undergraduate at UCSC. I like building things for the web and learning how real software is designed.",
  
  photo: "profile.jpeg",
  
  cv: "cv.pdf",
  about: [
    "I am a second-year BSc Computer Science student at the University of Colombo School of Computing (UCSC). Web development is the area I enjoy most, and I am currently working with my team on a Junior Staff Management System.",
    "Alongside coursework I have built a Monopoly game in C, written a Software Requirements Specification, and designed a course enrolment system. I am looking for internships where I can keep learning.",
  ],
  facts: [
    { label: "University", value: "University of Colombo School of Computing" },
    { label: "Degree", value: "BSc in Computer Science" },
    { label: "Year", value: "2nd year" },
    { label: "Interest", value: "Web development" },
    { label: "Location", value: "Sri Lanka" },
  ],
  
  terminal: [
    { cmd: "whoami", out: "Navindu Shehan" },
    { cmd: "cat studying.txt", out: "BSc Computer Science, UCSC (2nd year)" },
    { cmd: "cat now.txt", out: "Building a Junior Staff Management System" },
  ],
};

export const categories = ["All", "Web", "Software Engineering", "C"];

export const projects = [
  {
    title: "Junior Staff Management System",
    category: "Web",
    status: "In progress",
    description:
      "Our second-year team project: a web system for managing junior staff.",
    details: [
      "Team project for our second-year module",
      "Currently under development",
    ],
    tech: ["Team project", "Web"],
    image: "", 
    repo: "", 
    live: "", 
  },
  {
    title: "NexusEnroll",
    category: "Software Engineering",
    status: "Completed",
    description:
      "A university course enrolment system, designed for our Software Architecture assignment.",
    details: [
      "Designed for a Software Architecture assignment",
      "Focus on how the system's parts fit together",
    ],
    tech: ["Software Architecture", "System design"],
    image: "",
    repo: "https://github.com/Chamuditha-12/nexus-enroll-system", 
    live: "", 
  },
  {
    title: "Software Requirements Specification",
    category: "Software Engineering",
    status: "Completed",
    description:
      "An SRS document written for a Software Engineering assignment. It sets out what the system must do and how it should behave.",
    details: [
      "Written for a Software Engineering assignment",
      "Covers what the system must do and how it should behave",
    ],
    tech: ["SRS", "Documentation"],
    image: "", 
    repo: "",
    live: "", 
  },
  {
    title: "Monopoly Game",
    category: "C",
    status: "Completed",
    description: "The classic Monopoly board game, built entirely in C.",
    details: ["Written entirely in the C programming language"],
    tech: ["C"],
    image: "", 
    repo: "", 
    live: "", 
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "C", "C++", "PHP", "SQL", "JavaScript"] },
  { group: "Tools", items: ["GitHub", "Linux", "MySQL"] },
];

export const education = [
  {
    what: "BSc in Computer Science",
    where: "University of Colombo School of Computing (UCSC)",
    when: "Currently in 2nd year",
  },
];

export const contact = {
  email: "navindushehan.ugc.2023@gmail.com",
  github: "https://github.com/shehannavindu",
  linkedin: "",
};
