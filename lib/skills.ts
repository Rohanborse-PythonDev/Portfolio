/**
 * Skill "DNA cells" — from Rohan's resume. Levels are estimates; tune freely.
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
    category: "Languages & Data",
    accent: "cyan",
    skills: [
      { name: "Python", level: 95 },
      { name: "SQL / PostgreSQL", level: 88 },
      { name: "Pandas / NumPy", level: 92 },
      { name: "Git", level: 88 },
      { name: "Power BI", level: 75 },
    ],
  },
  {
    category: "Machine Learning & AI",
    accent: "purple",
    skills: [
      { name: "Machine Learning", level: 92 },
      { name: "Feature Engineering", level: 90 },
      { name: "Time-Series Forecasting", level: 86 },
      { name: "Scikit-learn", level: 90 },
      { name: "Generative AI / LLM", level: 80 },
    ],
  },
  {
    category: "Computer Vision & NLP",
    accent: "blue",
    skills: [
      { name: "Computer Vision", level: 92 },
      { name: "YOLO", level: 90 },
      { name: "OCR / ANPR", level: 88 },
      { name: "Image Processing", level: 87 },
      { name: "NLP", level: 82 },
    ],
  },
  {
    category: "Deep Learning",
    accent: "cyan",
    skills: [
      { name: "Neural Networks", level: 85 },
      { name: "Anomaly Detection", level: 88 },
      { name: "Model Drift Monitoring", level: 84 },
      { name: "Retraining Pipelines", level: 85 },
    ],
  },
  {
    category: "MLOps & Engineering",
    accent: "purple",
    skills: [
      { name: "Model Deployment", level: 86 },
      { name: "FastAPI", level: 87 },
      { name: "Flask", level: 82 },
      { name: "ETL / Data Pipelines", level: 88 },
      { name: "Edge Deployment", level: 80 },
      { name: "REST API Design", level: 85 },
    ],
  },
];
