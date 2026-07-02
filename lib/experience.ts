/**
 * Career "mutation nodes" for the AI Experience pathway.
 */
export type Experience = {
  id: string;
  role: string;
  org: string;
  location: string;
  period: string;
  kind: "work" | "education" | "cert";
  highlights: string[];
  tech?: string[];
  accent: "cyan" | "purple" | "blue";
};

export const experiences: Experience[] = [
  {
    id: "digineous",
    role: "Python AI/ML Developer",
    org: "Digineous Technologies Pvt. Ltd.",
    location: "Pune, Maharashtra",
    period: "Jan 2024 – Present",
    kind: "work",
    accent: "cyan",
    highlights: [
      "Led the Smart Vehicle Detection System (ANPR + helmet detection) across 5+ zones — 92%+ accuracy, sub-100ms latency at 25+ FPS.",
      "Built predictive-maintenance models for CNC equipment — +30% fault-detection accuracy, −20% unplanned downtime.",
      "Real-time anomaly detection across 8+ production lines at 95%+ sensitivity; drift monitoring cut degradation incidents 50%.",
      "Deployed FastAPI services handling 500+ daily vehicle transactions; optimized pipelines to cut processing overhead 35%.",
    ],
    tech: ["Python", "YOLO", "OpenCV", "FastAPI", "PostgreSQL", "ETL"],
  },
  {
    id: "cdac",
    role: "PG Diploma, Big Data Analytics",
    org: "CDAC Bangalore",
    location: "Bangalore, India",
    period: "2023",
    kind: "education",
    accent: "purple",
    highlights: [
      "Post Graduate Diploma in Big Data Analytics (Score: 66%).",
      "Built an NLP healthcare chatbot and an ML financial fraud detection system.",
      "Foundations in Python, SQL, statistical modeling and ML.",
    ],
    tech: ["Python", "NLP", "Machine Learning", "SQL"],
  },
  {
    id: "dbatu",
    role: "B.E. Mechanical Engineering",
    org: "Dr. Babasaheb Ambedkar Technological University",
    location: "Lonere, Raigad",
    period: "2021",
    kind: "education",
    accent: "blue",
    highlights: [
      "Bachelor of Engineering, Mechanical (CGPA 8.08/10).",
      "Systems thinking and analytical foundations.",
    ],
  },
];

export const certifications = [
  "Google Data Analytics Professional Certificate — Coursera, 2024",
  "National Workshop on NLP — Punjab University, 2024",
  "Software Engineer Intern Certificate — HackerRank, 2023",
];
