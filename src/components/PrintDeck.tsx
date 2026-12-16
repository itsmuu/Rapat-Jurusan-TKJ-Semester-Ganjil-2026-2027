import { SLIDES } from '../data/meetingData';
import { SlideClassTable } from './SlideClassTable';
import { SlideCover } from './SlideCover';
import { SlidePriority } from './SlidePriority';
import { SlideRekap } from './SlideRekap';

export function PrintDeck() {
  const noop = () => {};

  return (
    <div className="print-only-deck hidden">
      {SLIDES.map((slide) => (
        <section key={slide.id} className="print-slide-page bg-white p-6">
          {slide.type === 'cover' && <SlideCover onGoToSlide={noop} />}
          {slide.type === 'priority' && <SlidePriority onGoToSlide={noop} />}
          {slide.type === 'class' && slide.classGroup && (
            <SlideClassTable
              classGroup={slide.classGroup}
              slideNumber={slide.index}
              totalSlides={SLIDES.length}
              isPrintMode
            />
          )}
          {slide.type === 'rekap' && <SlideRekap />}
        </section>
      ))}
    </div>
  );
}
