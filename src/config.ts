export const siteConfig = {
  name: "Ayush Sheta",
  title: "Software Engineer · IIIT Hyderabad '27",
  description:
    "Portfolio of Ayush Sheta, final-year Computer Science student at IIIT Hyderabad: distributed systems, ML research and products.",
  accentColor: "#1d4ed8",
  social: {
    email: "ayushmsheta@gmail.com",
    linkedin: "https://www.linkedin.com/in/ayush-sheta-91602a286",
    github: "https://github.com/Ayushsheta2005",
  },
  resumes: [
    { label: "SWE Resume", href: "resume/Ayush_Sheta_Resume_SWE.pdf" },
    { label: "ML Resume", href: "resume/Ayush_Sheta_Resume_ML.pdf" },
    { label: "Quant Resume", href: "resume/Ayush_Sheta_Resume_Quant.pdf" },
  ],
  aboutMe:
    "I'm a final-year B.Tech Computer Science student at IIIT Hyderabad (GPA 8.85, Dean's List), graduating in May 2027. I like building software that keeps working when things go wrong: distributed storage, consensus, low-latency C++, and the evaluation and infrastructure behind LLM systems. This summer I interned at Wells Fargo as an AI Summer Analyst and received a full-time offer. I'm also an undergraduate researcher at iREL Lab, a teaching assistant for 1000+ students, a Codeforces Expert, and placed Top 100 of 100,000 in the Amazon ML Challenge 2026. I'm open to software engineering roles starting 2027.",
  skills: [
    "C++",
    "Go",
    "Python",
    "Java",
    "JavaScript / TypeScript",
    "SQL",
    "PostgreSQL",
    "ClickHouse",
    "Redis",
    "Elasticsearch",
    "gRPC",
    "Docker",
    "Linux",
    "PyTorch",
    "Hugging Face",
    "LLMs & RAG",
    "Distributed Systems",
  ],
  projects: [
    {
      name: "Fetal Sonography Reporting Platform",
      description:
        "A web app built for a maternity hospital in Surat: doctors enter ultrasound measurements and get a complete diagnostic PDF report to share on WhatsApp, from any phone with no login. Biometry and Doppler percentile calculations, ISUOG anatomy checklists.",
      link: "https://github.com/Ayushsheta2005/fetal-sonography-app",
      skills: ["React", "FastAPI", "Vercel"],
    },
    {
      name: "Tributary",
      description:
        "Multi-tenant feedback ingestion and LLM classification engine. Postgres message-group queue with leases and a dead-letter queue, ClickHouse analytics, and a fair DRR scheduler that cut small tenants' p99 wait from 115 s to 0.25 s under a 100× noisy neighbour.",
      link: "https://github.com/Ayushsheta2005/tributary",
      skills: ["Go", "PostgreSQL", "ClickHouse", "Claude API"],
    },
    {
      name: "SAHA-AL: PII Anonymization Attack & Defense",
      description:
        "A 120K-record text-anonymization benchmark. My fine-tuned BART model leaks 0.93% of entities vs 33.86% for Microsoft Presidio; a model-inversion attack recovered ~30% of hidden PII, and adversarial hardening cut that to 0.42%.",
      link: "https://github.com/Ayushsheta2005/saha-al-text-anonymization",
      skills: ["PyTorch", "BART", "RoBERTa"],
    },
    {
      name: "Google File System",
      description:
        "Paper-faithful GFS: multi-master leader election, 64 MB chunks, lease-ordered mutations, automatic re-replication, and hand-rolled Reed–Solomon erasure coding that cuts storage overhead from 3× to 1.5×. 188 tests and a deterministic failure simulator.",
      link: "https://github.com/Ayushsheta2005/gfs",
      skills: ["Python", "gRPC", "Protobuf"],
    },
    {
      name: "Dishcovery",
      description:
        "Multi-stage retrieval and ranking for geo-constrained food search: a C++ inverted index (PForDelta, skip lists, Roaring bitmaps), HNSW vectors and H3 geo, fused with RRF and reranked by LambdaMART, measured against Elasticsearch.",
      link: "https://github.com/Ayushsheta2005/dishcovery",
      skills: ["C++20", "Python", "LambdaMART"],
    },
    {
      name: "MarketSim",
      description:
        "C++20 limit order book and matching engine with price-time priority and real market-data replay: ~17M events/s, 58.7 ns average and 97.7 ns p99 per event, with cancels flat at ~30 ns from 5K to 80K resting orders.",
      link: "https://github.com/Ayushsheta2005/marketsim",
      skills: ["C++20", "Benchmarking"],
    },
    {
      name: "Length Generalization in Arithmetic Transformers",
      description:
        "Controlled study of six positional encodings (NoPE, learned, sinusoidal, RoPE, ALiBi, Abacus) in a from-scratch transformer; traced the length-generalization cliff to carry-chain length rather than digit count.",
      link: "https://github.com/Ayushsheta2005/arithmetic-length-generalization",
      skills: ["PyTorch", "Transformers"],
    },
    {
      name: "RaftKV",
      description:
        "Fault-tolerant sharded key-value store on Raft built from scratch: leader election, log replication, linearizable reads and writes, and live shard migration with exactly-once apply across crashes and partitions.",
      link: "https://github.com/Ayushsheta2005/raftkv",
      skills: ["C++", "Raft", "TCP"],
    },
    {
      name: "Market Signal Evaluation",
      description:
        "Rebuilt an old 61%-accuracy stock predictor with purged walk-forward CV, Diebold–Mariano tests and net-of-cost Sharpe. Across 63,461 out-of-fold predictions, no model beat the majority-class baseline.",
      link: "https://github.com/Ayushsheta2005/market-signal-eval",
      skills: ["scikit-learn", "pandas", "SciPy"],
    },
  ],
  experience: [
    {
      company: "Wells Fargo",
      title: "AI Summer Analyst · Full-time offer received",
      dateRange: "May 2026 - Jul 2026",
      bullets: [
        "Designed the evaluation methodology for an agentic code-analysis platform across 1000+ repositories, over a hand-labelled corpus of 150 scenarios",
        "Made LLM output regression-testable before every release, catching 6 quality regressions and cutting false positives from 71% to 34%",
        "Built token-level usage analytics adopted by 5 teams, cutting inference spend by 22%",
      ],
    },
    {
      company: "iREL Lab, IIIT Hyderabad",
      title: "Undergraduate Researcher",
      dateRange: "May 2025 - Present",
      bullets: [
        "Research on budget pacing and bid optimization in online ad auctions under Prof. Anil Nelakanti, with an auction simulator to evaluate strategies",
        "Built an open-source RAG learning middleware of 10+ microservices serving 300+ users",
      ],
    },
    {
      company: "uExcelerate",
      title: "SDE Intern",
      dateRange: "Jan 2025 - May 2025",
      bullets: [
        "Shipped natural-language Slack and Microsoft Teams integrations on a shared Node.js backend with OAuth 2.0",
        "Built idempotent webhook ingestion that stays consistent under retries and duplicate delivery",
      ],
    },
    {
      company: "IIIT Hyderabad",
      title: "Teaching Assistant",
      dateRange: "Aug 2025 - Present",
      bullets: [
        "TA for Data Structures & Algorithms, Probability & Statistics and Discrete Structures across three cohorts of 1000+ students",
      ],
    },
  ],
  education: [
    {
      school: "IIIT Hyderabad",
      degree: "B.Tech in Computer Science and Engineering · GPA 8.85/10",
      dateRange: "2023 - 2027",
      achievements: [
        "Dean's List, Semesters 2 & 3",
        "Top 100 of 100,000 in the Amazon ML Challenge 2026",
        "Codeforces Expert (max 1824) · 4★ CodeChef",
        "ACM India Winter School 2025 on AI & Finance",
      ],
    },
    {
      school: "JEE 2023",
      degree: "Joint Entrance Examination",
      dateRange: "2023",
      achievements: [
        "JEE Main AIR 1216 (99.91 percentile)",
        "JEE Advanced AIR 2596",
      ],
    },
  ],
};
