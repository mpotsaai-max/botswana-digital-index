import InfoPage from '../components/InfoPage'
import type { Section } from '../components/InfoPage'

const sections: Section[] = [
  {
    heading: 'Your business is already in the directory',
    paragraphs: [
      'BDI lists established businesses from official public sources. You do not need to register for your business to appear, and appearing in the directory is free.',
    ],
  },
  {
    heading: 'Claiming your profile (optional)',
    paragraphs: [
      'A verified representative of a business will be able to claim its profile. Claiming is optional.',
    ],
    bullets: [
      'A claimed profile lets you correct factual details, such as name, website, locations and branches.',
      'You can provide an official channel for responding to customers.',
      'You can request reports and monitoring.',
      'Claiming never changes your BDRI score, removes criticism or alters your ranking.',
    ],
  },
  {
    heading: 'Planned reports and tools',
    paragraphs: [
      'The business portal is planned for a later stage. It is designed to include:',
    ],
    bullets: [
      'One-time reputation snapshots and detailed reports',
      'Competitor and industry benchmarking',
      'Complaint and emerging-issue analysis',
      'Historical sentiment and reputation trends',
      'Analysis of your public response performance',
      'Downloadable PDF reports',
      'Monitoring and alerts, where the data sources support them',
    ],
  },
  {
    heading: 'Independence and payment',
    paragraphs: [
      'BDI is an independent intelligence platform, not a paid reputation-management service. No payment can increase a score, remove legitimate criticism, change a ranking or suppress a competitor. Paid services are kept visibly separate from the public methodology, and no business can edit its own score.',
    ],
  },
  {
    heading: 'Pricing',
    paragraphs: [
      'Pricing is still being tested with pilot customers. No prices are published yet and nothing on this page can be purchased.',
    ],
  },
  {
    heading: 'If something on your profile is wrong',
    paragraphs: [
      'You can ask for factual corrections, report a mistaken business match, or submit evidence. A correction request does not automatically remove legitimate criticism, and every outcome is recorded. See the Corrections and Disputes page for the process.',
    ],
  },
]

export default function Business() {
  return (
    <InfoPage
      eyebrow="For businesses"
      title="BDI for businesses"
      intro="Understand what customers are saying about your business across eligible public sources, spot recurring problems, and benchmark your reputation against competitors."
      notice="The business portal is planned for a later stage. Nothing on this page is available to buy yet."
      sections={sections}
    />
  )
}