/**
 * Central content source — populated from Rohan Borse's resume.
 * (GitHub URL not in the resume — placeholder below; confirm real handle.)
 */
export const profile = {
  name: "Rohan Borse",
  role: "AI / ML Engineer",
  tagline: "Computer Vision • Machine Learning • Automation",
  heroPhrases: [
    "Transforming Data into Intelligence.",
    "Building AI That Sees.",
    "Computer Vision • Machine Learning • Automation",
  ],
  contact: {
    email: "borserohan5308@gmail.com",
    linkedin: "https://linkedin.com/in/rohan-borse-132307186",
    github: "https://github.com/", // TODO: confirm real GitHub URL
    phone: "+91 70209 07822",
    location: "Pune, Maharashtra, India",
  },
  resumeUrl: "/Rohan_Borse_Resume.pdf",
  photo: "/rohan-avatar.jpg",
  about:
    "Python AI/ML Developer with 2+ years designing and deploying end-to-end machine learning solutions — from real-time computer-vision systems to industrial predictive analytics. I turn large-scale, messy industrial data into automated, decision-ready intelligence: YOLO detection pipelines running at 25+ FPS, anomaly-detection on live sensor streams, and production ML with drift monitoring and retraining.",
  stats: [
    { label: "Years Experience", value: 2, suffix: "+" },
    { label: "Projects Delivered", value: 6, suffix: "+" },
    { label: "Technologies", value: 20, suffix: "+" },
    { label: "Certifications", value: 3, suffix: "" },
    { label: "Peak Model Accuracy", value: 95, suffix: "%" },
  ],
};

export type Profile = typeof profile;
