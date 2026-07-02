/**
 * Project "specimens" — from Rohan's resume. Add GitHub/demo/media links
 * as they become available (resume had no repo links).
 */
export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  challenges: string;
  results: string;
  github?: string;
  demo?: string;
  video?: string;
  image?: string; // path under /public
  accent: "cyan" | "purple" | "blue";
};

export const projects: Project[] = [
  {
    id: "svds",
    title: "Smart Vehicle Detection System",
    tagline: "Real-time ANPR + safety surveillance",
    description:
      "End-to-end vehicle detection & safety-compliance system for BSP industrial premises: ANPR and helmet detection across 5+ surveillance zones, with radar-fused speed-aware tracking.",
    tech: ["Python", "YOLO", "OCR", "OpenCV", "FastAPI", "PostgreSQL"],
    challenges:
      "Reliable detection under variable lighting, motion blur, dust and occlusion — while holding real-time latency on edge/industrial hardware.",
    results:
      "92%+ detection accuracy, sub-100ms latency at 25+ FPS, 500+ daily vehicle transactions, and 60% less manual surveillance workload.",
    accent: "cyan",
  },
  {
    id: "predictive-maintenance",
    title: "Industrial Predictive Maintenance",
    tagline: "Anomaly detection on live sensor streams",
    description:
      "Predictive-maintenance models for CNC & manufacturing equipment at SKH, analyzing high-volume multi-sensor data (vibration, temperature, current) across 8+ production lines.",
    tech: ["Python", "Scikit-learn", "Anomaly Detection", "ETL", "SQL"],
    challenges:
      "Processing 10GB+ daily industrial data with model drift in a rapidly evolving manufacturing environment.",
    results:
      "30% better early fault detection, 20% less unplanned downtime, 95%+ anomaly sensitivity, 50% fewer drift incidents, 12% scrap-rate reduction.",
    accent: "purple",
  },
  {
    id: "healthcare-chatbot",
    title: "AI-Powered Healthcare Chatbot",
    tagline: "NLP triage & appointment assistant",
    description:
      "An NLP + ML healthcare chatbot delivering personalized medical guidance, appointment scheduling, and symptom analysis for 10,000+ patients, with continuous learning.",
    tech: ["Python", "NLP", "Machine Learning", "SQL"],
    challenges:
      "Achieving reliable medical-inquiry understanding at scale while ensuring HIPAA-grade privacy for sensitive records.",
    results:
      "90% inquiry-processing accuracy, 500+ daily queries handled, 30% faster responses, 50,000+ patient records safeguarded.",
    accent: "blue",
  },
  {
    id: "fraud-detection",
    title: "ML Financial Fraud Detection",
    tagline: "Real-time anomaly detection at scale",
    description:
      "A real-time fraud detection system analyzing 1M+ transactions daily, using ML classification and a neural-network anomaly-detection component to catch evolving fraud patterns.",
    tech: ["Python", "Machine Learning", "Neural Networks", "SQL"],
    challenges:
      "Beating rule-based baselines while keeping false positives low across noisy, multi-source transaction data.",
    results:
      "25% higher accuracy vs. rule-based methods, 15% lower fraud losses, 20% fewer false positives, 40% faster detection.",
    accent: "cyan",
  },
];
