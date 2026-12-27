export interface DepartmentDynamicField {
  id: string;
  label: string;
  type: 'text' | 'select' | 'checkbox-group' | 'textarea';
  placeholder?: string;
  required?: boolean;
  options?: string[];
  helperText?: string;
}

export interface DepartmentApplicationSpec {
  slug: string;
  tracks: string[];
  fields: DepartmentDynamicField[];
  statementPrompt: string;
}

export const PROGRAM_LEVELS = [
  'Certificate Program',
  'Diploma Program',
  'Executive Short Course',
  'Research Fellowship',
  'Advanced Degree Pathway',
] as const;

export const STUDY_MODES = [
  'Online / Remote',
  'Hybrid (Online + Lagos)',
  'On-Site (Lagos, Nigeria)',
] as const;

export const INTAKE_PERIODS = [
  'Next Available Cohort',
  'Q1 (January – March)',
  'Q2 (April – June)',
  'Q3 (July – September)',
  'Q4 (October – December)',
] as const;

export const QUALIFICATIONS = [
  'Secondary / High School Certificate',
  'Diploma / Associate Degree',
  'Bachelor\'s Degree',
  'Master\'s Degree',
  'Doctorate (PhD / ThD)',
  'Ministry / Professional Certification',
] as const;

export const DEPARTMENT_APP_SPECS: Record<string, DepartmentApplicationSpec> = {
  'religion-and-cultural-diplomacy': {
    slug: 'religion-and-cultural-diplomacy',
    tracks: [
      'Interfaith Dialogue & Community Mediation',
      'Cultural Diplomacy & Soft Power Strategy',
      'Faith-Based Ethics & Sustainable Development',
    ],
    statementPrompt:
      'Describe your experience or interest in bridging religious traditions, cultural understanding, and peacebuilding.',
    fields: [
      {
        id: 'affiliation',
        label: 'Religious, Cultural, or Civic Affiliation',
        type: 'text',
        placeholder: 'e.g., Local church, interfaith council, NGO, or academic body',
        required: true,
      },
      {
        id: 'dialogueExperience',
        label: 'Prior Interfaith or Cultural Dialogue Experience',
        type: 'select',
        required: true,
        options: [
          'Entry level — eager to learn',
          'Local community / church outreach',
          'Regional interfaith or NGO initiatives',
          'International diplomacy or multilateral forums',
        ],
      },
      {
        id: 'languages',
        label: 'Languages Spoken',
        type: 'text',
        placeholder: 'e.g., English, Yoruba, French, Arabic',
      },
    ],
  },
  'youth-and-women-empowerment': {
    slug: 'youth-and-women-empowerment',
    tracks: [
      'Women, Peace, and Security Leadership',
      'Youth Civic Participation & Governance',
      'Social Protection & Grassroots Resilience',
    ],
    statementPrompt:
      'Share a community challenge affecting youth or women that you hope to address through this program.',
    fields: [
      {
        id: 'focusGroup',
        label: 'Primary Focus Area',
        type: 'select',
        required: true,
        options: [
          'Youth Leadership & Mentorship',
          'Women Empowerment & Inclusion',
          'Social Security & Community Welfare',
          'Grassroots Enterprise & Livelihoods',
        ],
      },
      {
        id: 'communityRole',
        label: 'Current Community or Leadership Role',
        type: 'text',
        placeholder: 'e.g., Youth coordinator, women\'s leader, educator, advocate',
        required: true,
      },
      {
        id: 'initiativeSummary',
        label: 'Active Project or Community Initiative (optional)',
        type: 'textarea',
        placeholder: 'Briefly describe any youth or women empowerment initiative you participate in or plan to launch.',
      },
    ],
  },
  'diseases-and-public-health-emergency-management': {
    slug: 'diseases-and-public-health-emergency-management',
    tracks: [
      'Disease Surveillance & Outbreak Readiness',
      'Emergency Incident Command & Logistics',
      'Community Health Resilience & Communication',
    ],
    statementPrompt:
      'Explain how you aim to strengthen public health readiness or emergency management in your community or region.',
    fields: [
      {
        id: 'healthBackground',
        label: 'Health or Emergency Response Background',
        type: 'select',
        required: true,
        options: [
          'Clinical / Medical / Nursing',
          'Public Health / Epidemiology',
          'Emergency Operations & Humanitarian Logistics',
          'Community Health Education & Advocacy',
          'New entrant / Academic transition',
        ],
      },
      {
        id: 'professionalLicense',
        label: 'Relevant Certification or Registration (optional)',
        type: 'text',
        placeholder: 'e.g., RN, MPH, Red Cross First Aid, Emergency Management Cert.',
      },
      {
        id: 'fieldReadiness',
        label: 'Areas of Practical Interest',
        type: 'checkbox-group',
        options: [
          'Outbreak Surveillance',
          'Emergency Logistics',
          'Risk Communication',
          'Faith-Based Health Outreach',
          'Disaster Preparedness',
        ],
      },
    ],
  },
  'peace-study-department': {
    slug: 'peace-study-department',
    tracks: [
      'Conflict Resolution & Interest-Based Negotiation',
      'Preventive Crisis Management & Early Warning',
      'Post-Conflict Reconciliation & Peacebuilding',
    ],
    statementPrompt:
      'Describe your motivation for studying peacebuilding, mediation, or preventive crisis management.',
    fields: [
      {
        id: 'mediationLevel',
        label: 'Conflict Resolution & Mediation Experience',
        type: 'select',
        required: true,
        options: [
          'No formal experience yet',
          'Family, school, or community mediation',
          'NGO / civil society peacebuilding',
          'Public sector, legal, or diplomatic service',
        ],
      },
      {
        id: 'regionalFocus',
        label: 'Primary Region of Peace Interest',
        type: 'text',
        placeholder: 'e.g., West Africa, Sub-Saharan Africa, Global multilateral',
        required: true,
      },
      {
        id: 'conflictTopics',
        label: 'Specific Peace Study Topics',
        type: 'checkbox-group',
        options: [
          'Mediation & Negotiation',
          'Early-Warning Systems',
          'Transitional Justice',
          'Peace Treaty Drafting',
        ],
      },
    ],
  },
  'research-intelligence-gathering-and-data-management': {
    slug: 'research-intelligence-gathering-and-data-management',
    tracks: [
      'Applied Research Design & Policy Briefs',
      'Strategic Intelligence & Open-Source Analysis',
      'Ethical Data Governance & Archival Systems',
    ],
    statementPrompt:
      'Outline a research topic, policy dataset, or analytical question you would like to explore at IWCPC.',
    fields: [
      {
        id: 'researchSkills',
        label: 'Research & Data Tools Familiarity',
        type: 'checkbox-group',
        options: [
          'Qualitative Interviews',
          'Quantitative / Spreadsheets',
          'Open-Source Intelligence (OSINT)',
          'GIS & Spatial Mapping',
          'Archival & Records Management',
          'Academic Writing & Reporting',
        ],
      },
      {
        id: 'experienceLevel',
        label: 'Analytical Experience Level',
        type: 'select',
        required: true,
        options: [
          'Beginner / Student researcher',
          'Intermediate (1–3 years research or M&E)',
          'Senior analyst or policy author (3+ years)',
        ],
      },
      {
        id: 'portfolioLink',
        label: 'Published Paper or Research Profile URL (optional)',
        type: 'text',
        placeholder: 'https://...',
      },
    ],
  },
  'war-study-department': {
    slug: 'war-study-department',
    tracks: [
      'Historical & Contemporary Armed Conflict Analysis',
      'Asymmetric Warfare & Regional Security Dynamics',
      'International Humanitarian Law & Civilian Protection',
    ],
    statementPrompt:
      'Explain why you are interested in studying warfare dynamics, security strategy, or humanitarian law.',
    fields: [
      {
        id: 'strategicInterest',
        label: 'Primary Strategic Study Focus',
        type: 'select',
        required: true,
        options: [
          'Causes & History of Armed Conflict',
          'Contemporary Warfare & Deterrence',
          'International Humanitarian Law',
          'Civilian Protection & Disarmament (DDR)',
        ],
      },
      {
        id: 'securityBackground',
        label: 'Academic, Legal, or Security Background',
        type: 'text',
        placeholder: 'e.g., Political science, history, law, defense studies, or general interest',
        required: true,
      },
      {
        id: 'ethicalNote',
        label: 'Intended Peace & Policy Application',
        type: 'textarea',
        placeholder: 'Briefly note how you plan to apply conflict analysis toward prevention, law, or stability.',
      },
    ],
  },
};

export function getDepartmentSpec(slug: string): DepartmentApplicationSpec {
  return (
    DEPARTMENT_APP_SPECS[slug] ??
    DEPARTMENT_APP_SPECS['peace-study-department']
  );
}
