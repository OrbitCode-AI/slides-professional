import { Slide } from '../Slide';

interface DataSlideProps {
  isNested?: boolean;
}

function DataSlide({ isNested }: DataSlideProps) {
  const metrics = [
    { label: 'Revenue', value: '$4.2M', change: '+23%' },
    { label: 'Customers', value: '12,500', change: '+18%' },
    { label: 'NPS Score', value: '72', change: '+8' },
    { label: 'Retention', value: '94%', change: '+3%' },
  ];

  return (
    <Slide isNested={isNested}>
      <section>
        <h2>Performance Metrics</h2>
        <div className="metrics-grid">
          {metrics.map((metric, index) => (
            <div key={index} className="metric-card fragment fade-up">
              <span className="metric-value">{metric.value}</span>
              <span className="metric-label">{metric.label}</span>
              <span className="metric-change positive">{metric.change}</span>
            </div>
          ))}
        </div>
      </section>
    </Slide>
  );
}

// Default export renders component in isolation for preview
export default function DataSlidePreview() {
  return <DataSlide />;
}

export { DataSlide };
