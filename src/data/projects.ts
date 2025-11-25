export interface Project {
  slug: string;
  title: string;
  role: string;
  description: string; // short description for list page
  what: string;        // What the project is
  work: string;        // What you did
  result: string;      // Outcome / impact
  tech: string[];
  repo?: string;
  demo?: string;
  timeframe?: string;
}

export const projects: Project[] = [
  {
    slug: "siem-platform",
    title: "API MIGRATION / SIEM PLATFORM",
    role: "Junior Software Engineer · Bourntec Solutions",
    description:
      "End-to-end SIEM web application for aggregating and analysing security logs in real time.",
    what:
      "A Security Information and Event Management (SIEM) platform that ingests logs from multiple systems, indexes them in Elasticsearch, and exposes dashboards and search to help security teams detect incidents quickly.",
    work:
      "Built and extended REST APIs in Python (Flask/FastAPI) for log ingestion and querying, implemented Angular views for dashboards and log search, and containerised services using Docker. Helped integrate builds and deployments into Jenkins CI/CD.",
    result:
      "Improved incident response by giving the team a central place to search logs and visualise security events, reducing manual investigation effort and cutting average response time by roughly 30%.",
    tech: [
      "Python",
      "Flask",
      "FastAPI",
      "Angular",
      "Elasticsearch",
      "Docker",
      "Jenkins",
    ],
    timeframe: "Aug 2021 – Dec 2022",
  },
  {
    slug: "afl-claims-automation",
    title: "AUTOMATION · AFL CLAIMS WORKFLOW",
    role: "Software Engineer/ IT Business Analyst · JLT Public Sector",
    description:
      "Automation of AFL sports claims workflows and data validation across internal insurance systems.",
    what:
      "An internal automation initiative to streamline how AFL injury claims are lodged, validated and moved between different systems (forms, JRS, M360 and workflow tools). The aim was to replace email-heavy, manual steps with a clearer digital flow.",
    work:
      "Mapped as-is and to-be processes, documented user and system swimlanes, and implemented Python and SQL logic for validating claim fields and preparing data for downstream systems. Supported dashboard views so stakeholders could track claim status and bottlenecks.",
    result:
      "Reduced manual data entry and back-and-forth emails, improved data quality, and provided clearer visibility over claims in progress, which helped speed up approvals and coordination with partners.",
    tech: ["Python", "SQL", "JavaScript", "Process Mapping", "Workflow Design"],
    timeframe: "Jun 2025 – Aug 2025",
  },
  {
    slug: "ontrack-documentation",
    title: "ONTRACK DOCUMENTATION WEBSITE",
    role: "Software Developer · Deakin University",
    description:
      "Open-source documentation site for the OnTrack learning platform, built with TypeScript and Astro.",
    what:
      "A documentation site for the OnTrack learning and feedback platform. It centralises API references, diagrams and usage guides so students and contributors can understand the system and extend it safely.",
    work:
      "Contributed to the Astro + TypeScript codebase, adding and refining API documentation pages for Units and task-related endpoints. Documented request/response schemas, examples and edge cases, and collaborated via pull requests and reviews with the Thoth Tech team.",
    result:
      "Reduced onboarding time for new contributors and made it easier for staff and students to locate accurate API information, improving consistency in how new features integrate with OnTrack.",
    tech: ["TypeScript", "Astro", "Markdown", "Git"],
    repo: "https://github.com/minusunil/doubtfire-astro",
    timeframe: "Mar 2024 – Oct 2024",
  },
  {
    slug: "image-super-resolution",
    title: "WEB API · IMAGE SUPER-RESOLUTION",
    role: "Research Developer",
    description:
      "Deep learning project to enhance low-resolution images using Residual Dense Networks with a simple web front end.",
    what:
      "A proof-of-concept system that uses a Residual Dense Network (RDN) model to upscale low-resolution images for use cases like surveillance and medical imaging, where extra detail can matter.",
    work:
      "Implemented the RDN model in Python with TensorFlow and OpenCV, prepared training datasets, and evaluated image quality versus baseline interpolation. Built a lightweight Flask web UI so users could upload images and compare before/after results.",
    result:
      "Produced visibly sharper images than traditional upscaling, demonstrating the potential of deep learning–based super-resolution for domains that depend on clear visual detail.",
    tech: ["Python", "TensorFlow", "OpenCV", "Flask"],
    timeframe: "Mar 2019 – Feb 2020",
  },
];
