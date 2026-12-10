window.BOOSTER_QUIZ_DATA = {
  level: "Higher",
  badgeText: "QUALIFICATIONS SCOTLAND · HIGHER (SCQF LEVEL 6)",
  title: "🚀 Grade Booster & Exam Trap Fixer",
  subtitle: "Turn 0-Mark Higher Traps into Grade A Marks!",

  bannedWords: [
    {
      id: "bw-money",
      badge: "BANNED WORD 1",
      word: "\"Money\"",
      trapExample: "\"It costs a lot of money / makes more money\" = 0 marks",
      winnerTitle: "Use Precise Higher Finance Terms!",
      replacements: ["Profit for the Year", "Sales Revenue", "Share Capital / Equity", "Liquidity / Working Capital", "Operating Expenses", "Return on Equity"],
      winnerExample: "Instead of \"makes more money\", write: \"Economies of scale reduce unit costs, improving the gross profit ratio and profit for the year.\"",
      sqaTip: "Higher SQA markers will NOT credit 'money'. Specify capital, cash flow, liquidity, sales revenue, operating expenses, or profit."
    },
    {
      id: "bw-people",
      badge: "BANNED WORD 2",
      word: "\"People\"",
      trapExample: "\"More people will buy it / people work harder\" = 0 marks",
      winnerTitle: "Name the Exact Stakeholder!",
      replacements: ["Consumers / Target Market", "Employees / Workforce", "Shareholders / Institutional Investors", "Senior Management", "Trade Unions", "Suppliers"],
      winnerExample: "Instead of \"people work harder\", write: \"Empowering employees boosts intrinsic motivation and labour productivity, reducing staff turnover.\"",
      sqaTip: "Precision matters at Higher level — identify the exact internal or external stakeholder group every time."
    },
    {
      id: "bw-affects",
      badge: "BANNED WORD 3",
      word: "\"Affects the business\"",
      trapExample: "\"This will affect the business / is good for the company\" = 0 marks",
      winnerTitle: "Develop the Exact Strategic Impact!",
      replacements: ["Erodes market share", "Improves competitive advantage", "Strains short-term liquidity", "Risks hostile takeover", "Damages corporate reputation", "Increases unit costs"],
      winnerExample: "Instead of \"rising interest rates affect the business\", write: \"Higher interest rates increase loan repayment costs and reduce consumer disposable income, lowering sales revenue.\"",
      sqaTip: "State the direction AND the business outcome — then chain a second consequence for Higher development marks!"
    },
    {
      id: "bw-better",
      badge: "BANNED PHRASE 4",
      word: "\"Better / Cheaper / Faster\"",
      trapExample: "\"It makes production better, cheaper and faster\" = 0 marks",
      winnerTitle: "Use SCQF Level 6 Terminology!",
      replacements: ["Achieves economies of scale", "Reduces defect rates & scrap", "Enhances product quality", "Shortens lead times", "Increases labour productivity", "Builds brand loyalty"],
      winnerExample: "Instead of \"makes it cheaper\", write: \"Bulk buying achieves purchasing economies of scale, lowering unit costs and allowing competitive pricing.\"",
      sqaTip: "Higher markers expect precise business terminology rather than everyday adjectives like 'better' or 'cheaper'."
    }
  ],

  commandRules: [
    {
      id: "cmd-identify",
      num: "1",
      tag: "IDENTIFY / STATE / NAME",
      color: "#0ea5e9",
      summary: "Quickest marks in the paper!",
      rule: "Don't waste exam time writing essays! Give a crisp 2–4 word bullet point per mark (e.g. • Horizontal integration). 2 marks = 2 distinct points.",
      starter: "• [Point 1]\n• [Point 2]",
      example: "Q: Identify 2 methods of external growth. (2) → • Horizontal integration  • Backward vertical integration"
    },
    {
      id: "cmd-describe",
      num: "2",
      tag: "DESCRIBE",
      color: "#8b5cf6",
      summary: "Paint a detailed Higher-level picture",
      rule: "Write full, accurate sentences explaining how a concept, structure, or strategy works. For 3–4 marks, provide 3–4 distinct descriptive points (or clearly developed points).",
      starter: "[Concept/Method] involves… where…",
      example: "Q: Describe a matrix organisational structure. (3) → Staff from different functional departments are grouped into cross-functional project teams (1). Each employee reports to two managers — their functional manager and project manager (1). Once the project completes, staff return to their department or join a new project (1)."
    },
    {
      id: "cmd-explain",
      num: "3",
      tag: "EXPLAIN",
      color: "#eab308",
      summary: "Cause + Effect + Development chain",
      rule: "Link a clear business point to its consequence using 'which means that…', 'leading to…', or 'therefore…'. At Higher, push points one step further for development marks!",
      starter: "[Point], which means that [impact], leading to [strategic consequence].",
      example: "Q: Explain the benefits of Kaizen. (2) → Small continuous improvements suggested by workers eliminate waste on the production line (1), which lowers unit costs and increases profit margins (1 dev)."
    },
    {
      id: "cmd-justify",
      num: "4",
      tag: "JUSTIFY",
      color: "#10b981",
      summary: "Give strong reasons WHY this choice fits!",
      rule: "Make a clear business case explaining why a strategy/source/method is suitable (linked to the case study context in Section 1!) and what strategic advantage it delivers.",
      starter: "Using [strategy] is justified because… which enables the organisation to…",
      example: "Q: Justify using a rights issue to fund expansion. (2) → A rights issue raises large permanent share capital from existing shareholders without paying interest (1), preserving cash flow while keeping ownership within existing shareholders (1)."
    },
    {
      id: "cmd-compare",
      num: "5",
      tag: "COMPARE / DISTINGUISH",
      color: "#ec4899",
      summary: "Put BOTH sides in the SAME sentence!",
      rule: "Use 'whereas' / 'on the other hand' for differences and 'both' for similarities in ONE sentence. Two separate sentences without a linking word = 0 marks!",
      starter: "Both [A] and [B]… / [A] …, whereas [B] …",
      example: "Q: Compare a Plc and an Ltd. (2) → Both offer limited liability protecting shareholders' personal assets (1). A Plc can float shares publicly on the Stock Exchange to raise vast capital, whereas an Ltd can only sell shares privately (1)."
    },
    {
      id: "cmd-discuss",
      num: "6",
      tag: "DISCUSS",
      color: "#f97316",
      summary: "Balanced argument — BOTH sides developed!",
      rule: "Present both advantages AND disadvantages (or arguments for and against), developing each point with clear impact on the organisation. One-sided answers lose top marks!",
      starter: "One advantage is…, leading to… However, a drawback is…, which could result in…",
      example: "Q: Discuss delayering an organisation. (2) → Removing middle management reduces salary overheads and speeds up communication (1). However, remaining managers face wider spans of control, which can increase workload and stress (1)."
    }
  ],

  topicTraps: {
    "Understanding Business": [
      {
        id: "hub-1",
        trapTitle: "\"A Plc is in the public sector because it says Public\"",
        trapDetail: "Classic Higher trap! A Public Limited Company is in the PRIVATE sector.",
        winnerTitle: "Plc = Private Sector (Listed on Stock Exchange)",
        winnerDetail: "A Plc is owned by private/institutional shareholders who trade shares publicly on the Stock Exchange. It can raise huge capital, but faces risk of hostile takeover and divorce of ownership and control."
      },
      {
        id: "hub-2",
        trapTitle: "\"Horizontal integration means buying a supplier\"",
        trapDetail: "Mixing up horizontal and vertical integration costs easy 3–4 mark questions!",
        winnerTitle: "Horizontal = Rival · Vertical = Supplier/Retailer",
        winnerDetail: "Horizontal integration merges with/takes over a competitor at the SAME stage of production (removes rival, gains market share & economies of scale). Backward vertical = acquires a supplier; Forward vertical = acquires a retailer/distributor."
      },
      {
        id: "hub-3",
        trapTitle: "\"Delayering means firing factory workers\"",
        trapDetail: "Inaccurate! Delayering specifically targets layers of hierarchy.",
        winnerTitle: "Delayering = Removing Middle Management!",
        winnerDetail: "Delayering removes layers of middle management to flatten the hierarchy — cutting salary costs and shortening the chain of command, but widening spans of control and reducing promotion prospects."
      },
      {
        id: "hub-4",
        trapTitle: "\"Multinationals only bring benefits to host countries\"",
        trapDetail: "Too one-sided for Higher 'Discuss' questions!",
        winnerTitle: "Balance Both Sides (Inward Investment vs Repatriated Profits)",
        winnerDetail: "MNCs create jobs, bring inward investment, tax revenue, and new technology to host countries — HOWEVER, profits are often repatriated to the home country, local rivals may be forced out, and jobs offered may be low-skilled."
      }
    ],
    "Management of Marketing": [
      {
        id: "hmk-1",
        trapTitle: "\"A Cash Cow has high market growth\"",
        trapDetail: "Wrong quadrant of the Boston Matrix!",
        winnerTitle: "Cash Cow = HIGH Share, LOW Growth!",
        winnerDetail: "Star = high growth, high share. Cash Cow = low growth, high share (generates steady surplus cash to fund Problem Children/Stars). Problem Child (Question Mark) = high growth, low share. Dog = low growth, low share."
      },
      {
        id: "hmk-2",
        trapTitle: "\"The Extended Marketing Mix only has 4Ps\"",
        trapDetail: "That's National 5! Higher requires the 7Ps for service businesses.",
        winnerTitle: "Add People, Process & Physical Evidence!",
        winnerDetail: "Higher Extended Marketing Mix (7Ps) adds: People (trained, courteous staff), Process (smooth booking/delivery systems), and Physical Evidence (clean premises, website design, uniforms, packaging)."
      },
      {
        id: "hmk-3",
        trapTitle: "\"Into the pipeline promotion targets final consumers\"",
        trapDetail: "Backwards! Into the pipeline targets intermediaries (wholesalers/retailers).",
        winnerTitle: "Into = Retailers/Wholesalers · Out of = Consumers",
        winnerDetail: "Into-the-pipeline (push) promotions encourage retailers/wholesalers to stock the product (trade discounts, POS displays, sale-or-return). Out-of-the-pipeline (pull) promotions encourage final consumers to buy (coupons, BOGOF, free samples)."
      },
      {
        id: "hmk-4",
        trapTitle: "\"Sampling means giving out free food samples\"",
        trapDetail: "In Market Research, sampling is about choosing respondents!",
        winnerTitle: "Random vs Quota Sampling!",
        winnerDetail: "Random sampling gives every member of the population an equal chance of selection (unbiased, but may miss key segments). Quota sampling splits respondents into exact target-market groups (representative & cheaper, but interviewer bias risk)."
      }
    ],
    "Management of Operations": [
      {
        id: "hop-1",
        trapTitle: "\"Kaizen is a big one-off factory redesign\"",
        trapDetail: "Opposite! Kaizen is small, ongoing, everyday improvements.",
        winnerTitle: "Kaizen = Continuous Small Improvements!",
        winnerDetail: "Kaizen empowers staff at all levels to suggest small, continuous incremental improvements to eliminate waste and boost efficiency — motivating workers without huge capital expenditure."
      },
      {
        id: "hop-2",
        trapTitle: "\"Benchmarking means copying competitors illegally\"",
        trapDetail: "Inaccurate! Benchmarking compares against best-in-class standards.",
        winnerTitle: "Benchmarking = Measuring Against Industry Leaders",
        winnerDetail: "Benchmarking identifies the 'best in class' industry leader, compares processes/KPIs against them, and adopts best practice to close performance gaps and improve competitiveness."
      },
      {
        id: "hop-3",
        trapTitle: "\"Kanban and EDI are just types of factories\"",
        trapDetail: "Misses the stock-control & ICT integration marks!",
        winnerTitle: "Kanban = Visual Re-order Signal · EDI = Auto Ordering",
        winnerDetail: "Kanban uses visual cards/barcodes to trigger stock replenishment only when components are used (core to JIT). EDI (Electronic Data Interchange) automatically transmits orders/invoices directly between business and supplier computer systems."
      },
      {
        id: "hop-4",
        trapTitle: "\"Capital-intensive production always has lower costs\"",
        trapDetail: "Ignores the massive upfront capital investment and maintenance costs!",
        winnerTitle: "High Setup Cost vs Low Long-Run Unit Cost",
        winnerDetail: "Capital-intensive production (robotics/automation) runs 24/7 with consistent quality and low unit costs at high volume — however, machinery requires huge initial capital, specialist maintenance, and lacks customisation flexibility."
      }
    ],
    "Management of People": [
      {
        id: "hhr-1",
        trapTitle: "\"Arbitration and Conciliation are the same thing\"",
        trapDetail: "Crucial Higher Employee Relations distinction!",
        winnerTitle: "Conciliation = Facilitates · Arbitration = Binding Decision",
        winnerDetail: "In Conciliation (e.g. via ACAS), an independent third party helps management and unions reach their own voluntary agreement. In Arbitration, an independent arbitrator listens to both sides and makes a legally binding decision (pendulum arbitration picks one side's final offer in full)."
      },
      {
        id: "hhr-2",
        trapTitle: "\"Job enlargement and job enrichment are identical\"",
        trapDetail: "SQAs love testing the difference between these two!",
        winnerTitle: "Enlargement = More Similar Tasks · Enrichment = More Responsibility",
        winnerDetail: "Job Enlargement adds more tasks at the SAME level (horizontal) to reduce boredom. Job Enrichment gives employees greater responsibility, decision-making authority, and challenging tasks (vertical) to boost intrinsic motivation."
      },
      {
        id: "hhr-3",
        trapTitle: "\"Assessment centres are just a normal job interview\"",
        trapDetail: "Underplays why employers use them for senior/graduate roles!",
        winnerTitle: "Multi-Task Selection Over 1–2 Days!",
        winnerDetail: "Assessment centres test candidates across multiple tasks — psychometric/aptitude tests, group exercises, role plays, presentations, and in-tray exercises — giving a much fairer, deeper view of real job capability (though expensive and time-consuming)."
      },
      {
        id: "hhr-4",
        trapTitle: "\"Laissez-faire leadership means a lazy manager\"",
        trapDetail: "Too informal and misses when it actually works well!",
        winnerTitle: "High Autonomy for Skilled Specialists",
        winnerDetail: "Laissez-faire leaders delegate full decision-making freedom to employees — ideal for highly skilled, creative teams (e.g. R&D, software design), though it can cause lack of direction if staff are inexperienced."
      }
    ],
    "Management of Finance": [
      {
        id: "hfn-1",
        trapTitle: "\"Current Ratio of 0.8:1 is good because it's positive\"",
        trapDetail: "0.8:1 is a serious liquidity warning!",
        winnerTitle: "Ideal Current Ratio ≈ 1.5:1 to 2:1 · Acid Test ≈ 1:1",
        winnerDetail: "A Current Ratio below 1:1 means Current Liabilities exceed Current Assets — the business may struggle to pay short-term debts! Above 2:1 suggests too much cash or inventory is sitting idle. Acid Test excludes inventory for a stricter liquidity test."
      },
      {
        id: "hfn-2",
        trapTitle: "\"Gross Profit Ratio and Profit for the Year Ratio measure the same thing\"",
        trapDetail: "They diagnose completely different cost issues!",
        winnerTitle: "Gross = Cost of Sales · Profit for the Year = Overheads/Expenses",
        winnerDetail: "Gross Profit Ratio = (Gross Profit ÷ Sales) × 100 (affected by selling price & supplier cost of sales). Profit for the Year Ratio = (Profit for the Year ÷ Sales) × 100 (also reflects operating expenses like rent, wages, and energy)."
      },
      {
        id: "hfn-3",
        trapTitle: "\"Debentures give lenders voting rights like shares\"",
        trapDetail: "Common Higher Finance confusion!",
        winnerTitle: "Debenture = Long-Term Fixed-Interest Loan (No Voting Rights)",
        winnerDetail: "Debentures are long-term fixed-interest loans from investors/institutions — lenders do NOT gain voting control, but interest MUST be paid every year even if the company makes a loss."
      },
      {
        id: "hfn-4",
        trapTitle: "\"Ratios tell you everything about a business\"",
        trapDetail: "Always remember the LIMITATIONS of ratio analysis for Higher 'Discuss/Explain' marks!",
        winnerTitle: "Historic Data · Ignores Non-Financial Factors · Window Dressing",
        winnerDetail: "Ratios rely on historic past figures, ignore qualitative factors (staff morale, brand reputation, competitor moves), can be distorted by inflation or 'window dressing', and must be compared against prior years or same-industry competitors."
      }
    ]
  },

  fixTheTrap: [
    {
      id: "hft-1",
      topic: "Banned Words",
      command: "EXPLAIN (2 marks)",
      question: "Explain the impact of rising interest rates on a Plc.",
      badAnswer: "\"Higher interest rates cost the company more money and affect the business badly.\"",
      options: [
        "Higher interest rates increase the cost of borrowing on variable-rate loans and reduce consumer disposable income, leading to higher finance expenses and lower sales revenue.",
        "People will have less money so it is bad for the Plc.",
        "Interest rates make everything more expensive and affect profits.",
        "The Plc will need to hire fewer people."
      ],
      correctIndex: 0,
      why: "Option A removes all banned words and clearly develops BOTH the borrowing-cost impact AND the consumer-demand impact!"
    },
    {
      id: "hft-2",
      topic: "Command Words",
      command: "COMPARE (1 mark)",
      question: "Compare a tall organisational structure with a flat organisational structure.",
      badAnswer: "\"A tall structure has many layers. A flat structure has few layers.\"",
      options: [
        "A tall structure has a long chain of command and narrow spans of control, whereas a flat structure has a short chain of command and wide spans of control.",
        "Tall structures are big and flat structures are small.",
        "Flat structures are better for people working there.",
        "A tall structure has many managers. Flat structures communicate faster."
      ],
      correctIndex: 0,
      why: "Both structures are directly compared in ONE sentence using 'whereas' with precise Higher terms (chain of command, span of control)!"
    },
    {
      id: "hft-3",
      topic: "Understanding Business",
      command: "EXPLAIN (1 mark)",
      question: "Explain one benefit of backward vertical integration.",
      badAnswer: "\"Buying a supplier saves money and makes things faster.\"",
      options: [
        "Acquiring a supplier guarantees reliable availability and quality of raw materials while removing the supplier's profit margin, reducing unit production costs.",
        "Buying a rival shop gets more customers.",
        "It diversifies into an unrelated industry to spread risk.",
        "It sells off an unprofitable subsidiary."
      ],
      correctIndex: 0,
      why: "Option A accurately explains backward vertical integration (acquiring a supplier) with specific cost, quality, and reliability impacts."
    },
    {
      id: "hft-4",
      topic: "Management of Marketing",
      command: "JUSTIFY (1 mark)",
      question: "Justify why a business should retain a 'Cash Cow' in its product portfolio.",
      badAnswer: "\"Cash cows are good because they make lots of money for the business.\"",
      options: [
        "Cash cows have high market growth so they need massive investment.",
        "A Cash Cow holds a high market share in a mature, low-growth market, generating strong surplus cash flow with low promotional spending that can be used to fund Stars and Problem Children.",
        "Cash cows should be divested immediately.",
        "People like buying cash cows."
      ],
      correctIndex: 1,
      why: "Option B uses exact Boston Matrix criteria (high share, low growth) and justifies keeping it to cross-subsidise Stars/Problem Children."
    },
    {
      id: "hft-5",
      topic: "Management of Operations",
      command: "EXPLAIN (1 mark)",
      question: "Explain how Kanban supports Just-in-Time (JIT) production.",
      badAnswer: "\"Kanban makes stock better and stops the business wasting money.\"",
      options: [
        "Kanban stores huge buffer stock in case suppliers are late.",
        "Kanban uses visual cards or barcodes to signal automatic replenishment only when materials are used, minimising warehouse holding costs and preventing overstocking.",
        "Kanban inspects finished goods at the end of the production line.",
        "Kanban replaces all managers with robots."
      ],
      correctIndex: 1,
      why: "Option B accurately defines Kanban's visual pull signal and links it to lower holding costs and waste prevention."
    },
    {
      id: "hft-6",
      topic: "Management of People",
      command: "DISCUSS (2 marks)",
      question: "Discuss the use of Performance Related Pay (PRP).",
      badAnswer: "\"PRP gives people extra money so they work better.\"",
      options: [
        "PRP motivates employees to achieve targets and boosts productivity; however, it can create unhealthy competition among colleagues and lower morale if targets feel unachievable.",
        "PRP is always great because staff love bonuses.",
        "PRP pays everyone the exact same hourly wage regardless of output.",
        "PRP is illegal under the Equality Act 2010."
      ],
      correctIndex: 0,
      why: "Discuss requires BOTH sides — Option A gives a developed advantage AND a developed disadvantage with zero banned words!"
    },
    {
      id: "hft-7",
      topic: "Management of Finance",
      command: "EXPLAIN (1 mark)",
      question: "Explain what a Current Ratio of 0.7:1 indicates about a company.",
      badAnswer: "\"It means the company doesn't have much money and will go bust.\"",
      options: [
        "The company has only £0.70 of current assets for every £1 of current liabilities, indicating severe short-term liquidity problems and difficulty paying immediate debts such as suppliers.",
        "The company makes 70p profit on every £1 of sales.",
        "The company has too much idle cash tied up in current assets.",
        "The company's shareholders receive a 70% dividend."
      ],
      correctIndex: 0,
      why: "Option A interprets the exact 0.7:1 ratio (current assets vs current liabilities) and links it to short-term liquidity risk."
    },
    {
      id: "hft-8",
      topic: "Management of Finance",
      command: "JUSTIFY (1 mark)",
      question: "Justify why a Plc might choose debt factoring to improve cash flow.",
      badAnswer: "\"Debt factoring gives them quick money from people.\"",
      options: [
        "Debt factoring immediately converts unpaid trade receivables into cash (usually ~80% upfront) to solve short-term liquidity gaps, while the factor takes over chasing late-paying debtors.",
        "Debt factoring is a free government grant with no fees.",
        "Debt factoring sells ordinary shares on the Stock Exchange.",
        "Debt factoring increases fixed assets on the balance sheet."
      ],
      correctIndex: 0,
      why: "Option A uses precise Higher Finance terminology (trade receivables, liquidity, debtors) to justify factoring cleanly."
    }
  ],

  mcqs: [
    // Exam Traps & Command Words
    { id: "hq-1", topic: "Exam Traps & Command Words", q: "Which phrase is a BANNED vague phrase that gains 0 marks in Higher Business Management?", options: ["Improves gross profit ratio", "Makes more money for the business", "Achieves economies of scale", "Reduces labour turnover"], correct: 1, explanation: "Never write 'money' — always use precise terms like profit for the year, sales revenue, share capital, or liquidity." },
    { id: "hq-2", topic: "Exam Traps & Command Words", q: "What MUST a Higher 'DISCUSS' answer include to access full marks?", options: ["Only advantages", "Only 2-word bullet points", "Balanced arguments covering BOTH sides (e.g. advantages & disadvantages) developed with impact", "A financial ratio calculation"], correct: 2, explanation: "Discuss questions require a balanced two-sided evaluation — one-sided responses cannot achieve full marks." },
    { id: "hq-3", topic: "Exam Traps & Command Words", q: "In a Higher 'COMPARE' question, writing two separate paragraphs without 'whereas' or 'both' earns:", options: ["Full marks", "Half marks", "0 marks", "Bonus development marks"], correct: 2, explanation: "SQA Compare questions require direct comparison in the same sentence using 'whereas' / 'on the other hand' or 'both'." },
    { id: "hq-4", topic: "Exam Traps & Command Words", q: "For a 3-mark Higher 'EXPLAIN' question, how do you earn 3/3?", options: ["Write 1 short sentence with 3 keywords", "Write 3 separate explained points OR clearly develop points with cause → effect → further consequence chains", "Write 3 single-word bullet points", "Define the term only"], correct: 1, explanation: "SQA awards 1 mark per explained point plus development marks when you chain a point to a deeper strategic consequence." },
    { id: "hq-5", topic: "Exam Traps & Command Words", q: "In Section 1 (30-mark Case Study) of the Higher exam, how can you guarantee context marks?", options: ["Write generic textbook answers", "Link your points directly to the specific organisation, figures, and issues in the case study", "Ignore the case study and write definitions", "Use the word 'people' instead of the company name"], correct: 1, explanation: "Higher Section 1 questions reward application to the specific case study business — always tie your points to the scenario!" },
    { id: "hq-6", topic: "Exam Traps & Command Words", q: "What is the quickest, smartest way to answer a 2-mark 'IDENTIFY' question?", options: ["Write two full paragraphs", "Write two concise bullet points naming the exact terms", "Give both pros and cons", "Draw a diagram"], correct: 1, explanation: "Identify requires crisp, accurate naming — save your writing time for 4-mark Explain/Discuss/Justify questions!" },

    // Understanding Business
    { id: "hq-7", topic: "Understanding Business", q: "Which sector of industry focuses on knowledge-based activities such as R&D, IT consultancy, and data analytics?", options: ["Primary", "Secondary", "Tertiary", "Quaternary"], correct: 3, explanation: "The Quaternary sector covers intellectual/knowledge-based services like R&D, financial planning, and ICT consultancy." },
    { id: "hq-8", topic: "Understanding Business", q: "When a supermarket chain takes over a competing supermarket chain, this is:", options: ["Horizontal integration", "Backward vertical integration", "Forward vertical integration", "Conglomerate diversification"], correct: 0, explanation: "Horizontal integration joins two businesses at the SAME stage of production in the same industry." },
    { id: "hq-9", topic: "Understanding Business", q: "Selling off an unprofitable subsidiary company to raise cash and refocus on core operations is called:", options: ["Diversification", "Divestment", "Flotation", "Backward integration"], correct: 1, explanation: "Divestment sells off part of a business (a subsidiary or division) to generate capital or cut losses." },
    { id: "hq-10", topic: "Understanding Business", q: "What is a major risk faced by a Public Limited Company (Plc) that an Ltd avoids?", options: ["Unlimited liability", "Hostile takeover via buying a majority of shares on the Stock Exchange", "Inability to hire managers", "Inability to borrow from banks"], correct: 1, explanation: "Because Plc shares are traded publicly on the Stock Exchange, a rival can buy >50% of shares in a hostile takeover." },
    { id: "hq-11", topic: "Understanding Business", q: "In a Matrix organisational structure, what is a key disadvantage for employees?", options: ["Zero collaboration between departments", "Dual authority (reporting to two managers) can cause conflicting priorities and stress", "No specialists are used", "Very tall chain of command"], correct: 1, explanation: "Matrix structures boost cross-functional innovation, but dual authority (project + functional manager) can create conflict and confusion." },
    { id: "hq-12", topic: "Understanding Business", q: "What is the main advantage of a DECENTRALISED decision-making structure?", options: ["Strict consistency across all branches", "Local managers respond faster to local market needs and feel more empowered", "Lower training needs for branch managers", "Head office keeps total control"], correct: 1, explanation: "Decentralisation delegates decisions to local branches, speeding up responsiveness and motivating local managers." },
    { id: "hq-13", topic: "Understanding Business", q: "Delayering an organisation directly results in:", options: ["A taller hierarchy and narrower spans of control", "A flatter hierarchy and wider spans of control", "More layers of middle management", "Slower vertical communication"], correct: 1, explanation: "Removing middle management layers flattens the hierarchy, speeds up communication, and widens remaining managers' spans of control." },
    { id: "hq-14", topic: "Understanding Business", q: "What is 'repatriation of profits' in relation to Multinational Corporations (MNCs)?", options: ["Reinvesting all profits in local host-country schools", "Sending profits earned in a host country back to the MNC's home country", "Paying higher local wages", "Donating profits to third sector charities"], correct: 1, explanation: "A key criticism of MNCs is that profits generated in host nations are often repatriated back to headquarters/shareholders abroad." },

    // Management of Marketing
    { id: "hq-15", topic: "Management of Marketing", q: "In the Boston Matrix, a product with HIGH market share in a LOW-growth mature market is a:", options: ["Star", "Cash Cow", "Problem Child (Question Mark)", "Dog"], correct: 1, explanation: "Cash Cows dominate mature markets and generate strong surplus cash flow to invest in Stars and Problem Children." },
    { id: "hq-16", topic: "Management of Marketing", q: "Which three elements are added to the 4Ps to form the Extended Marketing Mix (7Ps) for services?", options: ["Profit, Planning, Productivity", "People, Process, Physical Evidence", "Packaging, Positioning, Politics", "Publicity, Patents, Purchasing"], correct: 1, explanation: "The 7Ps add People, Process, and Physical Evidence — vital for service industries like hospitality, banking, and education." },
    { id: "hq-17", topic: "Management of Marketing", q: "Offering trade discounts and free point-of-sale displays to supermarkets to encourage them to stock a product is:", options: ["Out-of-the-pipeline (pull) promotion", "Into-the-pipeline (push) promotion", "Quota sampling", "Destroyer pricing"], correct: 1, explanation: "Into-the-pipeline (push) promotions target retailers and wholesalers to get products onto shelves." },
    { id: "hq-18", topic: "Management of Marketing", q: "Which sampling method divides the population into specific subgroups (e.g. age/gender) matching the target market?", options: ["Random sampling", "Quota sampling", "Convenience sampling", "Test marketing"], correct: 1, explanation: "Quota sampling ensures key demographic groups are proportionally represented and is cheaper than pure random sampling." },
    { id: "hq-19", topic: "Management of Marketing", q: "Launching a new product in one small geographic region first to gather real sales feedback before a national launch is:", options: ["Desk research", "Test marketing", "Price skimming", "Rebranding"], correct: 1, explanation: "Test marketing reduces the financial risk of a full national launch, though it alerts competitors to the new product." },
    { id: "hq-20", topic: "Management of Marketing", q: "Which Boston Matrix quadrant has HIGH market growth but LOW market share and requires heavy investment?", options: ["Cash Cow", "Dog", "Problem Child (Question Mark)", "Star"], correct: 2, explanation: "Problem Children operate in fast-growing markets with low share — management must decide whether to invest heavily or divest." },
    { id: "hq-21", topic: "Management of Marketing", q: "Using data from supermarket loyalty cards (e.g. Clubcard/Nectar) to tailor personalised vouchers is an example of:", options: ["Big Data / Customer Relationship Management (CRM)", "Backward vertical integration", "Focus group research", "Destroyer pricing"], correct: 0, explanation: "Loyalty card analytics track real buying habits, enabling highly targeted promotions and stronger customer retention." },
    { id: "hq-22", topic: "Management of Marketing", q: "Setting prices temporarily below cost specifically to drive competitors out of the market is called:", options: ["Cost-plus pricing", "Penetration pricing", "Destroyer (predatory) pricing", "Psychological pricing"], correct: 2, explanation: "Destroyer/predatory pricing undercuts rivals below cost to force them out (illegal under competition law in many markets)." },

    // Management of Operations
    { id: "hq-23", topic: "Management of Operations", q: "Which quality technique involves small voluntary groups of workers meeting regularly to identify and solve workplace quality issues?", options: ["Quality Control", "Quality Circles", "Mystery Shopping", "Kanban"], correct: 1, explanation: "Quality Circles empower frontline employees to suggest practical quality improvements, boosting both quality and motivation." },
    { id: "hq-24", topic: "Management of Operations", q: "Comparing your business processes and KPIs against the 'best in class' industry leader to adopt best practice is:", options: ["Benchmarking", "Kaizen", "Quality Control", "Batch production"], correct: 0, explanation: "Benchmarking identifies performance gaps against market leaders so the organisation can adopt superior practices." },
    { id: "hq-25", topic: "Management of Operations", q: "What is the core philosophy of Total Quality Management (TQM)?", options: ["Inspecting only 10% of finished items at the end", "Embedding a culture where EVERY employee takes responsibility for quality at every stage ('right first time')", "Replacing all staff with machines", "Cutting supplier prices at any cost"], correct: 1, explanation: "TQM aims for zero defects by making quality every worker's responsibility across the entire organisation." },
    { id: "hq-26", topic: "Management of Operations", q: "What is a major risk of relying on a Just-in-Time (JIT) inventory system?", options: ["Massive warehouse rental bills", "Stock becoming obsolete in storage", "Any supplier delay or transport strike immediately halts production due to zero buffer stock", "Excess working capital tied up in stock"], correct: 2, explanation: "Without buffer stock, JIT is highly vulnerable to supply-chain disruptions or unexpected spikes in customer demand." },
    { id: "hq-27", topic: "Management of Operations", q: "EDI (Electronic Data Interchange) benefits operations management by:", options: ["Manually emailing paper invoices", "Automatically transmitting purchase orders and invoices computer-to-computer with suppliers, speeding up replenishment", "Designing 3D product blueprints", "Running staff appraisals"], correct: 1, explanation: "EDI eliminates manual paperwork and data-entry errors, speeding up stock reordering to support JIT." },
    { id: "hq-28", topic: "Management of Operations", q: "Outsourcing (contracting out) a non-core function like IT support or cleaning allows a business to:", options: ["Gain total day-to-day control over the outsourced staff", "Focus on core competencies and access specialist expertise while converting fixed costs into variable fees", "Guarantee zero quality issues", "Increase headcount and payroll overheads"], correct: 1, explanation: "Outsourcing frees management to focus on core strengths, though it carries risks over quality control and data confidentiality." },
    { id: "hq-29", topic: "Management of Operations", q: "Which inventory level triggers a new order so fresh stock arrives before buffer stock is breached?", options: ["Maximum stock level", "Minimum (buffer) stock level", "Re-order level", "Lead time"], correct: 2, explanation: "The re-order level accounts for supplier lead time so new deliveries arrive just as stock reaches the minimum buffer level." },

    // Management of People
    { id: "hq-30", topic: "Management of People", q: "Which method of resolving an industrial dispute results in a LEGALLY BINDING decision imposed by an independent third party?", options: ["Collective bargaining", "Conciliation", "Arbitration", "Works council"], correct: 2, explanation: "Arbitration produces a binding decision; conciliation only helps both sides negotiate their own voluntary agreement." },
    { id: "hq-31", topic: "Management of People", q: "What is the key difference between Job Enrichment and Job Enlargement?", options: ["Enrichment reduces pay; enlargement raises pay", "Enrichment adds higher-level responsibility and autonomy, whereas enlargement adds more tasks at the same level", "Enrichment moves staff between roles; enlargement promotes them", "They are identical terms"], correct: 1, explanation: "Job enrichment vertically expands a role with greater responsibility/challenge; job enlargement horizontally adds extra similar tasks." },
    { id: "hq-32", topic: "Management of People", q: "In 360-degree appraisal, feedback on an employee's performance is gathered from:", options: ["Only the line manager", "Only customers", "Multiple sources: line manager, peers/colleagues, subordinates, and self-appraisal", "Trade union officials only"], correct: 2, explanation: "360-degree appraisal gives a well-rounded, fairer picture of performance, though it is more time-consuming to administer." },
    { id: "hq-33", topic: "Management of People", q: "Which form of industrial action involves employees strictly following every single rule in their contract to slow down operations?", options: ["Strike", "Work-to-rule", "Overtime ban", "Lock-out"], correct: 1, explanation: "Work-to-rule reduces output and efficiency while employees still receive their normal wages." },
    { id: "hq-34", topic: "Management of People", q: "Which leadership style involves consulting employees and inviting their input before making final decisions?", options: ["Autocratic", "Democratic", "Laissez-faire", "Bureaucratic"], correct: 1, explanation: "Democratic leadership boosts motivation and generates better ideas from staff, though decision-making can be slower than autocratic." },
    { id: "hq-35", topic: "Management of People", q: "In an Assessment Centre, which exercise simulates realistic emails, memos, and urgent decisions a manager must prioritise?", options: ["Psychometric test", "In-tray (e-tray) exercise", "Aptitude test", "Exit interview"], correct: 1, explanation: "In-tray exercises test time management, prioritisation, and decision-making under realistic workplace pressure." },
    { id: "hq-36", topic: "Management of People", q: "What is a 'No-Strike Agreement' in employee relations?", options: ["A law banning all unions", "An agreement where unions agree not to strike in return for management using pendulum arbitration/consultation", "A type of zero-hours contract", "An employer lock-out"], correct: 1, explanation: "No-strike agreements protect production continuity and reputation by resolving disputes via negotiation or binding arbitration." },

    // Management of Finance
    { id: "hq-37", topic: "Management of Finance", q: "Which financial statement shows a company's Assets, Liabilities, and Equity at a SPECIFIC point in time?", options: ["Income Statement", "Cash Budget", "Statement of Financial Position (Balance Sheet)", "Break-even chart"], correct: 2, explanation: "The Statement of Financial Position is a snapshot of what the business owns (assets) and owes (liabilities/equity) on a single date." },
    { id: "hq-38", topic: "Management of Finance", q: "What is the formula for the Acid Test (Quick) Ratio?", options: ["Current Assets ÷ Current Liabilities", "(Current Assets − Closing Inventory) ÷ Current Liabilities", "Gross Profit ÷ Sales × 100", "Profit for the Year ÷ Equity × 100"], correct: 1, explanation: "Acid Test excludes inventory (the least liquid current asset) to measure immediate ability to pay short-term debts." },
    { id: "hq-39", topic: "Management of Finance", q: "A business has Gross Profit of £120,000 and Sales Revenue of £300,000. What is its Gross Profit Ratio?", options: ["25%", "40%", "60%", "2.5:1"], correct: 1, explanation: "Gross Profit Ratio = (£120,000 ÷ £300,000) × 100 = 40%." },
    { id: "hq-40", topic: "Management of Finance", q: "Which ratio measures how efficiently a business generates profit from the capital invested by its owners/shareholders?", options: ["Current Ratio", "Acid Test Ratio", "Return on Equity Employed (ROEE)", "Inventory Turnover"], correct: 2, explanation: "ROEE = (Profit for the Year ÷ Equity) × 100 — shareholders compare it against bank interest rates and competitors." },
    { id: "hq-41", topic: "Management of Finance", q: "What is a key advantage of raising finance via a Rights Issue of shares?", options: ["No interest payments and existing shareholders can maintain their percentage ownership", "It is guaranteed to raise cash within 24 hours with no admin cost", "It increases debt gearing", "It never dilutes profits per share"], correct: 0, explanation: "A rights issue offers new shares to existing shareholders first at a slight discount — no interest to repay and no outside takeover risk." },
    { id: "hq-42", topic: "Management of Finance", q: "What is a major risk of issuing Debentures to finance long-term expansion?", options: ["Lenders gain voting control over the board", "Fixed annual interest MUST be paid even if the company makes a loss, and assets may be secured as collateral", "They must be repaid within 30 days", "They can only be used by sole traders"], correct: 1, explanation: "Debentures avoid diluting shareholder control, but fixed interest increases financial risk if profits fall." },
    { id: "hq-43", topic: "Management of Finance", q: "What is 'Window Dressing' in financial accounting?", options: ["Designing attractive retail shop displays", "Presenting financial accounts in an overly flattering light (within legal rules) to impress investors or lenders", "Calculating break-even accurately", "Conducting an internal audit"], correct: 1, explanation: "Window dressing (e.g. delaying supplier payments right before year-end) is a key limitation when interpreting financial ratios." },
    { id: "hq-44", topic: "Management of Finance", q: "If a company's Gross Profit Ratio rises, but its Profit for the Year Ratio FALLS, what is the most likely cause?", options: ["Cost of sales fell sharply", "Operating expenses (overheads like wages, rent, or energy) increased significantly", "Sales revenue dropped to zero", "Taxation was eliminated"], correct: 1, explanation: "Gross Profit ignores overheads; a falling Profit for the Year Ratio alongside a rising Gross Profit Ratio points directly to rising operating expenses." },
    { id: "hq-45", topic: "Management of Finance", q: "Which ratio tells management how many times a year a business sells and replaces its stock?", options: ["Current Ratio", "ROEE", "Rate of Inventory Turnover", "Gross Profit Ratio"], correct: 2, explanation: "Rate of Inventory Turnover = Cost of Sales ÷ Average Inventory — higher turnover usually means brisk sales and less obsolete stock." }
  ]
};
