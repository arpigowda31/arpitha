
import { Skill, Project, Education, Certification } from './types';

export const PERSONAL_INFO = {
  name: "Arpitha R",
  title: "BCA Student & Aspiring Developer",
  location: "Bangalore, Karnataka",
  phone: "9538172947",
  email: "arpithagowdaravi2005@gmail.com",
  linkedin: "https://www.linkedin.com/in/arpitha-r-6b1a2b3c4", // Example placeholder
  github: "https://github.com/arpithar", // Example placeholder
  objective: "Motivated and detail-oriented Bachelor of Computer Applications (BCA) student with a strong foundation in programming, web technologies, and database concepts. Seeking an entry-level role in the IT industry where I can apply my skills in Python, Java, HTML, CSS, and MySQL to develop efficient software solutions."
};

export const SKILLS: Skill[] = [
  { name: "Python", category: "Programming" },
  { name: "Java", category: "Programming" },
  { name: "C", category: "Programming" },
  { name: "HTML5", category: "Web" },
  { name: "CSS3", category: "Web" },
  { name: "JavaScript", category: "Web" },
  { name: "MySQL", category: "Database" },
  { name: "VS Code", category: "Tools" },
  { name: "MS Excel", category: "Tools" },
  { name: "MS Word", category: "Tools" },
];

export const PROJECTS: Project[] = [
  {
    title: "Student Management System",
    description: "Developed a basic application to manage student records such as name, marks, and attendance. Focused on implementing clean UI and efficient data management logic.",
    technologies: ["HTML", "CSS", "Backend Logic"],
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "KLE Society’s Degree College, Bangalore University",
    year: "Passing: 2026",
    score: "CGPA / Percentage: 80%"
  }
];

export const CERTIFICATIONS: Certification[] = [
  { title: "Introduction to Web Development", issuer: "Online Course" },
  { title: "Basics of Python Programming", issuer: "Online Course" }
];

export const STRENGTHS = [
  "Quick Learner",
  "Good Problem-solving skills",
  "Team Player",
  "Time Management"
];

export const LANGUAGES = ["English", "Kannada", "Hindi"];
