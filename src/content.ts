// Everything the site says lives here. Every number must be backed by the project's repository or a résumé.

export const site = {
  name: "Ayush Sheta",
  url: "https://ayushsheta2005.github.io/",
  tagline: "I build software that keeps working when things go wrong.",
  intro: "Final-year Computer Science at IIIT Hyderabad. Open to roles starting in 2027.",
  description:
    "Ayush Sheta, final-year Computer Science at IIIT Hyderabad: distributed systems, machine learning and market data, with the measured result of every project.",
  email: "ayushmsheta@gmail.com",
  github: "https://github.com/Ayushsheta2005",
  linkedin: "https://www.linkedin.com/in/ayush-sheta-91602a286",
  codeforces: "https://codeforces.com/profile/Aura_Farmer",
};

/** A lens is an area a visitor can pick. It sets the line under the name, the demo, the résumé and the projects shown.
 *  Link to one with ?for=swe, ?for=ml or ?for=quant. `projects` is the order of the cards. */
export type LensId = "all" | "swe" | "ml" | "quant";
export type Lens = { id: LensId; label: string; line: string; demo: "raft" | "carry" | "book"; resume: string; projects: string[] };

export const resumes = [
  { id: "swe", label: "Software résumé", href: "resume/Ayush_Sheta_Resume_SWE.pdf" },
  { id: "ml", label: "ML résumé", href: "resume/Ayush_Sheta_Resume_ML.pdf" },
  { id: "quant", label: "Quant résumé", href: "resume/Ayush_Sheta_Resume_Quant.pdf" },
];

export const lenses: Lens[] = [
  {
    id: "all", label: "Everything", line: site.tagline, demo: "raft", resume: "swe",
    projects: ["tickwire", "tributary", "saha-al", "tally", "market-maker", "dishcovery", "raftkv", "arithmetic-transformers", "google-file-system", "marketsim", "market-signals", "sonography-reports"],
  },
  {
    id: "swe", label: "Software", line: "I build storage, queues and payments that survive crashes and retries.", demo: "raft", resume: "swe",
    projects: ["tributary", "tally", "raftkv", "google-file-system", "tickwire", "dishcovery", "marketsim", "sonography-reports"],
  },
  {
    id: "ml", label: "Machine learning", line: "I train models, then try to break the result before anyone else does.", demo: "carry", resume: "ml",
    projects: ["saha-al", "arithmetic-transformers", "dishcovery", "market-signals"],
  },
  {
    id: "quant", label: "Quant", line: "I rebuild order books from raw data and test what trading would earn.", demo: "book", resume: "quant",
    projects: ["market-maker", "tickwire", "market-signals", "marketsim"],
  },
];

/** `hot` marks the result a chart is about. It gets the accent colour, everything else stays grey. */
export type Chart = { title: string; note: string } & (
  | { kind: "bars"; rows: { label: string; value: number; text: string; hot?: boolean }[] }
  | { kind: "dots"; min: number; max: number; rows: { label: string; value: number; text: string; hot?: boolean }[] }
  | { kind: "range"; min: number; max: number; zero: string; rows: { label: string; value: number; err: number }[] }
  | { kind: "pairs"; max: number; unit: string; names: [string, string]; rows: { label: string; from: number; to: number }[] }
  | { kind: "line"; x: string[]; at?: number[]; xName: string; show: number[]; min: number; max: number; ticks: number[]; unit: string; series: { name: string; values: number[]; hot?: boolean }[] }
  | { kind: "blocks"; rows: { label: string; total: number; data: number; hot?: boolean }[] }
  | { kind: "steps"; rows: { who: string; does: string }[] }
);

export type Project = {
  slug: string; name: string; short?: string; kind: string; finding: string; stack: string[]; code?: string; credit?: string;
  chart: Chart; problem: string; how: string[]; checked?: string[]; limits: string[];
};

const repo = (name: string) => `${site.github}/${name}`;

// Median weight of a baby in grams, from the formula in the sonography app.
const weeks = Array.from({ length: 19 }, (_, i) => 22 + i);
const weight = weeks.map((w) => {
  const e = w * 7 - 199;
  return Math.round(10 ** (3.0893 + 0.00835 * e - 0.00002965 * e ** 2 - 0.00000006062 * e ** 3));
});

export const projects: Project[] = [
  {
    slug: "tickwire",
    name: "Tickwire",
    kind: "NASDAQ feed handler",
    finding: "Keeps an exact order book on a network that loses, repeats and reorders packets. After 340 million real NASDAQ messages, all 1,674,326 live orders matched an independent rebuild.",
    stack: ["C++20", "UDP multicast", "Lock-free queue"],
    code: repo("tickwire"),
    chart: {
      kind: "bars",
      title: "Seconds the book was unusable in a 10 s run, with 1% of packets lost",
      note: "1 million messages at 100,000 a second, joined live. Exchange simulator and handler on one Apple M5 laptop.",
      rows: [
        { label: "One line", value: 10.15, text: "10.15 s" },
        { label: "Two lines", value: 6.46, text: "6.46 s" },
        { label: "One line, with resends", value: 0, text: "0 s", hot: true },
        { label: "Two lines, with resends", value: 0, text: "0 s", hot: true },
      ],
    },
    problem: "An exchange announces every order over a network that may drop packets. A book with one missing cancel looks fine and is wrong, so a gap has to be noticed and healed, never ignored.",
    how: [
      "Waits 50 µs for the same message on the second line, which heals most gaps.",
      "Asks for the missing range again, with doubling timeouts and at most 32 open requests.",
      "If that fails, marks the book stale, keeps buffering, loads a full snapshot and replays the buffer on top.",
      "One thread receives and hands messages to the book thread through a lock-free ring.",
    ],
    checked: [
      "Every live run ends by rebuilding the book from the file with a different data structure and comparing every order, down to its place in the queue.",
      "Thousands of seeded simulations compare the book with a simple reference after every message.",
      "I planted ten realistic bugs, one at a time. All ten were caught.",
    ],
    limits: [
      "Latency is measured on macOS only. The median from packet to updated book is 1.25 µs, but the p99.9 is above 7 ms and not explained yet.",
      "It ran over loopback, not over a real network card or switch.",
      "One gap holds back every symbol, because the protocol has a single sequence.",
    ],
  },
  {
    slug: "tributary",
    name: "Tributary",
    kind: "Multi-tenant feedback pipeline",
    finding: "Takes in customer feedback for many companies at once and sorts it with an LLM, without letting one noisy company slow down the rest.",
    stack: ["Go", "PostgreSQL", "ClickHouse", "Claude API"],
    code: repo("tributary"),
    chart: {
      kind: "line",
      title: "p99 wait of small companies while one sends 100× the traffic",
      note: "Nine small companies and a simulated LLM, one run per point. Over five runs of the longest burst, the medians are 114.5 s and 0.25 s.",
      x: ["30 s", "60 s", "110 s"], at: [30, 60, 110], xName: "Length of the burst", show: [0, 1, 2],
      min: 0, max: 120, ticks: [0, 60, 120], unit: " s",
      series: [
        { name: "First come, first served", values: [30.2, 60.9, 116.6] },
        { name: "Fair scheduler", values: [0.26, 0.23, 0.24], hot: true },
      ],
    },
    problem: "If every company's feedback waits in one line, a single company sending 100 times the traffic makes everyone wait. And when messages are retried, reordered or delivered twice, the stored records still have to end up right.",
    how: [
      "A Postgres queue with leases, ordering per record and a dead-letter queue. A message is applied and acknowledged in one transaction.",
      "A version guard and tombstones: records reach the same state in any order, and a late write never undoes a delete.",
      "A deficit round-robin scheduler shares the LLM between companies by tokens, with a cache and a budget for each.",
      "Finished rows are copied to ClickHouse for analytics, and can be rebuilt from Postgres.",
    ],
    checked: [
      "A test with random histories, duplicates and injected crashes requires both databases to equal a reference model. Turning off the version guard makes it fail.",
      "Applying 50,000 queued messages runs at 3,800 a second with one worker and 20,100 with sixteen.",
      "An independent review found 12 defects. All are fixed.",
    ],
    limits: [
      "The LLM in the benchmark is simulated, and I have not published results with the real one.",
      "Fairness costs 5.4% of throughput, because small batches pay the fixed latency more often.",
      "Queue and records share one Postgres server, which caps throughput.",
    ],
  },
  {
    slug: "tally",
    name: "Tally",
    kind: "Payments ledger API",
    finding: "Stays correct when clients retry, the card processor times out and the server dies halfway through a request.",
    stack: ["Java 21", "Spring Boot", "PostgreSQL"],
    code: repo("tally"),
    chart: {
      kind: "bars",
      title: "A retry storm: many requests, one charge per payment",
      note: "The simulated card processor dropped 15% of its replies, failed 5% and timed out on 2%. Its total matched the ledger to the cent.",
      rows: [
        { label: "Requests sent", value: 14639, text: "14,639" },
        { label: "Payments intended", value: 4501, text: "4,501" },
        { label: "Payments charged", value: 4501, text: "4,501", hot: true },
      ],
    },
    problem: "A payment request that times out may or may not have charged the card. Retry blindly and the customer pays twice. Give up and money goes missing from the books.",
    how: [
      "Idempotency keys store the final response, so a repeated request gets the same answer. The same key with a different body is refused.",
      "Each request runs in atomic phases with recovery points, and resumes from the last one after a crash.",
      "Double-entry postings must sum to zero in every currency. The app checks it, and a database trigger checks it again at commit.",
      "A reconciler settles charges the processor left unclear, and an outbox sends signed webhooks.",
    ],
    checked: [
      "I killed the server with kill -9 twelve times under load: 7,366 payment keys, 7,366 charges, equal totals.",
      "99 tests, with a crash injected at every phase boundary.",
      "I switched off 28 safety mechanisms one at a time. The tests noticed 27, and the last one is redundant.",
    ],
    limits: [
      "The card processor is a simulator, not a real one.",
      "Everything ran on one laptop: 300 payments a second, with a p95 of 85 ms.",
      "19 defects turned up after the code first worked, a deadlock among them. Each is logged with its fix.",
    ],
  },
  {
    slug: "market-maker",
    name: "Who Pays the Market Maker?",
    short: "Who pays the market maker?",
    kind: "Study of a full NASDAQ day",
    finding: "Resting orders in tight-spread stocks earn the spread, then lose it within about 10 milliseconds as the price moves against them.",
    stack: ["C++20", "Python", "SciPy"],
    code: repo("maker-pnl"),
    chart: {
      kind: "line",
      title: "Cents a share left after a fill, as time passes",
      note: "The 14 names with the tightest spreads, real displayed orders, before the exchange's rebate. One day: 30 January 2019.",
      x: ["0", "10 µs", "100 µs", "1 ms", "10 ms", "100 ms", "1 s", "10 s", "1 min", "5 min"], xName: "Time since the fill", show: [0, 2, 4, 6, 9],
      min: -0.3, max: 0.3, ticks: [-0.3, 0, 0.3], unit: "¢",
      series: [{ name: "Left per share", values: [0.216, 0.208, 0.083, -0.134, -0.229, -0.253, -0.267, -0.255, -0.218, -0.279], hot: true }],
    },
    problem: "Market makers are said to earn the spread. The question is how much of it they keep once the price reacts, and who takes the rest.",
    how: [
      "Streams an 11 GB file with every NASDAQ order of the day through a fixed 8 MB buffer, and picks 42 symbols from the first half hour only.",
      "Rebuilds each book order by order and records the price at ten horizons after every real fill.",
      "Runs 24 simulated market makers on the same pass: four fill rules and six delays.",
      "Splits profit into spread, price moves, inventory and rebate in whole units of money, so the parts always add up.",
    ],
    checked: [
      "I fixed 11 hypotheses before the run and corrected for testing that many. Three held.",
      "A separate, simple order book in Python agreed on all 989,213 trades compared.",
      "I broke the engine on purpose in 11 ways and planted two look-ahead bugs. All were caught.",
    ],
    limits: [
      "It is one day, and a day with a Federal Reserve decision. It measures that day and proves no law.",
      "The simulated market maker lost $31,000 in total, rebate included.",
      "A score can rank bad fills in advance (AUC 0.62), but I could not show that trading on it makes money.",
    ],
  },
  {
    slug: "saha-al",
    name: "SAHA-AL",
    kind: "Text anonymization, and attacks on it",
    finding: "Models that swap the names and numbers in a text for fake ones, and an attacker trained to get the real ones back.",
    stack: ["PyTorch", "BART", "RoBERTa"],
    code: repo("saha-al-text-anonymization"),
    credit: "Course project with three classmates. The later audit is mine.",
    chart: {
      kind: "pairs",
      title: "Personal details leaked, with and without a loss that punishes copying",
      note: "Share of 30,133 details in 11,699 records the models had not seen, one run each. It helped four models and hurt the smallest.",
      max: 5, unit: "%", names: ["Plain training", "With the new loss"],
      rows: [
        { label: "BART-base", from: 1.62, to: 0.98 },
        { label: "Flan-T5-small", from: 1.96, to: 1.1 },
        { label: "DistilBART", from: 2.23, to: 1.29 },
        { label: "T5-small", from: 2.43, to: 1.51 },
        { label: "T5-efficient-tiny", from: 2.99, to: 4.29 },
      ],
    },
    problem: "Taking the names out of a text is not enough if the rest gives them away. This project replaces them with realistic fakes, then measures how much an attacker can still recover.",
    how: [
      "120,333 sentence pairs, with a frozen test set that every model shares.",
      "Five rewriting models, and a pipeline that masks details and fills the gaps.",
      "A loss that punishes the model for repeating the original word.",
      "An attacker trained on the model's own output, and a defence trained against that attacker.",
    ],
    checked: [
      "I audited every number of the first write-up against the code and the logs, and withdrew the ones that did not hold up.",
      "I repeated the defence test with an attacker that is allowed to retrain. The original test had kept it frozen.",
    ],
    limits: [
      "The attacker recovered about 29% of the details it was tested on. Part of that may be names it had memorised.",
      "The defence cut that to 0.42%, but only against the frozen attacker. In a small replica, most of the protection was gone once the attacker retrained.",
      "The defence also damages ordinary text: 4.9% of records lose more than half of their other words.",
    ],
  },
  {
    slug: "dishcovery",
    name: "Dishcovery",
    kind: "Search engine for food delivery",
    finding: "From a misspelled query to a ranked list of dishes that can reach you now, on an index engine I wrote from scratch in C++.",
    stack: ["C++20", "Python", "HNSW", "LambdaMART"],
    code: repo("dishcovery"),
    chart: {
      kind: "dots",
      title: "Ranking quality of each stage (NDCG@10, higher is better)",
      note: "479 real product searches judged by people, from the public WANDS set. It covers furniture and home goods, not food.",
      min: 0.64, max: 0.78,
      rows: [
        { label: "Meaning (vectors)", value: 0.662, text: "0.662" },
        { label: "Keywords (BM25)", value: 0.723, text: "0.723" },
        { label: "Both, fused", value: 0.737, text: "0.737" },
        { label: "Fused, learned ranking", value: 0.761, text: "0.761", hot: true },
      ],
    },
    problem: "“Cheap vegan near me open now” has to be understood, limited to restaurants that are open and deliver to you, matched by words and by meaning, and then ranked, all in a few milliseconds.",
    how: [
      "The engine has compressed postings with skip lists, Roaring bitmaps, background merges, HNSW vector search and autocomplete.",
      "Query understanding corrects “biriyani”, splits “chickenbiryani” and turns “open now” into a filter.",
      "Keyword, vector and delivery-zone results are fused, then ranked by a model with 46 features.",
      "Shards have replicas, and a slow one gets a backup request. A new dish is searchable in about 0.2 s.",
    ],
    checked: [
      "118 C++ and 44 Python tests, plus builds for the address and thread sanitizers.",
      "The learned ranking beats both keywords and fusion (p < 0.001), cross-validated over queries.",
      "Vector search finds 99.85% of the true top 100 in 0.15 ms on average, over 100,000 vectors.",
    ],
    limits: [
      "Ranking is not measured on food, and I have not run the comparison with Elasticsearch yet.",
      "The Python gateway is the bottleneck. The engine serves 400 queries a second at a p99 of 38 ms, the whole system only 10 to 20.",
      "The speed tests use synthetic menus, which compress better than real ones.",
    ],
  },
  {
    slug: "raftkv",
    name: "RaftKV",
    kind: "Sharded key-value store",
    finding: "Five servers agree on every write through Raft. Data moves between groups while clients keep writing, and a retried write still counts once.",
    stack: ["C++", "Raft"],
    code: repo("raftkv"),
    credit: "Course project on the dslabs framework, which provides the RPC layer, the server setup and the course tests.",
    chart: {
      kind: "steps",
      title: "How a shard moves from group A to group B",
      note: "Each step is an entry in a replicated log and is retried until it succeeds, so either group can crash at any point.",
      rows: [
        { who: "A", does: "freezes the shard" },
        { who: "B", does: "copies it and starts serving" },
        { who: "A", does: "deletes its copy" },
        { who: "B", does: "marks the move as done" },
      ],
    },
    problem: "One server that dies takes its data with it. Several copies solve that only if they never disagree, not even while a server crashes, the network splits or data moves from one group to another.",
    how: [
      "A group elects a leader. A write commits once three of its five servers have it on disk.",
      "Reads go through the log as well, so a leader that was cut off can never return old data.",
      "A shard master decides which group owns what, and groups hand shards over in four logged steps.",
      "Servers remember each client's last write and skip a repeat, even after its shard has moved.",
    ],
    checked: [
      "All 26 course tests and nine fault tests pass.",
      "Client histories recorded during crashes, splits and moves are checked for linearizability.",
      "Acknowledged writes survive killing the whole process.",
    ],
    limits: [
      "There are no snapshots, so the log keeps growing and a restart replays all of it.",
      "The five servers of a group are fixed.",
      "All tests run on one machine and simulate the network splits.",
    ],
  },
  {
    slug: "arithmetic-transformers",
    name: "Length Generalization in Arithmetic Transformers",
    short: "Arithmetic transformers",
    kind: "Study of a small transformer",
    finding: "Trained on sums of up to 5 digits, it gets 6 digits right for free, then falls off a cliff. The cause is long runs of carries.",
    stack: ["PyTorch"],
    code: repo("arithmetic-length-generalization"),
    chart: {
      kind: "line",
      title: "Sums answered fully right, by number of digits",
      note: "616,000 parameters, about four minutes of training on a CPU, one seed. Training stopped at 5 digits.",
      x: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], xName: "Digits in each number", show: [0, 2, 4, 6, 9],
      min: 0, max: 100, ticks: [0, 50, 100], unit: "%",
      series: [{ name: "Fully right", values: [100, 100, 100, 100, 100, 100, 43.8, 28.1, 6.2, 5.5], hot: true }],
    },
    problem: "Models that add perfectly at the lengths they were trained on tend to collapse one digit further. The question is what they learned in place of addition.",
    how: [
      "Attention, positions and the training loop are written from scratch in PyTorch.",
      "Six ways to encode positions sit behind one interface, and answers can be written in either digit order.",
      "Every sum is labelled with its longest run of carries, so accuracy can be split by real difficulty.",
    ],
    checked: [
      "Test sums never overlap with training sums.",
      "Only a fully right answer counts. Judged digit by digit, the same model looks 81% right while it gets 62% of the longer sums wrong.",
      "On sums of 6 to 10 digits, accuracy falls from 65% with no carries to zero at runs of nine or more.",
    ],
    limits: [
      "These results come from one setup, with Abacus positions, and one seed.",
      "The full comparison takes 36 runs and has not been done, so I make no claim about which encoding is best.",
    ],
  },
  {
    slug: "google-file-system",
    name: "Google File System",
    kind: "Distributed storage",
    finding: "The ideas of the GFS paper in Python: several masters, leased writes, automatic repair, and erasure coding that halves what cold data takes to store.",
    stack: ["Python", "gRPC", "Protobuf"],
    code: repo("gfs"),
    credit: "Course project. The base system came from GitHub user aditya-11-gaur. I added the operation log, repair, erasure coding, the simulator and the tests.",
    chart: {
      kind: "blocks",
      title: "Blocks on disk to keep six blocks of data safe",
      note: "With erasure coding, any three of the nine blocks can be lost.",
      rows: [
        { label: "Three copies", total: 18, data: 6 },
        { label: "Erasure coding, 6 + 3", total: 9, data: 6, hot: true },
      ],
    },
    problem: "Files spread over many cheap machines have to stay readable while those machines fail, without a person stepping in.",
    how: [
      "Files are cut into 64 MiB chunks on three servers each, and copied again when a server dies.",
      "Several masters elect a leader, which writes its operation log to disk before it answers.",
      "A leased primary orders the writes, and version numbers shut out a primary that was replaced.",
      "Hand-written Reed–Solomon coding turns cold chunks into six data and three parity blocks.",
    ],
    checked: [
      "A deterministic simulator injects faults into the election and lease protocol, and any failure can be replayed.",
      "Unit tests, and tests that start real clusters. The fast ones run on every push.",
    ],
    limits: [
      "Masters do not share a replicated log, so a change confirmed just before a crash can be lost when another master takes over.",
      "Checksums are not verified on read.",
      "There is no authentication.",
    ],
  },
  {
    slug: "marketsim",
    name: "MarketSim",
    kind: "Order book and matching engine",
    finding: "Handles about 17 million events a second, and cancels as fast with 80,000 orders waiting as with 5,000.",
    stack: ["C++20", "CMake"],
    code: repo("marketsim"),
    chart: {
      kind: "line",
      title: "Nanoseconds to cancel an order, by orders waiting",
      note: "Release build on one Apple laptop, five trials after a warm-up.",
      x: ["5,000", "10,000", "20,000", "40,000", "80,000"], xName: "Orders waiting in the book", show: [0, 2, 4],
      min: 0, max: 60, ticks: [0, 30, 60], unit: " ns",
      series: [{ name: "Time to cancel", values: [30.4, 27.5, 29.8, 28.5, 31.4], hot: true }],
    },
    problem: "Most orders on an exchange are cancelled, so a book that searches for the order to cancel gets slower exactly when it is busiest.",
    how: [
      "All orders live in one block of memory, and each price is a linked list of positions in it. Nothing is allocated per order.",
      "Matching goes by price, then by time, with partial fills.",
      "It replays real market data in the LOBSTER format.",
    ],
    checked: [
      "On a real sample of Apple stock, 295,828 book changes matched the reference exactly.",
      "Tests cover partial fills, cancels at every place in the queue and reuse of freed slots.",
      "The laptop's clock ticks every 42 ns, slower than one operation, so I time batches of 128 events.",
    ],
    limits: [
      "The percentiles, 51 ns at the median and 98 ns at p99, are for batches of 128 events and not for single ones.",
      "It measures the engine only. There is no trading strategy in it.",
    ],
  },
  {
    slug: "market-signals",
    name: "Market Signal Evaluation",
    short: "Market signals",
    kind: "Study of daily stock forecasts",
    finding: "Can past prices tell whether a stock rises tomorrow? Not that this test could detect: always saying “up” beat every model.",
    stack: ["scikit-learn", "pandas", "SciPy"],
    code: repo("market-signal-eval"),
    chart: {
      kind: "range",
      title: "Accuracy compared with always saying “up”, in points",
      note: "62,994 forecasts for 20 large US stocks, 2012 to 2024. The bars show 95% intervals.",
      min: -2.5, max: 0.5, zero: "Always “up”",
      rows: [
        { label: "Logistic, all stocks", value: -0.13, err: 0.48 },
        { label: "Trees, all stocks", value: -0.21, err: 0.51 },
        { label: "Logistic, per stock", value: -1.09, err: 0.71 },
        { label: "Trees, per stock", value: -1.58, err: 0.8 },
      ],
    },
    problem: "Many projects report that a model predicts stock moves. I wanted a test that is hard to fool, by leaked future data, by lucky splits or by me.",
    how: [
      "Six walk-forward tests cut on dates. Training rows whose answer reaches into the test period are removed.",
      "Errors are grouped by day, because twenty stocks on one day move together.",
      "A portfolio test that charges trading costs on every change.",
    ],
    checked: [
      "With a planted hint that is right 52% of the time, the ranking test notices in 86% of trials. The experiment is not blind.",
      "Changing future prices must not change any past feature. That is tested on every stock.",
      "The first version made mistakes, such as treating rows as independent. The README lists each one beside its fix.",
    ],
    limits: [
      "It uses prices and volume only. News was not tested.",
      "The 20 companies are large today, which flatters always buying.",
      "Smaller signals, the realistic kind, would usually be missed.",
    ],
  },
  {
    slug: "sonography-reports",
    name: "Fetal Sonography Reports",
    short: "Sonography reports",
    kind: "Web app for a maternity hospital",
    finding: "Built for a hospital in Surat. Doctors enter ultrasound measurements on a phone or computer and get the finished report as a PDF.",
    stack: ["React", "TypeScript", "FastAPI"],
    chart: {
      kind: "line",
      title: "Median weight of a baby before birth, in grams",
      note: "The reference curve, drawn with the formula the app uses. It is not patient data.",
      x: weeks.map(String), xName: "Week of pregnancy", show: [0, 6, 12, 18],
      min: 0, max: 4500, ticks: [0, 2000, 4000], unit: " g",
      series: [{ name: "Median weight", values: weight, hot: true }],
    },
    problem: "After a scan, a doctor has a page of measurements and still has to look up percentiles, draw charts and write the report by hand.",
    how: [
      "Works out growth percentiles, Doppler ranges and the estimated weight from the measurements.",
      "Guides the doctor through the anatomy checklist and ten soft markers.",
      "Draws growth charts in the browser, and again as sharp vector charts in the PDF.",
      "Shows a returning patient's earlier visits on the same chart.",
    ],
    limits: ["Doctors type the values in. The app does not read them from the ultrasound machine."],
  },
];

export const jobs = [
  {
    where: "Wells Fargo", what: "AI Summer Analyst", when: "May to Jul 2026", note: "Full-time offer received",
    figure: "71% → 34%", figureNote: "false positives, with a second model pass that checks each finding",
    points: [
      "Designed how to evaluate an agent that analyses code across 1,000+ repositories, on 150 scenarios labelled by hand.",
      "Made its output testable before every release, which caught 6 drops in quality.",
      "Built usage analytics that 5 teams adopted, cutting model costs by 22%.",
    ],
  },
  {
    where: "iREL Lab, IIIT Hyderabad", what: "Undergraduate researcher", when: "May 2025 to now", note: "Thesis with Prof. Anil Nelakanti",
    figure: "100K", figureNote: "products in our simulator of an ad marketplace",
    points: [
      "Research how advertisers should pace a budget in online auctions, comparing learned bidding agents with classical control.",
      "Co-built the simulator, with auctions, search and budgeted bidders.",
      "Built an open-source learning platform on retrieval-augmented LLMs: 10+ services, 300+ users.",
    ],
  },
  {
    where: "uExcelerate", what: "Software engineering intern", when: "Jan to May 2025",
    figure: "2 apps", figureNote: "Slack and Microsoft Teams, in production on one shared backend",
    points: [
      "Shipped integrations that understand plain-language requests for scheduling and tasks.",
      "Built OAuth 2.0 sign-in and webhooks that stay consistent when a platform retries or delivers twice.",
    ],
  },
  {
    where: "IIIT Hyderabad", what: "Teaching assistant", when: "Aug 2025 to now",
    figure: "1,000+", figureNote: "students over three semesters",
    points: ["Data Structures and Algorithms, Probability and Statistics, and Discrete Structures: tutorials, assignments and grading."],
  },
];

/** Each skill points to where it was used: a project slug, or the name of a job. */
export const skills: { group: string; items: [string, string[]][] }[] = [
  {
    group: "Languages",
    items: [
      ["C++", ["tickwire", "marketsim", "dishcovery", "raftkv", "market-maker"]],
      ["Python", ["dishcovery", "google-file-system", "saha-al", "market-signals"]],
      ["Go", ["tributary"]],
      ["Java", ["tally"]],
      ["SQL", ["tributary", "tally"]],
      ["TypeScript, JavaScript", ["sonography-reports", "uExcelerate"]],
    ],
  },
  {
    group: "Systems",
    items: [
      ["Replication and consensus", ["raftkv", "google-file-system"]],
      ["Queues and safe retries", ["tributary", "tally", "uExcelerate"]],
      ["Low-latency code", ["tickwire", "marketsim"]],
      ["PostgreSQL, ClickHouse", ["tributary", "tally"]],
      ["gRPC and Protobuf", ["google-file-system", "tributary"]],
    ],
  },
  {
    group: "Machine learning",
    items: [
      ["PyTorch", ["saha-al", "arithmetic-transformers"]],
      ["Search and ranking", ["dishcovery"]],
      ["Evaluating LLMs", ["Wells Fargo"]],
      ["Retrieval-augmented LLMs", ["iREL Lab, IIIT Hyderabad"]],
      ["Adversarial testing", ["saha-al"]],
    ],
  },
  {
    group: "Markets and statistics",
    items: [
      ["Order books", ["tickwire", "marketsim", "market-maker"]],
      ["NASDAQ ITCH data", ["tickwire", "market-maker"]],
      ["Backtesting without leaks", ["market-signals", "market-maker"]],
      ["Hypothesis testing", ["market-maker", "market-signals", "dishcovery"]],
    ],
  },
];

export const records = [
  { value: "Top 100", label: "of 100,000 in the Amazon ML Challenge 2026" },
  { value: "1901", label: "peak on Codeforces, Candidate Master", href: site.codeforces },
  { value: "1216", label: "all-India rank in JEE Main 2023, and 2596 in JEE Advanced" },
  { value: "8.85", label: "GPA out of 10, B.Tech in Computer Science, IIIT Hyderabad, 2023 to 2027. Dean's List twice" },
];

export const find = (slug: string) => projects.find((p) => p.slug === slug)!;
