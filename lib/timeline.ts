/**
 * DNA Timeline milestones. Each becomes a glowing node on the helix.
 * Placeholder copy — refine with real dates/details from the resume.
 */
export type Milestone = {
  id: string;
  title: string;
  phase: string;
  year: string;
  summary: string;
  details: string[];
  accent: "cyan" | "purple" | "blue";
};

export const milestones: Milestone[] = [
  {
    id: "programming",
    title: "Learning Programming",
    phase: "Genesis",
    year: "2019",
    summary: "First base pairs — the code that started it all.",
    details: [
      "Python fundamentals, data structures & algorithms",
      "Built first automation scripts and CLI tools",
      "Version control with Git",
    ],
    accent: "cyan",
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    phase: "Transcription",
    year: "2021",
    summary: "Turning raw data into readable signal.",
    details: [
      "SQL, PostgreSQL, data wrangling with Pandas",
      "Dashboards & statistical analysis",
      "Turning messy datasets into decisions",
    ],
    accent: "blue",
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    phase: "Replication",
    year: "2022",
    summary: "Teaching machines to learn patterns.",
    details: [
      "Supervised & unsupervised models with scikit-learn",
      "Feature engineering & model evaluation",
      "TensorFlow foundations",
    ],
    accent: "purple",
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    phase: "Mutation",
    year: "2023",
    summary: "Building AI that sees.",
    details: [
      "OpenCV, image pipelines & augmentation",
      "Object detection with YOLO",
      "Deep learning with PyTorch",
    ],
    accent: "cyan",
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    phase: "Expression",
    year: "2024",
    summary: "Autonomous systems that act.",
    details: [
      "LLM apps, RAG pipelines & LangChain",
      "FastAPI services, Docker deployment",
      "Cloud: Azure & Vertex AI",
    ],
    accent: "blue",
  },
  {
    id: "future",
    title: "Future Goals",
    phase: "Evolution",
    year: "Next",
    summary: "The sequence continues.",
    details: [
      "Multimodal & agentic AI systems",
      "Research-grade vision models at scale",
      "Building AI products end to end",
    ],
    accent: "purple",
  },
];
