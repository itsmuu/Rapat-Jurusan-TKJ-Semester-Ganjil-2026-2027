import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileDown,
  Maximize2,
  Minimize2,
  PanelLeftClose,
  PanelLeftOpen,
  Printer,
} from 'lucide-react';
import { PrintDeck } from './components/PrintDeck';
import { SlideClassTable } from './components/SlideClassTable';
import { SlideCover } from './components/SlideCover';
import { SlideOverviewGrid } from './components/SlideOverviewGrid';
import { SlidePriority } from './components/SlidePriority';
import { SlideRekap } from './components/SlideRekap';
import { SLIDES } from './data/meetingData';
import { downloadMeetingPptx } from './utils/exportPptx';

export default function App() {
  const [currentSlideIdx, setCurrentSlideIdx] = useState(0);
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isExportingPptx, setIsExportingPptx] = useState(false);

  const handleExportPptx = useCallback(async () => {
    if (isExportingPptx) return;
    setIsExportingPptx(true);
    try {
      await downloadMeetingPptx();
    } finally {
      setIsExportingPptx(false);
    }
  }, [isExportingPptx]);

  const totalSlides = SLIDES.length;
  const activeSlide = SLIDES[currentSlideIdx];

  const goToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, index));
      setCurrentSlideIdx(clamped);
      setIsGridOpen(false);
    },
    [totalSlides]
  );

  const goPrev = useCallback(() => {
    setCurrentSlideIdx((prev) => Math.max(0, prev - 1));
    setIsGridOpen(false);
  }, []);

  const goNext = useCallback(() => {
    setCurrentSlideIdx((prev) => Math.min(totalSlides - 1, prev + 1));
    setIsGridOpen(false);
  }, [totalSlides]);

  const enterPresentation = useCallback(() => {
    setIsGridOpen(false);
    setIsPresenting(true);
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {
          // Graceful fallback inside sandboxed iframes
        });
      }
    } catch {
      // Ignore fullscreen permission error
    }
  }, []);

  const exitPresentation = useCallback(() => {
    setIsPresenting(false);
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {
      // Ignore
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && isPresenting) {
        // Keep presentation state controllable via Esc or Exit button
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [isPresenting]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Escape') {
        if (isPresenting) {
          exitPresentation();
        } else if (isGridOpen) {
          setIsGridOpen(false);
        }
      } else if (e.key === 'f' || e.key === 'F') {
        if (!e.ctrlKey && !e.metaKey) {
          e.preventDefault();
          if (isPresenting) {
            exitPresentation();
          } else {
            enterPresentation();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, isPresenting, isGridOpen, enterPresentation, exitPresentation]);

  const renderActiveSlideContent = () => {
    if (isGridOpen) {
      return (
        <SlideOverviewGrid
          slides={SLIDES}
          currentSlideIndex={currentSlideIdx}
          onSelectSlide={goToSlide}
        />
      );
    }

    switch (activeSlide.type) {
      case 'cover':
        return <SlideCover onGoToSlide={goToSlide} />;
      case 'priority':
        return <SlidePriority onGoToSlide={goToSlide} />;
      case 'class':
        return activeSlide.classGroup ? (
          <SlideClassTable
            classGroup={activeSlide.classGroup}
            slideNumber={activeSlide.index}
            totalSlides={totalSlides}
          />
        ) : null;
      case 'rekap':
        return <SlideRekap />;
    }
  };

  const progressPercent = Math.round(((currentSlideIdx + 1) / totalSlides) * 100);

  // Fullscreen Presentation View
  if (isPresenting) {
    return (
      <>
        <div className="no-print flex min-h-screen flex-col justify-between bg-stone-950 p-4 sm:p-8">
          <div className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between border border-stone-800 bg-white p-6 shadow-2xl sm:p-10">
            <div className="flex-1 overflow-y-auto">{renderActiveSlideContent()}</div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-4 text-xs text-stone-500">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-stone-800">Rapat Evaluasi TKJ</span>
                <span aria-hidden="true">·</span>
                <span>{activeSlide.title}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentSlideIdx === 0}
                  className="inline-flex h-9 items-center gap-1 border border-stone-200 bg-white px-3 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Sebelumnya
                </button>
                <span className="font-mono-tabular px-2 font-medium text-stone-800">
                  {String(currentSlideIdx + 1).padStart(2, '0')} / {totalSlides}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={currentSlideIdx === totalSlides - 1}
                  className="inline-flex h-9 items-center gap-1 border border-stone-200 bg-white px-3 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Selanjutnya
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={exitPresentation}
                  className="ml-2 inline-flex h-9 items-center gap-1.5 bg-stone-900 px-3.5 text-xs font-medium text-white hover:bg-stone-800"
                >
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Keluar
                </button>
              </div>
            </div>
          </div>
        </div>
        <PrintDeck />
      </>
    );
  }

  return (
    <>
      <div className="no-print flex min-h-screen flex-col bg-[#F6F5F1] text-stone-900">
        {/* Top Bar Contract: 3 zones separated by gap-8 */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-8 border-b border-stone-200 bg-white/95 px-6 py-3.5 backdrop-blur-xs">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="font-display text-left text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 text-stone-900 hover:text-blue-900"
          >
            Rapat TKJ · Ketuntasan &amp; Poin
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navigasi tingkat kelas"
            className="hidden items-center gap-6 text-sm font-medium text-stone-600 md:flex"
          >
            <button
              type="button"
              onClick={() => goToSlide(0)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                !isGridOpen && currentSlideIdx <= 1 ? 'text-blue-900 underline underline-offset-4' : ''
              }`}
            >
              Ringkasan
            </button>
            <button
              type="button"
              onClick={() => goToSlide(2)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                !isGridOpen && activeSlide.tingkat === 'X'
                  ? 'text-blue-900 underline underline-offset-4'
                  : ''
              }`}
            >
              Kelas X
            </button>
            <button
              type="button"
              onClick={() => goToSlide(6)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                !isGridOpen && activeSlide.tingkat === 'XI'
                  ? 'text-blue-900 underline underline-offset-4'
                  : ''
              }`}
            >
              Kelas XI
            </button>
            <button
              type="button"
              onClick={() => goToSlide(10)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                !isGridOpen && activeSlide.tingkat === 'XII'
                  ? 'text-blue-900 underline underline-offset-4'
                  : ''
              }`}
            >
              Kelas XII
            </button>
            <button
              type="button"
              onClick={() => setIsGridOpen((prev) => !prev)}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-stone-900 ${
                isGridOpen ? 'text-blue-900 underline underline-offset-4' : ''
              }`}
            >
              Semua Slide
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={enterPresentation}
              className="inline-flex items-center gap-2 bg-blue-900 px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 text-white transition-colors hover:bg-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Mode Presentasi
            </button>
          </div>
        </header>

        {/* Secondary Workspace Control Bar */}
        <div className="border-b border-stone-200 bg-stone-50/90 px-4 py-2 sm:px-6">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsSidebarOpen((prev) => !prev)}
                className="inline-flex h-8 items-center gap-1.5 border border-stone-200 bg-white px-2.5 text-xs font-medium text-stone-700 hover:bg-stone-100"
                title={isSidebarOpen ? 'Sembunyikan daftar slide' : 'Tampilkan daftar slide'}
              >
                {isSidebarOpen ? (
                  <PanelLeftClose className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <PanelLeftOpen className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">Daftar Slide</span>
              </button>

              <span className="text-xs text-stone-500">
                {isGridOpen ? (
                  'Tampilan Kisi Semua Slide'
                ) : (
                  <>
                    Slide <strong className="font-mono-tabular text-stone-800">{currentSlideIdx + 1}</strong> dari{' '}
                    <strong className="font-mono-tabular text-stone-800">{totalSlides}</strong>
                    <span className="hidden sm:inline"> · Gunakan tombol panah ← / →</span>
                  </>
                )}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportPptx}
                disabled={isExportingPptx}
                className="inline-flex h-8 items-center gap-1.5 border border-blue-900/25 bg-blue-50/70 px-3 text-xs font-semibold whitespace-nowrap text-blue-950 hover:bg-blue-100/70 disabled:cursor-wait disabled:opacity-60"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                {isExportingPptx ? 'Menyiapkan PPTX...' : 'Unduh PPTX'}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-8 items-center gap-1.5 border border-stone-200 bg-white px-3 text-xs font-medium whitespace-nowrap text-stone-700 hover:bg-stone-100"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                Cetak / PDF
              </button>

              <div className="flex items-center border border-stone-200 bg-white">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentSlideIdx === 0 && !isGridOpen}
                  className="inline-flex h-8 items-center gap-1 border-r border-stone-200 px-2.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={currentSlideIdx === totalSlides - 1 && !isGridOpen}
                  className="inline-flex h-8 items-center gap-1 px-2.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Workspace Body */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-6 p-4 sm:p-6">
          {/* Left Slide Index Rail */}
          {isSidebarOpen && (
            <aside
              aria-label="Daftar slide"
              className="hidden w-64 shrink-0 flex-col border border-stone-200 bg-white lg:flex"
            >
              <div className="border-b border-stone-200 bg-stone-50 px-4 py-3">
                <div className="text-xs font-semibold text-stone-900">Urutan Slide ({totalSlides})</div>
                <div className="mt-1.5 h-1 w-full bg-stone-200">
                  <div
                    className="h-full bg-blue-900 transition-all duration-200"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="flex-1 divide-y divide-stone-100 overflow-y-auto">
                {SLIDES.map((slide, idx) => {
                  const isActive = !isGridOpen && idx === currentSlideIdx;
                  const count = slide.classGroup?.students.length;

                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`flex w-full items-start justify-between gap-2 px-4 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-blue-50/70 text-blue-950'
                          : 'bg-white text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono-tabular text-[11px] font-semibold ${
                              isActive ? 'text-blue-900' : 'text-stone-400'
                            }`}
                          >
                            {String(slide.index).padStart(2, '0')}
                          </span>
                          <span className="truncate text-xs font-semibold">{slide.title}</span>
                        </div>
                        {slide.tingkat && (
                          <div className="mt-0.5 pl-6 text-[11px] text-stone-500">
                            Tingkat {slide.tingkat} · {count} siswa
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>
          )}

          {/* Active Slide Stage */}
          <main className="flex min-w-0 flex-1 flex-col">
            {/* Mobile quick slide selector */}
            <div className="mb-3 flex items-center gap-2 lg:hidden">
              <label htmlFor="mobile-slide-select" className="text-xs font-medium text-stone-600">
                Pilih Slide:
              </label>
              <select
                id="mobile-slide-select"
                value={isGridOpen ? 'grid' : String(currentSlideIdx)}
                onChange={(e) => {
                  if (e.target.value === 'grid') {
                    setIsGridOpen(true);
                  } else {
                    goToSlide(Number(e.target.value));
                  }
                }}
                className="h-9 flex-1 border border-stone-200 bg-white px-2.5 text-xs font-medium text-stone-900"
              >
                {SLIDES.map((s, idx) => (
                  <option key={s.id} value={idx}>
                    {String(s.index).padStart(2, '0')}. {s.title}
                  </option>
                ))}
                <option value="grid">Lihat Semua Slide (Grid)</option>
              </select>
            </div>

            <div className="flex-1 border border-stone-200 bg-white p-5 shadow-xs sm:p-8">
              {renderActiveSlideContent()}
            </div>

            {/* Slide Bottom Navigation Footer */}
            {!isGridOpen && (
              <div className="mt-4 flex items-center justify-between border border-stone-200 bg-white px-5 py-3 text-xs">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentSlideIdx === 0}
                  className="inline-flex items-center gap-1.5 font-medium text-stone-700 hover:text-blue-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  {currentSlideIdx > 0 ? SLIDES[currentSlideIdx - 1].title : 'Awal Presentasi'}
                </button>

                <span className="font-mono-tabular text-stone-500">
                  {String(currentSlideIdx + 1).padStart(2, '0')} / {totalSlides}
                </span>

                <button
                  type="button"
                  onClick={goNext}
                  disabled={currentSlideIdx === totalSlides - 1}
                  className="inline-flex items-center gap-1.5 font-medium text-stone-700 hover:text-blue-900 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {currentSlideIdx < totalSlides - 1
                    ? SLIDES[currentSlideIdx + 1].title
                    : 'Akhir Presentasi'}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Print-ready complete 13-slide deck */}
      <PrintDeck />
    </>
  );
}
