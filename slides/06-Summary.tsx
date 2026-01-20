import { Slide } from '../Slide';

interface SummarySlideProps {
  isNested?: boolean;
}

function SummarySlide({ isNested }: SummarySlideProps) {
  return (
    <Slide isNested={isNested}>
      <section className="summary-slide">
        <h2>Next Steps</h2>
        <div className="action-items">
          <div className="action-item fragment">
            <span className="action-number">1</span>
            <span className="action-text">Finalize Q1 roadmap by Jan 15</span>
          </div>
          <div className="action-item fragment">
            <span className="action-number">2</span>
            <span className="action-text">Launch marketing campaign</span>
          </div>
          <div className="action-item fragment">
            <span className="action-number">3</span>
            <span className="action-text">Complete hiring for key roles</span>
          </div>
        </div>
        <p className="fragment" style={{ marginTop: '2em' }}>
          <strong>Questions?</strong>
        </p>
      </section>
    </Slide>
  );
}

// Default export renders component in isolation for preview
export default function SummarySlidePreview() {
  return <SummarySlide />;
}

export { SummarySlide };
