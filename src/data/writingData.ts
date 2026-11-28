import { WritingLesson } from '../types/ielts';

export const writingLessons: WritingLesson[] = [
  {
    id: 'write-1',
    title: 'Renewable Electricity Share Across Four Nations',
    taskType: 'Task 1',
    trackType: 'Academic',
    category: 'Line & Bar Data Comparison',
    level: 'B1–B2',
    recommendedMinutes: 20,
    minWords: 150,
    prompt:
      'The chart below shows the percentage of total national electricity generated from renewable sources in four countries between 2010 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    chartData: {
      kind: 'bar',
      title: 'Renewable Share of National Electricity (%)',
      unit: '%',
      labels: ['2010', '2015', '2020', '2025'],
      series: [
        { label: 'Denmark', values: [32, 51, 67, 82], color: '#1E3A8A' },
        { label: 'Germany', values: [17, 29, 44, 58], color: '#7C3AED' },
        { label: 'Japan', values: [10, 14, 21, 28], color: '#0284C7' },
        { label: 'Canada', values: [62, 65, 67, 71], color: '#0D9488' },
      ],
    },
    structureGuide: [
      {
        step: '1. Paraphrase Introduction (1–2 sentences)',
        detail: 'Restate what the chart illustrates, the metric (%), the four countries, and the 15-year timeframe without copying exact wording.',
      },
      {
        step: '2. Clear Overview (2 sentences)',
        detail: 'Highlight the overall upward trend across all four nations and identify the fastest grower (Denmark) alongside the steadiest leader (Canada). Do not put raw numbers here if better suited to body paragraphs.',
      },
      {
        step: '3. Body Paragraph 1 — High Performers',
        detail: 'Compare Denmark’s sharp surge (32% to 82%) against Canada’s high, gradual climb (62% to 71%), noting the crossover after 2020.',
      },
      {
        step: '4. Body Paragraph 2 — Steady Climbers',
        detail: 'Group Germany (more than tripling from 17% to 58%) and Japan (rising steadily from 10% to 28%) using comparative connectors.',
      },
    ],
    usefulVocabulary: [
      { phrase: 'experienced a dramatic surge', usage: 'Denmark experienced a dramatic surge from 32% to 82%.' },
      { phrase: 'more than tripled over the period', usage: 'Germany’s renewable share more than tripled over the period.' },
      { phrase: 'maintained a consistently high baseline', usage: 'Canada maintained a consistently high baseline above 60%.' },
      { phrase: 'overtook ... to become the leading producer', usage: 'Denmark overtook Canada after 2020 to become the leading producer.' },
    ],
    linkingWords: ['Overall,', 'By contrast,', 'Meanwhile,', 'Whereas', 'Over the fifteen-year period,', 'Notably,'],
    sampleAnswers: [
      {
        band: 'Band 8.5',
        wordCount: 176,
        paragraphs: [
          {
            role: 'Introduction',
            text: 'The bar chart compares the proportion of electricity produced from renewable energy across Denmark, Germany, Japan, and Canada at five-year intervals from 2010 to 2025.',
            note: 'Paraphrases "percentage" -> "proportion", "between 2010 and 2025" -> "at five-year intervals".',
          },
          {
            role: 'Overview',
            text: 'Overall, all four nations expanded their clean-energy share over the fifteen-year period. While Canada began with the highest figure, Denmark recorded the steepest growth and ultimately ranked first by 2025.',
            note: 'Crisp high-level summary of direction and key leaders.',
          },
          {
            role: 'Body 1',
            text: 'In 2010, Canada led comfortably at 62%, nearly double Denmark’s 32%. However, Canada’s output grew only modestly to 71% by 2025, whereas Denmark climbed sharply to 51% in 2015, matched Canada at 67% in 2020, and surged ahead to 82% in the final year.',
            note: 'Effective comparison and milestone grouping (2020 parity).',
          },
          {
            role: 'Body 2',
            text: 'Germany and Japan started from much lower baselines of 17% and 10% respectively. Germany’s share more than tripled, reaching 58% by 2025, while Japan posted a steadier rise, climbing roughly four to seven percentage points every five years to finish at 28%.',
            note: 'Precise proportional language ("more than tripled") boosts Lexical Resource.',
          },
        ],
      },
    ],
  },
  {
    id: 'write-2',
    title: 'Public Transport Investment vs. Highway Expansion',
    taskType: 'Task 2',
    trackType: 'Academic',
    category: 'Opinion / Agree–Disagree Essay',
    level: 'B2–C1',
    recommendedMinutes: 40,
    minWords: 250,
    prompt:
      'Some urban planners argue that governments should invest public funds exclusively in expanding railways and bus networks rather than widening highways for private cars. To what extent do you agree or disagree?',
    structureGuide: [
      {
        step: '1. Introduction (40–50 words)',
        detail: 'Introduce the transport funding debate and state a clear thesis position (e.g., strongly agree with prioritising transit, while acknowledging targeted road maintenance).',
      },
      {
        step: '2. Body Paragraph 1 — Congestion & Induced Demand',
        detail: 'Explain why wider motorways fail long-term (induced demand) whereas high-capacity rail moves far more commuters per square metre.',
      },
      {
        step: '3. Body Paragraph 2 — Equity & Environmental Gains',
        detail: 'Develop how affordable transit lowers per-capita emissions and serves students, elderly citizens, and lower-income households.',
      },
      {
        step: '4. Concession & Conclusion',
        detail: 'Acknowledge that rural freight corridors still need safe roads, then restate your balanced judgement clearly.',
      },
    ],
    usefulVocabulary: [
      { phrase: 'induced demand', usage: 'Expanding urban lanes often triggers induced demand, filling roads again within years.' },
      { phrase: 'modal shift', usage: 'Reliable metro links encourage a lasting modal shift away from solo car commuting.' },
      { phrase: 'capital-intensive infrastructure', usage: 'Railways are capital-intensive infrastructure that yield decades of public dividends.' },
      { phrase: 'equitable mobility', usage: 'Subsidised bus networks ensure equitable mobility for non-drivers.' },
    ],
    linkingWords: ['Admittedly,', 'Nevertheless,', 'Consequently,', 'Furthermore,', 'In practical terms,', 'On balance,'],
    sampleAnswers: [
      {
        band: 'Band 8.5',
        wordCount: 274,
        paragraphs: [
          {
            role: 'Introduction',
            text: 'Rapidly growing cities face mounting gridlock and carbon emissions, prompting debate over how transport budgets should be allocated. I largely agree that governments should prioritise railways and bus networks over widening urban motorways, although selective road maintenance remains necessary for freight.',
            note: 'Immediate clear stance ("largely agree... although") shows nuanced Task Response.',
          },
          {
            role: 'Body 1',
            text: 'First, expanding highways rarely relieves congestion permanently because of induced demand. When extra lanes initially shorten drive times, more residents choose to commute by private car, restoring bottlenecks within a few years. By contrast, a single electrified rail line or dedicated bus rapid transit corridor can carry tens of thousands of passengers per hour using a fraction of the land area.',
            note: 'Strong cause-and-effect chain with topic-specific lexis.',
          },
          {
            role: 'Body 2',
            text: 'Second, public transit delivers broader social and environmental returns. Private vehicle ownership requires substantial fuel, insurance, and parking expenses that exclude lower-income workers, students, and older adults. Frequent buses and regional trains provide affordable mobility while cutting per-passenger greenhouse emissions and fine-particulate air pollution.',
            note: 'Coherent topic sentence followed by concrete social groups and environmental outcomes.',
          },
          {
            role: 'Concession & Conclusion',
            text: 'Admittedly, spending money exclusively on transit would be impractical in rural districts where low population density makes rail unviable and agricultural trucks rely on safe highways. Nevertheless, within metropolitan corridors, shifting capital from road widening toward reliable public transport is the most sustainable way to keep cities liveable.',
            note: 'Directly addresses the extreme word "exclusively" in the prompt.',
          },
        ],
      },
    ],
  },
  {
    id: 'write-3',
    title: 'Annual Library Visits vs. Digital Downloads',
    taskType: 'Task 1',
    trackType: 'Academic',
    category: 'Line Graph Trends',
    level: 'B1–B2',
    recommendedMinutes: 20,
    minWords: 150,
    prompt:
      'The line graph illustrates changes in annual physical visits, e-book loans, and audiobook downloads at a metropolitan library system between 2018 and 2024. Summarise the main features and compare trends.',
    chartData: {
      kind: 'line',
      title: 'Metropolitan Library Usage (Thousands of Transactions)',
      unit: 'k',
      labels: ['2018', '2020', '2022', '2024'],
      series: [
        { label: 'Physical Visits', values: [420, 210, 310, 345], color: '#1E3A8A' },
        { label: 'E-Book Loans', values: [140, 330, 360, 410], color: '#7C3AED' },
        { label: 'Audiobooks', values: [65, 155, 235, 315], color: '#0D9488' },
      ],
    },
    structureGuide: [
      { step: '1. Introduction', detail: 'State the three usage categories, unit (thousands), and years (2018–2024).' },
      { step: '2. Overview', detail: 'Highlight the sharp 2020 dip in physical visits versus uninterrupted expansion in both digital formats.' },
      { step: '3. Body 1 — Physical Visits Trajectory', detail: 'Detail the plunge from 420k to 210k in 2020 and partial rebound to 345k.' },
      { step: '4. Body 2 — Digital Surge', detail: 'Report e-books overtaking physical visits to reach 410k, and audiobooks nearly quintupling from 65k to 315k.' },
    ],
    usefulVocabulary: [
      { phrase: 'plummeted by half', usage: 'Physical visits plummeted by half between 2018 and 2020.' },
      { phrase: 'staged a partial recovery', usage: 'In-person visits staged a partial recovery to 345,000.' },
      { phrase: 'nearly quintupled', usage: 'Audiobook downloads nearly quintupled over the six-year span.' },
    ],
    linkingWords: ['Initially,', 'Following a sharp dip,', 'Conversely,', 'By the end of the period,', 'In parallel,'],
    sampleAnswers: [
      {
        band: 'Band 8.0',
        wordCount: 164,
        paragraphs: [
          {
            role: 'Introduction',
            text: 'The line graph tracks annual usage across three metropolitan library services—in-person visits, e-book loans, and audiobook downloads—from 2018 to 2024, measured in thousands.',
            note: 'Clear unit declaration.',
          },
          {
            role: 'Overview',
            text: 'Overall, digital borrowing rose steadily throughout the period, whereas physical attendance suffered a dramatic drop in 2020 and only partially recovered, leaving e-books as the most popular category by 2024.',
            note: 'Captures divergence and crossover.',
          },
          {
            role: 'Body 1',
            text: 'In 2018, physical visits stood far ahead at 420,000, compared with 140,000 e-book loans and just 65,000 audiobooks. Two years later, in-person visits halved to 210,000 before rebounding gradually to 310,000 in 2022 and 345,000 in 2024.',
            note: 'Accurate numerical tracking.',
          },
          {
            role: 'Body 2',
            text: 'Conversely, digital formats expanded rapidly. E-book loans more than doubled to 330,000 in 2020 and reached a peak of 410,000 in 2024. Audiobooks displayed the fastest relative growth, nearly quintupling from 65,000 to 315,000.',
            note: 'Clean contrast between absolute leader and fastest relative growth.',
          },
        ],
      },
    ],
  },
  {
    id: 'write-4',
    title: 'Formal Letter: Defective Language Software Subscription',
    taskType: 'Task 1',
    trackType: 'General Training',
    category: 'Formal Complaint Letter',
    level: 'B1–B2',
    recommendedMinutes: 20,
    minWords: 150,
    prompt:
      'You recently purchased an annual online exam-preparation subscription, but several audio modules fail to load and customer support has not replied. Write a letter to the company manager. Explain the technical faults, describe how this affects your study schedule, and state what action you expect.',
    structureGuide: [
      { step: '1. Formal Salutation & Purpose', detail: 'Use "Dear Sir or Madam," or "Dear Customer Care Manager," and state your account ID and reason for writing in sentence 1.' },
      { step: '2. Bullet 1 — Technical Faults', detail: 'Specify clearly which modules fail, on which browser/device, and that earlier tickets went unanswered.' },
      { step: '3. Bullet 2 — Impact on Schedule', detail: 'Explain your upcoming exam date and lost preparation hours.' },
      { step: '4. Bullet 3 — Requested Resolution & Sign-off', detail: 'Request either immediate technical repair plus a partial credit or a full refund, closing with "Yours faithfully,".' },
    ],
    usefulVocabulary: [
      { phrase: 'I am writing to express my dissatisfaction with', usage: 'Formal opening for complaint letters.' },
      { phrase: 'repeatedly encountered playback errors', usage: 'Precise description of software defects.' },
      { phrase: 'has severely disrupted my revision schedule', usage: 'Articulates practical impact politely.' },
      { phrase: 'I would appreciate a prompt resolution', usage: 'Firm yet courteous closing request.' },
    ],
    linkingWords: ['Despite', 'Consequently,', 'Should the issue persist,', 'In light of this,', 'I look forward to'],
    sampleAnswers: [
      {
        band: 'Band 8.0',
        wordCount: 171,
        paragraphs: [
          {
            role: 'Opening',
            text: 'Dear Sir or Madam,\n\nI am writing to formally complain about the annual IELTS Premium subscription I purchased on 3 October (Order #48291), which has failed to function properly over the past two weeks.',
            note: 'Sets clear purpose immediately with specific details.',
          },
          {
            role: 'Faults & Impact',
            text: 'Specifically, audio recordings in Listening Sections 3 and 4 fail to load across both desktop and tablet browsers, displaying a timeout error. Although I submitted two support tickets on 8 and 12 October, I have received no response beyond automated confirmations. Because my official exam takes place in three weeks, this outage has severely disrupted my daily study plan.',
            note: 'Covers both Bullet 1 and Bullet 2 cohesively.',
          },
          {
            role: 'Resolution & Closing',
            text: 'I kindly request that your technical team restore full audio access within 48 hours and extend my subscription by one month as compensation. Should the fault remain unresolved, I expect a full refund of £120 to my original payment method.\n\nYours faithfully,\nClaire Bennett',
            note: 'Appropriate formal sign-off matching "Dear Sir or Madam".',
          },
        ],
      },
    ],
  },
  {
    id: 'write-5',
    title: 'Remote Work & Urban Housing Affordability',
    taskType: 'Task 2',
    trackType: 'Academic',
    category: 'Discussion (Both Views + Opinion)',
    level: 'B2–C1',
    recommendedMinutes: 40,
    minWords: 250,
    prompt:
      'Some commentators believe widespread remote work revitalises smaller towns by dispersing high-earning professionals, while others argue it drives up local rents and displaces original residents. Discuss both views and give your own opinion.',
    structureGuide: [
      { step: '1. Introduction', detail: 'Paraphrase both sides and declare your reasoned opinion.' },
      { step: '2. Body 1 — Revitalisation Argument', detail: 'Explain boosted local café/retail spending, school enrolments, and municipal tax bases.' },
      { step: '3. Body 2 — Displacement Risk', detail: 'Examine how metropolitan salaries outbid local wages in tight housing markets.' },
      { step: '4. Conclusion', detail: 'Synthesise both views and propose balanced zoning/affordable housing policies.' },
    ],
    usefulVocabulary: [
      { phrase: 'economic spillovers', usage: 'Remote workers generate positive economic spillovers for regional shops.' },
      { phrase: 'pricing out local earners', usage: 'Unchecked inflows risk pricing out local earners from rental markets.' },
      { phrase: 'geographic arbitrage', usage: 'High-salaried employees practice geographic arbitrage when moving to rural areas.' },
    ],
    linkingWords: ['Proponents of this trend highlight', 'On the other hand,', 'Without targeted housing policy,', 'Ultimately,'],
    sampleAnswers: [
      {
        band: 'Band 8.0',
        wordCount: 268,
        paragraphs: [
          {
            role: 'Introduction',
            text: 'The normalisation of remote work has enabled many office professionals to relocate from expensive capitals to smaller towns. While some welcome this migration as a lifeline for regional economies, others warn it fuels local housing inflation. I believe remote migration can benefit rural communities, provided municipalities pair it with expanded affordable housing.',
            note: 'Addresses both views and takes a clear policy-grounded stance.',
          },
          {
            role: 'Body 1',
            text: 'On the positive side, incoming remote workers inject steady year-round spending into towns that once suffered from youth outmigration or seasonal tourism slumps. Local bakeries, tradespeople, and childcare centres gain reliable customers, while higher municipal tax receipts can fund upgraded broadband and public libraries.',
            note: 'Concrete everyday examples strengthen explanation.',
          },
          {
            role: 'Body 2',
            text: 'Conversely, rapid inflows of metropolitan salaries create severe affordability pressure when housing supply is rigid. Teachers, nurses, and hospitality staff earning local wages often struggle to compete with buyers accustomed to big-city property prices, leading to long commutes or forced displacement.',
            note: 'Clearly contrasts competing economic forces.',
          },
          {
            role: 'Conclusion',
            text: 'In conclusion, remote work itself is neither purely beneficial nor purely harmful to smaller towns. Its impact depends on whether local councils capture new economic vitality to build mixed-income housing rather than allowing unchecked speculation.',
            note: 'Balanced, decisive conclusion.',
          },
        ],
      },
    ],
  },
  {
    id: 'write-6',
    title: 'Semi-Formal Letter: Requesting Study Leave',
    taskType: 'Task 1',
    trackType: 'General Training',
    category: 'Semi-Formal Workplace Request',
    level: 'B1–B2',
    recommendedMinutes: 20,
    minWords: 150,
    prompt:
      'You want to take five days of study leave next month to prepare for an international certification exam. Write a letter to your line manager explaining why the exam benefits the team, proposing how your workload will be covered, and confirming your return dates.',
    structureGuide: [
      { step: '1. Greeting & Clear Request', detail: 'Use "Dear [Manager Name]," and state the exact dates requested.' },
      { step: '2. Team Benefit', detail: 'Connect the certification directly to your department’s projects.' },
      { step: '3. Handover Plan', detail: 'Show responsibility by naming deliverables finished early and colleague coverage.' },
      { step: '4. Polite Close', detail: 'End with "Best regards," or "Kind regards,".' },
    ],
    usefulVocabulary: [
      { phrase: 'would be directly applicable to', usage: 'The data-analytics module would be directly applicable to our Q3 audit.' },
      { phrase: 'ensure seamless continuity', usage: 'I have arranged a handover document to ensure seamless continuity.' },
    ],
    linkingWords: ['In preparation for', 'Additionally,', 'To avoid any disruption,', 'Thank you for considering'],
    sampleAnswers: [
      {
        band: 'Band 8.0',
        wordCount: 158,
        paragraphs: [
          {
            role: 'Opening',
            text: 'Dear Rachel,\n\nI am writing to request five days of study leave from Monday 12 May to Friday 16 May in order to sit my Chartered Project Management examination.',
            note: 'Polite semi-formal tone.',
          },
          {
            role: 'Value & Handover',
            text: 'Completing this qualification will strengthen our team’s risk-forecasting methods ahead of the autumn client rollout. To ensure seamless continuity while I am away, I will complete the April vendor reports before Friday 9 May, and Jordan has kindly agreed to monitor urgent client emails during that week.',
            note: 'Proactive handover impresses on Task Achievement.',
          },
          {
            role: 'Sign-off',
            text: 'I will return to the office on Monday 19 May and share a brief summary of the new scheduling tools with the department. Please let me know if these dates work with the team calendar.\n\nKind regards,\nSamir',
            note: 'Warm, professional closing.',
          },
        ],
      },
    ],
  },
  {
    id: 'write-7',
    title: 'Youth Attention Spans & Short-Form Video',
    taskType: 'Task 2',
    trackType: 'Academic',
    category: 'Causes & Solutions Essay',
    level: 'B2–C1',
    recommendedMinutes: 40,
    minWords: 250,
    prompt:
      'Many educators report that students struggle to read long texts or concentrate during lectures due to constant exposure to short-form social media videos. What are the main causes of this trend, and what practical steps can schools and families take?',
    structureGuide: [
      { step: '1. Introduction', detail: 'Acknowledge the concern and outline that both algorithmic design and unstructured screen habits cause it, requiring joint school-home remedies.' },
      { step: '2. Body 1 — Causes', detail: 'Discuss variable-reward infinite feeds and rapid dopamine pacing reducing patience for slow deep reading.' },
      { step: '3. Body 2 — Solutions', detail: 'Propose phone-free classroom periods, scaffolded silent reading blocks, and device-free family study hours.' },
      { step: '4. Conclusion', detail: 'Summarise how intentional friction rebuilds sustained focus.' },
    ],
    usefulVocabulary: [
      { phrase: 'sustained cognitive stamina', usage: 'Long-form essays demand sustained cognitive stamina.' },
      { phrase: 'algorithmically curated feeds', usage: 'Algorithmically curated feeds train users to expect instant novelty.' },
      { phrase: 'gradual scaffolding', usage: 'Teachers can rebuild reading endurance through gradual scaffolding.' },
    ],
    linkingWords: ['A primary driver is', 'Over time,', 'To counter this habit,', 'Equally important,'],
    sampleAnswers: [
      {
        band: 'Band 8.0',
        wordCount: 262,
        paragraphs: [
          {
            role: 'Introduction',
            text: 'Growing numbers of teachers observe that teenagers struggle to finish multi-page chapters without checking their phones. This decline in sustained focus stems largely from short-form algorithmic feeds and pervasive screen habits, yet coordinated routines at school and home can effectively rebuild concentration.',
            note: 'Directly previews both causes and solutions.',
          },
          {
            role: 'Causes',
            text: 'The central cause lies in how short-video platforms engineer attention. Clips lasting fifteen seconds deliver rapid visual novelty and unpredictable emotional rewards, conditioning young brains to seek constant stimulation. When students subsequently open a dense history textbook, the slower pace feels frustratingly unrewarding, tempting them to switch tasks prematurely.',
            note: 'Strong psychological mechanism explanation.',
          },
          {
            role: 'Solutions',
            text: 'Addressing this challenge requires deliberate environmental boundaries rather than total bans. Schools can store phones in hallway lockers during lessons and introduce twenty-minute silent paper reading sessions that gradually lengthen over the term. At home, parents can establish device-free evening study windows and model unhurried reading themselves.',
            note: 'Practical, realistic interventions.',
          },
          {
            role: 'Conclusion',
            text: 'In short, while short-form media erodes patience for slow intellectual work, restoring quiet study spaces and structured reading practice enables students to regain deep concentration.',
            note: 'Concise synthesis.',
          },
        ],
      },
    ],
  },
  {
    id: 'write-8',
    title: 'Advantages & Disadvantages of Automated Checkouts',
    taskType: 'Task 2',
    trackType: 'General Training',
    category: 'Advantages & Disadvantages',
    level: 'B1–B2',
    recommendedMinutes: 40,
    minWords: 250,
    prompt:
      'Supermarkets and retail stores increasingly replace staffed cash registers with self-checkout kiosks. Do the advantages of this development outweigh the disadvantages?',
    structureGuide: [
      { step: '1. Introduction', detail: 'Paraphrase retail automation trend and state clearly whether benefits outweigh drawbacks.' },
      { step: '2. Body 1 — Disadvantages', detail: 'Cover loss of entry-level retail jobs, technical glitches, and isolation for elderly shoppers.' },
      { step: '3. Body 2 — Advantages', detail: 'Explain shorter queues for small-basket shoppers and redeployment of staff to customer advisory roles.' },
      { step: '4. Conclusion', detail: 'Reiterate that a hybrid model retaining staffed lanes maximises benefits.' },
    ],
    usefulVocabulary: [
      { phrase: 'queue throughput', usage: 'Kiosks improve queue throughput during peak lunch hours.' },
      { phrase: 'digital friction', usage: 'Unfamiliar interfaces create digital friction for older shoppers.' },
    ],
    linkingWords: ['On the drawback side,', 'Conversely,', 'Taken together,', 'Provided that'],
    sampleAnswers: [
      {
        band: 'Band 7.5',
        wordCount: 256,
        paragraphs: [
          {
            role: 'Introduction',
            text: 'Self-service checkout kiosks have become standard fixtures in modern supermarkets. Although they risk reducing entry-level cashier roles and frustrating shoppers during scanner errors, I believe their efficiency advantages outweigh the drawbacks when stores retain staffed lanes alongside kiosks.',
            note: 'Clear conditional stance.',
          },
          {
            role: 'Body 1',
            text: 'Admittedly, rapid automation raises valid concerns. Fewer cashiers are needed per shift, narrowing part-time job opportunities for students and first-time workers. Moreover, older customers or shoppers with large weekly trolleys often experience delays when weight sensors misfire and require staff overrides.',
            note: 'Specific real-world friction points.',
          },
          {
            role: 'Body 2',
            text: 'Nevertheless, the practical gains for everyday shoppers are substantial. Eight compact kiosks fit into the floor space of two traditional lanes, dramatically cutting waiting times for commuters buying a few items. At their best, supermarkets redeploy former cashiers to restock shelves or assist customers personally.',
            note: 'Concrete spatial & efficiency comparison.',
          },
          {
            role: 'Conclusion',
            text: 'Overall, self-checkouts offer superior convenience for quick errands, and their disadvantages remain manageable so long as retailers preserve accessible staffed tills.',
            note: 'Crisp final judgement.',
          },
        ],
      },
    ],
  },
  {
    id: 'write-9',
    title: 'Household Water Consumption by Activity',
    taskType: 'Task 1',
    trackType: 'Academic',
    category: 'Comparative Bar Chart',
    level: 'B1–B2',
    recommendedMinutes: 20,
    minWords: 150,
    prompt:
      'The chart compares average daily household water consumption per person (in litres) across five domestic activities in two cities in 2024. Summarise the main features and make relevant comparisons.',
    chartData: {
      kind: 'bar',
      title: 'Daily Per-Capita Domestic Water Use (Litres)',
      unit: 'L',
      labels: ['Showering', 'Laundry', 'Toilet', 'Garden', 'Cooking'],
      series: [
        { label: 'Bristol', values: [48, 28, 32, 12, 10], color: '#1E3A8A' },
        { label: 'Phoenix', values: [54, 30, 35, 68, 13], color: '#7C3AED' },
      ],
    },
    structureGuide: [
      { step: '1. Introduction', detail: 'Compare per-person daily litres across five activities in Bristol and Phoenix.' },
      { step: '2. Overview', detail: 'Note that Phoenix residents use noticeably more water overall, driven overwhelmingly by garden irrigation.' },
      { step: '3. Body 1 — Indoor Uses', detail: 'Show similar indoor consumption for showering (48L vs 54L), toilets (32L vs 35L), laundry, and cooking.' },
      { step: '4. Body 2 — Garden Contrast', detail: 'Highlight the stark gap in garden watering: 68L in Phoenix versus just 12L in Bristol.' },
    ],
    usefulVocabulary: [
      { phrase: 'virtually identical indoor patterns', usage: 'Both cities display virtually identical indoor patterns.' },
      { phrase: 'accounted for the vast majority of the gap', usage: 'Garden watering accounted for the vast majority of the gap.' },
    ],
    linkingWords: ['By contrast,', 'Closely mirroring each other,', 'In stark contrast,', 'Respectively,'],
    sampleAnswers: [
      {
        band: 'Band 8.0',
        wordCount: 155,
        paragraphs: [
          {
            role: 'Introduction',
            text: 'The bar chart compares daily per-person household water usage in litres across five domestic categories in Bristol and Phoenix in 2024.',
            note: 'Direct and concise.',
          },
          {
            role: 'Overview',
            text: 'Overall, total per-capita consumption is considerably higher in Phoenix than in Bristol, largely due to outdoor garden irrigation, whereas indoor water habits remain remarkably similar.',
            note: 'Identifies the single defining outlier immediately.',
          },
          {
            role: 'Body 1',
            text: 'Inside the home, residents in both cities use almost matching amounts. Showering consumes 48 litres in Bristol and 54 litres in Phoenix, followed by toilet flushing (32 and 35 litres), laundry (28 and 30 litres), and cooking (10 and 13 litres).',
            note: 'Clean grouped reporting.',
          },
          {
            role: 'Body 2',
            text: 'The sharpest divergence appears outdoors: Phoenix households spend an average of 68 litres per person daily watering gardens—more than five times Bristol’s figure of 12 litres.',
            note: 'Highlights multiplier ("more than five times").',
          },
        ],
      },
    ],
  },
];
