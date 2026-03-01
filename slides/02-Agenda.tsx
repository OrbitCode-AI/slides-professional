import { Slide } from '../Slide'

interface AgendaSlideProps {
  isNested?: boolean
  items?: string[]
}

const defaultItems = [
  'Executive Summary',
  'Performance Metrics',
  'Key Achievements',
  'Challenges & Solutions',
  'Q1 Strategy & Goals',
]

function AgendaSlide({ isNested, items = defaultItems }: AgendaSlideProps) {
  return (
    <Slide isNested={isNested}>
      <section>
        <h2>Agenda</h2>
        <ol className="agenda-list">
          {items.map((item, index) => (
            <li key={index} className="fragment fade-up">
              {item}
            </li>
          ))}
        </ol>
      </section>
    </Slide>
  )
}

// Default export renders component in isolation for preview
export default function AgendaSlidePreview() {
  return <AgendaSlide />
}

export { AgendaSlide }
