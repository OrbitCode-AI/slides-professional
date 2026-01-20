import { Slide } from '../Slide';

interface OverviewSlideProps {
  isNested?: boolean;
}

function OverviewSlide({ isNested }: OverviewSlideProps) {
  return (
    <Slide isNested={isNested}>
      <section>
        <h2>Executive Summary</h2>
        <div className="two-column">
          <div className="column">
            <h4>Highlights</h4>
            <ul>
              <li className="fragment">Revenue up 23% YoY</li>
              <li className="fragment">Customer satisfaction at 94%</li>
              <li className="fragment">Three new product launches</li>
            </ul>
          </div>
          <div className="column">
            <h4>Focus Areas</h4>
            <ul>
              <li className="fragment">Market expansion</li>
              <li className="fragment">Operational efficiency</li>
              <li className="fragment">Team development</li>
            </ul>
          </div>
        </div>
      </section>
    </Slide>
  );
}

// Default export renders component in isolation for preview
export default function OverviewSlidePreview() {
  return <OverviewSlide />;
}

export { OverviewSlide };
