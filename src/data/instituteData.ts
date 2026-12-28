export type DepartmentCategory =
  | 'All'
  | 'Diplomacy & Peace'
  | 'Society & Health'
  | 'Research & Conflict';

export interface Department {
  id: string;
  code: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: Exclude<DepartmentCategory, 'All'>;
  excerpt: string;
  fullOverview: string;
  image?: string;
  imageAlt: string;
  imageCaption: string;
  focusAreas: string[];
  curriculum: {
    code: string;
    title: string;
    summary: string;
  }[];
  careerPathways: string[];
  leadStatement: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  origin: string;
}

export interface BoardMember {
  name: string;
  affiliation: string;
  initials: string;
}

export const INSTITUTE = {
  brandCode: 'IWCPC',
  fullName:
    'Independent World Council of Pentecostal Communion (IWCPC) International Peace & Development Research Institute',
  councilName: 'Independent World Council of Pentecostal Communion',
  instituteSubtitle:
    'International Peace & Development Research Institute',
  heroDescription:
    'Transforming futures through world-class education, research, and training in global peace and development studies. Empowering leaders for positive change.',
  aboutHeroCopy:
    'Welcome to the Independent World Council of Pentecostal Communion (IWCPC) International Peace & Development Research Institute, where education, research, and training converge to shape the future of global peace and sustainable development.',
  ourStory: [
    'At IWCPC, our mission is to empower individuals with the knowledge, skills, and values needed to contribute meaningfully to the advancement of peace and development worldwide. Through world-class education, cutting-edge research, and practical training, we strive to be a catalyst for positive change in diverse communities.',
    'Founded on the principles of Pentecostal communion, we are guided by visionary leaders committed to the transformative power of education and the pursuit of a harmonious world. Our leadership team brings together expertise in peace studies, international relations, and community development.',
  ],
  departmentsIntro:
    'Explore the diverse departments at the Independent World Council of Pentecostal Communion (IWCPC) International Peace & Development Research Institute. Our institute is committed to providing comprehensive education, research, and training across various domains crucial to global peace and sustainable development. Each department plays a vital role in shaping the institute\'s mission and contributing to positive change in the world.',
  departmentsHeading:
    'IWCPC INTERNATIONAL PEACE & DEVELOPMENT RESEARCH INSTITUTE DEPARTMENTS',
  heroImage: '/src/assets/images/iwcpc_hero_summit_1798367301533.jpg',
  heroImageAlt:
    'Delegates and scholars gathered inside the main hall of the IWCPC International Peace & Development Research Institute.',
  contact: {
    phoneDisplay: '2348028578033',
    phoneFormatted: '+234-8028578033',
    phoneHref: 'tel:+2348028578033',
    whatsappHref: 'https://wa.me/2348028578033',
    email: 'bezaleeldavid6@gmail.com',
    office: 'Lagos Nigeria',
    availability: '24x7',
  },
} as const;

export const HERO_HIGHLIGHTS = [
  {
    id: 'peace',
    title: 'International Peace',
    description:
      'Global reach and commitment to peace and development studies.',
  },
  {
    id: 'education',
    title: 'Education and Training',
    description:
      'Academic achievement and collaboration in training and education.',
  },
  {
    id: 'research',
    title: 'Research and Innovation',
    description:
      'Focus on research, intelligence gathering, and innovative solutions.',
  },
] as const;

export const BOARD_MEMBERS: BoardMember[] = [
  {
    name: 'Amb. Dr. C. O. Dickson',
    affiliation:
      'IWCPC International Peace & Development Research Institute Lagos Nigeria',
    initials: 'CD',
  },
  {
    name: 'Apostle Dr. Amos Mantey',
    affiliation:
      'IWCPC International Peace & Development Research Institute Lagos Nigeria',
    initials: 'AM',
  },
  {
    name: 'Brainae University',
    affiliation:
      'IWCPC International Peace & Development Research Institute Lagos Nigeria',
    initials: 'BU',
  },
  {
    name: 'Apostle Chukwunonso Ofodu',
    affiliation:
      'IWCPC International Peace & Development Research Institute Lagos Nigeria',
    initials: 'CO',
  },
  {
    name: 'Apostle Cyrian Mumbai',
    affiliation:
      'IWCPC International Peace & Development Research Institute Lagos Nigeria',
    initials: 'CM',
  },
  {
    name: 'Apostle Dr Ikechukwu Anumenechi',
    affiliation:
      'IWCPC International Peace & Development Research Institute Lagos Nigeria',
    initials: 'IA',
  },
  {
    name: 'Dr Obat',
    affiliation:
      'IWCPC International Peace & Development Research Institute Lagos Nigeria',
    initials: 'DO',
  },
  {
    name: 'Harvard Times',
    affiliation:
      'IWCPC International Peace & Development Research Institute Lagos Nigeria',
    initials: 'HT',
  },
  {
    name: 'IABE International',
    affiliation:
      'IWCPC International Peace & Development Research Institute Lagos Nigeria',
    initials: 'II',
  },
  {
    name: 'John Joseph',
    affiliation:
      'IWCPC International Peace & Development Research Institute Lagos Nigeria',
    initials: 'JJ',
  },
  {
    name: 'Joshua Melchizedek Bawoh',
    affiliation:
      'IWCPC International Peace & Development Research Institute Lagos Nigeria',
    initials: 'JB',
  },
  {
    name: 'Komachech James',
    affiliation:
      'IWCPC International Peace & Development Research Institute Lagos Nigeria',
    initials: 'KJ',
  },
];

export const CHARTER_PILLARS = [
  {
    label: 'Mission',
    body: 'We are committed to helping every person believe in Jesus, belong to a family and become a disciple and build His kingdom as we prepare the world for the Master\'s Return. To bring together the community of clerics empowered and serving that Christ\'s redemptive purpose is fulfilled.',
  },
  {
    label: 'Vision',
    body: 'To see people and the world community saved, making a lasting difference in their lives through gospel-centered messages. Archbishop Prof David Bezaleel — Vision Powered by The Word of Life Prophetic Assembly Inc.',
  },
  {
    label: 'Aims',
    body: 'We desire to see thriving local churches around the world, particularly among the Pentecostal Community; bringing individuals to experience salvation of Christ, and empowering them to live fulfilling lives through biblically based truth and influence, thus transforming lives.',
  },
  {
    label: 'Mantra',
    body: 'Knowing Jesus and Helping People Find their Way Back to God.',
  },
  {
    label: 'Acronym',
    body: 'IWCP Communion — Independent World Council of Pentecostal Communion.',
  },
] as const;

export const SUMMIT_DETAILS = {
  title: 'IWCPC World Peace Summit and Awards',
  theme:
    'Nuclear Arms Proliferation, the Dangers of Arms Conflicts in the 21st Century; Strategic Pathways to Peace Building and Diplomacy at Stabilizing World Peace by State and Non-State Actors',
  paperTwo:
    'Victims Support Programs at Post-Conflict Resolution: Strategies, Processes and Impact Evaluation Mechanism',
  collaboration:
    'In collaboration with WOFEM and partner global fellowships, seminaries, and peacebuilding bodies.',
} as const;

export const MEMBERSHIP_REQUIREMENTS = [
  'You must belong to a Living Bible Believing Church of a Pentecostal Family.',
  'The individual expectedly should have had a Salvation encounter with Jesus.',
  'He/She ought to be active in the Church of the local assembly, at least a laity or a worker in the body of Christ, helping in the vineyard in whichever area of calling the individual is found.',
  'The individual should subscribe to the biblical doctrines and principles, rules, obligations and leadership upon which the Communion is founded.',
  'Such person should be a registered member, fulfilling all the financial obligations as may be necessary from time to time.',
  'In effect, the individual must be a Card-Carrying Member having fulfilled requirements for full registration as a bonafide Member of this great Communion of the Saints.',
  'The Membership Registration Form is available electronically through the Office of the International General Secretary or the Global Director: Membership, Partnership and Affiliations.',
] as const;

export const MEMBER_BENEFITS_GROUPS = [
  {
    category: 'Global Visibility & Recognition',
    items: [
      '1. To make the Apostolic and Pentecostal Ministries become bold and visible on the world stage.',
      '2. Have your Ministries and Churches certified and endorsed as global Ministries and entered into our Electronic Directory.',
      '3. Opportunities to be showcased on IWCPC global platforms for preaching and interviews.',
      '4. Identification and recognition through official IWCPC Certification and Identity Card.',
      '5. Global access and endorsement for your Christian literature through our network.',
      '6. Easier global mobility and showcasing of individual ministry gifts and mantles.',
      '7. Collaboration with Ministries and Ministers exploring global mission fields.',
    ],
  },
  {
    category: 'Platforms, Welfare & Training',
    items: [
      '8. Exposure opportunities through the IWCPC Facebook Preaching Platform for emerging Ministers.',
      '9. Awards recognizing deserving Ministers and Ministries for Kingdom contribution.',
      '10. Social care services to Ministers including Group Healthcare Insurance Cover.',
      '11. Microcredit Ministers Support for church projects, building, and rebranding.',
      '12. Solidarity to individual members, member churches, and Affiliate Colleges of Bishops.',
      '13. Subsidized training and capacity building to engage global church leaders.',
      '14. Material assistance and emotional support for members in times of need.',
    ],
  },
  {
    category: 'Licensing, Networks & Publications',
    items: [
      '15. International Preaching License opening global ministerial opportunities.',
      '16. Ongoing fellowship support and international networking.',
      '17. Participation in the World Apostolic and Prophetic Prayer Conference for global peace.',
      '18. Access to valuable literature from the Directorate of Research, Documentation & Publications.',
      '19. Stronger worldwide communion across Apostolic and Pentecostal fellowships.',
      '20. Dedicated platforms for ministerial mentorship and guidance.',
    ],
  },
  {
    category: 'Partnership & Mission Mandate',
    items: [
      '21. Opportunities for International Ministerial Partnership and Ministries Support.',
      '22. Missionary movement coordination and practical assistance.',
      '23. Bridging gaps in Interdenominational Relations worldwide.',
      '24. Referral support for affiliated Episcopal Colleges of Bishops.',
      '25. An independent, strong, and unified voice for the Apostolic and Pentecostal global community.',
    ],
  },
] as const;

export const DEPARTMENT_CATEGORIES: DepartmentCategory[] = [
  'All',
  'Diplomacy & Peace',
  'Society & Health',
  'Research & Conflict',
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'dept-01',
    code: '01',
    slug: 'religion-and-cultural-diplomacy',
    title:
      'Religion and Cultural Diplomacy for Global Peace & Development Studies Department',
    shortTitle: 'Religion & Cultural Diplomacy',
    category: 'Diplomacy & Peace',
    excerpt:
      'Explore the role of religion and cultural diplomacy in achieving global peace and development. This department examines the intersection of faith traditions, cultural understanding, and international cooperation.',
    fullOverview:
      'Faith institutions and cultural networks shape the values, conflict narratives, and civic trust of societies across every continent. This department equips diplomats, religious leaders, mediators, and policy scholars to understand diverse religious landscapes, convene constructive interfaith dialogue, and translate shared ethical commitments into durable peacebuilding and sustainable development outcomes.',
    image: '/src/assets/images/dept_religion_diplomacy_1798367302908.jpg',
    imageAlt:
      'Diverse religious leaders and academic scholars seated around a circular oak table in a sunlit library hall during an interfaith dialogue roundtable.',
    imageCaption: 'Interfaith dialogue and cultural diplomacy roundtable seminar.',
    focusAreas: [
      'Comparative Religious Literacy & Diplomatic Engagement',
      'Interfaith Dialogue & Track-II Community Mediation',
      'Cultural Heritage Protection in Post-Conflict Regions',
      'Faith-Based Ethics in Sustainable Development Policy',
    ],
    curriculum: [
      {
        code: 'RCD 101',
        title: 'Foundations of Religion in International Relations',
        summary:
          'Historical and contemporary analysis of how faith communities influence statecraft, humanitarian corridors, and multilateral peace treaties.',
      },
      {
        code: 'RCD 204',
        title: 'Cultural Diplomacy & Soft Power Strategy',
        summary:
          'Designing cross-cultural exchange initiatives, civic dialogues, and diplomatic protocols that bridge polarized communities.',
      },
      {
        code: 'RCD 310',
        title: 'Interfaith Peacebuilding & Reconciliation Practicum',
        summary:
          'Field-oriented mediation frameworks led by faith actors and civil society representatives addressing identity-based tensions.',
      },
    ],
    careerPathways: [
      'Interfaith & Cultural Diplomacy Advisor',
      'International NGO Program Director',
      'Multilateral Peacebuilding Liaison',
      'Community Reconciliation Specialist',
    ],
    leadStatement:
      'Bridging sacred traditions and diplomatic statecraft to nurture lasting harmony among nations and local communities.',
  },
  {
    id: 'dept-02',
    code: '02',
    slug: 'youth-and-women-empowerment',
    title:
      'Youth & Women Empowerment for Social Security and Development Studies Department',
    shortTitle: 'Youth & Women Empowerment',
    category: 'Society & Health',
    excerpt:
      'Empowering the future leaders. This department emphasizes the significance of youth and women in driving social security and development, fostering inclusive leadership and resilient communities.',
    fullOverview:
      'Durable social security depends on the full participation of youth and women in governance, economic life, and peace processes. Through rigorous social research, policy design, and applied community leadership training, this department prepares advocates and administrators to dismantle structural barriers, expand civic opportunity, and build stable, prosperous societies from the grassroots upward.',
    image: '/src/assets/images/dept_youth_women_1798367302159.jpg',
    imageAlt:
      'African youth and women leaders collaborating over community development plans and policy briefs around a sunlit university seminar table.',
    imageCaption: 'Applied community leadership and social security workshop.',
    focusAreas: [
      'Women, Peace, and Security Policy Implementation',
      'Youth Civic Participation & Governance Leadership',
      'Social Protection Systems & Economic Resilience',
      'Grassroots Enterprise & Community Development Planning',
    ],
    curriculum: [
      {
        code: 'YWE 102',
        title: 'Social Security & Inclusive Development Frameworks',
        summary:
          'Evaluating public welfare institutions, community safety nets, and demographic inclusion strategies across developing economies.',
      },
      {
        code: 'YWE 208',
        title: 'Gender Perspectives in Peacebuilding & Leadership',
        summary:
          'Examining the documented impact of women negotiators and civic leaders in sustaining long-term post-conflict accords.',
      },
      {
        code: 'YWE 315',
        title: 'Youth Innovation & Grassroots Program Design',
        summary:
          'Hands-on project design, stakeholder mobilization, and outcome evaluation for youth-led peace and livelihood initiatives.',
      },
    ],
    careerPathways: [
      'Social Protection & Policy Analyst',
      'Gender & Inclusion Program Officer',
      'Youth Civic Leadership Coordinator',
      'Community Development Director',
    ],
    leadStatement:
      'Strengthening the voices and leadership capacity of youth and women as the cornerstone of resilient social security.',
  },
  {
    id: 'dept-03',
    code: '03',
    slug: 'diseases-and-public-health-emergency-management',
    title:
      'Diseases & Public Health Emergency Management & Control Department',
    shortTitle: 'Diseases & Public Health',
    category: 'Society & Health',
    excerpt:
      'Addressing health challenges is integral to peace and development. This department focuses on managing diseases and public health emergencies, contributing to community resilience and global health security.',
    fullOverview:
      'Epidemics, health system disruptions, and humanitarian emergencies quickly destabilize vulnerable regions and undermine development gains. This department integrates public health preparedness, disease surveillance literacy, and crisis coordination principles so professionals can protect populations, strengthen community health networks, and respond swiftly when health emergencies arise.',
    image: '/src/assets/images/dept_public_health_1798367302717.jpg',
    imageAlt:
      'Epidemiologists and public health researchers reviewing printed regional health maps and emergency preparedness binders in a sunlit briefing room.',
    imageCaption: 'Regional disease surveillance and emergency readiness review.',
    focusAreas: [
      'Disease Surveillance & Outbreak Readiness Systems',
      'Emergency Coordination & Humanitarian Health Logistics',
      'Community Health Education & Preventive Resilience',
      'Public Health Security & Crisis Communication',
    ],
    curriculum: [
      {
        code: 'PHM 105',
        title: 'Global Health Security & Disease Control Fundamentals',
        summary:
          'Understanding transmission patterns, preventive intervention models, and the institutional architecture of regional health agencies.',
      },
      {
        code: 'PHM 212',
        title: 'Emergency Incident Command & Crisis Response',
        summary:
          'Multi-agency coordination, triage planning, and supply chain continuity during acute epidemics and humanitarian disasters.',
      },
      {
        code: 'PHM 320',
        title: 'Community Engagement & Risk Communication',
        summary:
          'Evidence-based public outreach methods that build community trust with local leaders, clinics, and faith-based networks.',
      },
    ],
    careerPathways: [
      'Public Health Emergency Coordinator',
      'Health Security Policy Specialist',
      'Humanitarian Response Operations Lead',
      'Community Health Resilience Advisor',
    ],
    leadStatement:
      'Safeguarding human dignity and social stability through proactive disease control and emergency preparedness.',
  },
  {
    id: 'dept-04',
    code: '04',
    slug: 'peace-study-department',
    title: 'Peace Study Department',
    shortTitle: 'Peace Study Department',
    category: 'Diplomacy & Peace',
    excerpt:
      'Uncover strategies for fostering peace and harmony. This department encompasses various facets, including conflict resolution, peace negotiations, preventive crises management, and sustainable reconciliation.',
    fullOverview:
      'Building peace demands more than the absence of open conflict; it requires durable institutions, skilled negotiators, and proactive crisis prevention. The Peace Study Department trains mediators, civic officials, and scholars in structured negotiation, early-warning conflict transformation, and post-conflict institution building rooted in both global scholarship and African regional experience.',
    image: '/src/assets/images/dept_peace_study_1798367303534.jpg',
    imageAlt:
      'A calm diplomatic mediation chamber featuring a long polished walnut table, leather chairs, and stacked hardcover research volumes bathed in afternoon window light.',
    imageCaption: 'Diplomatic mediation and conflict resolution seminar chamber.',
    focusAreas: [
      'Conflict Resolution & Interest-Based Negotiation',
      'Preventive Crisis Management & Early Warning',
      'Post-Conflict Reconciliation & Transitional Justice',
      'Multilateral Peace Operations & Diplomatic Practice',
    ],
    curriculum: [
      {
        code: 'PST 101',
        title: 'Theories of Peace, Justice & Conflict Transformation',
        summary:
          'Core analytical frameworks explaining structural violence, civic trust, grievance escalation, and pathways to sustainable peace.',
      },
      {
        code: 'PST 206',
        title: 'Mediation, Negotiation & Treaty Drafting',
        summary:
          'Simulated diplomatic negotiations covering ceasefire agreements, power-sharing frameworks, and third-party facilitation ethics.',
      },
      {
        code: 'PST 312',
        title: 'Preventive Crisis Management & Peacebuilding',
        summary:
          'Operational design of local peace committees, early-warning response mechanisms, and post-conflict community reintegration.',
      },
    ],
    careerPathways: [
      'Certified Mediator & Conflict Advisor',
      'Peacebuilding Project Manager',
      'Early-Warning & Risk Analyst',
      'Diplomatic Policy Researcher',
    ],
    leadStatement:
      'Cultivating disciplined mediators and strategists dedicated to transforming conflict into enduring peace.',
  },
  {
    id: 'dept-05',
    code: '05',
    slug: 'research-intelligence-gathering-and-data-management',
    title:
      'IWCPC Research, Intelligence Gathering & Data Management Department',
    shortTitle: 'Research, Intelligence & Data',
    category: 'Research & Conflict',
    excerpt:
      'Discover the backbone of our institute\'s knowledge base. This department is dedicated to conducting cutting-edge research, gathering intelligence, and managing strategic data for informed policy decisions.',
    fullOverview:
      'Sound policy and timely peace intervention depend on reliable evidence. Serving as the analytical backbone of IWCPC, this department trains researchers, intelligence analysts, and data stewards in rigorous methodology, ethical information collection, open-source monitoring, and structured data management to support institutional decision-making across global peace and development indices.',
    image: '/src/assets/images/dept_research_intelligence_1798367302686.jpg',
    imageAlt:
      'Policy researchers working at a wooden analytical reading desk surrounded by floor-to-ceiling archival bookshelves under diffused natural light.',
    imageCaption: 'Strategic policy archive and empirical data research desk.',
    focusAreas: [
      'Empirical Research Design & Qualitative/Quantitative Methods',
      'Strategic Intelligence Assessment & Trend Reporting',
      'Ethical Data Governance & Archival Management',
      'Peace & Security Index Monitoring',
    ],
    curriculum: [
      {
        code: 'RID 104',
        title: 'Applied Research Methods for Peace & Policy',
        summary:
          'Formulating testable research questions, field survey ethics, sampling design, and structured policy brief composition.',
      },
      {
        code: 'RID 215',
        title: 'Open-Source Intelligence & Strategic Analysis',
        summary:
          'Verification workflows, source reliability grading, geopolitical trend tracking, and objective briefing production.',
      },
      {
        code: 'RID 318',
        title: 'Data Stewardship & Institutional Knowledge Systems',
        summary:
          'Database architecture, longitudinal indicator tracking, privacy safeguards, and visual reporting for executive stakeholders.',
      },
    ],
    careerPathways: [
      'Strategic Intelligence & Research Analyst',
      'Monitoring, Evaluation & Learning Lead',
      'Policy Data Manager & Archivist',
      'Risk Advisory Consultant',
    ],
    leadStatement:
      'Equipping leaders with verified evidence, analytical rigor, and ethical data stewardship for sound global decisions.',
  },
  {
    id: 'dept-06',
    code: '06',
    slug: 'war-study-department',
    title: 'War Study Department',
    shortTitle: 'War Study Department',
    category: 'Research & Conflict',
    excerpt:
      'Delve into the intricacies of conflict and war dynamics. This department focuses on in-depth analyses of historical and contemporary warfare, strategic doctrine, and the protection of civilians.',
    fullOverview:
      'Preventing armed conflict requires a sober, scholarly understanding of why wars begin, how they evolve, and how they are brought to an end. The War Study Department conducts disciplined historical and contemporary analysis of warfare dynamics, asymmetric conflict, international humanitarian law, and regional security architectures so scholars and practitioners can anticipate escalation and advocate for civilian protection.',
    imageAlt:
      'Strategic conflict analysis plate representing the IWCPC War Study Department.',
    imageCaption: 'Strategic conflict and security studies department plate.',
    focusAreas: [
      'Historical & Contemporary Armed Conflict Analysis',
      'Asymmetric Warfare & Non-State Actor Dynamics',
      'International Humanitarian Law & Civilian Protection',
      'Disarmament, Demobilization & Reintegration Studies',
    ],
    curriculum: [
      {
        code: 'WSD 101',
        title: 'History & Causes of Armed Conflict',
        summary:
          'Comparative examination of classical, colonial, and modern conflicts with emphasis on political, economic, and ideological drivers.',
      },
      {
        code: 'WSD 209',
        title: 'Contemporary Warfare & Regional Security Dynamics',
        summary:
          'Studying insurgency, border security challenges, emerging technologies, and multilateral deterrence frameworks.',
      },
      {
        code: 'WSD 314',
        title: 'International Humanitarian Law & War Termination',
        summary:
          'Legal standards governing the conduct of armed conflict, civilian safeguarding, peace enforcement, and post-war stabilization.',
      },
    ],
    careerPathways: [
      'Defense & Security Policy Analyst',
      'Humanitarian Law Research Fellow',
      'Regional Stability Specialist',
      'Arms Control & Disarmament Officer',
    ],
    leadStatement:
      'Analyzing the causes and conduct of warfare with scholarly discipline to advance deterrence, law, and lasting peace.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-chukwuemeka',
    quote:
      'I am incredibly grateful for the transformative experience I had at IWCPC. The courses were enlightening, the faculty was supportive, and the opportunities for hands-on learning were invaluable. IWCPC has equipped me with the skills and confidence to make a meaningful impact in my community and beyond. Thank you for shaping me into a global peace advocate.',
    name: 'Chukwuemeka Okafor',
    origin: 'From Enugu, Nigeria',
  },
  {
    id: 't-grace',
    quote:
      'My journey at IWCPC has been nothing short of inspiring. The diversity of perspectives, the engaging discussions, and the practical approach to learning have broadened my understanding of global peace and development. IWCPC\'s commitment to excellence and innovation is truly commendable. I am proud to be part of this dynamic community.',
    name: 'Grace Danjuma',
    origin: 'From Abuja, Nigeria',
  },
  {
    id: 't-oluwaseun',
    quote:
      'As a dedicated student, IWCPC provided me with a nurturing environment to explore my passion for cultural diplomacy and peace studies. The dedicated faculty and personalized attention helped me grow academically and professionally. IWCPC\'s emphasis on experiential learning has prepared me to tackle real-world challenges with confidence.',
    name: 'Oluwaseun Adeyemi',
    origin: 'From Lagos, Nigeria',
  },
  {
    id: 't-ibinabo',
    quote:
      'IWCPC has been a beacon of hope for me. The institute\'s focus on community empowerment and social security resonated deeply with my aspirations. The practical projects and research opportunities allowed me to apply classroom knowledge to real-life situations. IWCPC has not only enriched my academic journey but also inspired me to contribute meaningfully to society.',
    name: 'Ibinabo Briggs',
    origin: 'From Port Harcourt, Nigeria',
  },
];
