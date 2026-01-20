import { Slide } from '../Slide';

interface TitleSlideProps {
  isNested?: boolean;
  title?: string;
  subtitle?: string;
  author?: string;
  date?: string;
}

function TitleSlide({
  isNested,
  title = 'Quarterly Business Review',
  subtitle = 'Q4 2024 Performance & Strategy',
  author = 'Your Name',
  date = 'January 2025',
}: TitleSlideProps) {
  return (
    <Slide isNested={isNested}>
      <section className="title-slide">
        <h1>{title}</h1>
        <h3>{subtitle}</h3>
        <p className="author">{author}</p>
        <p className="date">{date}</p>
      </section>
    </Slide>
  );
}

// Default export renders component in isolation for preview
export default function TitleSlidePreview() {
  return <TitleSlide />;
}

export { TitleSlide };
