window.SQA_LESSON_GUIDES = {
  // =========================================================================
  // 1. UNDERSTANDING BUSINESS (Higher SCQF Level 6 — 7 Lessons)
  // =========================================================================
  "Role of business & sectors of industry": {
    specOutcomes: [
      "Explain the role of business in society (wealth creation, employment, innovation, satisfying needs/wants, adding value).",
      "Describe all FOUR sectors of industry at Higher level: Primary, Secondary, Tertiary, and Quaternary (knowledge/R&D/ICT).",
      "Explain interdependence between sectors of industry and how disruption in one sector affects large organisations."
    ],
    deepNotes: [
      "Higher Focus — Quaternary Sector: Intellectual, knowledge-based services (biotech R&D, software engineering, AI/data analytics, consultancy) that drive competitive advantage in modern economies like Scotland.",
      "Interdependence Chain: A large manufacturer depends on Primary raw materials, Secondary processing, Tertiary logistics/retailing, and Quaternary IT/analytics — disruption in ANY link raises costs or halts supply."
    ],
    comparisonTable: {
      title: "Higher Sectors of Industry (SCQF Level 6)",
      headers: ["Sector", "Core Activity", "Higher Scottish / UK Example"],
      rows: [
        ["Primary", "Extracts raw materials from earth/sea", "North Sea energy, Scottish forestry & salmon farming"],
        ["Secondary", "Manufactures/processes raw materials into goods", "Scotch whisky distilling, aerospace manufacturing"],
        ["Tertiary", "Delivers commercial & personal services", "Supermarket retailing, banking, logistics, hospitality"],
        ["Quaternary (Higher)", "Knowledge, R&D, ICT & financial consultancy", "Skyscanner tech, biotech R&D, financial analytics"]
      ]
    },
    mistakes: [
      "Forgetting the Quaternary sector — Higher Business Management specifically assesses all 4 sectors!",
      "Describing sectors without explaining interdependence (how a shock in Primary/Tertiary impacts another firm's costs or sales)."
    ],
    model: "Q: Explain how interdependence between sectors of industry can affect a large food manufacturer. (3 marks)\n• A poor harvest in the primary sector causes ingredient shortages and higher raw material prices, which increases the manufacturer's cost of sales and squeezes profit margins. (1)\n• Industrial action by tertiary transport/logistics firms delays deliveries to supermarkets, leading to spoilt perishable stock and lost sales revenue. (1)\n• Outages in quaternary IT/inventory systems disrupt automated ordering, resulting in stockouts and dissatisfied retail clients. (1)",
    tasks: [
      { prompt: "Describe the Quaternary sector and give two examples of organisations in it. (2 marks)", answer: "The quaternary sector provides knowledge-based, intellectual services such as R&D, software development, and data consultancy (1) — for example, pharmaceutical research labs or fintech/travel-tech firms like Skyscanner (1)." },
      { prompt: "Explain how a large business adds value across the chain of production. (2 marks)", answer: "By processing raw materials into branded finished goods and delivering convenient customer service (1), the organisation can charge a higher selling price than its input costs, generating profit and wealth (1)." }
    ]
  },

  "Types of organisations & multinationals": {
    specOutcomes: [
      "Compare Private Limited Companies (Ltd), Public Limited Companies (Plc), Public Corporations, Third Sector Social Enterprises, and Multinational Corporations (MNCs).",
      "Explain features of a Plc: Stock Exchange flotation, divorce of ownership and control, hostile takeover risk, and public financial disclosure.",
      "Discuss the advantages and disadvantages of Multinationals (MNCs) to BOTH the MNC itself AND the host country."
    ],
    deepNotes: [
      "Divorce of Ownership & Control (Higher Term): In a Plc, shareholders OWN the company while a Board of Directors CONTROLS day-to-day strategy — objectives can clash (e.g. short-term dividends vs long-term R&D investment).",
      "MNC Host-Country Balance: Benefits = inward investment, jobs, tax revenue, tech transfer. Drawbacks = repatriation of profits abroad, local rivals forced out, low-skilled jobs, potential environmental/tax avoidance issues."
    ],
    comparisonTable: {
      title: "Higher Comparison: Ltd vs Plc",
      headers: ["Feature", "Private Limited Company (Ltd)", "Public Limited Company (Plc)"],
      rows: [
        ["Share Sales", "Sold privately to invited investors only", "Floated & traded publicly on the Stock Exchange"],
        ["Capital Raising", "Moderate capital raised", "Vast share capital raised for global expansion"],
        ["Takeover Risk", "Protected — existing shareholders approve transfers", "Vulnerable to hostile takeover (>50% shares bought)"],
        ["Privacy & Control", "Greater privacy; owners often manage directly", "Must publish full accounts; divorce of ownership & control"]
      ]
    },
    mistakes: [
      "Saying a Plc is in the Public sector — a Plc is a PRIVATE sector company!",
      "Giving only one-sided points when asked to 'Discuss' Multinationals — always balance benefits AND drawbacks."
    ],
    model: "Q: Compare a Plc with an Ltd. (2 marks)\n• Both a Plc and an Ltd have limited liability, protecting shareholders' personal assets from business debts. (1)\n• A Plc can sell shares publicly on the Stock Exchange to raise huge capital, whereas an Ltd can only sell shares privately to invited investors. (1)",
    tasks: [
      { prompt: "Explain what is meant by 'divorce of ownership and control' in a Plc. (2 marks)", answer: "Shareholders own the Plc by purchasing shares, but appoint a Board of Directors to run daily operations (1), which can create conflict if managers prioritise growth/bonuses while shareholders want higher dividends (1)." },
      { prompt: "Discuss the impact of a Multinational locating in a host country. (2 marks)", answer: "It creates local employment and brings inward investment/new technology (1); however, profits are often repatriated to the home country and local small businesses may be driven out of the market (1)." }
    ]
  },

  "Business objectives & methods of growth": {
    specOutcomes: [
      "Explain Higher organisational objectives: Profit Maximisation, Growth, Market Share, Survival, Managerial Objectives, Social Responsibility, and Maximising Shareholder Value.",
      "Distinguish between Internal (Organic) growth and External (Inorganic) growth: Horizontal Integration, Backward/Forward Vertical Integration, Conglomerate Diversification, Demerger, Divestment, and Outsourcing.",
      "Explain Economies of Scale (purchasing, technical, financial, marketing, managerial) and Diseconomies of Scale."
    ],
    deepNotes: [
      "Integration Types: Horizontal = rival at SAME stage (removes competition, cuts costs via economies of scale). Backward Vertical = acquires supplier (guarantees quality/supply). Forward Vertical = acquires retailer/distributor (controls outlet/margin). Conglomerate = unrelated industry (spreads risk).",
      "Retrenchment / Downsizing: Divestment sells an unprofitable subsidiary; Demerger splits one large group into separate focused firms; Outsourcing contracts out non-core tasks (e.g. IT/cleaning)."
    ],
    comparisonTable: {
      title: "Higher Methods of External Growth & Restructuring",
      headers: ["Method", "How It Works", "Key Strategic Benefit"],
      rows: [
        ["Horizontal Integration", "Merger/takeover of a direct competitor", "Increases market share & purchasing economies of scale"],
        ["Backward Vertical", "Acquires a supplier of raw materials", "Secures reliable supply/quality & removes supplier profit margin"],
        ["Forward Vertical", "Acquires a retailer or distributor", "Controls customer experience & guarantees sales outlets"],
        ["Conglomerate (Diversification)", "Acquires firm in an unrelated industry", "Spreads financial risk if one market declines"],
        ["Divestment / Outsourcing", "Sells subsidiary / contracts out non-core task", "Raises capital & focuses management on core competencies"]
      ]
    },
    mistakes: [
      "Confusing Horizontal (same stage / rival) with Vertical (supplier or customer in the supply chain).",
      "Saying economies of scale make a business 'cheaper' without specifying LOWER UNIT COSTS (cost per unit falls as output rises)."
    ],
    model: "Q: Explain two benefits of horizontal integration. (2 marks)\n• Taking over a direct competitor increases market share and removes a rival, leading to higher sales revenue. (1)\n• Greater combined output enables bulk buying of raw materials (purchasing economies of scale), reducing unit costs and increasing profit margins. (1)",
    tasks: [
      { prompt: "Distinguish between Backward Vertical and Forward Vertical integration. (2 marks)", answer: "Backward vertical integration acquires a supplier of raw materials to control input quality and supply, whereas forward vertical integration acquires a retailer or distributor to control final sales outlets (2)." },
      { prompt: "Explain one diseconomy of scale a rapidly growing Plc might face. (2 marks)", answer: "Communication becomes slower and distorted across many layers and global branches (1), leading to poor coordination, higher admin costs, and rising unit costs (1)." }
    ]
  },

  "Organisational structures & restructuring": {
    specOutcomes: [
      "Describe and compare Tall vs Flat structures, Centralised vs Decentralised decision-making, Functional, Product/Market, Geographical, and Matrix organisational structures.",
      "Define Chain of Command, Span of Control, Delegation, and Authority vs Responsibility.",
      "Discuss Organisational Restructuring: Delayering and Downsizing."
    ],
    deepNotes: [
      "Matrix Structure (Higher Favourite): Combines functional departments with cross-functional project teams. Great for innovation and specialist sharing, but 'dual authority' (two managers) can cause conflicting priorities and employee stress.",
      "Centralised vs Decentralised: Centralised keeps decisions at HQ (consistent branding & bulk-buying control, but slow local response). Decentralised delegates to local branches (fast local response & motivated managers, but inconsistent standards)."
    ],
    mistakes: [
      "Confusing Tall structure (long chain of command, narrow span of control) with Flat structure (short chain, wide span).",
      "Describing delayering as 'sacking frontline workers' — delayering specifically removes layers of MIDDLE management."
    ],
    model: "Q: Discuss the use of a Matrix organisational structure. (2 marks)\n• Bringing specialists from different departments into project teams encourages innovation and faster problem-solving. (1)\n• However, employees report to both a functional manager and a project manager (dual authority), which can create conflicting priorities and stress. (1)",
    tasks: [
      { prompt: "Explain two impacts of delayering a large organisation. (2 marks)", answer: "Removing middle management cuts salary overheads and speeds up vertical communication (1); however, remaining managers have wider spans of control, increasing workload and reducing promotion opportunities (1)." }
    ]
  },

  "Decision making & role of a manager": {
    specOutcomes: [
      "Distinguish between Strategic (long-term, high-risk, senior directors), Tactical (medium-term, departmental managers), and Operational (day-to-day, routine, junior managers/supervisors) decisions.",
      "Describe the Structured Decision-Making Model (POGADSCIE) and SWOT Analysis.",
      "Describe Henri Fayol's Roles of a Manager (Plan, Organise, Command, Coordinate, Control, Delegate, Motivate)."
    ],
    deepNotes: [
      "SWOT Analysis: Strengths & Weaknesses are INTERNAL (controllable); Opportunities & Threats are EXTERNAL (PESTEC — outside the business's control).",
      "Quality of Decision Making depends on accurate/timely information, manager experience, available finance, staff buy-in, and risk appetite."
    ],
    comparisonTable: {
      title: "Higher Decision-Making Levels",
      headers: ["Decision Type", "Made By", "Timescale & Example"],
      rows: [
        ["Strategic", "Board of Directors / CEO", "Long-term (3–5+ yrs), high risk: expanding into Europe or taking over a rival"],
        ["Tactical", "Middle / Functional Managers", "Medium-term (months–1 yr): launching a new marketing campaign or hiring 10 staff"],
        ["Operational", "Supervisors / Team Leaders", "Day-to-day, low risk: writing weekly staff rotas or ordering routine stock"]
      ]
    },
    mistakes: [
      "Putting External factors (like competitors or recession) inside Strengths/Weaknesses of a SWOT analysis instead of Opportunities/Threats.",
      "Giving a tactical example (like a monthly rota) for a Strategic decision."
    ],
    model: "Q: Distinguish between strategic and operational decisions. (2 marks)\n• Strategic decisions are long-term, high-risk decisions made by senior directors (such as entering a new overseas market), whereas operational decisions are routine day-to-day decisions made by junior managers (such as organising daily staff shifts). (2)",
    tasks: [
      { prompt: "Identify which elements of SWOT are internal and which are external. (2 marks)", answer: "Strengths and Weaknesses are internal factors controlled by the organisation (1); Opportunities and Threats are external factors outside its control (1)." }
    ]
  },

  "Internal factors & corporate culture": {
    specOutcomes: [
      "Explain how Internal Factors (Finance, Human Resources, Technology, Corporate Culture) determine organisational success.",
      "Describe how Corporate Culture ('the way things are done around here') is built: mission statements, uniforms, staff induction, leadership style, reward systems, and office environment.",
      "Explain the benefits of a strong positive corporate culture (motivation, low turnover, consistent customer experience, clear identity)."
    ],
    deepNotes: [
      "Strong Corporate Culture aligns staff behaviour with strategic goals — e.g. a customer-focused, innovative culture encourages staff initiative without needing micro-management, though a rigid culture can resist necessary change."
    ],
    mistakes: [
      "Defining corporate culture vaguely as 'how nice the office is' without linking to shared values, beliefs, symbols, and staff behaviour."
    ],
    model: "Q: Explain how a strong corporate culture benefits a large retailer. (2 marks)\n• Shared values and clear standards encourage employees to deliver consistent, high-quality customer service across all branches, improving brand loyalty. (1)\n• Staff feel a stronger sense of belonging and purpose, which increases motivation and reduces labour turnover. (1)",
    tasks: [
      { prompt: "Describe two ways a business can create a strong corporate culture. (2 marks)", answer: "Providing a clear mission statement and thorough induction training so new staff adopt company values (1), and using consistent uniforms, rituals, or team recognition rewards (1)." }
    ]
  },

  "External factors (PESTEC) & stakeholders": {
    specOutcomes: [
      "Analyse all 6 PESTEC external factors at Higher depth (Political, Economic, Social, Technological, Environmental, Competitive) including interest rates, inflation, exchange rates, legislation, demographics, and sustainability.",
      "Explain how Internal and External Stakeholders exert influence and how stakeholder conflicts arise in large Plcs (e.g. institutional shareholders vs trade unions/employees)."
    ],
    deepNotes: [
      "Exchange Rate Impact (Higher Favourite — SPICED): A Stronger Pound makes Imports Cheaper and Exports Dearer (bad for UK exporters like Scotch whisky; good for UK retailers importing stock!).",
      "Stakeholder Conflict: Cutting wages or automating factories boosts short-term shareholder dividends, but angers employees/unions and risks industrial action."
    ],
    mistakes: [
      "Getting exchange rate impacts backwards — remember SPICED (Strong Pound: Imports Cheaper, Exports Dearer)!",
      "Naming a PESTEC factor without explaining the specific business consequence on costs, demand, or strategy."
    ],
    model: "Q: Explain how a rise in UK interest rates could impact a Plc. (2 marks)\n• Repayments on variable-rate bank loans increase, raising finance expenses and reducing profit for the year. (1)\n• Consumers face higher mortgage costs and have less disposable income, leading to lower demand and falling sales revenue. (1)",
    tasks: [
      { prompt: "Explain how a stronger UK pound (£) affects a Scottish whisky exporter. (2 marks)", answer: "A stronger pound makes Scottish whisky more expensive for overseas buyers (Exports Dearer) (1), which can reduce international demand and lower export sales revenue (1)." }
    ]
  },

  // =========================================================================
  // 2. MANAGEMENT OF MARKETING (Higher — 7 Lessons)
  // =========================================================================
  "Customers, consumer behaviour & segmentation": {
    specOutcomes: [
      "Explain Consumer-led vs Product-led marketing approaches.",
      "Describe Higher Market Segmentation criteria (Demographic, Geographic, Psychographic/Lifestyle, Behavioural/Loyalty) and Niche vs Mass Marketing.",
      "Explain the benefits and risks of Niche marketing vs Mass marketing."
    ],
    deepNotes: [
      "Niche Marketing targets a small specialised segment (less direct competition, premium prices, strong loyalty — but limited sales volume and high vulnerability if trends shift). Mass Marketing targets the whole market (huge economies of scale, but intense competition)."
    ],
    mistakes: [
      "Listing 'age and gender' without explaining HOW segmentation helps tailor the 7Ps and reduce wasted promotional spend."
    ],
    model: "Q: Explain two benefits of market segmentation for a large clothing retailer. (2 marks)\n• Grouping consumers by age, income, and lifestyle allows the retailer to design tailored clothing ranges that meet specific customer needs, boosting sales. (1)\n• Advertising can be focused precisely on channels used by each segment, reducing wasted marketing expenditure. (1)",
    tasks: [
      { prompt: "Compare Mass Marketing with Niche Marketing. (2 marks)", answer: "Mass marketing targets the whole market with standardised products to gain economies of scale, whereas niche marketing targets a small specialised segment with tailored products often sold at a premium price (2)." }
    ]
  },

  "Market research & sampling": {
    specOutcomes: [
      "Compare Primary (Field) vs Secondary (Desk) research and Qualitative vs Quantitative data.",
      "Compare Random Sampling vs Quota Sampling (advantages & disadvantages of each).",
      "Evaluate market research methods (hall tests, consumer panels, test marketing, loyalty-card big data) and factors affecting reliability (sample size, bias, cost)."
    ],
    deepNotes: [
      "Random vs Quota Sampling: Random gives everyone an equal chance (unbiased, but may miss key segments and needs a full population list). Quota selects exact numbers per target subgroup (representative & cheaper, but interviewer selection bias risk).",
      "Test Marketing trials a product in one region first — cuts national launch risk, but reveals the idea to competitors!"
    ],
    comparisonTable: {
      title: "Higher Market Research & Sampling Comparison",
      headers: ["Method", "How It Works", "Key Strength", "Key Limitation"],
      rows: [
        ["Random Sampling", "Every person has equal chance of selection", "Eliminates selection bias", "May accidentally miss key target segments"],
        ["Quota Sampling", "Fixed quotas per target subgroup (age/gender)", "Guarantees target market representation", "Risk of interviewer bias when picking respondents"],
        ["Qualitative Data", "Opinions, attitudes, reasons (focus groups)", "Explains WHY customers buy or dislike items", "Harder to quantify/compare statistically"],
        ["Quantitative Data", "Numerical stats & % (closed surveys, EPOS)", "Easy to analyse, chart & compare trends", "Does not explain underlying reasons behind numbers"]
      ]
    },
    mistakes: [
      "Confusing Quota sampling with Random sampling, or confusing 'sampling' with handing out free food samples!",
      "Saying primary research is always better — secondary research is far cheaper and faster for macro market trends."
    ],
    model: "Q: Compare Random sampling with Quota sampling. (2 marks)\n• Random sampling gives every member of the population an equal chance of selection to avoid bias, whereas quota sampling divides respondents into fixed target subgroups to ensure key segments are represented. (1)\n• Quota sampling is usually quicker and cheaper to carry out, whereas random sampling can be costly and time-consuming to reach selected individuals. (1)",
    tasks: [
      { prompt: "Explain one advantage and one disadvantage of Test Marketing. (2 marks)", answer: "It tests real customer demand in one region before committing to a costly national launch, reducing failure risk (1); however, competitors see the product early and can launch a rival version (1)." }
    ]
  },

  "Product, product portfolio & product life cycle": {
    specOutcomes: [
      "Explain the stages of New Product Development (idea generation → screening → prototype → test marketing → launch).",
      "Analyse the Product Life Cycle (PLC) and Extension Strategies.",
      "Apply the Boston Matrix (Stars, Cash Cows, Problem Children/Question Marks, Dogs) to manage a balanced Product Portfolio, plus Own Brands vs Manufacturer Brands."
    ],
    deepNotes: [
      "Boston Matrix (Core Higher Topic): Balanced portfolios use surplus cash from Cash Cows (high share, low growth) to fund Stars (high share, high growth) and promising Problem Children (low share, high growth), while divesting/dropping Dogs (low share, low growth).",
      "Branding Benefits: Enables premium pricing, builds repeat loyalty, and allows brand extensions into new categories (though a scandal on one product damages the entire brand family!)."
    ],
    comparisonTable: {
      title: "Higher Boston Matrix Quick Guide",
      headers: ["Quadrant", "Market Growth", "Market Share", "Recommended Strategy"],
      rows: [
        ["Star", "High", "High", "Invest heavily to defend share as market matures"],
        ["Cash Cow", "Low", "High", "Milk steady surplus cash to fund Stars & Problem Children"],
        ["Problem Child (Question Mark)", "High", "Low", "Invest selectively to build share OR withdraw"],
        ["Dog", "Low", "Low", "Divest, discontinue, or reposition"]
      ]
    },
    mistakes: [
      "Saying Cash Cows have 'high growth' — Cash Cows have LOW market growth and HIGH market share!",
      "Describing the Boston Matrix without explaining WHY a balanced portfolio protects cash flow and long-term survival."
    ],
    model: "Q: Explain why a large organisation aims to maintain a balanced product portfolio using the Boston Matrix. (3 marks)\n• Surplus cash generated by established Cash Cows (high share, low growth) can be reinvested to develop Stars and Problem Children without heavy borrowing. (1)\n• Having Stars in fast-growing markets ensures future revenue once older Cash Cows enter decline. (1)\n• Relying on multiple products across different stages spreads financial risk if one product fails. (1)",
    tasks: [
      { prompt: "Identify the market growth and market share of a 'Problem Child' and justify one action management could take. (2 marks)", answer: "High market growth and low market share (1). Management could invest heavily in promotion to turn it into a Star, or withdraw it to avoid wasting cash if rivals dominate (1)." }
    ]
  },

  "Pricing strategies & tactics": {
    specOutcomes: [
      "Describe and justify Higher pricing strategies: Skimming, Penetration, Cost-Plus, Competitive, Market-Oriented, Promotional, Destroyer (Predatory), Loss-Leader, Psychological, and Price Discrimination.",
      "Link choice of pricing strategy to product life cycle stage, brand image, competition, and cost structure."
    ],
    deepNotes: [
      "Higher Pricing Additions: Destroyer (Predatory) pricing sets prices below cost to force rivals out (illegal in many jurisdictions); Loss-Leader prices one popular item below cost to attract shoppers who buy full-margin goods; Price Discrimination charges different segments different prices for the same service (e.g. peak vs off-peak rail fares)."
    ],
    mistakes: [
      "Mixing up Loss-Leader (legal supermarket tactic on one item) with Destroyer Pricing (deliberately driving competitors out of business)."
    ],
    model: "Q: Justify why a supermarket might use loss-leader pricing. (2 marks)\n• Selling everyday essentials (like bread or milk) below cost attracts higher customer footfall into the store. (1)\n• Once inside, shoppers purchase higher-margin products during their full shop, increasing overall store sales revenue and profit. (1)",
    tasks: [
      { prompt: "Describe Price Discrimination and give one real-world example. (2 marks)", answer: "Charging different prices to different market segments for the exact same product or service (1), such as train operators charging higher fares for peak commuter trains than off-peak trains (1)." }
    ]
  },

  "Place, channels of distribution & e-commerce": {
    specOutcomes: [
      "Evaluate Direct (Producer → Consumer), Retailer, Wholesaler, and Agent channels of distribution.",
      "Explain Multi-Channel / Omni-Channel distribution (Click & Collect, physical stores + e-commerce + mobile apps).",
      "Discuss the impact of E-Commerce on distribution costs, market reach, warehousing, and customer returns."
    ],
    deepNotes: [
      "Wholesalers 'break bulk' (buy huge quantities from producers and sell smaller lots to independent retailers), reducing the producer's storage and delivery administration — though each intermediary reduces the producer's margin."
    ],
    mistakes: [
      "Saying e-commerce has 'no costs' — online retailers face website/cyber-security investment, automated warehouse logistics, and high free-returns processing costs."
    ],
    model: "Q: Discuss selling direct to consumers via an e-commerce website. (2 marks)\n• Selling direct cuts out wholesalers and retailers, allowing the business to keep a higher profit margin and reach global customers 24/7. (1)\n• However, the organisation must absorb high delivery, packaging, and customer-returns handling costs, and faces intense online price comparison. (1)",
    tasks: [
      { prompt: "Explain two benefits of using a Wholesaler for a small food manufacturer. (2 marks)", answer: "The wholesaler buys in bulk and breaks bulk for hundreds of small shops, saving the manufacturer transport and admin costs (1), and provides warehousing space that lowers storage overheads (1)." }
    ]
  },

  "Promotion & public relations": {
    specOutcomes: [
      "Distinguish between Above-the-Line (paid mass media: TV, radio, digital ads) and Below-the-Line promotion (sales promotions, PR, sponsorship, direct mail, exhibitions).",
      "Compare Into-the-Pipeline (Push: trade discounts, POS displays, sale-or-return) vs Out-of-the-Pipeline (Pull: coupons, BOGOF, loyalty schemes, free samples) sales promotions.",
      "Explain Public Relations (PR), Sponsorship, Merchandising, and Celebrity/Influencer Endorsement."
    ],
    deepNotes: [
      "Into vs Out of the Pipeline (Higher Exam Classic!): INTO the pipeline pushes stock through wholesalers/retailers onto shelves. OUT OF the pipeline pulls final consumers to buy the product off the shelves."
    ],
    mistakes: [
      "Giving a consumer coupon/BOGOF as an example of 'Into the pipeline' promotion — coupons are OUT OF the pipeline!"
    ],
    model: "Q: Compare Into-the-Pipeline and Out-of-the-Pipeline sales promotions. (2 marks)\n• Into-the-pipeline promotions target wholesalers and retailers (e.g. trade discounts or free POS displays) to persuade them to stock the product, whereas out-of-the-pipeline promotions target final consumers (e.g. coupons or BOGOF) to encourage immediate purchases. (2)",
    tasks: [
      { prompt: "Explain one benefit and one risk of using Celebrity / Influencer Endorsement. (2 marks)", answer: "A respected celebrity boosts instant brand awareness and credibility with the target market, raising sales (1); however, endorsement fees are expensive and any personal scandal damages the brand's reputation (1)." }
    ]
  },

  "Extended marketing mix (7Ps) & marketing technology": {
    specOutcomes: [
      "Describe the 3 additional Ps of the Extended Marketing Mix (7Ps) for service businesses: People, Process, and Physical Evidence.",
      "Explain how Big Data / CRM, Loyalty Apps, Social Media Analytics, SEO, and Targeted Digital Marketing improve marketing effectiveness."
    ],
    deepNotes: [
      "The 3 Extended Ps: PEOPLE = well-trained, helpful staff who deliver the service; PROCESS = smooth booking, payment, queue, and delivery systems; PHYSICAL EVIDENCE = tangible cues customers see (clean premises, uniforms, website UX, packaging)."
    ],
    mistakes: [
      "Listing the original 4Ps when a Higher question specifically asks about the EXTENDED marketing mix (People, Process, Physical Evidence)."
    ],
    model: "Q: Describe the three additional elements of the Extended Marketing Mix (7Ps) for a hotel chain. (3 marks)\n• People: courteous, well-trained reception and housekeeping staff who directly shape guests' service experience. (1)\n• Process: fast, user-friendly online booking and smooth check-in/check-out procedures. (1)\n• Physical Evidence: clean lobbies, modern rooms, branded uniforms, and a professional website that reassure guests of high quality. (1)",
    tasks: [
      { prompt: "Explain how supermarket loyalty-card data (CRM) improves marketing. (2 marks)", answer: "Tracking individual purchase history allows the supermarket to send personalised discount vouchers tailored to each shopper's habits (1), increasing repeat visits and reducing wasted generic advertising (1)." }
    ]
  },

  // =========================================================================
  // 3. MANAGEMENT OF OPERATIONS (Higher — 6 Lessons)
  // =========================================================================
  "Inventory management, warehousing & JIT": {
    specOutcomes: [
      "Explain costs/risks of Overstocking and Understocking and interpret Inventory Control Diagrams (max, min/buffer, re-order level, lead time).",
      "Compare Centralised vs Decentralised Warehousing (bulk buying, rent, security, delivery speed).",
      "Evaluate Just-in-Time (JIT) inventory management and Kanban visual pull systems."
    ],
    deepNotes: [
      "Centralised Warehousing (one big hub) cuts total rent/staffing, improves security, and allows bulk deliveries — but increases transport time/cost to distant branches. Decentralised Warehousing (local stores) gives rapid local delivery, but duplicates overheads and stock levels."
    ],
    mistakes: [
      "Saying JIT 'eliminates suppliers' — JIT makes the organisation MORE dependent on ultra-reliable, geographically close suppliers."
    ],
    model: "Q: Discuss the use of Centralised Warehousing for a national retailer. (2 marks)\n• Storing stock in one large hub reduces total rent, security, and admin overheads while enabling bulk purchasing economies of scale. (1)\n• However, transport distances to distant retail branches are longer, increasing fuel costs and risking delayed store replenishment. (1)",
    tasks: [
      { prompt: "Explain how Kanban supports a Just-in-Time (JIT) inventory system. (2 marks)", answer: "Kanban uses visual cards or barcode triggers to request component replenishment only when materials are consumed (1), preventing overstocking and cutting warehouse holding costs (1)." }
    ]
  },

  "Methods of production & operations planning": {
    specOutcomes: [
      "Evaluate Job, Batch, and Flow production in large organisations, including Capital-Intensive vs Labour-Intensive choices.",
      "Explain factors affecting choice of production method (nature of product, volume of demand, available capital, workforce skills, technology)."
    ],
    deepNotes: [
      "Higher Operations Planning links production choice to competitiveness: Flow/Capital-intensive delivers low unit costs and consistent quality for mass markets, whereas Job/Labour-intensive enables high customisation and premium margins."
    ],
    mistakes: [
      "Forgetting to mention the high upfront capital cost and inflexibility when discussing Capital-Intensive Flow production."
    ],
    model: "Q: Justify using Capital-Intensive Flow production for a soft-drinks manufacturer. (2 marks)\n• Automated assembly lines operate 24/7 at very high volume, achieving low unit costs through economies of scale. (1)\n• Robotic bottling guarantees uniform fill levels and hygiene quality with minimal human error. (1)",
    tasks: [
      { prompt: "Compare Labour-Intensive and Capital-Intensive production. (2 marks)", answer: "Labour-intensive production relies mainly on skilled human workers enabling flexible customisation, whereas capital-intensive production relies on automated machinery to achieve high output and lower long-run unit costs (2)." }
    ]
  },

  "Quality control, quality assurance & quality inputs": {
    specOutcomes: [
      "Compare Quality Control (end-of-line inspection) vs Quality Assurance (prevention checks at every stage).",
      "Explain Quality Inputs (high-grade raw materials, skilled trained workforce, reliable machinery), Mystery Shopping, and Quality Standards/Symbols."
    ],
    deepNotes: [
      "Prevention is cheaper than cure: Quality Assurance catches faults early before further materials and labour are wasted on defective units, unlike Quality Control which only inspects finished goods at the end."
    ],
    mistakes: [
      "Confusing Quality Control (detects defects at the end) with Quality Assurance (prevents defects at every stage)."
    ],
    model: "Q: Compare Quality Control with Quality Assurance. (2 marks)\n• Both aim to ensure customers receive fault-free products to protect brand reputation. (1)\n• Quality control inspects finished goods at the end of production (risking high scrap/waste), whereas quality assurance checks quality at every stage to prevent defects occurring. (1)",
    tasks: [
      { prompt: "Explain why 'Quality Inputs' are essential before production even starts. (2 marks)", answer: "Using reliable high-grade raw materials and properly trained staff prevents faults entering the production line (1), reducing rework, scrap costs, and customer returns (1)." }
    ]
  },

  "Advanced quality management (TQM, Benchmarking & Kaizen)": {
    specOutcomes: [
      "Explain Total Quality Management (TQM) — whole-organisation 'right first time' culture aimed at zero defects.",
      "Explain Quality Circles (voluntary staff teams), Benchmarking (measuring against best-in-class leaders), and Kaizen (continuous small incremental improvements)."
    ],
    deepNotes: [
      "Higher Distinction: Kaizen = continuous small employee-led improvements internally; Benchmarking = measuring against the best external industry leader to adopt best practice; TQM = embedding quality responsibility across EVERY department and employee."
    ],
    comparisonTable: {
      title: "Higher Advanced Quality Techniques",
      headers: ["Technique", "Core Idea", "Main Benefit & Limitation"],
      rows: [
        ["TQM", "Every employee responsible for 'right first time' zero-defect culture", "Cuts waste & boosts reputation; takes years & full staff buy-in"],
        ["Quality Circles", "Small voluntary staff groups solving workplace quality issues", "Uses frontline expertise & boosts morale; takes staff off line"],
        ["Benchmarking", "Compares processes against 'best in class' industry leader", "Adopts proven best practice; risks merely copying, not innovating"],
        ["Kaizen", "Continuous small incremental improvements every day", "Low capital cost & empowers workers; gradual rather than radical"]
      ]
    },
    mistakes: [
      "Confusing Kaizen (continuous small internal improvements) with Benchmarking (comparing against external industry leaders)."
    ],
    model: "Q: Explain how Kaizen benefits a manufacturing organisation. (2 marks)\n• Empowering frontline workers to make continuous small improvements eliminates production bottlenecks and waste, reducing unit costs. (1)\n• Involving employees in solving workplace problems boosts motivation and job satisfaction without requiring huge capital investment. (1)",
    tasks: [
      { prompt: "Describe Benchmarking and explain one limitation of using it. (2 marks)", answer: "Benchmarking compares processes and KPIs against the 'best in class' industry leader to adopt superior practices (1); however, it can leave the firm constantly playing catch-up rather than innovating first (1)." }
    ]
  },

  "Ethical & environmental operations": {
    specOutcomes: [
      "Discuss Ethical Operations (Fairtrade sourcing, fair supplier payment, avoiding sweatshops, ethical waste disposal) and Environmental Responsibility (carbon reduction, circular packaging, renewable energy).",
      "Evaluate the strategic trade-off between higher short-term ethical/green compliance costs and long-term brand reputation, regulatory compliance, and customer loyalty."
    ],
    deepNotes: [
      "Higher 'Discuss' Balance: Green/ethical practices attract eco-conscious consumers, avoid environmental fines, and reduce long-term energy/waste costs — HOWEVER, ethical raw materials and sustainable machinery raise short-term costs and may force higher retail prices."
    ],
    mistakes: [
      "Only stating that ethical operations 'help the planet' without linking to business impact (brand loyalty, avoiding boycotts/fines, higher supplier costs)."
    ],
    model: "Q: Discuss the impact of adopting environmentally friendly operations for a large retailer. (2 marks)\n• Reducing packaging waste and switching to renewable energy improves corporate reputation and lowers long-term waste/energy costs. (1)\n• However, sourcing sustainable materials and upgrading transport fleets requires heavy upfront capital investment, which can squeeze short-term profit margins. (1)",
    tasks: [
      { prompt: "Explain two risks of using an unethical overseas supplier. (2 marks)", answer: "Media exposure of poor labour conditions can trigger customer boycotts and severe damage to brand image (1), leading to falling sales revenue and share price drops (1)." }
    ]
  },

  "Technology in operations": {
    specOutcomes: [
      "Explain how CAD, CAM, Robotics/Automation, EPOS, EDI (Electronic Data Interchange), and RFID support modern operations.",
      "Evaluate the benefits (24/7 precision, rapid design changes, automated stock replenishment) and drawbacks (high capital cost, staff redundancies/retraining, cyber/breakdown disruption)."
    ],
    deepNotes: [
      "EDI (Electronic Data Interchange) automatically sends digital orders and invoices straight from the firm's stock system to the supplier's computer — essential for fast, error-free JIT replenishment."
    ],
    mistakes: [
      "Mixing up CAD (designing prototypes on computer) with CAM (computer-controlled machinery manufacturing the product)."
    ],
    model: "Q: Explain how EDI (Electronic Data Interchange) improves inventory management. (2 marks)\n• Purchase orders are transmitted automatically computer-to-computer to suppliers when stock hits the re-order level, removing manual paperwork and data-entry errors. (1)\n• Faster order processing shortens supplier lead times, helping prevent stockouts in a JIT system. (1)",
    tasks: [
      { prompt: "Explain one benefit of combining CAD and CAM in manufacturing. (2 marks)", answer: "Designs can be tested and modified rapidly in 3D via CAD and sent directly to CAM machinery (1), speeding up product launches while maintaining high precision and lower defect rates (1)." }
    ]
  },

  // =========================================================================
  // 4. MANAGEMENT OF PEOPLE (Higher — 6 Lessons)
  // =========================================================================
  "Workforce planning & recruitment/selection": {
    specOutcomes: [
      "Explain Workforce Planning (forecasting future staff numbers and skills needed based on business strategy, retirement, turnover, and tech changes).",
      "Evaluate Higher Selection Methods: Assessment Centres (psychometric/aptitude tests, group exercises, role play, in-tray exercises), Interviews, and Online Screening."
    ],
    deepNotes: [
      "Assessment Centres (Higher Core): Multi-task selection over 1–2 days for senior/graduate roles — far better predictor of real workplace performance than a single interview, though costly and time-consuming."
    ],
    mistakes: [
      "Treating Assessment Centres as just a normal interview — always name specific tasks (in-tray exercises, psychometric tests, group exercises, role play)!"
    ],
    model: "Q: Explain two benefits of using an Assessment Centre when selecting senior managers. (2 marks)\n• Candidates complete realistic tasks such as in-tray exercises and group tasks over 1–2 days, letting recruiters observe real leadership and teamwork rather than just interview answers. (1)\n• Better selection accuracy reduces the risk of hiring unsuitable managers and avoids costly re-recruitment later. (1)",
    tasks: [
      { prompt: "Describe an In-Tray exercise used in an Assessment Centre. (2 marks)", answer: "Candidates are given a realistic inbox of urgent emails, memos, and problems to prioritise and respond to under time pressure (1), testing their decision-making and time management skills (1)." }
    ]
  },

  "Training, development & staff appraisal": {
    specOutcomes: [
      "Evaluate Training & Development methods (Induction, On-the-job, Off-the-job, Coaching, Mentoring, E-learning, Graduate Schemes).",
      "Describe Staff Appraisal methods (1-to-1 Manager Appraisal, Peer Appraisal, Self-Appraisal, 360-Degree Appraisal) and explain the purpose of appraisals (identifying training needs, setting targets, determining PRP/promotion)."
    ],
    deepNotes: [
      "360-Degree Appraisal gathers anonymous feedback from line managers, peers, subordinates, and self-assessment — giving a far fairer, rounded view of performance than a single manager's opinion, though more time-consuming to run."
    ],
    mistakes: [
      "Thinking appraisals are only for punishing poor workers — SQA emphasises identifying training needs, setting future SMART targets, and boosting motivation."
    ],
    model: "Q: Explain two purposes of carrying out regular staff appraisals. (2 marks)\n• Appraisals identify individual skill gaps so targeted training can be arranged, improving employee productivity. (1)\n• Recognising achievements and agreeing clear development targets increases motivation and helps management make fair promotion or PRP decisions. (1)",
    tasks: [
      { prompt: "Explain one advantage and one disadvantage of 360-degree appraisal. (2 marks)", answer: "Gathering feedback from managers, peers, and subordinates reduces individual manager bias (1); however, it takes significant time to collate and can cause friction if feedback is overly harsh (1)." }
    ]
  },

  "Motivation, leadership & working practices": {
    specOutcomes: [
      "Compare Leadership Styles: Autocratic, Democratic, and Laissez-Faire (and when each is appropriate).",
      "Distinguish between Empowerment, Job Enrichment (vertical responsibility), Job Enlargement (horizontal tasks), Job Rotation, and Performance-Related Pay (PRP).",
      "Evaluate Flexible & Core/Peripheral Working Practices (flexitime, teleworking, compressed hours, hot-desking, zero-hours contracts)."
    ],
    deepNotes: [
      "Leadership Match: Autocratic = fast crisis decisions or unskilled/safety-critical work (but lowers morale). Democratic = consults staff, better ideas & motivation (but slower). Laissez-Faire = high autonomy for skilled creative specialists (e.g. R&D), risky if staff lack direction."
    ],
    comparisonTable: {
      title: "Higher Non-Financial Motivators & Leadership",
      headers: ["Concept", "Exact SQA Meaning", "Key Business Impact"],
      rows: [
        ["Job Enrichment", "Adds higher-level responsibility & autonomy (vertical)", "Boosts intrinsic motivation & reduces turnover"],
        ["Job Enlargement", "Adds more tasks at the SAME skill level (horizontal)", "Reduces boredom, though may feel like extra workload"],
        ["Empowerment", "Delegates authority to make day-to-day decisions", "Faster customer service & valued staff (needs training)"],
        ["Democratic Leadership", "Consults staff before making final decisions", "Higher morale & better ideas; slower in emergencies"]
      ]
    },
    mistakes: [
      "Mixing up Job Enrichment (more responsibility) with Job Enlargement (more tasks at the same level)."
    ],
    model: "Q: Compare Autocratic and Democratic leadership styles. (2 marks)\n• An autocratic leader makes decisions alone without consulting staff (allowing fast action in emergencies), whereas a democratic leader consults employees and invites their ideas before deciding (boosting motivation and buy-in). (2)",
    tasks: [
      { prompt: "Discuss the use of Empowerment in a hotel or retail business. (2 marks)", answer: "Empowering staff to resolve customer complaints on the spot speeds up service and boosts morale (1); however, it requires extra staff training and risks inconsistent decisions if staff lack experience (1)." }
    ]
  },

  "Employee relations, trade unions & ACAS": {
    specOutcomes: [
      "Describe Employee Relations processes: Collective Bargaining, Works Councils, Single-Union Agreements, and No-Strike Agreements.",
      "Compare Conciliation, Arbitration, and Pendulum Arbitration (and explain the role of ACAS)."
    ],
    deepNotes: [
      "ACAS (Advisory, Conciliation and Arbitration Service): Independent UK body that improves employee relations. Conciliation helps both sides reach their own voluntary deal; Arbitration imposes a legally binding settlement; Pendulum Arbitration forces the arbitrator to pick one side's final offer in full (encouraging realistic demands!)."
    ],
    comparisonTable: {
      title: "Higher Dispute Resolution (ACAS)",
      headers: ["Method", "How It Resolves a Dispute", "Is It Binding?"],
      rows: [
        ["Collective Bargaining", "Trade union negotiates directly with management on behalf of staff", "Agreed jointly"],
        ["Conciliation", "Independent conciliator facilitates talks to help sides reach compromise", "No (voluntary)"],
        ["Arbitration", "Independent arbitrator hears both sides and decides the settlement", "Yes (legally binding)"],
        ["Pendulum Arbitration", "Arbitrator must choose either management's OR union's final offer in full", "Yes (discourages extreme claims)"]
      ]
    },
    mistakes: [
      "Confusing Conciliation (voluntary facilitation) with Arbitration (legally binding decision)."
    ],
    model: "Q: Compare Conciliation with Arbitration. (2 marks)\n• Both involve an independent third party (such as ACAS) helping resolve a dispute between management and trade unions. (1)\n• Conciliation helps both sides negotiate their own voluntary compromise, whereas arbitration results in a legally binding decision imposed by the arbitrator. (1)",
    tasks: [
      { prompt: "Explain why a business might negotiate a Single-Union, No-Strike Agreement. (2 marks)", answer: "Negotiating with just one union saves management time and prevents conflicting demands (1), while the no-strike clause prevents costly production stoppages by referring disputes to binding arbitration (1)." }
    ]
  },

  "Industrial action & HR policies": {
    specOutcomes: [
      "Describe Employee Industrial Action (Strike, Picketing, Work-to-Rule, Go-Slow, Overtime Ban, Sit-In) and Employer Action (Lock-Out, Dismissal/Withdrawal of overtime).",
      "Explain the purpose of key HR Policies: Grievance Procedure, Disciplinary Procedure, Health & Safety Policy, and Equal Opportunities Policy."
    ],
    deepNotes: [
      "Work-to-Rule & Overtime Ban hurt business efficiency and output while employees still get paid their basic wage — making them cheaper for workers than an unpaid full Strike."
    ],
    mistakes: [
      "Confusing Grievance Procedure (employee raising a formal complaint against treatment/management) with Disciplinary Procedure (management addressing employee misconduct/poor performance)."
    ],
    model: "Q: Distinguish between a Grievance Procedure and a Disciplinary Procedure. (2 marks)\n• A grievance procedure allows an employee to formally raise a complaint about workplace issues or unfair treatment, whereas a disciplinary procedure is used by management to address employee misconduct or poor performance fairly. (2)",
    tasks: [
      { prompt: "Explain two impacts of a strike on a large transport company. (2 marks)", answer: "Cancelled services cause immediate lost ticket revenue and passenger refunds (1), while public frustration damages long-term brand reputation and pushes commuters to rivals (1)." }
    ]
  },

  "Employment legislation & technology in HR": {
    specOutcomes: [
      "Explain key UK Employment Laws at Higher level: Equality Act 2010, Health & Safety at Work Act 1974, National Minimum/Living Wage, Working Time Regulations (max 48 hrs/wk avg, paid holiday), and UK GDPR / Data Protection Act 2018.",
      "Explain how HR Technology (HRIS databases, AI/online recruitment screening, virtual training, digital payroll, remote collaboration tools) improves HR efficiency."
    ],
    deepNotes: [
      "Working Time Regulations 1998: Protects workers with a maximum average 48-hour working week (unless opted out), rest breaks, and paid annual leave — reducing fatigue and workplace accidents."
    ],
    mistakes: [
      "Forgetting UK GDPR when discussing HR databases — storing personal employee records electronically carries strict legal duties for security, accuracy, and consent."
    ],
    model: "Q: Explain how UK GDPR impacts an organisation's Human Resources department. (2 marks)\n• HR must keep personal employee records (bank details, medical notes, appraisals) strictly secure and accurate using password protection/encryption to avoid heavy ICO fines. (1)\n• Employees have the legal right to request access to their personal data and ask for inaccurate records to be corrected. (1)",
    tasks: [
      { prompt: "Explain two benefits of using online e-learning platforms for staff training. (2 marks)", answer: "Employees can complete modules flexibly at their own pace without travel or hotel costs (1), and HR can automatically track completion for legal compliance like Health & Safety (1)." }
    ]
  },

  // =========================================================================
  // 5. MANAGEMENT OF FINANCE (Higher — 6 Lessons)
  // =========================================================================
  "Sources of finance for large organisations": {
    specOutcomes: [
      "Evaluate Higher sources of finance for large organisations/Plcs: Ordinary Share Issue, Rights Issue, Debentures, Venture Capital, Debt Factoring, Retained Profits, Bank Loans, Mortgages, Leasing, Hire Purchase, and Government Grants.",
      "Justify the optimal finance source considering interest risk, dilution of control, security/collateral, and timescale."
    ],
    deepNotes: [
      "Higher Finance Distinction: Rights Issue sells new shares to EXISTING shareholders first (no interest, no loss of control to outsiders). Debentures are long-term fixed-interest loans (no voting rights lost, but fixed interest MUST be paid even in a loss!). Debt Factoring sells unpaid invoices (trade receivables) to a factor for immediate ~80% cash to fix liquidity."
    ],
    comparisonTable: {
      title: "Higher Finance Sources (Plc / Large Organisations)",
      headers: ["Source", "Type", "Key Advantage", "Key Risk / Drawback"],
      rows: [
        ["Rights Issue", "Equity (Long-term)", "No interest; existing shareholders keep % control", "Admin/underwriting costs; shares sold at discount"],
        ["Debenture", "Debt (Long-term)", "No dilution of shareholder voting control", "Fixed interest MUST be paid even if making a loss"],
        ["Debt Factoring", "Short-term cash", "Immediate ~80% cash from unpaid invoices; factor chases debtors", "Factor charges a fee, reducing net cash received"],
        ["Venture Capital", "Equity (Medium/Long)", "Large capital + expert strategic mentoring", "Investor takes significant equity share & board influence"]
      ]
    },
    mistakes: [
      "Saying Debenture holders get voting rights — debentures are DEBT (loans), NOT equity shares!"
    ],
    model: "Q: Justify why a Plc might choose a Rights Issue rather than issuing Debentures. (2 marks)\n• A rights issue raises permanent share capital with no interest repayments, protecting cash flow if profits fall, whereas debentures require fixed annual interest even during a loss. (1)\n• Offering shares to existing shareholders first prevents outside investors diluting existing ownership and avoids hostile takeover risk. (1)",
    tasks: [
      { prompt: "Explain how Debt Factoring improves a company's short-term liquidity. (2 marks)", answer: "The business sells its unpaid customer invoices (trade receivables) to a factor for ~80% immediate cash (1), providing instant working capital to pay urgent bills like wages and suppliers (1)." }
    ]
  },

  "Cash budgets & managing cash flow": {
    specOutcomes: [
      "Prepare, interpret, and analyse multi-month Cash Budgets (Opening Balance, Cash Receipts, Cash Payments, Net Cash Flow, Closing Balance).",
      "Identify causes of Cash Flow problems (overtrading, excessive credit periods to customers, overstocking, heavy capital expenditure, seasonal slumps).",
      "Evaluate Higher cash-flow remedies (debt factoring, sale & leaseback, tightening credit control, negotiating supplier trade credit, reducing inventory via JIT, arranging overdraft)."
    ],
    deepNotes: [
      "Overtrading (Higher Term): Expanding sales too rapidly without enough working capital — cash flows OUT for extra raw materials and wages long before credit customers pay cash IN!"
    ],
    mistakes: [
      "Confusing Cash Flow with Profit — a highly profitable growing company can still become insolvent if it runs out of liquid cash."
    ],
    model: "Q: Explain two ways a large business can resolve a forecasted cash deficit in its cash budget. (2 marks)\n• Tightening credit control or using debt factoring speeds up cash inflows from trade receivables. (1)\n• Leasing new equipment instead of buying outright (or negotiating longer supplier trade credit) spreads cash outflows across future months. (1)",
    tasks: [
      { prompt: "Explain what is meant by 'overtrading' and how it causes a cash deficit. (2 marks)", answer: "Overtrading occurs when a business expands orders too rapidly without sufficient working capital (1), paying out cash for extra stock and staff before customers settle credit invoices (1)." }
    ]
  },

  "Final accounts: Income Statement": {
    specOutcomes: [
      "Interpret a Higher Income Statement: Sales Revenue − Cost of Sales (Opening Inventory + Purchases − Closing Inventory) = Gross Profit; Gross Profit − Operating Expenses = Profit for the Year.",
      "Explain why Gross Profit and Profit for the Year change over time and recommend targeted corrective actions."
    ],
    deepNotes: [
      "Higher Diagnostic Rule: If Gross Profit falls while Sales are steady → Cost of Sales rose (supplier prices/waste) or selling prices were cut. If Gross Profit rises but Profit for the Year falls → Operating Expenses (overheads like wages, energy, rent, marketing) surged!"
    ],
    mistakes: [
      "Using outdated terms ('Trading, Profit & Loss Account' or 'Net Profit') — Qualifications Scotland uses 'Income Statement' and 'Profit for the Year'!"
    ],
    model: "Q: Explain why a company's Gross Profit could increase while its Profit for the Year decreases. (2 marks)\n• Switching to cheaper suppliers or raising selling prices lowers Cost of Sales relative to revenue, boosting Gross Profit. (1)\n• However, a steep rise in operating expenses (such as energy bills, wages, or advertising) reduces the final Profit for the Year. (1)",
    tasks: [
      { prompt: "State the exact SQA Higher formula for Cost of Sales and Gross Profit. (2 marks)", answer: "Cost of Sales = Opening Inventory + Purchases − Closing Inventory (1). Gross Profit = Sales Revenue − Cost of Sales (1)." }
    ]
  },

  "Final accounts: Statement of Financial Position": {
    specOutcomes: [
      "Interpret a Higher Statement of Financial Position (SOFP): Non-Current Assets, Current Assets (Inventory, Trade Receivables, Cash/Bank), Current Liabilities (Trade Payables, Overdraft), Working Capital (Current Assets − Current Liabilities), Non-Current Liabilities, Net Assets, and Equity.",
      "Explain the significance of Working Capital (Net Current Assets) for day-to-day solvency."
    ],
    deepNotes: [
      "SQA Higher Terminology: Use 'Statement of Financial Position' (not Balance Sheet), 'Non-Current Assets' (premises, vehicles, machinery), 'Inventory' (not stock), 'Trade Receivables' (not debtors), 'Trade Payables' (not creditors), and 'Equity' (Share Capital + Retained Profits)."
    ],
    mistakes: [
      "Putting Bank Overdraft under Non-Current Liabilities — an Overdraft is a CURRENT Liability (repayable within 1 year)!"
    ],
    model: "Q: Explain the importance of Working Capital on a Statement of Financial Position. (2 marks)\n• Working Capital (Current Assets − Current Liabilities) shows the liquid funds available to pay day-to-day short-term bills such as wages and suppliers. (1)\n• Negative working capital signals severe liquidity risk and potential insolvency if short-term debts cannot be met on time. (1)",
    tasks: [
      { prompt: "Classify these four items on a Higher Statement of Financial Position: Delivery Vans, Trade Payables, Inventory, 15-Year Mortgage. (4 marks)", answer: "Delivery Vans = Non-Current Asset (1); Trade Payables = Current Liability (1); Inventory = Current Asset (1); 15-Year Mortgage = Non-Current Liability (1)." }
    ]
  },

  "Ratio analysis: Profitability, Liquidity & Efficiency": {
    specOutcomes: [
      "Calculate and interpret ALL 5 SQA Higher Financial Ratios: Gross Profit Ratio, Profit for the Year Ratio, Return on Equity Employed (ROEE), Current Ratio, Acid Test Ratio, and Rate of Inventory Turnover.",
      "Compare ratios across years and against industry competitors, and recommend specific actions to improve weak ratios."
    ],
    deepNotes: [
      "Always state the EXACT unit! Profitability ratios (GPR, PYR, ROEE) are percentages (%). Liquidity ratios (Current, Acid Test) are ratios (:1). Rate of Inventory Turnover is 'times per year'."
    ],
    comparisonTable: {
      title: "Qualifications Scotland Higher Financial Ratios Formula Sheet",
      headers: ["Ratio", "Category", "Exact SQA Formula", "Interpretation / Benchmark"],
      rows: [
        ["Gross Profit Ratio", "Profitability", "(Gross Profit ÷ Sales) × 100", "Higher % = better margin over Cost of Sales"],
        ["Profit for the Year Ratio", "Profitability", "(Profit for the Year ÷ Sales) × 100", "Higher % = strong control of operating overheads"],
        ["ROEE", "Profitability", "(Profit for the Year ÷ Equity) × 100", "Return earned on shareholders' invested capital"],
        ["Current Ratio", "Liquidity", "Current Assets : Current Liabilities", "Ideal ≈ 1.5:1 to 2:1 (<1:1 = liquidity danger)"],
        ["Acid Test Ratio", "Liquidity", "(Current Assets − Closing Inventory) : Current Liabilities", "Ideal ≈ 1:1 (excludes least-liquid inventory)"],
        ["Rate of Inventory Turnover", "Efficiency", "Cost of Sales ÷ Average Inventory", "Higher = faster stock sales & less obsolescence"]
      ]
    },
    mistakes: [
      "Forgetting to subtract Closing Inventory in the Acid Test Ratio.",
      "Writing a Current Ratio as a percentage (e.g. '150%') instead of a ratio ('1.5:1')!"
    ],
    model: "Q: A company's Acid Test Ratio fell from 1.2:1 to 0.6:1. Explain what this indicates and suggest one remedy. (2 marks)\n• It has only £0.60 of liquid assets (excluding inventory) per £1 of current liabilities, indicating serious short-term liquidity difficulty paying immediate debts. (1)\n• Management could speed up cash inflows using debt factoring or tighten credit terms for trade receivables. (1)",
    tasks: [
      { prompt: "Calculate the Current Ratio and Acid Test Ratio if Current Assets = £90,000, Closing Inventory = £30,000, and Current Liabilities = £60,000. (2 marks)", answer: "Current Ratio = 90,000 : 60,000 = 1.5:1 (1). Acid Test Ratio = (90,000 − 30,000) : 60,000 = 60,000 : 60,000 = 1:1 (1)." }
    ]
  },

  "Users of financial information, limitations & finance technology": {
    specOutcomes: [
      "Explain how different Stakeholders use Final Accounts & Ratios (Managers, Shareholders/Investors, Banks/Lenders, Employees/Unions, Suppliers, HMRC/Government, Competitors).",
      "Evaluate the Limitations of Ratio Analysis (historic data, ignores non-financial factors like staff morale/brand, inflation distortion, different accounting policies, 'window dressing').",
      "Explain how Finance ICT (Spreadsheets, ERP/Accounting software, Online Banking, Real-Time Dashboards) improves decision-making."
    ],
    deepNotes: [
      "SQA Higher Limitations Classic: Ratios are ONLY a snapshot of past performance! Never judge a company on 1 year's ratio alone — compare trends over multiple years and against same-industry rivals, while watching for 'window dressing'."
    ],
    mistakes: [
      "Stating that banks and shareholders look at accounts for the exact same reason — Banks check liquidity/security to ensure loan repayment; Shareholders check ROEE, profit growth, and dividend potential."
    ],
    model: "Q: Explain three limitations of using financial ratio analysis. (3 marks)\n• Ratios are based on historic past data and may not reflect current trading conditions or future market shocks. (1)\n• Ratios ignore crucial non-financial factors such as employee morale, brand reputation, and competitor launches. (1)\n• Accounts can be 'window dressed' (e.g. delaying supplier payments right before year-end) to make liquidity appear healthier than it really is. (1)",
    tasks: [
      { prompt: "Explain why a Trade Union and a Bank examine a company's Income Statement for different reasons. (2 marks)", answer: "A trade union checks rising Profit for the Year to support wage-increase negotiations and check job security (1), whereas a bank assesses profitability and liquidity to judge whether the company can safely repay loans and interest (1)." }
    ]
  }
};
