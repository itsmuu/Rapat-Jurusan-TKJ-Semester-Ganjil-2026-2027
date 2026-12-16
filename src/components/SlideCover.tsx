import { ArrowUpRight } from 'lucide-react';
import { ALL_STUDENTS, CLASS_GROUPS, GradeLevel } from '../data/meetingData';

interface SlideCoverProps {
  onGoToSlide: (slideIndex: number) => void;
}

const LEVELS: { level: GradeLevel; title: string; source: string; semesters: string }[] = [
  {
    level: 'X',
    title: 'Tingkat X TKJ',
    source: 'Data_Ketuntasan_kelas_x_f3bed9f4.pdf',
    semesters: 'Semester 1',
  },
  {
    level: 'XI',
    title: 'Tingkat XI TKJ',
    source: 'Data_Ketuntasan_kelas_XI_1b1f6513.pdf',
    semesters: 'Semester 1 – 3',
  },
  {
    level: 'XII',
    title: 'Tingkat XII TKJ',
    source: 'Data_Ketuntasan_dan_Poin_Kelas_XII_8909ce05.pdf',
    semesters: 'Semester 1 – 5',
  },
];

export function SlideCover({ onGoToSlide }: SlideCoverProps) {
  const totalStudents = ALL_STUDENTS.length;
  const totalWithPoints = ALL_STUDENTS.filter((s) => s.poin !== '').length;
  const totalWithNotes = ALL_STUDENTS.filter((s) => s.catatan !== '').length;
  const totalHighPoints = ALL_STUDENTS.filter((s) => (s.poinNumeric ?? 0) >= 500).length;

  return (
    <div className="flex flex-col gap-8">
      {/* Slide Header */}
      <div className="border-b border-stone-200 pb-6">
        <p className="text-xs font-medium tracking-wider text-stone-500">
          Slide 01 / 13 · Dokumen Hasil Rapat · Program Keahlian TKJ
        </p>
        <h1 className="font-display mt-2 max-w-4xl text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl [text-wrap:balance]">
          Ketuntasan Mata Pelajaran &amp; Rekapitulasi Poin Siswa
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-stone-600">
          Penyajian data lengkap hasil rapat per kelas untuk Tingkat X, XI, dan XII tanpa pengurangan baris, catatan, maupun rincian semester.
        </p>
      </div>

      {/* 4 Key Summary Figures */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="border border-stone-200 bg-stone-50/70 p-4">
          <div className="text-xs font-medium text-stone-500">Total Data Siswa</div>
          <div className="font-mono-tabular mt-1.5 text-3xl font-semibold text-stone-900">
            {totalStudents}
          </div>
          <div className="mt-1 text-xs text-stone-500">10 kelas · X, XI, XII</div>
        </div>
        <div className="border border-stone-200 bg-stone-50/70 p-4">
          <div className="text-xs font-medium text-stone-500">Siswa Tercatat Poin</div>
          <div className="font-mono-tabular mt-1.5 text-3xl font-semibold text-stone-900">
            {totalWithPoints}
          </div>
          <div className="mt-1 text-xs text-stone-500">Memiliki akumulasi poin</div>
        </div>
        <div className="border border-stone-200 bg-stone-50/70 p-4">
          <div className="text-xs font-medium text-stone-500">Poin Tinggi (≥ 500)</div>
          <div className="font-mono-tabular mt-1.5 text-3xl font-semibold text-red-700">
            {totalHighPoints}
          </div>
          <div className="mt-1 text-xs text-stone-500">Prioritas pembinaan</div>
        </div>
        <div className="border border-stone-200 bg-stone-50/70 p-4">
          <div className="text-xs font-medium text-stone-500">Catatan Khusus Rapat</div>
          <div className="font-mono-tabular mt-1.5 text-3xl font-semibold text-blue-900">
            {totalWithNotes}
          </div>
          <div className="mt-1 text-xs text-stone-500">Kehadiran, sikap, pindah</div>
        </div>
      </div>

      {/* Breakdown Per Tingkat & Kelas */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {LEVELS.map((lvl) => {
          const classes = CLASS_GROUPS.filter((g) => g.tingkat === lvl.level);
          const lvlStudents = classes.reduce((acc, c) => acc + c.students.length, 0);

          return (
            <div key={lvl.level} className="flex flex-col border border-stone-200 bg-white">
              <div className="border-b border-stone-200 bg-stone-50 px-4 py-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-sm font-semibold text-stone-900">{lvl.title}</h2>
                  <span className="font-mono-tabular text-xs font-medium text-stone-600">
                    {lvlStudents} siswa
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-stone-500">
                  Cakupan: {lvl.semesters}
                </p>
              </div>

              <div className="divide-y divide-stone-100">
                {classes.map((cls) => {
                  const slideIdx = CLASS_GROUPS.findIndex((g) => g.kelas === cls.kelas) + 2; // 0: cover, 1: priority, 2..11: classes
                  const poinCount = cls.students.filter((s) => s.poin !== '').length;
                  const noteCount = cls.students.filter((s) => s.catatan !== '').length;

                  return (
                    <button
                      key={cls.kelas}
                      type="button"
                      onClick={() => onGoToSlide(slideIdx)}
                      className="group flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-blue-900"
                    >
                      <div>
                        <div className="text-sm font-semibold text-stone-900 group-hover:text-blue-900">
                          {cls.kelas}
                        </div>
                        <div className="mt-0.5 text-xs text-stone-500">
                          <span className="font-mono-tabular">{cls.students.length}</span> siswa
                          <span aria-hidden="true"> · </span>
                          <span className="font-mono-tabular">{poinCount}</span> berpoin
                          {noteCount > 0 && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span className="font-mono-tabular">{noteCount}</span> catatan
                            </>
                          )}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 group-hover:text-blue-900">
                        Slide {String(slideIdx + 1).padStart(2, '0')}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
