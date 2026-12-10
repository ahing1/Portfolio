export const projects = [
  {
    filename: "complianceai.md",
    title: "ComplianceAI",
    description:
      "Agentic financial compliance engine — analyzes SEC filings through a multi-step pipeline with RAG retrieval, LLM risk extraction and a self-verification loop.",
    metric: ["<60s", "from hours of manual review"],
    layers: [["UI", "Next.js · SSE streaming"], ["API", "FastAPI · JWT auth"], ["AGENT", "LangGraph · self-verify loop"], ["QUEUE", "Redis pub/sub · Celery"], ["DATA", "PostgreSQL · pgvector"], ["INFRA", "Docker · AWS · GH Actions"]],
    longDescription:
      "An Agentic Financial Compliance Engine that autonomously analyzes SEC filings through a multi-step AI pipeline with RAG-based retrieval, LLM-powered risk extraction, and a self-verification loop, reducing manual compliance analysis from hours to under 60 seconds. Deployed on AWS with Docker, real-time SSE streaming via Redis pub/sub, JWT auth, and a GitHub Actions CI/CD pipeline.",
    tags: ["LangGraph", "FastAPI", "PostgreSQL", "pgvector", "Redis", "Celery", "Next.js", "Docker", "AWS"],
    size: "8.4kb",
    modified: "2026-03",
    pinned: true,
  },
  {
    filename: "noc-agent.md",
    title: "NOC Agent",
    description:
      "Intern project taken from idea to production: an automation pipeline that triages telecom tickets end to end.",
    metric: ["98%", "faster ticket processing"],
    layers: [["AGENT", "LangGraph · DSPy"], ["EVENTS", "Kafka"], ["JOBS", "GCP Cloud Tasks"], ["DATA", "PostgreSQL"], ["INFRA", "Docker · GCP"]],
    longDescription:
      "This was my intern project where I learned to take a project from an idea to production. An automation pipeline using LangGraph + DSPy, integrates Kafka, Postgres, and Cloud Tasks to reduce ticket processing time by 98%.",
    tags: ["Python", "LangGraph", "DSPy", "Kafka", "PostgreSQL", "Docker", "GCP"],
    size: "6.1kb",
    modified: "2025-08",
  },
  {
    filename: "prospra.md",
    title: "Prospra",
    description:
      "My first SaaS attempt — an AI-guided platform for people trying to break into tech.",
    metric: ["SaaS", "auth + billing, end to end"],
    layers: [["UI", "Next.js · Clerk"], ["API", "FastAPI · ChatGPT API"], ["BILLING", "Stripe"], ["DATA", "PostgreSQL"], ["INFRA", "Docker · AWS EC2"]],
    longDescription:
      "This was my first attempt at a SaaS project for people trying to get into tech. A Next.js frontend, FastAPI backend with the ChatGPT API, Clerk for authentication, Stripe for billing. Dockerized and deployed on an AWS EC2 instance.",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Clerk", "Stripe", "Docker", "AWS"],
    size: "5.3kb",
    modified: "2025-12",
  },
  {
    filename: "fraud-detector.md",
    title: "Fraud Detector",
    description:
      "My first end-to-end personal project: a React UI over an Express API and a Flask ML microservice.",
    metric: ["RF", "model served as a microservice"],
    layers: [["UI", "React"], ["API", "Express"], ["MODEL", "Flask · Random Forest"], ["EDGE", "Nginx"], ["INFRA", "Docker · AWS EC2"]],
    longDescription:
      "This was my first personal project that I made from end-to-end. A React UI, Express API, Flask ML microservice hosting a Random Forest model. Dockerized and deployed on AWS EC2 behind Nginx.",
    tags: ["React", "Express", "Flask", "Docker", "AWS"],
    size: "4.2kb",
    modified: "2024-12",
  },
];
