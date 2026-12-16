import { SlideDefinition } from '../data/meetingData';

interface SlideOverviewGridProps {
  slides: SlideDefinition[];
  currentSlideIndex: number;
  onSelectSlide: (index: number) => void;
}

export function SlideOverviewGrid({
  slides,
  currentSlideIndex,
  onSelectSlide,
}: SlideOverviewGridProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="border-b border-stone-200 pb-4">
        <p className="text-xs font-medium tracking-wider text-stone-500">
          Navigasi Deck · {slides.length} Slide Tersedia
        </p>
        <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-stone-900">
          Daftar Seluruh Slide Presentasi
        </h2>
        <p className="mt-1.5 text-sm text-stone-600">
          Pilih salah satu slide untuk langsung menampilkan data kelas atau ringkasan terkait.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {slides.map((slide, idx) => {
          const isActive = idx === currentSlideIndex;
          const studentCount = slide.classGroup?.students.length;
          const poinCount = slide.classGroup?.students.filter((s) => s.poin !== '').length;

          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelectSlide(idx)}
              className={`flex flex-col justify-between border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-blue-900 ${
                isActive
                  ? 'border-blue-900 bg-blue-50/40'
                  : 'border-stone-200 bg-white hover:border-stone-400 hover:bg-stone-50/70'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-tabular font-semibold text-blue-900">
                    Slide {String(slide.index).padStart(2, '0')}
                  </span>
                  {slide.tingkat && (
                    <span className="text-stone-500">Tingkat {slide.tingkat}</span>
                  )}
                </div>
                <h3 className="mt-2 text-base font-semibold text-stone-900">
                  {slide.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-600">
                  {slide.subtitle}
                </p>
              </div>

              <div className="mt-4 border-t border-stone-100 pt-2.5 text-xs text-stone-500">
                {typeof studentCount === 'number' ? (
                  <span>
                    <strong className="font-mono-tabular text-stone-800">{studentCount}</strong> siswa
                    <span aria-hidden="true"> · </span>
                    <strong className="font-mono-tabular text-stone-800">{poinCount}</strong> berpoin
                  </span>
                ) : (
                  <span>Ringkasan &amp; Rekapitulasi</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
