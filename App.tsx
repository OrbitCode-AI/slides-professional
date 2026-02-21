import { useEffect, useRef, useState } from 'preact/hooks';
import Reveal from 'reveal.js';
import 'reveal.js/dist/reveal.css';
import 'reveal.js/dist/theme/white.css';
import './styles.css';

import { TitleSlide } from './slides/01-Title';
import { AgendaSlide } from './slides/02-Agenda';
import { OverviewSlide } from './slides/03-Overview';
import { DetailsSlide } from './slides/04-Details';
import { DataSlide } from './slides/05-Data';
import { SummarySlide } from './slides/06-Summary';

export default function App() {
  const deckRef = useRef<HTMLDivElement>(null);
  const [_slideState, setSlideState] = useState({ h: 0, v: 0, f: -1 });

  useEffect(() => {
    if (!deckRef.current) return;

    const deck = new Reveal(deckRef.current, {
      controls: true,
      progress: true,
      hash: false,
      embedded: true,
      transition: 'slide',
    });

    deck.on('slidechanged', () => {
      const indices = deck.getIndices();
      setSlideState({ h: indices.h, v: indices.v, f: indices.f ?? -1 });
    });

    deck.initialize();

    const resizeObserver = new ResizeObserver(() => {
      if (deck.isReady()) (deck as any).layout();
    });
    resizeObserver.observe(deckRef.current);

    return () => {
      resizeObserver.disconnect();
      try { deck.destroy(); } catch {}
    };
  }, []);

  return (
    <div className="reveal" ref={deckRef} style={{ position: 'fixed', inset: 0 }}>
      <div className="slides">
        <TitleSlide isNested />
        <AgendaSlide isNested />
        <OverviewSlide isNested />
        <DetailsSlide isNested />
        <DataSlide isNested />
        <SummarySlide isNested />
      </div>
    </div>
  );
}
