import { Slide } from '../Slide';

interface DetailsSlideProps {
  isNested?: boolean;
}

function DetailsSlide({ isNested }: DetailsSlideProps) {
  return (
    <Slide isNested={isNested}>
      <section>
        <section>
          <h2>Key Achievements</h2>
          <p>Let's dive into our accomplishments</p>
          <p className="hint">↓ Navigate down for details</p>
        </section>
        <section>
          <h3>Product Launches</h3>
          <ul>
            <li>Product A - 50K users in first month</li>
            <li>Product B - Enterprise tier release</li>
            <li>Product C - Mobile app launch</li>
          </ul>
        </section>
        <section>
          <h3>Team Growth</h3>
          <ul>
            <li>Engineering team expanded by 40%</li>
            <li>New leadership in marketing</li>
            <li>Customer success department formed</li>
          </ul>
        </section>
      </section>
    </Slide>
  );
}

// Default export renders component in isolation for preview
export default function DetailsSlidePreview() {
  return <DetailsSlide />;
}

export { DetailsSlide };
