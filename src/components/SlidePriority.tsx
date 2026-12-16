import { AlertTriangle, ArrowUpRight, FileWarning } from 'lucide-react';
import { ALL_STUDENTS, CLASS_GROUPS, StudentRecord } from '../data/meetingData';

interface SlidePriorityProps {
  onGoToSlide: (slideIndex: number) => void;
}

export function SlidePriority({ onGoToSlide }: SlidePriorityProps) {
  const highPointStudents: StudentRecord[] = ALL_STUDENTS.filter(
    (s) => (s.poinNumeric ?? 0) >= 400
  ).sort((a, b) => (b.poinNumeric ?? 0) - (a.poinNumeric ?? 0));

  const notedStudents: StudentRecord[] = ALL_STUDENTS.filter((s) => s.catatan.trim() !== '');

  const getSlideIndexForClass = (kelas: string) => {
    const idx = CLASS_GROUPS.findIndex((g) => g.kelas === kelas);
    return idx >= 0 ? idx + 2 : 0;
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="border-b border-stone-200 pb-5">
        <p className="text-xs font-medium tracking-wider text-stone-500">
          Slide 02 / 13 · Ringkasan Tindak Lanjut · Poin Tinggi &amp; Catatan Khusus
        </p>
        <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl [text-wrap:balance]">
          Kasus Prioritas, Poin Tinggi &amp; Catatan Khusus Rapat
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600">
          Rekap siswa yang memerlukan perhatian khusus berdasarkan akumulasi poin pelanggaran (≥ 400) maupun catatan langsung dalam berita acara kelas.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Left: High Points >= 400 */}
        <div className="flex flex-col border border-stone-200 bg-white">
          <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-4 py-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-700" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-stone-900">
                Akumulasi Poin ≥ 400 ({highPointStudents.length} Siswa)
              </h3>
            </div>
            <span className="text-xs text-stone-500">Diurutkan tertinggi</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50/50 text-stone-600">
                  <th className="px-3 py-2.5 font-semibold">Nama Siswa</th>
                  <th className="px-3 py-2.5 font-semibold">Kelas</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Poin</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Mapel</th>
                  <th className="px-3 py-2.5 font-semibold">Catatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {highPointStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-stone-50/80">
                    <td className="px-3 py-2 font-medium text-stone-900">{s.nama}</td>
                    <td className="px-3 py-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onGoToSlide(getSlideIndexForClass(s.kelas))}
                        className="inline-flex items-center gap-1 font-medium text-blue-900 hover:underline"
                      >
                        {s.kelas}
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </td>
                    <td className="font-mono-tabular px-3 py-2 text-right font-semibold text-red-700">
                      {s.poin}
                    </td>
                    <td className="font-mono-tabular px-3 py-2 text-right text-stone-700">
                      {s.jumlahMapel || '—'}
                    </td>
                    <td className="px-3 py-2 text-stone-700">{s.catatan || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: All Students with Special Notes */}
        <div className="flex flex-col border border-stone-200 bg-white">
          <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-4 py-3">
            <div className="flex items-center gap-2">
              <FileWarning className="h-4 w-4 text-amber-700" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-stone-900">
                Seluruh Catatan Khusus Rapat ({notedStudents.length} Siswa)
              </h3>
            </div>
            <span className="text-xs text-stone-500">Sesuai dokumen sumber</span>
          </div>

          <div className="max-h-[460px] overflow-y-auto overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 bg-stone-50">
                <tr className="border-b border-stone-200 text-stone-600">
                  <th className="px-3 py-2.5 font-semibold">Nama Siswa</th>
                  <th className="px-3 py-2.5 font-semibold">Kelas</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Poin</th>
                  <th className="px-3 py-2.5 font-semibold">Catatan Rapat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {notedStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-stone-50/80">
                    <td className="px-3 py-2 font-medium text-stone-900">{s.nama}</td>
                    <td className="px-3 py-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onGoToSlide(getSlideIndexForClass(s.kelas))}
                        className="inline-flex items-center gap-1 font-medium text-blue-900 hover:underline"
                      >
                        {s.kelas}
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </td>
                    <td className="font-mono-tabular px-3 py-2 text-right font-medium text-stone-800">
                      {s.poin || '—'}
                    </td>
                    <td className="px-3 py-2 text-stone-700">{s.catatan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
