import InfoPage from '../components/InfoPage'
import type { Section } from '../components/InfoPage'

const sections: Section[] = [
  {
    heading: 'Why corrections matter',
    paragraphs: [
      'BDI aims to be accurate and fair. Mistakes can happen, especially when matching public information to the right business. This process lets businesses and the public ask for them to be fixed.',
    ],
  },
  {
    heading: 'What you can ask us to correct',
    bullets: [
      'Factual profile details, such as a business’s name, website, location or branches',
      'A mistaken business match, where feedback has been linked to the wrong business, branch or similarly named company',
      'Duplicates, where the same complaint has been counted more than once',
      'Evidence you want us to consider, for example proof that a public issue was resolved',
    ],
  },
  {
    heading: 'What a correction cannot do',
    bullets: [
      'It cannot erase legitimate criticism. A request does not automatically remove feedback.',
      'It cannot change a score through payment or by claiming a profile.',
      'It cannot be used to suppress a competitor.',
    ],
  },
  {
    heading: 'How a request is handled',
    bullets: [
      'You submit the request with the evidence that supports it.',
      'A BDI administrator reviews it against the original sources.',
      'The outcome is recorded with the reasons, and administrator actions are kept in an audit trail.',
      'If a mistake is confirmed, the affected figures are recalculated and the earlier results are kept as history.',
    ],
  },
  {
    heading: 'Submitting a request',
    paragraphs: [
      'Online submission will open when BDI accounts launch. This page will be updated with the request form.',
    ],
  },
]

export default function Corrections() {
  return (
    <InfoPage
      eyebrow="Corrections and disputes"
      title="Corrections and Disputes"
      intro="A fair process for correcting factual mistakes, mistaken matches and missing evidence, without removing legitimate criticism."
      sections={sections}
    />
  )
}