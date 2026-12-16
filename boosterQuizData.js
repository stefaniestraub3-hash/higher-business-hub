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
    { id: "hq-37", topic: "Management of Finance", q: "Which financial statement shows a company's Assets, Liabilities, and Equity at a SPECIFIC point in time?", options: ["Income Statement", "Cash Budget", "Statement of Financial Position (Balance Sheet)", "Statement of Cash Flows"], correct: 2, explanation: "The Statement of Financial Position is a snapshot of what the business owns (assets) and owes (liabilities/equity) on a single date." },
    { id: "hq-38", topic: "Management of Finance", q: "What is the formula for the Acid Test (Quick) Ratio?", options: ["Current Assets ÷ Current Liabilities", "(Current Assets − Closing Inventory) ÷ Current Liabilities", "Gross Profit ÷ Sales × 100", "Profit for the Year ÷ Equity × 100"], correct: 1, explanation: "Acid Test excludes inventory (the least liquid current asset) to measure immediate ability to pay short-term debts." },
    { id: "hq-39", topic: "Management of Finance", q: "A business has Gross Profit of £120,000 and Sales Revenue of £300,000. What is its Gross Profit Ratio?", options: ["25%", "40%", "60%", "2.5:1"], correct: 1, explanation: "Gross Profit Ratio = (£120,000 ÷ £300,000) × 100 = 40%." },
    { id: "hq-40", topic: "Management of Finance", q: "Which ratio measures how efficiently a business generates profit from the capital invested by its owners/shareholders?", options: ["Current Ratio", "Acid Test Ratio", "Return on Equity Employed (ROEE)", "Inventory Turnover"], correct: 2, explanation: "ROEE = (Profit for the Year ÷ Equity) × 100 — shareholders compare it against bank interest rates and competitors." },
    { id: "hq-41", topic: "Management of Finance", q: "What is a key advantage of raising finance via a Rights Issue of shares?", options: ["No interest payments and existing shareholders can maintain their percentage ownership", "It is guaranteed to raise cash within 24 hours with no admin cost", "It increases debt gearing", "It never dilutes profits per share"], correct: 0, explanation: "A rights issue offers new shares to existing shareholders first at a slight discount — no interest to repay and no outside takeover risk." },
    { id: "hq-42", topic: "Management of Finance", q: "What is a major risk of issuing Debentures to finance long-term expansion?", options: ["Lenders gain voting control over the board", "Fixed annual interest MUST be paid even if the company makes a loss, and assets may be secured as collateral", "They must be repaid within 30 days", "They can only be used by public sector bodies"], correct: 1, explanation: "Debentures avoid diluting shareholder control, but fixed interest increases financial risk if profits fall." },
    { id: "hq-43", topic: "Management of Finance", q: "What is 'Window Dressing' in financial accounting?", options: ["Designing attractive retail shop displays", "Presenting financial accounts in an overly flattering light (within legal rules) to impress investors or lenders", "Calculating ROCE accurately", "Conducting an internal audit"], correct: 1, explanation: "Window dressing (e.g. delaying supplier payments right before year-end) is a key limitation when interpreting financial ratios." },
    { id: "hq-44", topic: "Management of Finance", q: "If a company's Gross Profit Ratio rises, but its Profit for the Year Ratio FALLS, what is the most likely cause?", options: ["Cost of sales fell sharply", "Operating expenses (overheads like wages, rent, or energy) increased significantly", "Sales revenue dropped to zero", "Taxation was eliminated"], correct: 1, explanation: "Gross Profit ignores overheads; a falling Profit for the Year Ratio alongside a rising Gross Profit Ratio points directly to rising operating expenses." },
    { id: "hq-45", topic: "Management of Finance", q: "Which ratio tells management how many times a year a business sells and replaces its stock?", options: ["Current Ratio", "ROEE", "Rate of Inventory Turnover", "Gross Profit Ratio"], correct: 2, explanation: "Rate of Inventory Turnover = Cost of Sales ÷ Average Inventory — higher turnover usually means brisk sales and less obsolete stock." },

    // Expanded Higher Exam Traps & Command Words (hq-46 to hq-53)
    { id: "hq-46", topic: "Exam Traps & Command Words", q: "How many marks is the updated Qualifications Scotland Higher Business Management exam worth in total?", options: ["50 marks", "70 marks (30-mark Case Study + five 8-mark questions)", "90 marks", "100 marks"], correct: 1, explanation: "The Higher exam is 70 marks in 2 hours 15 minutes: Section 1 is a 30-mark case study and Section 2 has five 8-mark questions." },
    { id: "hq-47", topic: "Exam Traps & Command Words", q: "Why does 'It makes production faster and cheaper' score 0 marks at Higher level?", options: ["It uses too many big words", "It is too vague — Higher markers expect 'shortens lead times, boosts labour productivity, and lowers unit costs via economies of scale'", "It should be written in bullet points only", "Speed is irrelevant to operations"], correct: 1, explanation: "Avoid vague adjectives like 'better/cheaper/faster' — use precise SCQF Level 6 business terminology!" },
    { id: "hq-48", topic: "Exam Traps & Command Words", q: "In Higher Finance questions, which terminology matches Qualifications Scotland marking instructions?", options: ["Trading Profit & Loss Account and Debtors", "Income Statement, Statement of Financial Position, Inventory, Trade Receivables & Trade Payables", "Money Sheet and Cash Out", "Stock Book and Bills"], correct: 1, explanation: "Always use official SQA terminology: Income Statement, Statement of Financial Position, Profit for the Year, Inventory, Trade Receivables, and Trade Payables." },
    { id: "hq-49", topic: "Exam Traps & Command Words", q: "When asked to 'JUSTIFY' a strategy in Section 1 (Case Study), what secures full marks?", options: ["Listing generic textbook definitions", "Giving clear reasons why the strategy solves the specific case study business's problem and linking to impact", "Writing both pros and cons without choosing", "Using 2-word bullets"], correct: 1, explanation: "Justify requires clear, scenario-linked reasons explaining WHY the decision delivers strategic value to that organisation." },
    { id: "hq-50", topic: "Exam Traps & Command Words", q: "What is the maximum word count and appendix limit for the Higher Business Management Assignment?", options: ["1,000 words + 1 appendix page", "2,000 words + up to 4 A4 pages of appendices", "5,000 words + unlimited appendices", "500 words + no appendices"], correct: 1, explanation: "The Higher Assignment is marked out of 30 raw marks (scaled to 20 = 22% of grade), with a 2,000-word limit and max 4 A4 pages of appendices." },
    { id: "hq-51", topic: "Exam Traps & Command Words", q: "On a 4-mark Higher 'EXPLAIN' question, how can you earn development marks?", options: ["Write 4 single words", "Chain cause → business impact → further strategic consequence (e.g. '…which means… leading to…')", "Repeat the question stem", "Mention 'more money' twice"], correct: 1, explanation: "Pushing a valid explained point one step further to its deeper impact unlocks Higher development marks!" },
    { id: "hq-52", topic: "Exam Traps & Command Words", q: "Which phrase is a BANNED word to replace with 'shareholders / consumers / employees'?", options: ["Stakeholders", "People", "Workforce", "Institutional investors"], correct: 1, explanation: "Never write 'people' — always identify the exact internal or external stakeholder group." },
    { id: "hq-53", topic: "Exam Traps & Command Words", q: "What is the Golden Rule for Higher 'DISTINGUISH BETWEEN' questions?", options: ["Write one paragraph about A, then stop", "Clearly contrast BOTH concepts in the same sentence using 'whereas'", "Write only similarities using 'both'", "Draw a pie chart"], correct: 1, explanation: "Distinguish means highlight clear differences using comparative linking language ('whereas' / 'on the other hand')!" },

    // Expanded Understanding Business (hq-54 to hq-63)
    { id: "hq-54", topic: "Understanding Business", q: "A chocolate manufacturer buying a cocoa farm to secure supply and quality of raw materials is:", options: ["Horizontal integration", "Backward vertical integration", "Forward vertical integration", "Conglomerate diversification"], correct: 1, explanation: "Backward vertical integration acquires a supplier earlier in the chain of production." },
    { id: "hq-55", topic: "Understanding Business", q: "A car manufacturer taking over a chain of car dealerships to control final customer sales is:", options: ["Forward vertical integration", "Backward vertical integration", "Divestment", "Delayering"], correct: 0, explanation: "Forward vertical integration moves closer to the final consumer by acquiring a retailer or distributor." },
    { id: "hq-56", topic: "Understanding Business", q: "In a SWOT analysis, which two elements represent INTERNAL factors controlled by the organisation?", options: ["Opportunities and Threats", "Strengths and Weaknesses", "Strengths and Opportunities", "Weaknesses and Threats"], correct: 1, explanation: "Strengths & Weaknesses are internal; Opportunities & Threats come from external PESTEC factors." },
    { id: "hq-57", topic: "Understanding Business", q: "A decision by the Board of Directors to expand into Asia over the next 5 years is which type of decision?", options: ["Operational decision", "Tactical decision", "Strategic decision", "Routine decision"], correct: 2, explanation: "Strategic decisions are long-term, high-risk, company-wide decisions taken by senior directors/CEOs." },
    { id: "hq-58", topic: "Understanding Business", q: "What does 'SPICED' help you remember about a Stronger UK Pound (£) in PESTEC?", options: ["Strong Pound: Imports Costlier, Exports Discounted", "Strong Pound: Imports Cheaper, Exports Dearer", "Strong Pound: Interest Cuts Everything Down", "Strong Pound: Inflation Creates Extra Debt"], correct: 1, explanation: "A stronger pound makes imported raw materials cheaper, but makes UK exports (like Scotch whisky) dearer for overseas buyers." },
    { id: "hq-59", topic: "Understanding Business", q: "What is 'Divorce of Ownership and Control' in a Public Limited Company (Plc)?", options: ["Directors are banned from communicating", "Shareholders own the company while a separate Board of Directors runs day-to-day strategy, which can cause conflicting objectives", "A demerger into two firms", "An autocratic manager refusing to delegate"], correct: 1, explanation: "Shareholders may prioritise dividends/share price while directors may pursue rapid expansion or executive rewards." },
    { id: "hq-60", topic: "Understanding Business", q: "Buying a business in a completely UNRELATED industry (e.g. an airline launching a mobile network) is:", options: ["Horizontal integration", "Conglomerate diversification", "Backward vertical integration", "Organic growth"], correct: 1, explanation: "Conglomerate diversification spreads financial risk across unrelated markets, though management may lack specialist expertise." },
    { id: "hq-61", topic: "Understanding Business", q: "What is a key disadvantage of a TALL organisational structure?", options: ["Too few managers to supervise staff", "Long chain of command slows vertical communication and increases management salary costs", "Spans of control are dangerously wide", "No promotion prospects for staff"], correct: 1, explanation: "Tall structures offer close supervision and clear promotion ladders, but slow decision-making and raise managerial overheads." },
    { id: "hq-62", topic: "Understanding Business", q: "Which of the following is an example of a Purchasing Economy of Scale?", options: ["Communication breaking down across 50 branches", "Receiving bulk-buying discounts from suppliers when ordering massive quantities of raw materials", "Paying higher interest on a small overdraft", "Hiring extra middle managers"], correct: 1, explanation: "Bulk-buying discounts reduce the raw material cost per unit (unit cost), boosting profit margins or enabling competitive pricing." },
    { id: "hq-63", topic: "Understanding Business", q: "In Fayol's roles of a manager, monitoring actual performance against budgets/targets and taking corrective action is:", options: ["Planning", "Controlling", "Organising", "Commanding"], correct: 1, explanation: "Controlling measures actual outcomes against targets (e.g. cash budgets or quality KPIs) so problems are fixed early." },

    // Expanded Management of Marketing (hq-64 to hq-72)
    { id: "hq-64", topic: "Management of Marketing", q: "In the Boston Matrix, a product with HIGH market share in a HIGH-growth market is a:", options: ["Cash Cow", "Star", "Problem Child", "Dog"], correct: 1, explanation: "Stars generate high revenue but also require heavy investment to defend market share against rivals until growth matures." },
    { id: "hq-65", topic: "Management of Marketing", q: "In the Boston Matrix, what is the most sensible long-term strategy for a 'Dog' (low share, low growth)?", options: ["Invest £50m in TV adverts", "Divest, discontinue, or harvest remaining cash without heavy investment", "Turn it into a Cash Cow overnight", "Use price skimming"], correct: 1, explanation: "Dogs tie up management time and capital in stagnant markets with weak share — firms usually phase them out or divest." },
    { id: "hq-66", topic: "Management of Marketing", q: "Which element of the Extended Marketing Mix (7Ps) refers to clean premises, branded uniforms, and a professional website?", options: ["People", "Process", "Physical Evidence", "Place"], correct: 2, explanation: "Physical Evidence provides tangible reassurance of quality for intangible services." },
    { id: "hq-67", topic: "Management of Marketing", q: "What is a major risk of using RANDOM sampling in market research?", options: ["Always produces interviewer bias", "By pure chance it may miss key target market segments and can be expensive to contact selected individuals", "Only uses online surveys", "Cannot produce quantitative data"], correct: 1, explanation: "Random sampling removes selection bias, but may not proportionally mirror the target market unless sample size is very large." },
    { id: "hq-68", topic: "Management of Marketing", q: "Pricing a popular item below cost specifically to draw shoppers into a store so they buy profitable full-price goods is:", options: ["Price skimming", "Loss-leader pricing", "Cost-plus pricing", "Price discrimination"], correct: 1, explanation: "Supermarkets use loss-leaders (e.g. discounted essentials) to boost footfall and overall basket profit." },
    { id: "hq-69", topic: "Management of Marketing", q: "Charging business travellers higher fares on weekday morning trains than leisure travellers at weekends is:", options: ["Destroyer pricing", "Price discrimination", "Penetration pricing", "Promotional pricing"], correct: 1, explanation: "Price discrimination charges different segments different prices for the same service based on willingness/ability to pay." },
    { id: "hq-70", topic: "Management of Marketing", q: "Which of the following is an example of ABOVE-THE-LINE promotion?", options: ["Free samples in a supermarket", "Trade discounts to wholesalers", "National TV and cinema advertising campaigns", "In-store point-of-sale displays"], correct: 2, explanation: "Above-the-line uses paid mass media (TV, radio, cinema, press, billboards); below-the-line covers sales promotions, PR, and sponsorship." },
    { id: "hq-71", topic: "Management of Marketing", q: "What is a key benefit of developing Supermarket OWN-BRAND products (e.g. Tesco Finest)?", options: ["Higher marketing spend than global brands", "Higher profit margins, stronger store loyalty, and full control over pricing/packaging", "Eliminates all quality risks", "Cannot be sold online"], correct: 1, explanation: "Own brands capture higher retail margins and differentiate the supermarket, though any fault reflects directly on the retailer's name." },
    { id: "hq-72", topic: "Management of Marketing", q: "What is the main advantage of Niche Marketing for a specialist firm?", options: ["Massive global economies of scale", "Less direct competition, tailored customer satisfaction, and ability to charge premium prices", "Zero risk if consumer tastes change", "Appeals to every consumer in the country"], correct: 1, explanation: "Niche marketers command strong loyalty and high margins, though total market size is limited and risk is concentrated." },

    // Expanded Management of Operations (hq-73 to hq-81)
    { id: "hq-73", topic: "Management of Operations", q: "What is a key advantage of CENTRALISED warehousing for a large retail chain?", options: ["Instant 5-minute delivery to every local store", "Lower total rent/security overheads and easier bulk-buying economies of scale", "Zero transport costs", "Every branch holds duplicate buffer stock"], correct: 1, explanation: "Centralised warehousing cuts duplicated overheads and strengthens stock security, though delivery distances to branches are longer." },
    { id: "hq-74", topic: "Management of Operations", q: "What is a key advantage of DECENTRALISED warehousing?", options: ["Lowest possible total rent across the country", "Faster local replenishment to nearby branches and lower risk if one warehouse suffers a fire/flood", "No warehouse managers required", "Eliminates all stock handling"], correct: 1, explanation: "Decentralised local hubs respond rapidly to regional demand surges, though total rent and staffing costs are higher." },
    { id: "hq-75", topic: "Management of Operations", q: "Which quality management approach focuses on small, continuous, incremental employee-led improvements every day?", options: ["Quality Control", "Kaizen", "Benchmarking", "Mystery Shopping"], correct: 1, explanation: "Kaizen ('continuous improvement') eliminates waste gradually at low cost while empowering and motivating workers." },
    { id: "hq-76", topic: "Management of Operations", q: "What is a limitation of Benchmarking?", options: ["It prevents measuring KPIs", "The business may only copy rivals and always stay one step behind rather than innovating first", "It requires closing all factories", "It is illegal in the UK"], correct: 1, explanation: "Benchmarking transfers best practice effectively, but competitors may guard secrets and copying leaders doesn't create unique innovation." },
    { id: "hq-77", topic: "Management of Operations", q: "What is a major risk of OUTSOURCING (contracting out) a function like customer service or IT?", options: ["Fixed costs become permanently higher", "Loss of direct day-to-day quality control and potential data confidentiality risks", "Management spends more time on non-core tasks", "Staff turnover drops to zero"], correct: 1, explanation: "Outsourcing accesses specialist expertise and focuses on core competencies, but poor external service can damage your brand." },
    { id: "hq-78", topic: "Management of Operations", q: "How does RFID (Radio Frequency Identification) improve inventory control over basic barcodes?", options: ["Must be scanned one item at a time by hand", "Tags can be tracked wirelessly in bulk without direct line-of-sight, giving real-time supply-chain visibility", "Eliminates the need for suppliers", "Prevents all shoplifting automatically"], correct: 1, explanation: "RFID tracks entire pallets automatically through warehouses and stores, speeding up stocktakes and cutting stockouts." },
    { id: "hq-79", topic: "Management of Operations", q: "Why is Total Quality Management (TQM) challenging for a large organisation to implement?", options: ["It only checks finished items at the end", "It requires full long-term cultural change, heavy staff training, and commitment from every single employee", "It increases defect rates", "It forbids customer feedback"], correct: 1, explanation: "TQM delivers huge long-run quality and reputation gains, but takes years of leadership commitment and staff training to embed." },
    { id: "hq-80", topic: "Management of Operations", q: "In an Inventory Control Diagram, what happens if supplier lead time unexpectedly DOUBLES?", options: ["Maximum stock rises automatically", "Stock may fall below buffer stock and cause a stockout before the delivery arrives", "Storage costs explode", "Re-order level becomes unnecessary"], correct: 1, explanation: "Longer lead times require raising the re-order level (or holding extra buffer stock) to prevent halted production." },
    { id: "hq-81", topic: "Management of Operations", q: "What is a key benefit of Quality Assurance over Quality Control?", options: ["Quality assurance only inspects 1 in 100 finished items", "Defects are prevented at every stage before extra materials and labour are wasted, cutting scrap costs", "Quality assurance needs no staff training", "Quality assurance is only used in services"], correct: 1, explanation: "Catching faults during production prevents defective items continuing down the line, reducing waste and returns." },

    // Expanded Management of People (hq-82 to hq-90)
    { id: "hq-82", topic: "Management of People", q: "In Pendulum Arbitration, how does the independent arbitrator reach a binding settlement?", options: ["Splits the difference 50/50 every time", "Must choose either management's final offer OR the union's final offer in full", "Holds a public customer vote", "Delays talks for 12 months"], correct: 1, explanation: "Because the arbitrator cannot compromise, both management and unions submit realistic, reasonable final offers!" },
    { id: "hq-83", topic: "Management of People", q: "What is a key disadvantage of an AUTOCRATIC leadership style?", options: ["Decisions are too slow in an emergency", "Staff feel unvalued and demotivated, leading to high labour turnover and missed employee ideas", "No clear direction is given", "Managers lose all control"], correct: 1, explanation: "Autocratic leadership works in crises or safety-critical routines, but stifles creativity and harms morale over time." },
    { id: "hq-84", topic: "Management of People", q: "Which flexible working practice gives staff NO guaranteed minimum hours each week?", options: ["Flexitime", "Compressed hours", "Zero-hours contract", "Job share"], correct: 2, explanation: "Zero-hours contracts give employers maximum flexibility to match staffing to demand, but create income insecurity and lower staff loyalty." },
    { id: "hq-85", topic: "Management of People", q: "What is the main purpose of Workforce Planning in a large organisation?", options: ["Planning the office Christmas party", "Forecasting the exact number and skills of employees needed in the future to meet strategic objectives", "Calculating Gross Profit Ratio", "Managing supplier lead times"], correct: 1, explanation: "Workforce planning prevents costly skill shortages or overstaffing by anticipating retirements, expansion, and automation." },
    { id: "hq-86", topic: "Management of People", q: "Which HR policy outlines the formal steps management must follow when dealing with employee misconduct or poor performance?", options: ["Grievance procedure", "Disciplinary procedure", "Induction policy", "Recruitment policy"], correct: 1, explanation: "A clear disciplinary procedure ensures fair, consistent treatment and protects the organisation against unfair dismissal tribunals." },
    { id: "hq-87", topic: "Management of People", q: "What is a 'Works Council' in employee relations?", options: ["A government tax agency", "A joint committee of management and elected employee representatives meeting regularly to discuss workplace issues", "A type of industrial strike", "An external recruitment agency"], correct: 1, explanation: "Works councils encourage open two-way communication and consultation, reducing the likelihood of industrial disputes." },
    { id: "hq-88", topic: "Management of People", q: "Under the Working Time Regulations, what is the standard maximum average working week in the UK (unless opted out)?", options: ["35 hours", "40 hours", "48 hours", "60 hours"], correct: 2, explanation: "The Working Time Regulations protect employee health with a 48-hour average weekly cap, rest breaks, and paid annual leave." },
    { id: "hq-89", topic: "Management of People", q: "What is a key benefit of Coaching and Mentoring for staff development?", options: ["Requires closing the business for a month", "Provides personalised one-to-one guidance from experienced colleagues, building confidence and leadership skills", "Always cheaper than e-learning for 10,000 staff", "Eliminates the need for appraisals"], correct: 1, explanation: "Mentoring transfers institutional knowledge and boosts retention of high-potential employees." },
    { id: "hq-90", topic: "Management of People", q: "What is an employer 'Lock-Out'?", options: ["Employees refusing overtime", "Management closing the workplace and refusing to let staff work or receive pay during a dispute", "A security keypad on the warehouse", "A no-strike agreement"], correct: 1, explanation: "A lock-out is an extreme employer sanction during severe industrial disputes, though it halts output and damages reputation." },

    // Expanded Management of Finance (hq-91 to hq-100)
    { id: "hq-91", topic: "Management of Finance", q: "A Plc has Current Assets of £150,000, Closing Inventory of £50,000, and Current Liabilities of £100,000. What is its Acid Test Ratio?", options: ["1.5:1", "1:1", "0.5:1", "2:1"], correct: 1, explanation: "Acid Test = (£150,000 − £50,000) : £100,000 = £100,000 : £100,000 = 1:1 (healthy immediate liquidity!)." },
    { id: "hq-92", topic: "Management of Finance", q: "Using the same figures (Current Assets £150,000, Current Liabilities £100,000), what is the company's Working Capital?", options: ["£250,000", "£50,000", "£100,000", "£1.50"], correct: 1, explanation: "Working Capital = Current Assets (£150,000) − Current Liabilities (£100,000) = £50,000." },
    { id: "hq-93", topic: "Management of Finance", q: "A company has Profit for the Year of £60,000 and Equity of £400,000. What is its Return on Equity Employed (ROEE)?", options: ["10%", "15%", "25%", "6.7%"], correct: 1, explanation: "ROEE = (£60,000 ÷ £400,000) × 100 = 15%." },
    { id: "hq-94", topic: "Management of Finance", q: "Cost of Sales is £240,000 and Average Inventory is £40,000. What is the Rate of Inventory Turnover?", options: ["4 times", "6 times", "8 times", "60%"], correct: 1, explanation: "Rate of Inventory Turnover = £240,000 ÷ £40,000 = 6 times per year." },
    { id: "hq-95", topic: "Management of Finance", q: "What is 'Overtrading' in financial management?", options: ["Selling items below cost", "Expanding sales rapidly without sufficient working capital, causing a severe cash-flow crisis", "Having a Current Ratio of 5:1", "Refusing to offer credit"], correct: 1, explanation: "Overtrading happens when cash outflows for extra stock/wages occur long before credit customers pay cash in." },
    { id: "hq-96", topic: "Management of Finance", q: "Which item appears under CURRENT LIABILITIES on a Statement of Financial Position?", options: ["Premises", "Trade Payables and Bank Overdraft", "20-Year Mortgage", "Closing Inventory"], correct: 1, explanation: "Current Liabilities are short-term debts payable within 12 months (Trade Payables, Bank Overdraft, short-term tax due)." },
    { id: "hq-97", topic: "Management of Finance", q: "What does a Current Ratio of 4.5:1 suggest about a business?", options: ["Imminent insolvency", "Too much idle cash or excess inventory is tied up instead of being invested productively", "Cost of sales is too high", "Gross profit is negative"], correct: 1, explanation: "An ideal Current Ratio is ~1.5:1 to 2:1 — a very high ratio (e.g. 4.5:1) indicates inefficient use of working capital or overstocking." },
    { id: "hq-98", topic: "Management of Finance", q: "Why do SUPPLIERS inspect a company's liquidity ratios (Current & Acid Test) before granting 60-day trade credit?", options: ["To check how many shares they own", "To assess whether the company has enough short-term cash to pay its invoices on time", "To calculate the company's marketing budget", "To design the company logo"], correct: 1, explanation: "Suppliers want reassurance of healthy short-term liquidity before risking unpaid invoices." },
    { id: "hq-99", topic: "Management of Finance", q: "What is 'Sale and Leaseback' as a source of finance?", options: ["Selling inventory at half price", "Selling a property/asset for a large cash lump sum and immediately renting it back to keep using it", "Issuing new ordinary shares", "Applying for a government grant"], correct: 1, explanation: "Sale and leaseback unlocks major capital from property while keeping operations running, though ongoing rent becomes a permanent overhead." },
    { id: "hq-100", topic: "Management of Finance", q: "A firm's Profit for the Year is £45,000 on Sales Revenue of £300,000. What is its Profit for the Year Ratio?", options: ["12%", "15%", "20%", "30%"], correct: 1, explanation: "Profit for the Year Ratio = (£45,000 ÷ £300,000) × 100 = 15% (15p of final profit per £1 of sales)." }
  ]
};
