/**
 * Skill "DNA cells" — from Rohan's resume. Levels are estimates; tune freely.
 */
export type Skill = {
  name: string;
  level: number; // 0-100
  icon: string; // filename under /public/skills (without .svg)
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
      { name: "Python", level: 95, icon: "python" },
      { name: "SQL / PostgreSQL", level: 88, icon: "postgresql" },
      { name: "Pandas / NumPy", level: 92, icon: "numpy" },
      { name: "Git", level: 88, icon: "git" },
      { name: "Power BI", level: 75, icon: "powerbi" },
    ],
  },
  {
    category: "Machine Learning & AI",
    accent: "purple",
    skills: [
      { name: "Machine Learning", level: 92, icon: "pytorch" },
      { name: "Feature Engineering", level: 90, icon: "pandas" },
      { name: "Time-Series Forecasting", level: 86, icon: "plotly" },
      { name: "Scikit-learn", level: 90, icon: "scikitlearn" },
      { name: "Generative AI / LLM", level: 80, icon: "openai" },
    ],
  },
  {
    category: "Computer Vision & NLP",
    accent: "blue",
    skills: [
      { name: "Computer Vision", level: 92, icon: "opencv" },
      { name: "YOLO", level: 90, icon: "pytorch" },
      { name: "OCR / ANPR", level: 88, icon: "googlecloud" },
      { name: "Image Processing", level: 87, icon: "opencv" },
      { name: "NLP", level: 82, icon: "tensorflow" },
    ],
  },
  {
    category: "Deep Learning",
    accent: "cyan",
    skills: [
      { name: "Neural Networks", level: 85, icon: "pytorch" },
      { name: "Anomaly Detection", level: 88, icon: "mlflow" },
      { name: "Model Drift Monitoring", level: 84, icon: "mlflow" },
      { name: "Retraining Pipelines", level: 85, icon: "githubactions" },
    ],
  },
  {
    category: "MLOps & Engineering",
    accent: "purple",
    skills: [
      { name: "Model Deployment", level: 86, icon: "docker" },
      { name: "FastAPI", level: 87, icon: "fastapi" },
      { name: "Flask", level: 82, icon: "flask" },
      { name: "ETL / Data Pipelines", level: 88, icon: "apacheairflow" },
      { name: "Edge Deployment", level: 80, icon: "docker" },
      { name: "REST API Design", level: 85, icon: "postman" },
    ],
  },
];
