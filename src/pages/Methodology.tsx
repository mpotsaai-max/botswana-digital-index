import { Link } from 'react-router-dom'
import InfoPage from '../components/InfoPage'
import type { Section } from '../components/InfoPage'

const sections: Section[] = [
  {
    heading: 'What the BDRI is',
    paragraphs: [
      'The Botswana Digital Reputation Index (BDRI) is a proposed framework for assessing consumer experience and business reputation from eligible public information.',
      'It is a pilot methodology. The weights and thresholds below are hypotheses to be tested and refined, not validated measures. Every published score will state which methodology version produced it.',
    ],
  },
  {
    heading: 'The six components',
    table: {
      head: ['Component', 'Weight', 'What it looks at'],
      rows: [
        ['Consumer sentiment', '30%', 'Balance of positive, neutral, negative and uncertain feedback'],
        ['Complaint frequency and severity', '20%', 'Recurring issues, severity and frequency relative to the feedback available'],
        ['Business responsiveness', '20%', 'Observable public responses and response times where timestamps exist'],
        ['Engagement and discussion quality', '15%', 'Substantive, unique consumer discussions, not follower counts'],
        ['Reputation trend', '10%', 'Whether reputation is improving, declining or stable'],
        ['Digital visibility', '5%', 'A limited measure of observable public digital presence'],
        ['Total', '100%', ''],
      ],
    },
  },
  {
    heading: 'When a score is published',
    paragraphs: [
      'A score depends on how many unique, eligible observations exist in the reporting period. These thresholds are proposed and will be validated during the pilot.',
    ],
    table: {
      head: ['Unique eligible observations', 'What BDI shows'],
      rows: [
        ['Fewer than 20', 'No numerical score. The profile shows “Not enough evidence yet”.'],
        ['20 to 49', 'A provisional score, labelled low confidence.'],
        ['50 or more', 'May qualify for a full score, subject to source diversity and quality.'],
      ],
    },
  },
  {
    heading: 'Scoring safeguards',
    bullets: [
      'Complaint frequency is measured against the amount of eligible feedback. A business is not penalised just because more people talk about it.',
      'Repeated copies of the same complaint are deduplicated, so one conversation reposted many times is not counted as many experiences.',
      'Responsiveness is measured only where a public complaint and a business response can both be observed. A reply is not proof that a problem was resolved.',
      'A metric that is unavailable is never treated as zero. Where a component is missing, we explain which one and how the remaining weights were adjusted.',
      'Scores and methodology versions are stored as history. Past results are not overwritten.',
      'No business or paying customer can edit its score.',
    ],
  },
  {
    heading: 'Evidence and sources',
    paragraphs: [
      'BDI uses only data it is legally and contractually permitted to access, process and display. Public visibility does not automatically mean permission to copy, store, analyse or republish content.',
      'BDI does not bypass logins, access private groups, collect private messages, get around platform restrictions or gather unnecessary personal information.',
    ],
    bullets: [
      'Approved APIs and licensed data providers',
      'Public websites that allow automated access, and RSS feeds',
      'Public news sources and eligible forums',
      'Information submitted by businesses',
      'Feedback submitted directly to BDI',
    ],
  },
  {
    heading: 'Sentiment and complaint topics',
    paragraphs: [
      'Feedback is classified as positive, neutral, negative, mixed or uncertain, and each classification records a confidence level and the version of the method used.',
      'Complaint topics are: customer service, waiting time, pricing, billing, product quality, delivery, communication, staff behaviour, technical issues, refunds, availability and other.',
      'BDI starts with English. Setswana will be supported only after the method has been tested against real Botswana language examples, and we will not claim accurate Setswana classification before then. Administrators can review and correct classifications.',
    ],
  },
  {
    heading: 'Matching feedback to businesses',
    paragraphs: [
      'Similar names alone are never treated as proof that two records are the same business. BDI uses official names, aliases, websites, public location information and verified official accounts. Parent companies, brands, franchises and individual branches are modelled separately, and uncertain matches go to a person for review.',
    ],
  },
  {
    heading: 'Freshness and coverage',
    paragraphs: [
      'Every profile shows when it was last updated, the reporting period, the sources included, the amount of evidence and a confidence level. BDI never describes information as live unless the source genuinely supports it.',
    ],
  },
  {
    heading: 'Known limitations',
    bullets: [
      'Coverage is incomplete. Public feedback does not represent every customer.',
      'Automated sentiment classification can be wrong, especially with sarcasm, mixed messages and local language.',
      'The component weights and thresholds are unvalidated hypotheses.',
      'Businesses with little public feedback may not be scored at all.',
      'A score is decision support, not a guarantee about any business.',
    ],
  },
]

export default function Methodology() {
  return (
    <InfoPage
      eyebrow="Methodology"
      title="How BDI measures reputation"
      intro="The Botswana Digital Reputation Index combines six components into a single, evidence-led view of consumer experience, and tells you how much evidence stands behind it."
      notice="Methodology version: pilot-0.1 (draft). The weights and thresholds on this page are unvalidated and will be tested and revised during the pilot."
      sections={sections}
      footer={
        <p className="text-sm text-muted">
          Think something on a profile is wrong? See{' '}
          <Link to="/corrections" className="underline underline-offset-4">
            Corrections and Disputes
          </Link>
          .
        </p>
      }
    />
  )
}