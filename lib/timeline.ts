/**
 * DNA Timeline milestones — Rohan's real evolution.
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
    id: "mechanical",
    title: "Mechanical Engineering",
    phase: "Genesis",
    year: "2021",
    summary: "First principles — engineering the physical world.",
    details: [
      "B.E. Mechanical Engineering, DBATU Lonere (CGPA 8.08/10)",
      "Systems thinking, math & problem-solving foundations",
      "The analytical mindset that later powered ML work",
    ],
    accent: "cyan",
  },
  {
    id: "big-data",
    title: "Big Data Analytics",
    phase: "Transcription",
    year: "2023",
    summary: "Pivot into data — learning to hear the signal.",
    details: [
      "Post Graduate Diploma in Big Data Analytics, CDAC Bangalore",
      "Python, SQL, statistical modeling & EDA",
      "First ML projects: healthcare NLP chatbot, fraud detection",
    ],
    accent: "blue",
  },
  {
    id: "ml-engineer",
    title: "AI / ML Developer",
    phase: "Replication",
    year: "2024",
    summary: "Turning models into production systems.",
    details: [
      "Joined Digineous Technologies, Pune",
      "End-to-end ML: pipelines, deployment, monitoring",
      "Predictive maintenance on live industrial sensor data",
    ],
    accent: "purple",
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    phase: "Mutation",
    year: "2024",
    summary: "Building AI that sees — in real time.",
    details: [
      "Smart Vehicle Detection System (ANPR + helmet detection)",
      "YOLO pipelines at 25+ FPS, sub-100ms latency",
      "OCR under motion blur, dust, and low light — 92%+ accuracy",
    ],
    accent: "cyan",
  },
  {
    id: "ai-automation",
    title: "Industrial AI Automation",
    phase: "Expression",
    year: "2025",
    summary: "Autonomous, decision-ready intelligence.",
    details: [
      "Anomaly detection across 8+ production lines (95%+ sensitivity)",
      "Model drift monitoring & automated retraining",
      "Real-time dashboards & ML risk scoring for stakeholders",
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
      "Generative AI & LLM-powered industrial agents",
      "Scaling real-time vision systems to the edge",
      "End-to-end AI products with measurable business impact",
    ],
    accent: "purple",
  },
];
