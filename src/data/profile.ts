export const profile = {
  name: "Dev Divyendh Dhinakaran",
  role: "Software Engineer · Generative & Agentic AI",
  intro: "I build AI agents and the software that makes them reliable.",
  email: "dhinakaran0301@gmail.com",
  linkedin: "https://www.linkedin.com/in/dev-divyendh-dhinakaran",
  github: "https://github.com/Dev-Divyendh",
  about: [
    "I’m a software engineer working on generative AI and agentic systems. I focus on how an agent finds evidence, calls tools with the right permissions, and knows when to ask a person for help.",
    "My background spans web applications, payments, and edge inference. It shapes how I approach AI engineering, from designing the workflow to testing how it handles mistakes.",
  ],
  education: [
    {
      id: "masters",
      degree: "M.S. in Computer Science",
      school: "George Mason University",
      dates: "Aug 2023 – May 2025",
    },
    {
      id: "bachelors",
      degree: "B.Tech. in Computer Science",
      school: "Amrita Vishwa Vidyapeetham",
      dates: "Jul 2019 – Jun 2023",
    },
  ],
  skills: [
    {
      title: "Generative AI & search",
      tools: [
        "LangGraph", "Retrieval-augmented generation", "Tool calling",
        "Agent evaluation", "Text-to-SQL", "OpenSearch", "BM25", "RRF", "HNSW",
      ],
    },
    {
      title: "ML & MLOps",
      tools: [
        "scikit-learn", "XGBoost", "PyTorch", "pandas", "NumPy", "MLflow",
        "ONNX Runtime", "Model calibration", "Drift monitoring",
      ],
    },
    {
      title: "Software & data",
      tools: [
        "Python", "SQL", "TypeScript", "JavaScript", "Java", "C++", "FastAPI",
        "Node.js", "Spring Boot", "React", "REST APIs", "PostgreSQL", "pgvector", "MySQL", "SQLGlot",
      ],
    },
    {
      title: "Cloud & delivery",
      tools: [
        "AWS", "Docker", "Kubernetes", "Git", "GitHub Actions", "Jenkins",
        "pytest", "Ruff", "Pyright",
      ],
    },
  ],
  current: {
    role: "Software Engineer",
    company: "TeKraft",
    dates: "Sep 2025 – Present",
    summary: "I build an AI agent that helps support teams investigate billing and account questions across multiple systems.",
    highlights: [
      "Connect account and billing lookups with policy retrieval so support teams can investigate from one workflow.",
      "Track workflow state and enforce tool permissions, step limits, and human approval for sensitive actions.",
      "Use execution traces and regression tests to track task completion, tool errors, and cost.",
    ],
  },
  experience: [
    {
      role: "Software Engineer",
      company: "ONSPEC Technology Solutions",
      dates: "Jun 2022 – Mar 2023",
      summary: "Built CRM-integrated checkout and payment workflows with React, Node.js, and SQL. Improved checkout performance through query tuning and caching and supported releases with Jenkins and automated tests.",
    },
    {
      role: "Software Engineer Intern",
      company: "ONSPEC Technology Solutions",
      dates: "Mar 2022 – May 2022",
      summary: "Shipped web applications with React and Spring Boot, building reusable UI components and REST endpoints. Improved API response times through indexing and connection pooling.",
    },
    {
      role: "Undergraduate Student Researcher",
      company: "Amrita School of Computing",
      dates: "Aug 2021 – Jun 2022",
      summary: "Tuned deep learning inference on Raspberry Pi and Intel Movidius hardware, wrote OpenVINO integration scripts, and maintained CMake builds for the inference software.",
    },
  ],
  research: {
    title: "Inference at the Edge for Complex Deep Learning Applications with Multiple Models and Accelerators",
    venue: "IEEE ICCCNT · July 2023",
    summary: "We tested how assigning models to accelerators by computational demand and available capacity affects inference on a Raspberry Pi. The study measured throughput and latency using Intel Movidius Neural Compute Sticks.",
    url: "https://ieeexplore.ieee.org/document/10306363",
  },
};
