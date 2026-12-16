(function () {
  function randInt(min, max, step = 1) {
    const count = Math.floor((max - min) / step) + 1;
    return min + Math.floor(Math.random() * count) * step;
  }

  const HIGHER_CALC_SKILLS = [
    {
      id: "gpm",
      name: "Gross Profit Margin (%)",
      category: "Profitability Ratios",
      formula: "Gross Profit Ratio = (Gross Profit ÷ Sales Revenue) × 100",
      unit: "%",
      generate() {
        const rev = [40000, 50000, 80000, 100000, 200000][randInt(0, 4)];
        const pct = randInt(25, 65, 5);
        const gp = Math.round((rev * pct) / 100);
        return {
          prompt: `An Income Statement shows Sales Revenue of £${rev.toLocaleString()} and Gross Profit of £${gp.toLocaleString()}.\nCalculate the Gross Profit Ratio (%).`,
          answer: pct,
          unit: "%",
          steps: [
            `Gross Profit Ratio = (Gross Profit ÷ Sales Revenue) × 100`,
            `(£${gp.toLocaleString()} ÷ £${rev.toLocaleString()}) × 100 = ${pct}%`
          ]
        };
      }
    },
    {
      id: "pfym",
      name: "Profit for the Year Ratio (%)",
      category: "Profitability Ratios",
      formula: "Profit for the Year Ratio = (Profit for the Year ÷ Sales Revenue) × 100",
      unit: "%",
      generate() {
        const rev = [50000, 100000, 150000, 200000][randInt(0, 3)];
        const pct = randInt(8, 30, 2);
        const pfy = Math.round((rev * pct) / 100);
        return {
          prompt: `Sales Revenue = £${rev.toLocaleString()} and Profit for the Year = £${pfy.toLocaleString()}.\nCalculate the Profit for the Year Ratio (%).`,
          answer: pct,
          unit: "%",
          steps: [
            `Profit for the Year Ratio = (Profit for the Year ÷ Sales Revenue) × 100`,
            `(£${pfy.toLocaleString()} ÷ £${rev.toLocaleString()}) × 100 = ${pct}%`
          ]
        };
      }
    },
    {
      id: "roce",
      name: "ROCE (%)",
      category: "Profitability Ratios",
      formula: "ROCE = (Profit for the Year ÷ Capital Employed) × 100",
      unit: "%",
      generate() {
        const cap = [80000, 100000, 200000, 250000, 400000][randInt(0, 4)];
        const pct = randInt(10, 35, 5);
        const pfy = Math.round((cap * pct) / 100);
        return {
          prompt: `Profit for the Year = £${pfy.toLocaleString()} and Capital Employed (Opening Equity) = £${cap.toLocaleString()}.\nCalculate Return on Capital Employed — ROCE (%).`,
          answer: pct,
          unit: "%",
          steps: [
            `ROCE = (Profit for the Year ÷ Capital Employed) × 100`,
            `(£${pfy.toLocaleString()} ÷ £${cap.toLocaleString()}) × 100 = ${pct}%`
          ]
        };
      }
    },
    {
      id: "current_ratio",
      name: "Current Ratio (:1)",
      category: "Liquidity Ratios",
      formula: "Current Ratio = Current Assets ÷ Current Liabilities (expressed as X:1)",
      unit: ":1",
      generate() {
        const cl = [10000, 20000, 25000, 40000, 50000][randInt(0, 4)];
        const ratio = [1.2, 1.5, 1.8, 2.0, 2.2, 2.5][randInt(0, 5)];
        const ca = Math.round(cl * ratio);
        return {
          prompt: `Statement of Financial Position shows Current Assets = £${ca.toLocaleString()} and Current Liabilities = £${cl.toLocaleString()}.\nCalculate the Current Ratio (enter the number before :1, e.g. 2 or 1.5).`,
          answer: ratio,
          unit: ":1",
          steps: [
            `Current Ratio = Current Assets ÷ Current Liabilities`,
            `£${ca.toLocaleString()} ÷ £${cl.toLocaleString()} = ${ratio}:1`
          ]
        };
      }
    },
    {
      id: "acid_test",
      name: "Acid Test Ratio (:1)",
      category: "Liquidity Ratios",
      formula: "Acid Test Ratio = (Current Assets − Closing Inventory) ÷ Current Liabilities",
      unit: ":1",
      generate() {
        const cl = [10000, 20000, 25000, 40000][randInt(0, 3)];
        const ratio = [0.6, 0.8, 1.0, 1.2, 1.5][randInt(0, 4)];
        const inv = randInt(4000, 16000, 2000);
        const ca = Math.round(cl * ratio) + inv;
        return {
          prompt: `Current Assets = £${ca.toLocaleString()}, Closing Inventory = £${inv.toLocaleString()}, Current Liabilities = £${cl.toLocaleString()}.\nCalculate the Acid Test Ratio (enter the number before :1, e.g. 1.2).`,
          answer: ratio,
          unit: ":1",
          steps: [
            `Liquid Assets = £${ca.toLocaleString()} − £${inv.toLocaleString()} = £${(ca - inv).toLocaleString()}`,
            `Acid Test = £${(ca - inv).toLocaleString()} ÷ £${cl.toLocaleString()} = ${ratio}:1`
          ]
        };
      }
    },
    {
      id: "working_capital",
      name: "Working Capital (Net Current Assets)",
      category: "Statement of Financial Position",
      formula: "Working Capital = Current Assets − Current Liabilities",
      unit: "£",
      generate() {
        const cl = [20000, 30000, 45000, 60000, 80000][randInt(0, 4)];
        const wc = randInt(10000, 75000, 5000);
        const ca = cl + wc;
        return {
          prompt: `A Statement of Financial Position shows Current Assets = £${ca.toLocaleString()} and Current Liabilities = £${cl.toLocaleString()}.\nCalculate the organisation's Working Capital (Net Current Assets) in £.`,
          answer: wc,
          unit: "£",
          steps: [
            `Working Capital = Current Assets − Current Liabilities`,
            `£${ca.toLocaleString()} − £${cl.toLocaleString()} = £${wc.toLocaleString()}`
          ]
        };
      }
    },
    {
      id: "cash_closing",
      name: "Cash Budget Closing Balance",
      category: "Cash Budgeting",
      formula: "Closing Balance = Opening Balance + Total Receipts − Total Payments",
      unit: "£",
      generate() {
        const open = randInt(-3000, 8000, 1000);
        const rec = randInt(12000, 36000, 2000);
        const pay = randInt(10000, 34000, 2000);
        const ans = open + rec - pay;
        return {
          prompt: `Opening Balance: £${open.toLocaleString()}\nTotal Cash Receipts: £${rec.toLocaleString()}\nTotal Cash Payments: £${pay.toLocaleString()}\nCalculate the Closing Balance (£ — use minus sign if deficit).`,
          answer: ans,
          unit: "£",
          steps: [
            `Net Cash Flow = £${rec.toLocaleString()} − £${pay.toLocaleString()} = £${(rec - pay).toLocaleString()}`,
            `Closing Balance = £${open.toLocaleString()} + (£${(rec - pay).toLocaleString()}) = £${ans.toLocaleString()}`
          ]
        };
      }
    },
    {
      id: "inventory_turnover",
      name: "Rate of Inventory Turnover",
      category: "Efficiency Ratios",
      formula: "Rate of Inventory Turnover = Cost of Sales ÷ Average Inventory",
      unit: "times",
      generate() {
        const avgInv = [5000, 8000, 10000, 15000, 20000][randInt(0, 4)];
        const turns = randInt(4, 14, 1);
        const cos = avgInv * turns;
        return {
          prompt: `Cost of Sales = £${cos.toLocaleString()} and Average Inventory = £${avgInv.toLocaleString()}.\nCalculate the Rate of Inventory Turnover (number of times per year).`,
          answer: turns,
          unit: "times",
          steps: [
            `Rate of Inventory Turnover = Cost of Sales ÷ Average Inventory`,
            `£${cos.toLocaleString()} ÷ £${avgInv.toLocaleString()} = ${turns} times`
          ]
        };
      }
    }
  ];

  const HIGHER_GAP_BUSTER = [
    {
      id: "gb-h-1",
      topic: "Understanding Business",
      lessonTitle: "Business objectives & methods of growth",
      trapTitle: "Vertical vs Horizontal Integration",
      q: "A Scottish salmon processor buys a chain of retail fishmongers to sell directly to shoppers. What method of growth is this?",
      options: [
        "Forward vertical integration",
        "Backward vertical integration",
        "Horizontal integration",
        "Diversification (conglomerate)"
      ],
      correct: 0,
      examinerNote: "SQA Higher Course Reports note frequent confusion: Forward vertical = moving closer to the customer (retailer); Backward vertical = buying a supplier; Horizontal = merging with a direct competitor."
    },
    {
      id: "gb-h-2",
      topic: "Understanding Business",
      lessonTitle: "Organisational structures & restructuring",
      trapTitle: "Delayering vs Downsizing",
      q: "What is the precise Higher SQA difference between 'delayering' and 'downsizing'?",
      options: [
        "Delayering removes whole layers of middle management to flatten hierarchy, whereas downsizing reduces overall workforce size across the organisation",
        "Delayering closes factories, whereas downsizing promotes staff",
        "Delayering increases the chain of command, whereas downsizing widens span of control",
        "They are identical terms in Higher Business Management"
      ],
      correct: 0,
      examinerNote: "Do not use delayering and downsizing interchangeably! Delayering removes a management tier (shortening the chain of command & speeding communication); downsizing cuts headcount/capacity."
    },
    {
      id: "gb-h-3",
      topic: "Understanding Business",
      lessonTitle: "Decision making & role of a manager",
      trapTitle: "Strategic vs Tactical vs Operational Decisions",
      q: "A supermarket board decides to enter the German market over the next 5 years. What type of decision is this?",
      options: [
        "Strategic decision — long-term, high-risk, made by senior management",
        "Tactical decision — medium-term, made by middle management",
        "Operational decision — day-to-day routine, made by junior managers",
        "Contingency decision"
      ],
      correct: 0,
      examinerNote: "Higher SQA answers must link decision level to timeframe, risk, and who makes it: Strategic (long-term/senior), Tactical (medium-term/middle to achieve strategic aims), Operational (daily/supervisors)."
    },
    {
      id: "gb-h-4",
      topic: "Management of Marketing",
      lessonTitle: "Market research & sampling",
      trapTitle: "Quota vs Random Sampling",
      q: "Which sampling method divides the population into specific segments (e.g. 50% under 30, 50% over 30) and lets interviewers select matching respondents?",
      options: [
        "Quota sampling",
        "Random sampling",
        "Convenience sampling",
        "Desk sampling"
      ],
      correct: 0,
      examinerNote: "SQA Higher candidates often confuse Quota (representative subgroups chosen by interviewer — faster/cheaper, slight bias risk) with Random (every person has an equal chance — unbiased, needs full list)."
    },
    {
      id: "gb-h-5",
      topic: "Management of Marketing",
      lessonTitle: "Product, product portfolio & product life cycle",
      trapTitle: "Boston Matrix: Cash Cow vs Star",
      q: "In the Boston Matrix, a product with a HIGH market share in a LOW-growth mature market is a:",
      options: [
        "Cash Cow — generates steady profit to fund Problem Children/Stars",
        "Star — requires heavy investment to keep pace with fast growth",
        "Problem Child (Question Mark)",
        "Dog"
      ],
      correct: 0,
      examinerNote: "SQA markers expect you to link both axes (Market Share + Market Growth) AND the cash-flow implication: Cash Cows fund R&D/promotion for Problem Children."
    },
    {
      id: "gb-h-6",
      topic: "Management of Operations",
      lessonTitle: "Inventory management, warehousing & JIT",
      trapTitle: "Just-in-Time (JIT) Risk",
      q: "Which is a major risk of adopting Just-in-Time (JIT) inventory management?",
      options: [
        "Any supplier delay or transport disruption can immediately halt production due to zero buffer stock",
        "Huge warehouse rental costs from storing excess raw materials",
        "Large amounts of cash permanently tied up in unsold stock",
        "High risk of raw materials going out of date in storage"
      ],
      correct: 0,
      examinerNote: "JIT removes buffer stock to cut warehousing costs and free cash, BUT makes the firm completely reliant on reliable suppliers and loses bulk-buying discounts."
    },
    {
      id: "gb-h-7",
      topic: "Management of Operations",
      lessonTitle: "Advanced quality management (TQM, Benchmarking & Kaizen)",
      trapTitle: "Kaizen vs Benchmarking",
      q: "Encouraging every employee to suggest small, ongoing daily improvements to production processes is called:",
      options: [
        "Kaizen (continuous improvement)",
        "Benchmarking",
        "Quality control",
        "Outsourcing"
      ],
      correct: 0,
      examinerNote: "Keep Higher quality terms crisp: Kaizen = continuous small improvements by staff; Benchmarking = comparing performance against the industry leader; TQM = whole-organisation zero-defect culture."
    },
    {
      id: "gb-h-8",
      topic: "Management of People",
      lessonTitle: "Employee relations, trade unions & ACAS",
      trapTitle: "Conciliation vs Arbitration (ACAS)",
      q: "In an industrial dispute handled by ACAS, what makes ARBITRATION different from CONCILIATION?",
      options: [
        "In arbitration, an independent arbitrator listens to both sides and makes a binding final decision",
        "In arbitration, employees automatically go on strike",
        "In conciliation, the decision is legally imposed on management",
        "ACAS only represents employers, not trade unions"
      ],
      correct: 0,
      examinerNote: "SQA Higher Course Reports repeatedly flag ACAS confusion: Conciliation = brings both sides together to reach THEIR OWN agreement; Arbitration = third party makes a BINDING ruling."
    },
    {
      id: "gb-h-9",
      topic: "Management of People",
      lessonTitle: "Motivation, leadership & working practices",
      trapTitle: "Core vs Flexible Workers (Shamrock)",
      q: "Why might a business employ a mix of core staff and flexible/agency staff (flexi-workforce)?",
      options: [
        "Keeps specialist knowledge in-house while flexing labour costs up and down with seasonal demand",
        "Eliminates the need for any employment legislation",
        "Guarantees zero staff turnover across all departments",
        "Removes the need to pay National Minimum Wage"
      ],
      correct: 0,
      examinerNote: "Always link Higher HR answers to business impact: core staff retain expertise/loyalty, while peripheral/temporary staff control wage costs during peak vs quiet periods."
    },
    {
      id: "gb-h-10",
      topic: "Management of Finance",
      lessonTitle: "Ratio analysis: Profitability, Liquidity & Efficiency",
      trapTitle: "Acid Test Excludes Inventory",
      q: "Why is Closing Inventory subtracted from Current Assets in the Acid Test Ratio?",
      options: [
        "Because inventory is the least liquid current asset and may not be sold quickly for cash to pay urgent bills",
        "Because inventory is a non-current (fixed) asset",
        "Because inventory counts as a current liability",
        "Because SQA only includes inventory in the Income Statement"
      ],
      correct: 0,
      examinerNote: "Classic Higher SQA explanation mark: Acid Test measures immediate liquidity (ideal 1:1) by removing inventory, which cannot be turned into cash instantly."
    },
    {
      id: "gb-h-11",
      topic: "Management of Finance",
      lessonTitle: "Ratio analysis: Profitability, Liquidity & Efficiency",
      trapTitle: "Interpreting a Very High Current Ratio",
      q: "A company's Current Ratio is 4.5:1 (well above the 2:1 benchmark). Why could this actually be a concern?",
      options: [
        "Too much cash or inventory is sitting idle instead of being invested productively to grow the business",
        "The company is immediately bankrupt and cannot pay any short-term debts",
        "Gross profit margin must be negative",
        "The company has too many long-term loans"
      ],
      correct: 0,
      examinerNote: "Higher SQA analysis rewards nuanced interpretation: below 1.5:1 risks liquidity problems, while excessively high ratios (e.g. 4:1+) suggest idle cash or over-stocking."
    },
    {
      id: "gb-h-12",
      topic: "Management of Finance",
      lessonTitle: "Users of financial information, limitations & finance technology",
      trapTitle: "Limitations of Ratio Analysis",
      q: "Which is a key limitation of using financial ratios to judge a company's performance?",
      options: [
        "Ratios are based on historical data and ignore qualitative factors like staff morale, brand image, or inflation",
        "Ratios can only be calculated by HM Revenue & Customs",
        "Ratios cannot be compared with previous years",
        "Ratios only apply to charities and the public sector"
      ],
      correct: 0,
      examinerNote: "High-scoring Higher answers always state specific limitations: historical figures, inflation distortion, different accounting policies, and exclusion of non-financial factors (morale, quality, PESTEC)."
    }
  ];

  const HIGHER_FILL_GAPS = [
    { id: "fg-h-1", topic: "Understanding Business", before: "A ", after: " structure groups staff into cross-functional project teams where employees report to two managers.", answer: "matrix", choices: ["matrix", "functional", "tall", "entrepreneurial"], explanation: "Matrix structures combine specialist expertise across projects, though dual authority can cause conflict." },
    { id: "fg-h-2", topic: "Understanding Business", before: "When a business merges with a direct competitor at the same stage of production, this is ", after: " integration.", answer: "horizontal", choices: ["horizontal", "forward vertical", "backward vertical", "organic"], explanation: "Horizontal integration increases market share and unlocks economies of scale." },
    { id: "fg-h-3", topic: "Understanding Business", before: "Removing entire layers of middle management to flatten a hierarchy is called ", after: ".", answer: "delayering", choices: ["delayering", "outsourcing", "diversification", "franchising"], explanation: "Delayering shortens the chain of command and speeds up communication, while widening span of control." },
    { id: "fg-h-4", topic: "Understanding Business", before: "Long-term, high-risk decisions made by senior executives are ", after: " decisions.", answer: "strategic", choices: ["strategic", "tactical", "operational", "programmed"], explanation: "Strategic decisions set the long-term direction of the whole organisation." },
    { id: "fg-h-5", topic: "Management of Marketing", before: "In the Boston Matrix, a product with low market share in a high-growth market is a ", after: ".", answer: "Problem Child", choices: ["Problem Child", "Cash Cow", "Star", "Dog"], explanation: "Problem Children (Question Marks) need heavy investment to become Stars or risk becoming Dogs." },
    { id: "fg-h-6", topic: "Management of Marketing", before: "The Extended Marketing Mix adds People, Process, and ", after: " to the traditional 4Ps.", answer: "Physical Evidence", choices: ["Physical Evidence", "Profitability", "Public Sector", "Production"], explanation: "The 7Ps (Product, Price, Place, Promotion, People, Process, Physical Evidence) are crucial for service businesses." },
    { id: "fg-h-7", topic: "Management of Marketing", before: "Selling a product below cost price to attract shoppers into a store to buy higher-margin goods is ", after: " pricing.", answer: "loss leader", choices: ["loss leader", "skimming", "cost-plus", "destroyer"], explanation: "Supermarkets commonly use loss leaders to drive footfall and overall basket spend." },
    { id: "fg-h-8", topic: "Management of Marketing", before: "Dividing a population into representative subgroups before interviewing matching respondents is ", after: " sampling.", answer: "quota", choices: ["quota", "random", "census", "convenience"], explanation: "Quota sampling ensures target demographics are represented without needing a full population list." },
    { id: "fg-h-9", topic: "Management of Operations", before: "A culture where every employee takes responsibility for achieving zero defects across all operations is ", after: ".", answer: "TQM", choices: ["TQM", "Quality Control", "Batch Production", "Just-in-Case"], explanation: "Total Quality Management (TQM) embeds quality into every employee's role and cuts waste." },
    { id: "fg-h-10", topic: "Management of Operations", before: "Comparing your firm's processes and standards against the best-in-class industry leader is ", after: ".", answer: "benchmarking", choices: ["benchmarking", "kaizen", "quality circles", "outsourcing"], explanation: "Benchmarking identifies performance gaps and adopts proven best practices." },
    { id: "fg-h-11", topic: "Management of Operations", before: "Ordering raw materials to arrive only as they are needed on the production line is ", after: " inventory control.", answer: "Just-in-Time (JIT)", choices: ["Just-in-Time (JIT)", "Buffer Stock", "Economic Order", "Over-stocking"], explanation: "JIT slashes storage costs and frees working capital, but relies heavily on dependable suppliers." },
    { id: "fg-h-12", topic: "Management of Operations", before: "The Japanese philosophy of continuous small improvements suggested by workers is ", after: ".", answer: "Kaizen", choices: ["Kaizen", "Delayering", "Centralisation", "Factoring"], explanation: "Kaizen empowers staff on the shop floor to spot inefficiencies and improve quality continuously." },
    { id: "fg-h-13", topic: "Management of People", before: "A leadership style where the manager consults staff and involves them in decision-making is ", after: ".", answer: "democratic", choices: ["democratic", "autocratic", "bureaucratic", "centralised"], explanation: "Democratic leadership boosts motivation and creativity, though decision-making can be slower." },
    { id: "fg-h-14", topic: "Management of People", before: "When ACAS brings employer and union together to agree their own compromise, this is ", after: ".", answer: "conciliation", choices: ["conciliation", "arbitration", "work-to-rule", "lockout"], explanation: "Conciliation helps both sides negotiate a voluntary settlement; arbitration imposes a binding decision." },
    { id: "fg-h-15", topic: "Management of People", before: "A formal review meeting evaluating an employee's past performance and setting training targets is a staff ", after: ".", answer: "appraisal", choices: ["appraisal", "induction", "grievance", "redundancy"], explanation: "Appraisals identify training needs, reward high performance, and align staff with business objectives." },
    { id: "fg-h-16", topic: "Management of People", before: "Employees strictly following every rule in their contract to slow down output is called ", after: ".", answer: "work-to-rule", choices: ["work-to-rule", "sit-in", "overtime ban", "strike"], explanation: "Work-to-rule disrupts productivity while allowing employees to keep receiving their normal pay." },
    { id: "fg-h-17", topic: "Management of Finance", before: "Selling unpaid customer invoices to a third party for immediate cash (minus a fee) is debt ", after: ".", answer: "factoring", choices: ["factoring", "debentures", "equity", "leasing"], explanation: "Debt factoring improves immediate cash flow quickly, though the firm sacrifices a percentage of the invoice value." },
    { id: "fg-h-18", topic: "Management of Finance", before: "The ", after: " ratio measures immediate liquidity by excluding closing inventory from current assets.", answer: "Acid Test", choices: ["Acid Test", "Current", "ROCE", "Gross Profit"], explanation: "Acid Test = (Current Assets − Inventory) ÷ Current Liabilities; ideal benchmark is around 1:1." },
    { id: "fg-h-19", topic: "Management of Finance", before: "Return on Capital Employed (ROCE) shows the percentage return earned on ", after: " invested in the business.", answer: "capital", choices: ["capital", "inventory", "overdrafts", "expenses"], explanation: "Higher ROCE indicates more efficient use of investors' capital compared with bank interest rates or rivals." },
    { id: "fg-h-20", topic: "Management of Finance", before: "Issuing new shares to existing shareholders at a discounted price to raise equity capital is a ", after: " issue.", answer: "rights", choices: ["rights", "debenture", "grant", "hire purchase"], explanation: "A rights issue raises permanent equity capital without increasing debt or diluting existing shareholders' control." }
  ];

  window.REVISION_LAB_DATA = {
    level: "Higher",
    scqf: "SCQF Level 6",
    defaultSim: { revenue: 400000, cos: 180000, expenses: 140000, curAssets: 90000, inventory: 30000, curLiab: 50000, capEmployed: 320000 },
    calcSkills: HIGHER_CALC_SKILLS,
    gapBuster: HIGHER_GAP_BUSTER,
    fillGaps: HIGHER_FILL_GAPS
  };
})();
