export interface Service {
  slug: string;
  title: string;
  summary: string;
  heroLead: string;
  heroBody: string;
  capabilities: { title: string; description: string }[];
  deliverables: string[];
  whoFor: string;
}

export const services: Service[] = [
  {
    slug: 'project-management',
    title: 'Project Management',
    summary:
      'End-to-end project delivery guidance for sustainable technology ventures entering new markets — from feasibility through commissioning.',
    heroLead: 'Keep complex projects on track in unfamiliar markets.',
    heroBody:
      'Bringing a sustainable technology to a new geography is rarely a technical problem alone. Schedules slip, contractors miss context, regulators ask different questions, and the people who can move the project forward are often the hardest to reach. We sit alongside your team and make sure the project keeps moving.',
    capabilities: [
      {
        title: 'Feasibility & Project Definition',
        description:
          'Help shape the scope, sequencing, and contracting strategy before commitments are made — so the project is set up to succeed in its target market.',
      },
      {
        title: 'Owner-Side Project Oversight',
        description:
          'Act as an owner-side conduit during engineering, procurement, and construction — translating between your technical team, local contractors, and stakeholders.',
      },
      {
        title: 'Schedule & Risk Tracking',
        description:
          'Practical, low-overhead tracking of the schedule, budget, and risk register, with clear escalation paths when issues need to surface fast.',
      },
      {
        title: 'Commissioning & Handover Support',
        description:
          'Coordinate the people, paperwork, and approvals that often delay handover — particularly for first-of-a-kind facilities.',
      },
    ],
    deliverables: [
      'Project charter and execution plan',
      'Stakeholder and approvals map',
      'Procurement and contracting strategy',
      'Schedule and risk register, refreshed on a regular cadence',
      'Commissioning and handover playbook',
    ],
    whoFor:
      'Sustainable technology companies building their first commercial-scale facility in a new geography, or scaling from pilot to production.',
  },
  {
    slug: 'technology-guidance',
    title: 'Technology Guidance',
    summary:
      'Navigate the construction and infrastructure landscape for advanced technologies. We help you understand requirements, regulations, and delivery models.',
    heroLead: 'Translate the local construction and infrastructure landscape into something your team can act on.',
    heroBody:
      'Every market has its own way of building things — its codes, its procurement habits, its relationships, its hidden timelines. For a technology company, the gap between the lab and a working facility is mostly made up of these details. We help you see the terrain clearly.',
    capabilities: [
      {
        title: 'Construction & Infrastructure Readiness',
        description:
          'Assess what your technology actually needs in terms of buildings, utilities, balance-of-plant, and site selection in the target market.',
      },
      {
        title: 'Codes, Permits & Regulatory Navigation',
        description:
          'Map the regulatory and permitting pathway, identify critical-path approvals, and connect you with the people who interpret them every day.',
      },
      {
        title: 'Delivery Model Selection',
        description:
          'Compare EPC, EPCM, design-build, P3, and hybrid delivery models against your risk profile, capital structure, and timeline.',
      },
      {
        title: 'Vendor & Contractor Pre-Qualification',
        description:
          'Build a shortlist of contractors, fabricators, and equipment suppliers who actually understand your technology and your sector.',
      },
    ],
    deliverables: [
      'Construction readiness assessment',
      'Permitting and regulatory roadmap',
      'Delivery model recommendation memo',
      'Pre-qualified vendor and contractor longlist',
      'Site and utilities feasibility brief',
    ],
    whoFor:
      'Technology developers and operators who need to understand the construction, infrastructure, and regulatory realities of a new market before they commit capital.',
  },
  {
    slug: 'strategy-partnership',
    title: 'Strategy Partnership',
    summary:
      'Build the right alliances for market entry. We connect sustainable technology companies with the partners, contractors, and stakeholders they need to succeed.',
    heroLead: 'The right partner shortens every timeline. The wrong one extends them.',
    heroBody:
      'Market entry rarely succeeds through a single transaction. It comes from a small number of well-chosen relationships — a contractor who shares risk, an offtaker who anchors the project, a host community that wants you there. We help you find and structure those relationships.',
    capabilities: [
      {
        title: 'Market Entry Strategy',
        description:
          'Sharpen the why, where, and when of entering a new market — from beachhead selection to the sequencing of facilities and partnerships.',
      },
      {
        title: 'Partner Identification & Introductions',
        description:
          'Map the contractor, offtaker, host, and supplier ecosystem, and make targeted introductions where there is a real fit.',
      },
      {
        title: 'Joint Venture & Alliance Structuring',
        description:
          'Help shape the commercial structure of strategic partnerships — risk allocation, governance, decision rights — before lawyers paper them up.',
      },
      {
        title: 'Stakeholder & Community Engagement',
        description:
          'Plan early engagement with regulators, host communities, and local industry — the relationships that quietly determine whether a project gets built.',
      },
    ],
    deliverables: [
      'Market entry brief and beachhead recommendation',
      'Partner ecosystem map and target list',
      'Introduction and engagement plan',
      'JV / alliance term framework',
      'Stakeholder engagement roadmap',
    ],
    whoFor:
      'Founders, country managers, and corporate development teams who need to enter a new market through partnerships rather than going it alone.',
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
