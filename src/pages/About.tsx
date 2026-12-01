import InfoPage from '../components/InfoPage'
import type { Section } from '../components/InfoPage'

const sections: Section[] = [
  {
    heading: 'What BDI is',
    paragraphs: [
      'Botswana Digital Index (BDI) is an independent consumer intelligence and business reputation platform. It brings together eligible public information, such as reviews, complaints, public discussion and observable business responses, and turns it into business-level insights.',
      'Every insight comes with the evidence behind it: which sources were used, what period it covers, how much evidence there is, and where the limits are.',
    ],
  },
  {
    heading: 'Our mission',
    paragraphs: [
      'Our vision is to become Botswana’s leading independent consumer intelligence and business reputation platform.',
      'Our mission is to make public consumer feedback and digital reputation information easier to understand, compare and use when making decisions, whether you are choosing where to spend your money or running a business.',
    ],
  },
  {
    heading: 'Who BDI is for',
    bullets: [
      'Consumers who want to know what customers generally say about a bank, mobile network, fuel retailer, supermarket, hotel, insurer or other established business before choosing.',
      'Businesses that want to understand recurring customer experience problems and see how their reputation compares with competitors.',
    ],
  },
  {
    heading: 'Our independence',
    bullets: [
      'Businesses do not need to register to appear in the BDI directory.',
      'Claiming a business profile is optional, and claiming never changes a public score.',
      'No payment can raise a score, remove legitimate criticism, change a ranking or suppress a competitor.',
      'Paid reports and services are kept visibly separate from the public methodology.',
    ],
  },
  {
    heading: 'What BDI is not',
    bullets: [
      'BDI is not a reputation-management or public relations service.',
      'BDI does not guarantee anything about a business. It is decision support, not a verdict.',
      'BDI does not call a business fraudulent, dishonest, unsafe or untrustworthy simply because negative comments exist.',
      'BDI does not publish private consumer information. Findings are reported at business level.',
    ],
  },
  {
    heading: 'How we describe findings',
    paragraphs: [
      'We use careful, evidence-led wording such as “customers have reported”, “public feedback indicates” and “available evidence is limited”. Allegations are never presented as proven facts, and when there is not enough evidence we say so instead of guessing.',
    ],
  },
  {
    heading: 'Where BDI is today',
    paragraphs: [
      'BDI is in its early build and pilot stage. The directory is being assembled from official public sources, and no reputation scores are published until enough real evidence has been collected and checked.',
      'The planned stages are: building the foundation and directory, adding permitted data sources and the analysis engine, running a public pilot with a selected group of established businesses, opening an optional business portal, and then expanding to more industries and sources. Each stage depends on source permissions, data quality and legal review.',
    ],
  },
]

export default function About() {
  return (
    <InfoPage
      eyebrow="About BDI"
      title="Independent consumer intelligence for Botswana"
      intro="BDI helps people understand what customers say about established businesses before they choose where to spend their money, and helps businesses understand their own customer experience."
      notice="BDI is an early-stage project. Nothing on this site is a guarantee, and no reputation scores are published until enough real evidence supports them."
      sections={sections}
    />
  )
}