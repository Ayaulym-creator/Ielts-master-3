import { SpeakingLesson } from '../types/ielts';

export const speakingLessons: SpeakingLesson[] = [
  {
    id: 'speak-1',
    title: 'Hometown, Neighbourhoods & Urban Life',
    topic: 'Cities & Community',
    level: 'B1',
    targetBand: '7.0–8.0',
    part1Questions: [
      'Where is your hometown located, and what do you like most about it?',
      'Has your neighbourhood changed much over the last five years?',
      'Is your hometown a good place for young professionals to live?',
      'What type of public transport do people use most often there?',
    ],
    part2CueCard: {
      topic: 'Describe a public park or square in your city that you enjoy visiting.',
      bullets: [
        'Where it is located',
        'What facilities or scenery it has',
        'What you usually do when you go there',
        'And explain why this place is important to local residents',
      ],
      prepSeconds: 60,
      speakSeconds: 120,
    },
    part3Questions: [
      'Why do modern cities sometimes struggle to preserve green spaces?',
      'Should municipal governments prioritise affordable housing over new parks?',
      'How do public squares influence social cohesion across different age groups?',
    ],
    usefulExpressions: [
      { expression: 'a breath of fresh air', meaning: 'a welcome, refreshing change', example: 'Stepping into the botanical courtyard feels like a breath of fresh air after busy lectures.' },
      { expression: 'within walking distance', meaning: 'close enough to reach on foot', example: 'Fortunately, two bookshops and a tram stop are within walking distance.' },
      { expression: 'tight-knit community', meaning: 'neighbours who support and know each other well', example: 'Despite rapid growth, the old district keeps a tight-knit community spirit.' },
    ],
    samples: {
      part1: {
        question: 'Has your neighbourhood changed much over the last five years?',
        band8Response:
          'Quite noticeably, actually. Five years ago, our street was mostly quiet residential flats with one corner bakery. Since the light-rail extension opened nearby, several independent cafés and a co-working hub have moved in. It is definitely livelier now, though parking has become much tighter on weekends.',
        keyExpressions: ['Quite noticeably', 'light-rail extension', 'livelier now'],
      },
      part2: {
        question: 'Describe a public park or square in your city that you enjoy visiting.',
        band8Response:
          'I would like to talk about Riverside Crescent Park, which sits just behind the old stone bridge in my city. It stretches for nearly two kilometres along the river, lined with mature plane trees, wooden benches, and a dedicated cycling path. Usually, I head there on Sunday mornings with a paperback novel or go for a steady twenty-minute jog before the midday heat sets in. What makes it indispensable for residents is that it welcomes everyone without an entry fee—toddlers feed ducks by the pond, retirees practice tai chi under the willow trees, and students revise for exams on the lawn.',
        keyExpressions: ['mature plane trees', 'indispensable for residents', 'before the midday heat sets in'],
      },
      part3: {
        question: 'How do public squares influence social cohesion across different age groups?',
        band8Response:
          'Well-designed squares serve as neutral social equalisers. Unlike commercial malls, where people are expected to spend money, open plazas allow teenagers, parents, and older citizens to share the same physical environment comfortably. Even brief everyday interactions—sharing a bench or watching street musicians—reduce urban isolation and foster civic trust.',
        keyExpressions: ['neutral social equalisers', 'civic trust', 'urban isolation'],
      },
    },
  },
  {
    id: 'speak-2',
    title: 'Work, Study Habits & Productivity',
    topic: 'Education & Career',
    level: 'B2',
    targetBand: '7.5–8.5',
    part1Questions: [
      'Are you currently working or studying, and what does a typical day look like?',
      'Do you concentrate better in complete silence or with background noise?',
      'What skill would you like to learn within the next year?',
    ],
    part2CueCard: {
      topic: 'Describe a difficult subject or skill that you managed to learn successfully.',
      bullets: [
        'What the skill or subject was',
        'Why it seemed challenging at first',
        'What study strategies helped you improve',
        'And explain how mastering it made you feel',
      ],
      prepSeconds: 60,
      speakSeconds: 120,
    },
    part3Questions: [
      'Why do some adults feel hesitant to learn entirely new technologies?',
      'Does project-based learning prepare students better than memorisation exams?',
      'How should companies support continuous upskilling without causing burnout?',
    ],
    usefulExpressions: [
      { expression: 'steep learning curve', meaning: 'difficult at the beginning before becoming easier', example: 'Statistical coding had a steep learning curve during my first semester.' },
      { expression: 'hit a plateau', meaning: 'stop improving temporarily despite effort', example: 'Around Band 6.5, many learners feel they have hit a plateau until they refine collocations.' },
      { expression: 'pay dividends', meaning: 'bring valuable long-term results', example: 'Twenty minutes of spaced repetition every morning really pays dividends.' },
    ],
    samples: {
      part1: {
        question: 'Do you concentrate better in complete silence or with background noise?',
        band8Response:
          'It depends on the task. When I am drafting an analytical essay or reading dense journal articles, I need near-silence—usually a quiet library desk. However, for routine spreadsheet formatting, low-volume instrumental jazz helps me stay in rhythm without distracting my verbal memory.',
        keyExpressions: ['verbal memory', 'near-silence', 'stay in rhythm'],
      },
      part2: {
        question: 'Describe a difficult subject or skill that you managed to learn successfully.',
        band8Response:
          'Two years ago, I decided to learn public speaking in English for university seminars. Initially, I found it nerve-wracking because I tried to memorise entire scripts word for word, which made me freeze whenever I forgot a transition. Things turned around when my tutor advised me to outline only three bullet points on a small index card and record two-minute practice talks on my phone. Listening back felt awkward at first, yet it revealed where I rushed my phrasing. By the end of the semester, I delivered a ten-minute research pitch smoothly, which gave me tremendous confidence.',
        keyExpressions: ['nerve-wracking', 'word for word', 'turned around'],
      },
      part3: {
        question: 'Does project-based learning prepare students better than memorisation exams?',
        band8Response:
          'For real-world workplace readiness, project-based assessment clearly holds an edge because it mirrors how teams solve open-ended problems under deadlines. Still, foundational recall cannot be dismissed entirely; without solid core knowledge in memory, students lack the mental building blocks needed to think critically during projects.',
        keyExpressions: ['holds an edge', 'open-ended problems', 'mental building blocks'],
      },
    },
  },
  {
    id: 'speak-3',
    title: 'Technology, Screen Balance & Everyday Tools',
    topic: 'Technology',
    level: 'B2',
    targetBand: '7.0–8.5',
    part1Questions: [
      'Which app or digital tool do you rely on most during your day?',
      'Do you ever deliberately leave your phone in another room?',
      'How has online shopping changed how your family buys groceries or books?',
    ],
    part2CueCard: {
      topic: 'Describe a piece of technology (not a smartphone) that makes your daily routine easier.',
      bullets: [
        'What the device is and when you got it',
        'How frequently you use it',
        'What specific problem it solves for you',
        'And explain how your routine would change without it',
      ],
      prepSeconds: 60,
      speakSeconds: 120,
    },
    part3Questions: [
      'Do smart home devices make people more efficient or overly dependent?',
      'Should governments enforce stricter repairability laws on electronics manufacturers?',
      'How might automation reshape entry-level office roles over the next decade?',
    ],
    usefulExpressions: [
      { expression: 'streamline my workflow', meaning: 'make work faster and simpler', example: 'Keyboard shortcuts dramatically streamline my workflow.' },
      { expression: 'built-in obsolescence', meaning: 'products designed to wear out prematurely', example: 'Consumers are increasingly frustrated by built-in obsolescence in laptops.' },
    ],
    samples: {
      part1: {
        question: 'Do you ever deliberately leave your phone in another room?',
        band8Response:
          'Yes, especially after 9 p.m. If my phone sits on the bedside table, I end up scrolling through headlines far too late. Leaving it on a hallway shelf to charge helps me wind down with a physical book and sleep much more soundly.',
        keyExpressions: ['wind down', 'sleep much more soundly'],
      },
      part2: {
        question: 'Describe a piece of technology (not a smartphone) that makes your daily routine easier.',
        band8Response:
          'A simple device I rely on daily is my e-ink tablet reader, which I bought before starting postgraduate coursework. Unlike backlit screens, its matte display mimics printed paper, so reading academic PDFs for two hours at night never strains my eyes. I use it every morning on the commuter train to annotate articles and sync vocabulary highlights directly to my study folder.',
        keyExpressions: ['mimics printed paper', 'strains my eyes', 'annotate articles'],
      },
      part3: {
        question: 'Should governments enforce stricter repairability laws on electronics manufacturers?',
        band8Response:
          'Absolutely. When a laptop battery wears out after three years and is glued shut, consumers are forced into unnecessary upgrades that multiply e-waste. Mandating modular batteries and accessible spare parts encourages durable engineering without stifling genuine innovation.',
        keyExpressions: ['multiply e-waste', 'modular batteries', 'stifling innovation'],
      },
    },
  },
  {
    id: 'speak-4',
    title: 'Reading, Culture & Storytelling',
    topic: 'Culture & Media',
    level: 'B1–B2',
    targetBand: '7.0–8.0',
    part1Questions: [
      'Do you prefer fiction novels, biographies, or non-fiction essays?',
      'Did your parents read stories aloud to you when you were younger?',
      'Are physical bookstores still popular in your area?',
    ],
    part2CueCard: {
      topic: 'Describe a book or documentary that changed the way you think about a topic.',
      bullets: [
        'What the title was and what it covered',
        'How you came across it',
        'Which idea stood out most strongly',
        'And explain how it influenced your perspective afterwards',
      ],
      prepSeconds: 60,
      speakSeconds: 120,
    },
    part3Questions: [
      'Why do film adaptations of famous novels often disappoint avid readers?',
      'How important is public funding for translating literature from minority languages?',
      'Will audiobooks eventually replace printed paperbacks?',
    ],
    usefulExpressions: [
      { expression: 'eye-opening perspective', meaning: 'a surprising insight that changes your view', example: 'The coastal history chapter offered an eye-opening perspective on trade.' },
      { expression: 'stay glued to the page', meaning: 'be completely absorbed in reading', example: 'Once the mystery deepened, I stayed glued to the page until midnight.' },
    ],
    samples: {
      part1: {
        question: 'Are physical bookstores still popular in your area?',
        band8Response:
          'Surprisingly, yes—especially independent shops that host author evenings and curate staff recommendations. Even though people buy discounted titles online, browsing wooden shelves on a rainy Saturday remains a relaxing weekend ritual.',
        keyExpressions: ['host author evenings', 'weekend ritual'],
      },
      part2: {
        question: 'Describe a book or documentary that changed the way you think about a topic.',
        band8Response:
          'Last winter I watched a documentary about urban wildlife corridors in Singapore. Before seeing it, I assumed conservation belonged strictly in remote national parks far from concrete skyscrapers. The film showed otters, hornbills, and native butterflies thriving along restored concrete canals planted with reeds, proving cities can actively nurture biodiversity.',
        keyExpressions: ['concrete skyscrapers', 'thriving along', 'nurture biodiversity'],
      },
      part3: {
        question: 'Why do film adaptations of famous novels often disappoint avid readers?',
        band8Response:
          'Novels spend hundreds of pages inside a character’s internal thoughts, whereas cinema must translate emotion into dialogue and brief visual scenes. Because every reader has already cast the characters in their own imagination, any condensed two-hour script inevitably feels incomplete.',
        keyExpressions: ['internal thoughts', 'condensed script'],
      },
    },
  },
  {
    id: 'speak-5',
    title: 'Environment, Travel & Responsible Tourism',
    topic: 'Travel & Nature',
    level: 'B2',
    targetBand: '7.0–8.5',
    part1Questions: [
      'What kind of places do you enjoy visiting on short holidays?',
      'Do you prefer planning every itinerary hour or travelling spontaneously?',
      'Have you ever visited an area famous for natural scenery?',
    ],
    part2CueCard: {
      topic: 'Describe a memorable journey you made by train, boat, or bicycle.',
      bullets: [
        'Where you travelled from and to',
        'Who accompanied you',
        'What scenery or incidents made it memorable',
        'And explain why you preferred that mode of transport',
      ],
      prepSeconds: 60,
      speakSeconds: 120,
    },
    part3Questions: [
      'How can fragile heritage sites protect themselves from overtourism?',
      'Should frequent short-haul flights carry higher environmental taxes?',
      'What economic risks face towns that depend almost entirely on tourism?',
    ],
    usefulExpressions: [
      { expression: 'off the beaten track', meaning: 'away from crowded tourist hubs', example: 'We cycled along quiet orchard lanes well off the beaten track.' },
      { expression: 'ecological footprint', meaning: 'environmental impact of an activity', example: 'Taking overnight rail noticeably lowers a traveller’s ecological footprint.' },
    ],
    samples: {
      part1: {
        question: 'Do you prefer planning every itinerary hour or travelling spontaneously?',
        band8Response:
          'I strike a middle ground. I always book accommodation and long-distance trains ahead so I do not waste time scrambling at stations, yet I leave entire afternoons unscheduled to wander local markets or follow recommendations from residents.',
        keyExpressions: ['strike a middle ground', 'leave afternoons unscheduled'],
      },
      part2: {
        question: 'Describe a memorable journey you made by train, boat, or bicycle.',
        band8Response:
          'Two summers ago, my cousin and I took a slow coastal train across northern Wales. Instead of speeding down a motorway, the carriage curved right past sandy estuaries, stone viaducts, and grazing sheep. Because neither of us had to focus on driving, we shared a thermos of tea and watched the tide roll in—it turned transit itself into the highlight of the trip.',
        keyExpressions: ['sandy estuaries', 'transit itself into the highlight'],
      },
      part3: {
        question: 'How can fragile heritage sites protect themselves from overtourism?',
        band8Response:
          'Timed-entry reservations and dynamic seasonal pricing help cap daily footfall without barring visitors altogether. Cities like Venice and Dubrovnik also show that encouraging off-peak visits and routing cruise arrivals away from narrow historic quarters preserves both architecture and resident quality of life.',
        keyExpressions: ['timed-entry reservations', 'cap daily footfall', 'off-peak visits'],
      },
    },
  },
  {
    id: 'speak-6',
    title: 'Health, Sleep & Everyday Wellbeing',
    topic: 'Health',
    level: 'B1–B2',
    targetBand: '7.0–8.0',
    part1Questions: [
      'What do you usually do to unwind after a demanding week?',
      'How important is regular exercise in your daily schedule?',
      'Do people in your country eat more home-cooked meals or restaurant food?',
    ],
    part2CueCard: {
      topic: 'Describe a healthy habit you adopted recently and want to maintain.',
      bullets: [
        'What the habit is',
        'When and why you started it',
        'How difficult it was during the first few weeks',
        'And explain what positive difference it has made',
      ],
      prepSeconds: 60,
      speakSeconds: 120,
    },
    part3Questions: [
      'Why is preventive healthcare often underfunded compared with emergency treatment?',
      'Should employers be legally discouraged from emailing staff after working hours?',
      'How do urban street designs influence physical activity levels?',
    ],
    usefulExpressions: [
      { expression: 'build momentum', meaning: 'make steady progress that becomes easier', example: 'Walking three stops every morning helped me build momentum.' },
      { expression: 'preventive care', meaning: 'measures taken to stop illness before it starts', example: 'Walkable parks are an underrated form of preventive care.' },
    ],
    samples: {
      part1: {
        question: 'What do you usually do to unwind after a demanding week?',
        band8Response:
          'On Friday evenings I love cooking a slow dinner from scratch while listening to a podcast, followed by an early walk around the block. Doing something tactile with my hands clears away screen fatigue much faster than watching television.',
        keyExpressions: ['cooking from scratch', 'tactile', 'screen fatigue'],
      },
      part2: {
        question: 'Describe a healthy habit you adopted recently and want to maintain.',
        band8Response:
          'About six months ago, I committed to taking a brisk thirty-minute walk right after lunch without checking messages. At first it felt inconvenient on rainy days, so I kept a compact umbrella in my backpack. Within a month, my afternoon energy dips vanished, and I returned to my desk noticeably sharper.',
        keyExpressions: ['afternoon energy dips', 'noticeably sharper'],
      },
      part3: {
        question: 'How do urban street designs influence physical activity levels?',
        band8Response:
          'People walk and cycle naturally when pavements are wide, shaded, and safe from fast traffic—not because they force themselves to exercise, but because active travel becomes the most pleasant choice. Conversely, car-centric suburbs isolate pedestrians and make even short errands sedentary.',
        keyExpressions: ['active travel', 'car-centric suburbs'],
      },
    },
  },
  {
    id: 'speak-7',
    title: 'Science, Space Exploration & Discovery',
    topic: 'Science',
    level: 'B2–C1',
    targetBand: '7.5–9.0',
    part1Questions: [
      'Did you enjoy science experiments when you were at school?',
      'Do you follow news about space exploration or climate science?',
      'Would you ever take a tourist trip into orbit if it became affordable?',
    ],
    part2CueCard: {
      topic: 'Describe a scientific discovery or invention that you find fascinating.',
      bullets: [
        'What the discovery or invention is',
        'Who developed it or how it works',
        'How it benefits everyday life',
        'And explain why it fascinates you personally',
      ],
      prepSeconds: 60,
      speakSeconds: 120,
    },
    part3Questions: [
      'Is heavy government spending on deep-space telescopes justified when Earth faces poverty?',
      'How can scientists communicate complex uncertainty clearly to the general public?',
      'What ethical rules should guide genetic research in medicine?',
    ],
    usefulExpressions: [
      { expression: 'spin-off technologies', meaning: 'practical innovations created during unrelated research', example: 'Space imaging yielded spin-off technologies used in hospital scanners.' },
      { expression: 'empirical evidence', meaning: 'data gathered through observation and testing', example: 'Policy should reflect solid empirical evidence.' },
    ],
    samples: {
      part1: {
        question: 'Did you enjoy science experiments when you were at school?',
        band8Response:
          'I loved biology lab practicals, especially examining pond water under a microscope. Seeing single-celled organisms darting across a glass slide made textbook diagrams feel suddenly alive.',
        keyExpressions: ['lab practicals', 'single-celled organisms'],
      },
      part2: {
        question: 'Describe a scientific discovery or invention that you find fascinating.',
        band8Response:
          'I find desalination membranes using graphene-oxide filters genuinely remarkable. By engineering microscopic pores that permit water molecules through while blocking salt ions, materials scientists are helping arid coastal cities turn seawater into drinking water using far less electricity than older thermal boiling plants.',
        keyExpressions: ['microscopic pores', 'arid coastal cities'],
      },
      part3: {
        question: 'Is heavy government spending on deep-space telescopes justified when Earth faces poverty?',
        band8Response:
          'Space budgets typically represent less than half of one percent of national spending, yet they train generations of engineers and produce spin-off technologies ranging from weather satellites to precision GPS agriculture. Rather than competing with social welfare, basic science expands the tools needed to feed and monitor a warming planet.',
        keyExpressions: ['basic science', 'spin-off technologies'],
      },
    },
  },
  {
    id: 'speak-8',
    title: 'Consumer Habits, Craftsmanship & Advertising',
    topic: 'Business & Society',
    level: 'B2',
    targetBand: '7.0–8.5',
    part1Questions: [
      'Do you prefer buying fewer high-quality items or frequent budget bargains?',
      'How often do online reviews influence what you buy?',
      'Have you ever repaired a broken item instead of replacing it?',
    ],
    part2CueCard: {
      topic: 'Describe an advertisement or product campaign that you remember clearly.',
      bullets: [
        'What product or service it promoted',
        'Where you saw or heard it',
        'Why it caught your attention',
        'And explain whether you think it was effective',
      ],
      prepSeconds: 60,
      speakSeconds: 120,
    },
    part3Questions: [
      'Should advertising aimed at young children face stricter regulation?',
      'How do influencer endorsements differ from traditional television commercials?',
      'Is a repair-first "circular economy" realistic for modern electronics?',
    ],
    usefulExpressions: [
      { expression: 'subtle persuasion', meaning: 'indirect influence without aggressive selling', example: 'Story-driven ads rely on subtle persuasion rather than shouting prices.' },
      { expression: 'built to last', meaning: 'manufactured for long-term durability', example: 'My grandfather’s leather satchel was genuinely built to last.' },
    ],
    samples: {
      part1: {
        question: 'Have you ever repaired a broken item instead of replacing it?',
        band8Response:
          'Yes, just last month my kettle switch failed. Instead of throwing it away, I visited a volunteer repair café at our community centre, where an electrician replaced a two-pound thermal fuse in ten minutes.',
        keyExpressions: ['volunteer repair café', 'thermal fuse'],
      },
      part2: {
        question: 'Describe an advertisement or product campaign that you remember clearly.',
        band8Response:
          'I remember a railway poster series encouraging domestic train holidays without showing a single locomotive. Each minimalist poster featured a quiet watercolour landscape framed like a train window with a simple caption: "Four hours from your desk." It stood out precisely because it felt calm rather than loud.',
        keyExpressions: ['minimalist poster', 'stood out precisely because'],
      },
      part3: {
        question: 'How do influencer endorsements differ from traditional television commercials?',
        band8Response:
          'Traditional TV commercials are unmistakably framed as paid broadcasts, so viewers put up natural scepticism. Influencer sponsorships, however, blend seamlessly into personal vlogs and casual routines, making commercial persuasion feel like friendly peer advice—which is why transparent disclosure labels are essential.',
        keyExpressions: ['blend seamlessly', 'transparent disclosure'],
      },
    },
  },
  {
    id: 'speak-9',
    title: 'Global Languages, Tradition & Modern Identity',
    topic: 'Society & Language',
    level: 'B2–C1',
    targetBand: '7.5–9.0',
    part1Questions: [
      'How many languages are commonly spoken in your home region?',
      'Which traditional festival from your culture do you look forward to most?',
      'Do young people in your country still value handwritten letters or cards?',
    ],
    part2CueCard: {
      topic: 'Describe a local tradition or festival celebrated in your community.',
      bullets: [
        'When and why it takes place',
        'How people prepare for it',
        'What activities or foods are involved',
        'And explain why it remains meaningful today',
      ],
      prepSeconds: 60,
      speakSeconds: 120,
    },
    part3Questions: [
      'Does learning a global language like English threaten local dialects?',
      'How do museums balance preserving delicate artefacts with making history interactive?',
      'Why do some traditions adapt naturally while others disappear?',
    ],
    usefulExpressions: [
      { expression: 'living heritage', meaning: 'traditions actively practised in everyday life', example: 'Street music keeps our regional dialect alive as living heritage.' },
      { expression: 'linguistic diversity', meaning: 'variety of languages spoken in a region', example: 'Bilingual schooling protects linguistic diversity without isolating students.' },
    ],
    samples: {
      part1: {
        question: 'Do young people in your country still value handwritten letters or cards?',
        band8Response:
          'For everyday logistics we obviously text, yet handwritten postcards and birthday notes have actually gained emotional value because they require deliberate time and effort.',
        keyExpressions: ['everyday logistics', 'gained emotional value'],
      },
      part2: {
        question: 'Describe a local tradition or festival celebrated in your community.',
        band8Response:
          'Every autumn equinox, towns in my region hold a lantern walk along the old canal. Families spend the preceding week crafting paper lanterns from willow twigs and rice paper, and at dusk hundreds of neighbours stroll together sharing spiced apple cider and folk songs. Even in an era of busy schedules, it anchors the changing season.',
        keyExpressions: ['autumn equinox', 'anchors the changing season'],
      },
      part3: {
        question: 'Does learning a global language like English threaten local dialects?',
        band8Response:
          'It only becomes a threat when schools treat local languages as inferior or irrelevant to modern careers. When educational policy promotes additive bilingualism—mastering an international language for global exchange while teaching literature and science in the heritage tongue—both can flourish side by side.',
        keyExpressions: ['additive bilingualism', 'flourish side by side'],
      },
    },
  },
];
