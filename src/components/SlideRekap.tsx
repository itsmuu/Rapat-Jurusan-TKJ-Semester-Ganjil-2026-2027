import { ALL_STUDENTS, computeSubjectFrequencies, GradeLevel } from '../data/meetingData';

const GRADE_LEVELS: { level: GradeLevel; title: string; semesterRange: string }[] = [
  { level: 'X', title: 'Tingkat X TKJ', semesterRange: 'Semester 1' },
  { level: 'XI', title: 'Tingkat XI TKJ', semesterRange: 'Semester 1 – 3' },
  { level: 'XII', title: 'Tingkat XII TKJ', semesterRange: 'Semester 1 – 5' },
];

export function SlideRekap() {
  const overallFreq = computeSubjectFrequencies(ALL_STUDENTS).slice(0, 10);
  const maxOverall = overallFreq[0]?.count ?? 1;

  return (
    <div className="flex flex-col gap-6">
      <div className="border-b border-stone-200 pb-5">
        <p className="text-xs font-medium tracking-wider text-stone-500">
          Slide 13 / 13 · Rekapitulasi Sebaran Mata Pelajaran &amp; Penutup
        </p>
        <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl [text-wrap:balance]">
          Sebaran Mata Pelajaran Remedial per Tingkat
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600">
          Frekuensi kemunculan mata pelajaran pada kolom remedial di seluruh kelas sebagai dasar koordinasi guru pengampu dan wali kelas.
        </p>
      </div>

      {/* Per-Level Top Subjects */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {GRADE_LEVELS.map((lvl) => {
          const levelStudents = ALL_STUDENTS.filter((s) => s.tingkat === lvl.level);
          const freqs = computeSubjectFrequencies(levelStudents).slice(0, 7);
          const topCount = freqs[0]?.count ?? 1;

          return (
            <div key={lvl.level} className="flex flex-col border border-stone-200 bg-white">
              <div className="border-b border-stone-200 bg-stone-50 px-4 py-3">
                <h3 className="text-sm font-semibold text-stone-900">{lvl.title}</h3>
                <p className="mt-0.5 text-xs text-stone-500">
                  {levelStudents.length} siswa tercatat ({lvl.semesterRange})
                </p>
              </div>
              <div className="divide-y divide-stone-100 p-4">
                {freqs.map((item) => {
                  const pct = Math.round((item.count / topCount) * 100);
                  return (
                    <div key={item.subject} className="py-2 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-stone-800">{item.subject}</span>
                        <span className="font-mono-tabular font-semibold text-stone-900">
                          {item.count} entri
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full bg-stone-100">
                        <div
                          className="h-full bg-blue-900"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Overall Top 10 Across All Classes */}
      <div className="border border-stone-200 bg-white p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3">
          <h3 className="text-sm font-semibold text-stone-900">
            10 Mata Pelajaran Remedial Terbanyak Lintas Tingkat (X, XI, XII)
          </h3>
          <span className="text-xs text-stone-500">
            Dihitung dari seluruh {ALL_STUDENTS.length} catatan siswa · Data lengkap tetap tersaji pada masing-masing slide kelas
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2">
          {overallFreq.map((item, idx) => {
            const pct = Math.round((item.count / maxOverall) * 100);
            return (
              <div key={item.subject} className="flex items-center gap-3 text-xs">
                <span className="font-mono-tabular w-5 text-right text-stone-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="w-36 shrink-0 truncate font-medium text-stone-800">
                  {item.subject}
                </span>
                <div className="h-2 flex-1 bg-stone-100">
                  <div className="h-full bg-stone-800" style={{ width: `${pct}%` }} />
                </div>
                <span className="font-mono-tabular w-16 text-right font-semibold text-stone-900">
                  {item.count} kali
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
