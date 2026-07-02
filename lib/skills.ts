/**
 * Skill "DNA cells". Grouped by category; proficiency drives the ring fill.
 * Tune levels to match reality.
 */
export type Skill = {
  name: string;
  level: number; // 0-100
};

export type SkillGroup = {
  category: string;
  accent: "cyan" | "purple" | "blue";
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages & Core",
    accent: "cyan",
    skills: [
      { name: "Python", level: 95 },
      { name: "API Development", level: 85 },
      { name: "Git", level: 90 },
      { name: "PostgreSQL", level: 80 },
    ],
  },
  {
    category: "Machine Learning",
    accent: "purple",
    skills: [
      { name: "Machine Learning", level: 90 },
      { name: "Deep Learning", level: 88 },
      { name: "TensorFlow", level: 82 },
      { name: "PyTorch", level: 87 },
    ],
  },
  {
    category: "Computer Vision",
    accent: "blue",
    skills: [
      { name: "Computer Vision", level: 92 },
      { name: "OpenCV", level: 88 },
      { name: "YOLO", level: 85 },
    ],
  },
  {
    category: "AI Systems",
    accent: "cyan",
    skills: [
      { name: "AI", level: 90 },
      { name: "LLM", level: 84 },
      { name: "LangChain", level: 82 },
      { name: "RAG", level: 83 },
    ],
  },
  {
    category: "Backend & MLOps",
    accent: "purple",
    skills: [
      { name: "FastAPI", level: 86 },
      { name: "Flask", level: 82 },
      { name: "Docker", level: 84 },
      { name: "Azure", level: 78 },
      { name: "Vertex AI", level: 76 },
    ],
  },
];
