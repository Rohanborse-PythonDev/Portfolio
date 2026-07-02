/**
 * Project "specimens" shown in glass capsules. Replace placeholders with
 * real projects (links, media, results) — likely sourced from the resume.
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
    id: "vision-defect",
    title: "Vision Defect Detector",
    tagline: "Real-time industrial inspection",
    description:
      "A YOLO-based computer-vision system that detects manufacturing defects on a live camera feed with sub-second latency.",
    tech: ["Python", "YOLO", "OpenCV", "PyTorch", "FastAPI"],
    challenges:
      "Balancing detection accuracy with real-time throughput on edge hardware and handling noisy, low-light frames.",
    results:
      "94% mAP on the validation set; reduced manual inspection time by ~70%.",
    github: "https://github.com/",
    demo: "https://example.com",
    accent: "cyan",
  },
  {
    id: "rag-assistant",
    title: "RAG Knowledge Assistant",
    tagline: "LLM that answers from your docs",
    description:
      "A retrieval-augmented chatbot that grounds LLM responses in a private document corpus with citations.",
    tech: ["Python", "LangChain", "RAG", "LLM", "FastAPI", "PostgreSQL"],
    challenges:
      "Chunking strategy, embedding drift, and keeping answers grounded to avoid hallucination.",
    results:
      "Cut internal knowledge-lookup time dramatically; ~90% answer-with-citation rate.",
    github: "https://github.com/",
    demo: "https://example.com",
    accent: "purple",
  },
  {
    id: "ml-forecast",
    title: "Demand Forecasting Engine",
    tagline: "ML pipeline in production",
    description:
      "An end-to-end ML pipeline forecasting demand, containerized and deployed to the cloud with monitoring.",
    tech: ["Python", "TensorFlow", "Docker", "Azure", "PostgreSQL"],
    challenges:
      "Feature drift over time and building a reliable retraining + deployment loop.",
    results:
      "Improved forecast accuracy by 18% over baseline; automated weekly retraining.",
    github: "https://github.com/",
    accent: "blue",
  },
  {
    id: "auto-pipeline",
    title: "AI Automation Suite",
    tagline: "Agents that do the busywork",
    description:
      "A suite of automation agents orchestrating document processing, extraction, and routing end to end.",
    tech: ["Python", "LangChain", "LLM", "FastAPI", "Docker", "Vertex AI"],
    challenges:
      "Reliable multi-step orchestration with graceful failure handling and human-in-the-loop checkpoints.",
    results:
      "Automated a multi-hour manual workflow down to minutes with audit logging.",
    github: "https://github.com/",
    accent: "cyan",
  },
];
