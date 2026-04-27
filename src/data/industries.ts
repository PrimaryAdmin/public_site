export interface Industry {
  slug: string;
  title: string;
  shortLabel: string;
  summary: string;
  heroLead: string;
  experienceBody: string;
  focusAreas: string[];
  /** Material UI icon name */
  icon:
    | 'OilBarrel'
    | 'Construction'
    | 'PrecisionManufacturing'
    | 'Storage'
    | 'Park'
    | 'Engineering'
    | 'Apartment'
    | 'AccountTree';
}

export const industries: Industry[] = [
  {
    slug: 'oil-gas',
    title: 'Oil & Gas',
    shortLabel: 'Oil & Gas',
    icon: 'OilBarrel',
    summary:
      'Upstream, midstream, and downstream project experience that translates directly to the scale, safety, and operating cultures encountered by sustainable technology companies entering industrial markets.',
    heroLead: 'Industrial-scale project discipline, applied to the energy transition.',
    experienceBody:
      'We carry direct experience from oil and gas projects — the contracting models, safety regimes, and stakeholder dynamics that define how heavy industry actually delivers. For sustainable technology companies displacing or partnering with these incumbents, that context is essential.',
    focusAreas: [
      'Major capital project execution culture',
      'Operator and contractor interface management',
      'HSE and regulatory expectations in heavy industry',
      'Brownfield integration of new technologies',
    ],
  },
  {
    slug: 'mining',
    title: 'Mining',
    shortLabel: 'Mining',
    icon: 'Construction',
    summary:
      'Hands-on experience with mining and minerals projects — from site logistics to host-community engagement — relevant to critical-mineral recovery, recycling, and circular-economy ventures.',
    heroLead: 'From mine site to processing plant — the realities behind critical minerals.',
    experienceBody:
      'Critical mineral recovery and circular-economy ventures inherit many of the constraints of conventional mining: remote sites, long permit timelines, and demanding stakeholders. We bring direct experience from the mining sector to help these ventures navigate familiar terrain.',
    focusAreas: [
      'Site selection and logistics planning',
      'Host community and Indigenous engagement',
      'Mineral processing facility delivery',
      'Tailings, water, and environmental permitting context',
    ],
  },
  {
    slug: 'advanced-manufacturing',
    title: 'Advanced Manufacturing',
    shortLabel: 'Advanced Manufacturing',
    icon: 'PrecisionManufacturing',
    summary:
      'Direct experience delivering advanced manufacturing facilities, including fuel cell technology — exactly the kind of first-of-a-kind builds that sustainable technology companies face when scaling.',
    heroLead: 'First-of-a-kind facilities, built around technologies that are still evolving.',
    experienceBody:
      'Scaling an advanced manufacturing technology means building a facility while the process is still being refined. We have delivered exactly this kind of project — including in fuel cell manufacturing — where the design, the equipment, and the supply chain all need to mature in parallel with the building.',
    focusAreas: [
      'Fuel cell and clean-energy manufacturing experience',
      'Cleanroom and process-driven facility design coordination',
      'Equipment installation and commissioning sequencing',
      'Scale-up from pilot to commercial production',
    ],
  },
  {
    slug: 'data-centers',
    title: 'Data Centers',
    shortLabel: 'Data Centers',
    icon: 'Storage',
    summary:
      'Data center construction experience — power, cooling, structured delivery — applied to the digital infrastructure layer that increasingly underpins sustainable technology platforms.',
    heroLead: 'Mission-critical infrastructure delivered on aggressive timelines.',
    experienceBody:
      'Data center construction has set a new bar for speed, repeatability, and integration of power and cooling at scale. We bring that delivery experience to clients building digital infrastructure or whose operations depend on it.',
    focusAreas: [
      'Hyperscale and colocation facility delivery context',
      'Power, cooling, and connectivity coordination',
      'Repeatable, schedule-driven construction models',
      'Sustainable design and grid-interaction considerations',
    ],
  },
  {
    slug: 'sustainable-construction',
    title: 'Sustainable Construction',
    shortLabel: 'Sustainable Construction',
    icon: 'Park',
    summary:
      'Sustainable building and construction practice across commercial and industrial projects — the foundation of how we evaluate every facility decision.',
    heroLead: 'Sustainability as a practical engineering and procurement question.',
    experienceBody:
      'Sustainable construction is built into how we look at projects — not an add-on. We bring practical experience with low-carbon materials, energy-efficient design coordination, and the procurement decisions that determine whether sustainability targets are actually met on site.',
    focusAreas: [
      'Low-carbon materials and procurement choices',
      'Energy-efficient and electrified building systems',
      'Certifications and reporting requirements',
      'Lifecycle thinking in delivery decisions',
    ],
  },
  {
    slug: 'heavy-civil-infrastructure',
    title: 'Heavy Civil Infrastructure',
    shortLabel: 'Heavy Civil Infrastructure',
    icon: 'Engineering',
    summary:
      'Roads, rail, water, and public infrastructure delivery — the backbone projects that often determine whether a sustainable technology facility can actually operate.',
    heroLead: 'The civil works that make a facility possible — or impossible.',
    experienceBody:
      'Site access, utilities, water, and grid connections are usually decided long before a facility is designed. Heavy civil infrastructure experience lets us pressure-test these assumptions early, before they become schedule risks.',
    focusAreas: [
      'Roads, rail, and water project delivery',
      'Grid and utility interconnection planning',
      'Public-sector procurement and approvals',
      'Geotechnical and site-condition realities',
    ],
  },
  {
    slug: 'ici-construction',
    title: 'ICI Construction',
    shortLabel: 'ICI Construction',
    icon: 'Apartment',
    summary:
      'Industrial, Commercial, and Institutional construction experience — the project types most sustainable technology companies will need to execute as they scale.',
    heroLead: 'The standard delivery models behind most industrial buildings.',
    experienceBody:
      'Most sustainable technology facilities ultimately fit somewhere in the ICI category. We have delivered industrial, commercial, and institutional projects of varying scale and complexity, and bring that practical know-how to clients operating in the same space.',
    focusAreas: [
      'Industrial process facilities',
      'Commercial and institutional buildings',
      'Tenant fit-out and adaptive reuse',
      'Cost, schedule, and quality discipline',
    ],
  },
  {
    slug: 'epc-p3-models',
    title: 'EPC & P3 Models',
    shortLabel: 'EPC & P3 Models',
    icon: 'AccountTree',
    summary:
      'Direct experience working inside EPC and P3 delivery structures — including the risk allocation, governance, and contracting nuances that determine project outcomes.',
    heroLead: 'Choose the delivery model that fits the project — not the other way round.',
    experienceBody:
      'EPC and P3 models look clean on paper. In practice, they reward teams who understand how risk, schedule, and decision rights are actually allocated. We have worked inside these structures and help clients shape them so they work for new technologies.',
    focusAreas: [
      'EPC, EPCM, and design-build structures',
      'Public-private partnership (P3) governance',
      'Risk allocation and contingency strategy',
      'Owner-side controls inside complex contracts',
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
