/**
 * Canonical experience. Dates confirmed by Cian, Aug 2026:
 * Traction on Demand ends Apr 2021; Silverline/Shift runs Apr 2021 – Mar 2023.
 *
 * `lens` marks which bullet each lens should surface first.
 */

import type { LensId } from './lenses';

export interface Bullet {
  text: string;
  lens: LensId[];
}

export interface Role {
  id: string;
  title: string;
  company: string;
  note?: string;
  start: string;
  end: string;
  bullets: Bullet[];
}

export const roles: Role[] = [
  {
    id: 'kicksaw',
    title: 'Senior Consultant',
    company: 'Kicksaw',
    start: 'Jan 2025',
    end: 'Jul 2026',
    bullets: [
      {
        text: 'Owned end-to-end delivery for concurrent enterprise SaaS implementations: discovery, requirements, build coordination, UAT, launch, hypercare and executive sign-off.',
        lens: ['delivery'],
      },
      {
        text: 'Translated business goals into journeys, requirements, acceptance criteria, prioritised backlogs and phased release plans for product and engineering teams.',
        lens: ['product'],
      },
      {
        text: 'Tracked adoption — active users, completion rates, support trends — and used the findings to shape improvements and follow-on phases.',
        lens: ['product', 'builds'],
      },
      {
        text: 'Evaluated third-party vendors and led fit-gap and build-vs-buy recommendations.',
        lens: ['delivery'],
      },
    ],
  },
  {
    id: 'fusionspan',
    title: 'Senior Salesforce Consultant / Independent Contractor',
    company: 'fusionSpan',
    start: 'Apr 2023',
    end: 'Dec 2024',
    bullets: [
      {
        text: 'Directed programs up to $2M and contributed to a $4M, 18-month transformation with a 15-person distributed team.',
        lens: ['delivery'],
      },
      {
        text: 'Led consolidation of eight regional platforms for a major US public media organization into one backlog, data model and phased rollout.',
        lens: ['product', 'delivery'],
      },
      {
        text: 'Owned implementation planning, dependencies, risks, UAT, launch and post-launch optimisation, communicating trade-offs to senior stakeholders.',
        lens: ['delivery'],
      },
      {
        text: 'Used CSAT and adoption data to prioritise improvements, contributing to 30% efficiency gains and a 20% increase in user satisfaction.',
        lens: ['product', 'builds'],
      },
    ],
  },
  {
    id: 'silverline',
    title: 'Salesforce Consultant',
    company: 'Silverline CRM / Shift CRM',
    start: 'Apr 2021',
    end: 'Mar 2023',
    bullets: [
      {
        text: 'Led $1M+ digital platform implementations for media and entertainment clients, owning discovery through post-launch optimisation.',
        lens: ['delivery', 'builds'],
      },
      {
        text: 'Converted customer goals into user stories, workflows, data models and integrations, and coordinated QA and release readiness.',
        lens: ['product'],
      },
      {
        text: 'Built training and adoption frameworks that improved sustained platform use and surfaced expansion opportunities.',
        lens: ['product'],
      },
    ],
  },
  {
    id: 'traction',
    title: 'Business Analyst / Salesforce Consultant',
    company: 'Traction on Demand',
    note: 'acquired by Salesforce',
    start: 'Nov 2018',
    end: 'Apr 2021',
    bullets: [
      {
        text: 'Managed 6–7 concurrent engagements as primary customer contact, from discovery through go-live.',
        lens: ['delivery'],
      },
      {
        text: 'Designed scalable workflows and integrations for nonprofit and public-sector organizations, increasing operational productivity by an average of 25%.',
        lens: ['product', 'builds'],
      },
      {
        text: 'Produced executive updates, process maps, solution documentation and enablement for diverse user groups.',
        lens: ['product'],
      },
    ],
  },
];

export const howIWork = [
  {
    title: 'I build instead of waiting for permission',
    body: 'When a problem needs explaining, I ship a working prototype rather than a deck. Everything in the projects section started as an argument I wanted to make concretely.',
  },
  {
    title: 'AI-native delivery, in real client work',
    body: 'I use AI tooling across discovery, documentation, solution design and build — on live enterprise engagements, not just in demos. It changes how much one person can carry.',
  },
  {
    title: 'Calm cross-functional leadership',
    body: 'Distributed teams, senior stakeholders, $2M programs. The job is keeping trade-offs honest and the room informed, especially when a date is at risk.',
  },
];
