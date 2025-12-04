export const personalInfo = {
  name: "Ankur Kumar",
  phone: "+91-6207389419",
  email: "ankur.code0@gmail.com",
  role: "Full Stack Developer",
  linkedin: "https://linkedin.com/in/ankur-kumar-j",
  github: "https://github.com/ankurproj",
  summary: "Full-stack developer skilled in Java, React, and Node.js with experience building secure REST APIs and scalable database-driven applications. Currently strengthening expertise in Spring Boot to deliver efficient backend solutions."
};

export const experience = {
  company: "Pondicherry University",
  location: "Puducherry",
  role: "Web Developer - MERN Full Stack Developer",
  period: "Jul 2025 – Present",
  highlights: [
    "Built secure REST API with JWT role-based auth (faculty vs HOD) and comprehensive academic data modeling",
    "Implemented publication access-request workflow (request/approve/reject) plus selective exposure of sensitive artifacts",
    "Used Puppeteer & Cheerio for automated profile scraping and added security headers to endpoints"
  ]
};

export const projects = [
  {
    id: "professor-portfolio",
    name: "Professor Academic Portfolio & Publication Management",
    description: "Engineered secure API for 50+ profiles with role-based authentication and publication access-request workflow",
    technologies: ["React", "Node.js", "MongoDB", "JWT", "Puppeteer", "Cheerio"],
    liveUrl: "https://github.com/ankurproj", // Replace with actual URL
    highlights: [
      "Engineered secure API for 50+ profiles; reduced latency via normalized schema",
      "Added role-based auth (faculty/HOD) and publication access-request workflow with masked sensitive data",
      "Integrated Puppeteer + Cheerio scraping to auto-populate profiles and added security headers to endpoints",
      "Strengthened security (JWT, bcrypt, hardened headers) and optimized test setup for fast runs"
    ]
  },
  {
    id: "swad-street",
    name: "Swad Street: Restaurant & Recipe Discovery",
    description: "Full-stack platform for food, restaurant, and recipe discovery with recipe reels feature",
    technologies: ["React", "Node.js", "MongoDB", "JWT", "Multer", "ImageKit"],
    liveUrl: "https://github.com/ankurproj", // Replace with actual URL
    highlights: [
      "Built a full-stack platform for food, restaurant, and recipe discovery, including features for short dishes & recipe reels",
      "Implemented separate user & partner auth with JWT + encrypted credentials + secure cookies",
      "Added media pipeline for recipe reels & menu management (upload, inventory, offers, analytics)"
    ]
  }
];

import {
  SiJavascript, SiPython, SiHtml5, SiReact, SiNodedotjs,
  SiExpress, SiSpring, SiMysql, SiMongodb, SiGit,
  SiGithub, SiPostman, SiVscodium, SiIntellijidea
} from "react-icons/si";
import { FaJava, FaNetworkWired, FaDatabase, FaProjectDiagram } from "react-icons/fa";
import { MdComputer } from "react-icons/md";
import { TbBinaryTree } from "react-icons/tb";export const skills = {
  languages: [
    { name: "Java", icon: FaJava, color: "#007396" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "Python", icon: SiPython, color: "#3776AB" },
    { name: "HTML", icon: SiHtml5, color: "#E34F26" }
  ],
  frameworks: [
    { name: "React.js", icon: SiReact, color: "#61DAFB" },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
    { name: "Spring Boot", icon: SiSpring, color: "#6DB33F" },
    { name: "Hibernate", icon: SiSpring, color: "#59666C" }
  ],
  databases: [
    { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" }
  ],
  tools: [
    { name: "Git", icon: SiGit, color: "#F05032" },
    { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
    { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    { name: "VS Code", icon: SiVscodium, color: "#007ACC" },
    { name: "IntelliJ IDEA", icon: SiIntellijidea, color: "#1e39eeff" }
  ]
};

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Pondicherry University",
    location: "Kalapet, Puducherry, India",
    period: "2024 – 2026"
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "A.N (Anugrah Narayan) College",
    location: "Patna, Bihar, India",
    period: "2020 – 2023",
    grade: "67%"
  }
];

export const certificates = [
  {
    id: "python-nptel",
    title: "The Joy of Computing using Python",
    issuer: "NPTEL",
    file: "/certificates/The Joy of Computing using python.pdf"
  },
  {
    id: "java-certified",
    title: "Code for Success Certified Java Developer",
    issuer: "Code for Success",
    file: "/certificates/Code for Suceess java developer.pdf"
  },
  {
    id: "data-analytics",
    title: "Data Analytics with Python",
    issuer: "NPTEL",
    file: "/certificates/NPTEL DATA ANALYTICS WITH PYTHON.pdf"
  }
];

export const coreCompetencies = [
  { name: "DBMS", icon: FaDatabase, color: "#4479A1" },
  { name: "OOPS", icon: FaJava, color: "#007396" },
  { name: "Computer Networks", icon: FaNetworkWired, color: "#10B981" },
  { name: "Operating Systems", icon: MdComputer, color: "#8B5CF6" },
  { name: "Data Structures & Algorithms", icon: TbBinaryTree, color: "#F59E0B" }
];
