/**
 * Where the site is published, with a trailing slash. Canonical links, og:url and
 * og:image all derive from it, and index.html receives it at build time, so this is
 * the only place the origin is written down.
 */
export const siteUrl = "https://adijusting.github.io/portfolio/";

/** Absolute URL for a file or path inside the site. */
export function absoluteUrl(path = "") {
  return new URL(path.replace(/^\//, ""), siteUrl).toString();
}

export interface RouteMeta {
  title: string;
  description: string;
}

/** Home doubles as the site-wide default, used when a path has no entry. */
export const baseMeta: RouteMeta = {
  title: "Aditya Deshpande | Robotics & AI Student, RAG and Applied ML",
  description:
    "Portfolio of Aditya Deshpande, B.E. Robotics and AI student at TIET. RAG systems, knowledge graphs, and applied machine learning projects.",
};

export const routeMeta: Record<string, RouteMeta> = {
  "/": baseMeta,
  "/projects": {
    title: "Projects | Aditya Deshpande",
    description:
      "Machine learning projects: Text-to-SQL QLoRA fine-tuning, GraphRAG over Neo4j, DocuMind local-first RAG, PINN flood simulation, and D2C consumer research.",
  },
  "/skills": {
    title: "Skills | Aditya Deshpande",
    description:
      "Technical toolkit: Python, PyTorch and TensorFlow, RAG with LangChain and Neo4j, MLOps on AWS and Docker, ROS 2 and TensorRT, plus design and consulting skills.",
  },
  "/experience": {
    title: "Experience | Aditya Deshpande",
    description:
      "Work experience: Data Science Trainee at Instructo, plus Graphic Design Intern at Campus Connect and Design Intern at Fooddle through Thapar Venture Lab.",
  },
  "/leadership": {
    title: "Leadership | Aditya Deshpande",
    description:
      "Leadership at TIET: General Secretary of Paryawaran Welfare Society and Mecivions, Deputy PR & Content Head for Saturnalia 51, plus community volunteering.",
  },
  "/education": {
    title: "Education & Certifications | Aditya Deshpande",
    description:
      "B.E. in Robotics and Artificial Intelligence at Thapar Institute (CGPA 7.31), with BCG job simulations, AI Applied for Business, AWS S3 and Duke machine learning certificates.",
  },
  "/contact": {
    title: "Contact | Aditya Deshpande",
    description:
      "Contact Aditya Deshpande by email at deshpandeaditya806@gmail.com, by phone, or on LinkedIn and GitHub.",
  },
};
