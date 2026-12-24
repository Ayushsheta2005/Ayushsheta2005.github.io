export const siteConfig = {
  name: "Ayush Sheta",
  title: "Final-year Computer Science at IIIT Hyderabad",
  tagline: "I build software that keeps working when things go wrong.",
  availability: "Open to software engineering roles starting in 2027.",
  url: "https://ayushsheta2005.github.io/",
  description:
    "Portfolio of Ayush Sheta, final-year Computer Science student at IIIT Hyderabad: distributed systems, ML research and products.",
  social: {
    email: "ayushmsheta@gmail.com",
    linkedin: "https://www.linkedin.com/in/ayush-sheta-91602a286",
    github: "https://github.com/Ayushsheta2005",
    codeforces: "https://codeforces.com/profile/Aura_Farmer",
  },
  resumes: [
    { label: "SWE Resume", href: "resume/Ayush_Sheta_Resume_SWE.pdf" },
    { label: "ML Resume", href: "resume/Ayush_Sheta_Resume_ML.pdf" },
    { label: "Quant Resume", href: "resume/Ayush_Sheta_Resume_Quant.pdf" },
  ],
  aboutMe:
    "I like distributed storage, consensus, low-latency C++, and the evaluation and infrastructure behind LLM systems. This summer I interned at Wells Fargo as an AI Summer Analyst and received a full-time offer. I'm also an undergraduate researcher at iREL Lab and a teaching assistant.",
  highlights: [
    { value: "Top 100", label: "of 100,000 in the Amazon ML Challenge 2026" },
    { value: "Expert", label: "on Codeforces, and 4★ on CodeChef" },
    { value: "1000+", label: "students taught across three courses" },
    { value: "8.85/10", label: "GPA, Dean's List in semesters 2 and 3" },
  ],
  skills: [
    { group: "Languages", items: ["C++", "Go", "Python", "Java", "JavaScript", "TypeScript", "SQL"] },
    { group: "Backend", items: ["PostgreSQL", "ClickHouse", "Redis", "Elasticsearch", "gRPC", "Docker", "Linux"] },
    { group: "AI", items: ["PyTorch", "Hugging Face", "LLMs and RAG"] },
  ],
  projects: [
    {
      name: "Tributary",
      figure: "115 s → 0.25 s",
      figureNote: "p99 wait for small customers beside one sending 100× the traffic, measured with a simulated LLM",
      description:
        "Collects customer feedback from Slack, JSON and CSV for many companies at once, and sorts it into topics with an LLM. A Postgres queue with leases and a dead-letter queue feeds ClickHouse, and a fair scheduler stops one noisy customer from slowing the others. Each guarantee has a test or a benchmark behind it.",
      link: "https://github.com/Ayushsheta2005/tributary",
      skills: ["Go", "PostgreSQL", "ClickHouse", "Claude API"],
    },
    {
      name: "Fetal Sonography Reporting Platform",
      short: "Sonography reports",
      figure: "63",
      figureNote: "structures in the anatomy checklist, plus 10 soft markers",
      description:
        "A web app built for a maternity hospital in Surat. Doctors enter ultrasound measurements on a phone or computer and get the finished report as a PDF, with growth percentiles, Doppler reference ranges and charts.",
      skills: ["React", "TypeScript", "FastAPI"],
    },
    {
      name: "Google File System",
      figure: "3× → 1.5×",
      figureNote: "storage for cold chunks, with 6+3 erasure coding",
      description:
        "A course project in Python and gRPC based on the Google File System paper: multiple masters with leader election, 64 MB chunks, lease-ordered writes, automatic re-replication, and hand-written Reed–Solomon coding for cold chunks. 290 tests, plus a deterministic simulator that measures what a failover can lose.",
      link: "https://github.com/Ayushsheta2005/gfs",
      skills: ["Python", "gRPC", "Protobuf"],
    },
    {
      name: "MarketSim",
      figure: "80 tests",
      figureNote: "and clean under the address and undefined-behaviour sanitizers",
      description:
        "A limit order book and matching engine in C++20: price-time priority, partial fills and replay of market data in the LOBSTER format. Orders live in one contiguous pool, so a cancel takes about as long with 80,000 orders waiting as with 5,000.",
      link: "https://github.com/Ayushsheta2005/marketsim",
      skills: ["C++20", "CMake"],
    },
    {
      name: "Dishcovery",
      figure: "3 → 1",
      figureNote: "keyword, vector and location search fused into one ranking",
      description:
        "Search for food delivery, from a misspelled query to a ranked list. I wrote the C++ index core from scratch: compressed postings, skip lists, Roaring bitmaps, HNSW vector search and early termination. Python handles query understanding and a ranking model with 46 features, served across shards.",
      link: "https://github.com/Ayushsheta2005/dishcovery",
      skills: ["C++20", "Python", "LambdaMART"],
    },
    {
      name: "RaftKV",
      figure: "2 layers",
      figureNote: "written on a course framework: Raft, and a key-value store on top",
      description:
        "A course project in C++. I wrote Raft's leader election and log replication, then a replicated key-value store that deduplicates retried requests. The networking, class skeleton and tests come from the dslabs teaching framework.",
      link: "https://github.com/Ayushsheta2005/raftkv",
      skills: ["C++", "Raft"],
    },
    {
      name: "SAHA-AL: Anonymizing Text, Then Attacking It",
      short: "SAHA-AL",
      figure: "0.98%",
      figureNote: "of entities leaked, over 11,699 held-out records",
      description:
        "A study with three classmates on 120,333 synthetic records. We fine-tuned BART to replace names and other personal details, then trained a second model to undo it, which recovered about 29% of them. Hardening against that attack stopped it, but also garbled the text, and the report says so.",
      link: "https://github.com/Ayushsheta2005/saha-al-text-anonymization",
      skills: ["PyTorch", "BART", "RoBERTa"],
    },
    {
      name: "Length Generalization in Arithmetic Transformers",
      short: "Arithmetic transformers",
      figure: "6 digits",
      figureNote: "is as far as a model trained on up to 5 can reliably add",
      description:
        "A 616K-parameter transformer written from scratch, attention included, to study why models fail on longer sums than they trained on. It is near perfect at 6 digits and falls to about 5% by 10. Six positional encodings are implemented behind one interface; the results so far use Abacus.",
      link: "https://github.com/Ayushsheta2005/arithmetic-length-generalization",
      skills: ["PyTorch", "Transformers"],
    },
    {
      name: "Market Signal Evaluation",
      short: "Market signals",
      figure: "0 models",
      figureNote: "beat always guessing the majority class, over 63,461 predictions",
      description:
        "Can daily prices predict tomorrow's direction? I tested 20 stocks from 2010 to 2024 with purged walk-forward validation, Diebold–Mariano tests, trading costs and checks for leaked future data. The answer was no, and the pipeline is built to make that answer hard to fake.",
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
      degree: "B.Tech in Computer Science and Engineering",
      dateRange: "2023 to May 2027",
      achievements: [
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
