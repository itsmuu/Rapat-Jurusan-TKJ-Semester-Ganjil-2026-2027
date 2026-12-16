import { useMemo, useState } from 'react';
import { Download, RotateCcw, Search } from 'lucide-react';
import { ClassGroup, StudentRecord } from '../data/meetingData';

interface SlideClassTableProps {
  classGroup: ClassGroup;
  slideNumber: number;
  totalSlides: number;
  isPrintMode?: boolean;
}

type FilterMode = 'all' | 'with-poin' | 'with-note';

const SEMESTER_LABELS: Record<'semester1' | 'semester2' | 'semester3' | 'semester4' | 'semester5', string> = {
  semester1: 'Semester 1',
  semester2: 'Semester 2',
  semester3: 'Semester 3',
  semester4: 'Semester 4',
  semester5: 'Semester 5',
};

function escapeCsvCell(value: string): string {
  const clean = value.replace(/"/g, '""');
  return `"${clean}"`;
}

export function SlideClassTable({
  classGroup,
  slideNumber,
  totalSlides,
  isPrintMode = false,
}: SlideClassTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');

  const students = classGroup.students;
  const studentsWithPoints = students.filter((s) => s.poin !== '').length;
  const studentsWithNotes = students.filter((s) => s.catatan !== '').length;
  const maxMapel = students.reduce((max, s) => {
    const val = s.jumlahMapelNumeric ?? 0;
    return val > max ? val : max;
  }, 0);

  const filteredStudents = useMemo(() => {
    if (isPrintMode) return students;
    return students.filter((s) => {
      if (filterMode === 'with-poin' && s.poin === '') return false;
      if (filterMode === 'with-note' && s.catatan === '') return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const haystack = [
          s.nama,
          s.catatan,
          s.poin,
          s.semester1,
          s.semester2,
          s.semester3,
          s.semester4,
          s.semester5,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [students, filterMode, searchQuery, isPrintMode]);

  const handleDownloadCsv = () => {
    const headers = [
      'NO',
      'NAMA SISWA',
      'KELAS',
      'POIN',
      'CATATAN',
      ...classGroup.activeSemesters.map((sem) => SEMESTER_LABELS[sem].toUpperCase()),
      'JUMLAH MAPEL',
    ];

    const rows = students.map((s, idx) => [
      String(idx + 1),
      s.nama,
      s.kelas,
      s.poin,
      s.catatan,
      ...classGroup.activeSemesters.map((sem) => s[sem]),
      s.jumlahMapel,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => escapeCsvCell(cell)).join(','))
      .join('\n');

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Rekap_${classGroup.kelas.replace(/\s+/g, '_')}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const renderPoinText = (s: StudentRecord) => {
    if (!s.poin) return <span className="text-stone-300">—</span>;
    const numeric = s.poinNumeric ?? 0;
    if (numeric >= 1000) {
      return (
        <span className="font-mono-tabular font-semibold text-red-700" title="Poin ≥ 1000 (Kritis)">
          {s.poin}
        </span>
      );
    }
    if (numeric >= 400) {
      return (
        <span className="font-mono-tabular font-semibold text-amber-800" title="Poin 400–999 (Tinggi)">
          {s.poin}
        </span>
      );
    }
    return <span className="font-mono-tabular font-medium text-stone-800">{s.poin}</span>;
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Slide Title & Class Summary Strip */}
      <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-wider text-stone-500">
            Slide {String(slideNumber).padStart(2, '0')} / {totalSlides} · Tingkat {classGroup.tingkat} · Sumber: {classGroup.sourceFile}
          </p>
          <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            Data Lengkap Kelas {classGroup.kelas}
          </h2>
        </div>

        {/* Clean Unboxed Metadata Summary */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-600">
          <span>
            Total: <strong className="font-mono-tabular text-stone-900">{students.length}</strong> siswa
          </span>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span>
            Berpoin: <strong className="font-mono-tabular text-stone-900">{studentsWithPoints}</strong>
          </span>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span>
            Catatan: <strong className="font-mono-tabular text-stone-900">{studentsWithNotes}</strong>
          </span>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span>
            Maks. Remedial: <strong className="font-mono-tabular text-stone-900">{maxMapel || '—'}</strong> mapel
          </span>
        </div>
      </div>

      {/* Interactive Table Filter / Search Toolbar (hidden in print) */}
      {!isPrintMode && (
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-stone-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Cari nama, mapel, catatan di ${classGroup.kelas}...`}
                className="h-8 w-64 border border-stone-200 bg-white pr-3 pl-8 text-xs text-stone-900 placeholder:text-stone-400 focus:border-blue-900 focus:outline-none sm:w-72"
              />
            </div>

            <div className="flex items-center gap-1 bg-stone-100 p-0.5">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  filterMode === 'all'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Semua ({students.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('with-poin')}
                className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  filterMode === 'with-poin'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Ada Poin ({studentsWithPoints})
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('with-note')}
                className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  filterMode === 'with-note'
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Ada Catatan ({studentsWithNotes})
              </button>
            </div>

            {(filterMode !== 'all' || searchQuery !== '') && (
              <button
                type="button"
                onClick={() => {
                  setFilterMode('all');
                  setSearchQuery('');
                }}
                className="inline-flex h-8 items-center gap-1 border border-stone-200 bg-white px-2.5 text-xs font-medium text-stone-600 hover:bg-stone-50 hover:text-stone-900"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-stone-500">
              Menampilkan <strong className="font-mono-tabular text-stone-800">{filteredStudents.length}</strong> dari{' '}
              <strong className="font-mono-tabular text-stone-800">{students.length}</strong> baris
            </span>
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex h-8 items-center gap-1.5 border border-stone-200 bg-white px-3 text-xs font-medium whitespace-nowrap text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Unduh CSV
            </button>
          </div>
        </div>
      )}

      {/* Full Data Table */}
      <div className="overflow-x-auto border border-stone-200 bg-white">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-50 text-stone-700">
              <th className="w-10 px-2.5 py-2.5 text-center font-semibold">No</th>
              <th className="min-w-[190px] px-3 py-2.5 font-semibold">Nama Siswa</th>
              <th className="w-20 px-2.5 py-2.5 font-semibold whitespace-nowrap">Kelas</th>
              <th className="w-16 px-2.5 py-2.5 text-right font-semibold">Poin</th>
              <th className="min-w-[150px] px-3 py-2.5 font-semibold">Catatan</th>
              {classGroup.activeSemesters.map((sem) => (
                <th key={sem} className="min-w-[140px] px-3 py-2.5 font-semibold">
                  {SEMESTER_LABELS[sem]}
                </th>
              ))}
              <th className="w-20 px-2.5 py-2.5 text-right font-semibold whitespace-nowrap">
                Jml Mapel
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {filteredStudents.length === 0 ? (
              <tr>
                <td
                  colSpan={6 + classGroup.activeSemesters.length}
                  className="px-4 py-8 text-center text-sm text-stone-500"
                >
                  Tidak ada siswa yang cocok dengan filter atau pencarian saat ini.
                </td>
              </tr>
            ) : (
              filteredStudents.map((student, idx) => {
                const classRowNumber = students.findIndex((s) => s.id === student.id) + 1;
                return (
                <tr
                  key={student.id}
                  className={`transition-colors hover:bg-blue-50/40 ${
                    idx % 2 === 1 ? 'bg-stone-50/40' : 'bg-white'
                  }`}
                >
                  <td className="font-mono-tabular px-2.5 py-2 text-center text-stone-500">
                    {classRowNumber}
                  </td>
                  <td className="px-3 py-2 font-medium text-stone-900">{student.nama}</td>
                  <td className="px-2.5 py-2 whitespace-nowrap text-stone-600">{student.kelas}</td>
                  <td className="px-2.5 py-2 text-right whitespace-nowrap">
                    {renderPoinText(student)}
                  </td>
                  <td className="px-3 py-2 text-stone-700">
                    {student.catatan || <span className="text-stone-300">—</span>}
                  </td>
                  {classGroup.activeSemesters.map((sem) => (
                    <td key={sem} className="px-3 py-2 leading-snug text-stone-800">
                      {student[sem] || <span className="text-stone-300">—</span>}
                    </td>
                  ))}
                  <td className="font-mono-tabular px-2.5 py-2 text-right font-semibold text-stone-900">
                    {student.jumlahMapel || <span className="font-normal text-stone-300">—</span>}
                  </td>
                </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
