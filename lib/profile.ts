/**
 * Central content source. Swap these placeholders with real resume data.
 * (When Rohan uploads a resume, populate name/summary/contact/etc. here.)
 */
export const profile = {
  name: "Rohan Borase",
  role: "AI Engineer",
  tagline: "Computer Vision • Machine Learning • Automation",
  heroPhrases: [
    "Transforming Data into Intelligence.",
    "Building AI That Sees.",
    "Computer Vision • Machine Learning • Automation",
  ],
  contact: {
    email: "rohanborase89@gmail.com",
    linkedin: "https://linkedin.com/in/",
    github: "https://github.com/",
    phone: "+91 70209 07822",
    location: "India",
  },
  resumeUrl: "/resume.pdf",
  about:
    "AI Engineer specializing in computer vision and machine learning — I build systems that see, reason, and act. From raw data pipelines to deployed deep-learning models, I turn ambiguous problems into intelligent, production-grade solutions.",
  stats: [
    { label: "Years Experience", value: 3, suffix: "+" },
    { label: "Projects Shipped", value: 24, suffix: "+" },
    { label: "Technologies", value: 20, suffix: "" },
    { label: "Certifications", value: 8, suffix: "" },
    { label: "GitHub Contributions", value: 1200, suffix: "+" },
  ],
};

export type Profile = typeof profile;
