import InfoPage from '../components/InfoPage'
import type { Section } from '../components/InfoPage'

const sections: Section[] = [
  {
    heading: 'Our approach',
    paragraphs: [
      'BDI is designed around data minimisation. We focus on business-level findings, store only the information that is necessary and permitted, and avoid personal identifiers unless there is a documented need and lawful basis.',
    ],
  },
  {
    heading: 'What the public website shows',
    bullets: [
      'Business-level findings, such as sentiment, complaint themes and evidence volume.',
      'No names or other identifiers of individual consumers.',
      'Business directory details taken from official public sources.',
    ],
  },
  {
    heading: 'Accounts',
    paragraphs: [
      'You do not need an account to browse BDI. Accounts are planned for businesses and administrators. When accounts launch, we will explain exactly what account information is stored, and each business account will be able to access only its own business’s records.',
    ],
  },
  {
    heading: 'Sources and permissions',
    paragraphs: [
      'BDI uses only information it is legally and contractually permitted to access, process and display. Where a source does not allow original text to be kept, BDI stores permitted derived data and a reference to the source instead.',
    ],
  },
  {
    heading: 'Security',
    bullets: [
      'Permissions are enforced on the server and in the database, not just in the interface.',
      'Business users can never see another business’s private records.',
      'Administrator actions are recorded in an audit log.',
      'Secret keys are never placed in public website code.',
    ],
  },
  {
    heading: 'Your rights and corrections',
    paragraphs: [
      'You can ask for factual corrections, report a mistaken business match or submit evidence through the Corrections and Disputes process. Rights available to individuals under Botswana’s Data Protection Act will be set out here, with how to exercise them, once this notice is finalised.',
    ],
  },
  {
    heading: 'Retention and where data is stored',
    paragraphs: [
      'Retention periods and the locations where data is stored, including any cross-border transfers by our service providers, will be stated here once they are confirmed with legal advice.',
    ],
  },
]

export default function Privacy() {
  return (
    <InfoPage
      eyebrow="Privacy"
      title="Privacy Notice"
      intro="How BDI is designed to handle information, in line with Botswana’s Data Protection Act."
      notice="DRAFT. This notice describes how BDI is designed to handle data. It will be finalised with qualified legal advice under the Data Protection Act 2024 before BDI launches publicly."
      sections={sections}
    />
  )
}