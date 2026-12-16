import PptxGenJS from 'pptxgenjs';
import {
  ALL_STUDENTS,
  CLASS_GROUPS,
  computeSubjectFrequencies,
  GradeLevel,
  StudentRecord,
} from '../data/meetingData';

const COLORS = {
  bg: 'F6F5F1',
  white: 'FFFFFF',
  ink: '1C1917',
  muted: '57534E',
  lightMuted: '78716C',
  border: 'D6D3D1',
  tableHeaderBg: 'EFECE6',
  rowAltBg: 'FAF9F6',
  accent: '1E3A8A',
  danger: 'B91C1C',
  warning: '92400E',
};

const FONT_MAIN = 'Calibri';

const SEMESTER_HEADERS: Record<'semester1' | 'semester2' | 'semester3' | 'semester4' | 'semester5', string> = {
  semester1: 'SEM 1',
  semester2: 'SEM 2',
  semester3: 'SEM 3',
  semester4: 'SEM 4',
  semester5: 'SEM 5',
};

function chunkArray<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

function addSlideChrome(
  slide: PptxGenJS.Slide,
  kicker: string,
  title: string,
  subtitle: string,
  pageNumber: number
) {
  slide.background = { color: COLORS.white };

  // Top subtle accent bar
  slide.addShape('rect', {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.08,
    fill: { color: COLORS.accent },
    line: { color: COLORS.accent, width: 0 },
  });

  // Kicker
  slide.addText(kicker, {
    x: 0.55,
    y: 0.24,
    w: 11.2,
    h: 0.24,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: COLORS.accent,
    margin: 0,
  });

  // Slide number on top right
  slide.addText(`Slide ${String(pageNumber).padStart(2, '0')}`, {
    x: 11.8,
    y: 0.24,
    w: 1.0,
    h: 0.24,
    fontFace: FONT_MAIN,
    fontSize: 9.5,
    bold: true,
    color: COLORS.lightMuted,
    align: 'right',
    margin: 0,
  });

  // Title
  slide.addText(title, {
    x: 0.55,
    y: 0.48,
    w: 12.2,
    h: 0.42,
    fontFace: FONT_MAIN,
    fontSize: 22,
    bold: true,
    color: COLORS.ink,
    margin: 0,
  });

  // Subtitle
  slide.addText(subtitle, {
    x: 0.55,
    y: 0.9,
    w: 12.2,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 10.5,
    color: COLORS.muted,
    margin: 0,
  });

  // Hairline divider
  slide.addShape('line', {
    x: 0.55,
    y: 1.24,
    w: 12.23,
    h: 0,
    line: { color: COLORS.border, width: 1 },
  });

  // Footer
  slide.addText('Hasil Rapat Evaluasi Ketuntasan Mapel & Rekap Poin · Program Keahlian TKJ', {
    x: 0.55,
    y: 7.12,
    w: 10.5,
    h: 0.24,
    fontFace: FONT_MAIN,
    fontSize: 8.5,
    color: COLORS.lightMuted,
    margin: 0,
  });
}

function getPoinColor(s: StudentRecord): string {
  const num = s.poinNumeric ?? 0;
  if (num >= 1000) return COLORS.danger;
  if (num >= 400) return COLORS.warning;
  return COLORS.ink;
}

export function buildMeetingPptx(): PptxGenJS {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
  pptx.author = 'Program Keahlian TKJ';
  pptx.title = 'Ketuntasan Mapel & Rekap Poin Siswa TKJ';
  pptx.subject = 'Hasil Rapat Evaluasi Akademik & Kesiswaan Kelas X, XI, XII TKJ';

  let pageNumber = 1;

  // ==========================================================
  // SLIDE 1: COVER & RINGKASAN KESELURUHAN
  // ==========================================================
  const slideCover = pptx.addSlide();
  slideCover.background = { color: COLORS.bg };

  slideCover.addShape('rect', {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.12,
    fill: { color: COLORS.accent },
    line: { color: COLORS.accent, width: 0 },
  });

  slideCover.addText('DOKUMEN HASIL RAPAT · PROGRAM KEAHLIAN TKJ', {
    x: 0.65,
    y: 0.42,
    w: 12.0,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 10.5,
    bold: true,
    color: COLORS.accent,
    margin: 0,
  });

  slideCover.addText('Ketuntasan Mapel & Rekapitulasi Poin Siswa', {
    x: 0.65,
    y: 0.72,
    w: 12.0,
    h: 0.55,
    fontFace: FONT_MAIN,
    fontSize: 30,
    bold: true,
    color: COLORS.ink,
    margin: 0,
  });

  slideCover.addText(
    'Penyajian lengkap data hasil rapat per kelas untuk Tingkat X, XI, dan XII tanpa pengurangan baris, catatan, maupun rincian semester.',
    {
      x: 0.65,
      y: 1.3,
      w: 11.8,
      h: 0.35,
      fontFace: FONT_MAIN,
      fontSize: 12,
      color: COLORS.muted,
      margin: 0,
    }
  );

  // 4 KPI Cards
  const totalStudents = ALL_STUDENTS.length;
  const totalWithPoints = ALL_STUDENTS.filter((s) => s.poin !== '').length;
  const totalHighPoints = ALL_STUDENTS.filter((s) => (s.poinNumeric ?? 0) >= 500).length;
  const totalWithNotes = ALL_STUDENTS.filter((s) => s.catatan !== '').length;

  const kpis = [
    { label: 'Total Data Siswa', value: String(totalStudents), note: '10 kelas (X, XI, XII)', color: COLORS.ink },
    { label: 'Siswa Tercatat Poin', value: String(totalWithPoints), note: 'Memiliki akumulasi poin', color: COLORS.ink },
    { label: 'Poin Tinggi (≥ 500)', value: String(totalHighPoints), note: 'Prioritas pembinaan', color: COLORS.danger },
    { label: 'Catatan Khusus Rapat', value: String(totalWithNotes), note: 'Kehadiran, sikap, pindah', color: COLORS.accent },
  ];

  kpis.forEach((kpi, idx) => {
    const x = 0.65 + idx * 3.05;
    slideCover.addShape('rect', {
      x,
      y: 1.82,
      w: 2.88,
      h: 1.15,
      fill: { color: COLORS.white },
      line: { color: COLORS.border, width: 1 },
    });
    slideCover.addText(kpi.label, {
      x: x + 0.18,
      y: 1.94,
      w: 2.52,
      h: 0.24,
      fontFace: FONT_MAIN,
      fontSize: 10,
      color: COLORS.muted,
      margin: 0,
    });
    slideCover.addText(kpi.value, {
      x: x + 0.18,
      y: 2.2,
      w: 2.52,
      h: 0.42,
      fontFace: FONT_MAIN,
      fontSize: 24,
      bold: true,
      color: kpi.color,
      margin: 0,
    });
    slideCover.addText(kpi.note, {
      x: x + 0.18,
      y: 2.66,
      w: 2.52,
      h: 0.22,
      fontFace: FONT_MAIN,
      fontSize: 9,
      color: COLORS.lightMuted,
      margin: 0,
    });
  });

  // Summary Table of All 10 Classes
  const summaryRows: PptxGenJS.TableRow[] = [
    [
      { text: 'Tingkat', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, color: COLORS.ink } },
      { text: 'Kelas', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, color: COLORS.ink } },
      { text: 'Cakupan Semester', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, color: COLORS.ink } },
      { text: 'Jumlah Siswa', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, color: COLORS.ink, align: 'right' } },
      { text: 'Siswa Berpoin', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, color: COLORS.ink, align: 'right' } },
      { text: 'Catatan Khusus', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, color: COLORS.ink, align: 'right' } },
    ],
    ...CLASS_GROUPS.map((g, idx) => {
      const fill = idx % 2 === 1 ? COLORS.rowAltBg : COLORS.white;
      const semLabel =
        g.tingkat === 'X' ? 'Semester 1' : g.tingkat === 'XI' ? 'Semester 1 – 3' : 'Semester 1 – 5';
      return [
        { text: `Kelas ${g.tingkat}`, options: { fill: { color: fill }, color: COLORS.muted } },
        { text: g.kelas, options: { bold: true, fill: { color: fill }, color: COLORS.ink } },
        { text: semLabel, options: { fill: { color: fill }, color: COLORS.muted } },
        { text: String(g.students.length), options: { fill: { color: fill }, color: COLORS.ink, align: 'right' as const } },
        { text: String(g.students.filter((s) => s.poin !== '').length), options: { fill: { color: fill }, color: COLORS.ink, align: 'right' as const } },
        { text: String(g.students.filter((s) => s.catatan !== '').length), options: { fill: { color: fill }, color: COLORS.ink, align: 'right' as const } },
      ];
    }),
  ];

  slideCover.addTable(summaryRows, {
    x: 0.65,
    y: 3.18,
    w: 12.03,
    colW: [1.5, 1.8, 3.33, 1.8, 1.8, 1.8],
    rowH: 0.34,
    fontFace: FONT_MAIN,
    fontSize: 10,
    border: { type: 'solid', pt: 0.75, color: COLORS.border },
    valign: 'middle',
  });

  // ==========================================================
  // SLIDE 2: KASUS PRIORITAS POIN >= 400
  // ==========================================================
  pageNumber++;
  const highPointStudents = ALL_STUDENTS.filter((s) => (s.poinNumeric ?? 0) >= 400).sort(
    (a, b) => (b.poinNumeric ?? 0) - (a.poinNumeric ?? 0)
  );

  const slideHighPts = pptx.addSlide();
  addSlideChrome(
    slideHighPts,
    'TINDAK LANJUT · AKUMULASI POIN TINGGI',
    `Daftar Siswa dengan Poin ≥ 400 (${highPointStudents.length} Siswa)`,
    'Diurutkan dari akumulasi poin tertinggi lintas tingkat X, XI, dan XII.',
    pageNumber
  );

  const highPtRows: PptxGenJS.TableRow[] = [
    [
      { text: 'No', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, align: 'center' } },
      { text: 'Nama Siswa', options: { bold: true, fill: { color: COLORS.tableHeaderBg } } },
      { text: 'Kelas', options: { bold: true, fill: { color: COLORS.tableHeaderBg } } },
      { text: 'Poin', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, align: 'right' } },
      { text: 'Jml Mapel', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, align: 'right' } },
      { text: 'Catatan Hasil Rapat', options: { bold: true, fill: { color: COLORS.tableHeaderBg } } },
    ],
    ...highPointStudents.map((s, idx) => {
      const fill = idx % 2 === 1 ? COLORS.rowAltBg : COLORS.white;
      return [
        { text: String(idx + 1), options: { fill: { color: fill }, align: 'center' as const, color: COLORS.muted } },
        { text: s.nama, options: { bold: true, fill: { color: fill }, color: COLORS.ink } },
        { text: s.kelas, options: { fill: { color: fill }, color: COLORS.accent, bold: true } },
        { text: s.poin, options: { fill: { color: fill }, color: getPoinColor(s), bold: true, align: 'right' as const } },
        { text: s.jumlahMapel || '—', options: { fill: { color: fill }, color: COLORS.ink, align: 'right' as const } },
        { text: s.catatan || '—', options: { fill: { color: fill }, color: COLORS.ink } },
      ];
    }),
  ];

  slideHighPts.addTable(highPtRows, {
    x: 0.55,
    y: 1.42,
    w: 12.23,
    colW: [0.6, 3.6, 1.3, 1.0, 1.1, 4.63],
    rowH: 0.42,
    fontFace: FONT_MAIN,
    fontSize: 10,
    border: { type: 'solid', pt: 0.75, color: COLORS.border },
    valign: 'middle',
  });

  // ==========================================================
  // SLIDE 3+: CATATAN KHUSUS RAPAT (AUTO-PAGINATED)
  // ==========================================================
  const notedStudents = ALL_STUDENTS.filter((s) => s.catatan.trim() !== '');
  const noteChunks = chunkArray(notedStudents, 11);

  noteChunks.forEach((chunk, chunkIdx) => {
    pageNumber++;
    const slideNotes = pptx.addSlide();
    const partLabel = noteChunks.length > 1 ? ` (Bagian ${chunkIdx + 1}/${noteChunks.length})` : '';
    addSlideChrome(
      slideNotes,
      'TINDAK LANJUT · CATATAN KHUSUS RAPAT',
      `Seluruh Siswa dengan Catatan Khusus${partLabel}`,
      `Total ${notedStudents.length} siswa tercatat memiliki keterangan kehadiran, perilaku, perjanjian, atau rencana pindah.`,
      pageNumber
    );

    const noteRows: PptxGenJS.TableRow[] = [
      [
        { text: 'No', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, align: 'center' } },
        { text: 'Nama Siswa', options: { bold: true, fill: { color: COLORS.tableHeaderBg } } },
        { text: 'Kelas', options: { bold: true, fill: { color: COLORS.tableHeaderBg } } },
        { text: 'Poin', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, align: 'right' } },
        { text: 'Jml Mapel', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, align: 'right' } },
        { text: 'Catatan Rapat', options: { bold: true, fill: { color: COLORS.tableHeaderBg } } },
      ],
      ...chunk.map((s, idx) => {
        const fill = idx % 2 === 1 ? COLORS.rowAltBg : COLORS.white;
        const globalIdx = chunkIdx * 11 + idx + 1;
        return [
          { text: String(globalIdx), options: { fill: { color: fill }, align: 'center' as const, color: COLORS.muted } },
          { text: s.nama, options: { bold: true, fill: { color: fill }, color: COLORS.ink } },
          { text: s.kelas, options: { fill: { color: fill }, color: COLORS.accent, bold: true } },
          { text: s.poin || '—', options: { fill: { color: fill }, color: getPoinColor(s), bold: s.poin !== '', align: 'right' as const } },
          { text: s.jumlahMapel || '—', options: { fill: { color: fill }, color: COLORS.ink, align: 'right' as const } },
          { text: s.catatan, options: { fill: { color: fill }, color: COLORS.ink } },
        ];
      }),
    ];

    slideNotes.addTable(noteRows, {
      x: 0.55,
      y: 1.42,
      w: 12.23,
      colW: [0.6, 3.5, 1.3, 1.0, 1.1, 4.73],
      rowH: 0.42,
      fontFace: FONT_MAIN,
      fontSize: 10,
      border: { type: 'solid', pt: 0.75, color: COLORS.border },
      valign: 'middle',
    });
  });

  // ==========================================================
  // PER-CLASS COMPLETE SLIDES (10 CLASSES, ZERO ROWS DELETED)
  // ==========================================================
  CLASS_GROUPS.forEach((group) => {
    // 12 rows per slide fits comfortably on 7.5" slide height with multi-line subject lists
    const maxRowsPerSlide = group.tingkat === 'XI' ? 11 : 12;
    const studentChunks = chunkArray(group.students, maxRowsPerSlide);

    studentChunks.forEach((chunk, chunkIdx) => {
      pageNumber++;
      const slide = pptx.addSlide();
      const partLabel =
        studentChunks.length > 1 ? ` — Bagian ${chunkIdx + 1}/${studentChunks.length}` : '';

      addSlideChrome(
        slide,
        `DATA LENGKAP PER KELAS · TINGKAT ${group.tingkat} · SUMBER: ${group.sourceFile}`,
        `Kelas ${group.kelas}${partLabel}`,
        `Menampilkan ${chunk.length} dari total ${group.students.length} siswa di ${group.kelas} secara utuh (lengkap seluruh kolom).`,
        pageNumber
      );

      // Compute exact column widths summing to 12.23"
      const activeSems = group.activeSemesters;
      let colW: number[] = [];
      if (activeSems.length === 1) {
        // X: No, Nama, Kelas, Poin, Catatan, Sem 1, Jml Mapel
        colW = [0.5, 2.85, 1.0, 0.75, 2.7, 3.58, 0.85];
      } else if (activeSems.length === 3) {
        // XI: No, Nama, Kelas, Poin, Catatan, Sem 1, Sem 2, Sem 3, Jml Mapel
        colW = [0.45, 2.45, 0.9, 0.7, 1.9, 0.95, 1.25, 2.83, 0.8];
      } else {
        // XII: No, Nama, Kelas, Poin, Catatan, Sem 1..5, Jml Mapel
        colW = [0.45, 2.5, 0.95, 0.7, 1.15, 0.75, 0.75, 0.85, 0.95, 2.43, 0.8];
      }

      const headerRow: PptxGenJS.TableRow = [
        { text: 'NO', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, align: 'center' } },
        { text: 'NAMA SISWA', options: { bold: true, fill: { color: COLORS.tableHeaderBg } } },
        { text: 'KELAS', options: { bold: true, fill: { color: COLORS.tableHeaderBg } } },
        { text: 'POIN', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, align: 'right' } },
        { text: 'CATATAN', options: { bold: true, fill: { color: COLORS.tableHeaderBg } } },
        ...activeSems.map((sem) => ({
          text: SEMESTER_HEADERS[sem],
          options: { bold: true, fill: { color: COLORS.tableHeaderBg } },
        })),
        { text: 'MAPEL', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, align: 'right' } },
      ];

      const bodyRows: PptxGenJS.TableRow[] = chunk.map((s, idx) => {
        const fill = idx % 2 === 1 ? COLORS.rowAltBg : COLORS.white;
        const rowNumber = chunkIdx * maxRowsPerSlide + idx + 1;
        return [
          { text: String(rowNumber), options: { fill: { color: fill }, align: 'center' as const, color: COLORS.muted } },
          { text: s.nama, options: { bold: true, fill: { color: fill }, color: COLORS.ink } },
          { text: s.kelas, options: { fill: { color: fill }, color: COLORS.muted } },
          { text: s.poin || '—', options: { fill: { color: fill }, color: getPoinColor(s), bold: s.poin !== '', align: 'right' as const } },
          { text: s.catatan || '—', options: { fill: { color: fill }, color: s.catatan ? COLORS.ink : COLORS.lightMuted } },
          ...activeSems.map((sem) => ({
            text: s[sem] || '—',
            options: { fill: { color: fill }, color: s[sem] ? COLORS.ink : COLORS.lightMuted },
          })),
          { text: s.jumlahMapel || '—', options: { fill: { color: fill }, bold: s.jumlahMapel !== '', align: 'right' as const, color: COLORS.ink } },
        ];
      });

      slide.addTable([headerRow, ...bodyRows], {
        x: 0.55,
        y: 1.4,
        w: 12.23,
        colW,
        rowH: 0.38,
        fontFace: FONT_MAIN,
        fontSize: activeSems.length === 5 ? 8.5 : 9,
        border: { type: 'solid', pt: 0.75, color: COLORS.border },
        valign: 'middle',
      });
    });
  });

  // ==========================================================
  // FINAL SLIDE: REKAPITULASI MATA PELAJARAN REMEDIAL
  // ==========================================================
  pageNumber++;
  const slideRekap = pptx.addSlide();
  addSlideChrome(
    slideRekap,
    'ANALISIS AGREGAT · SEBARAN REMEDIAL',
    'Rekapitulasi Mata Pelajaran Remedial Terbanyak',
    'Distribusi kemunculan mata pelajaran pada kolom remedial per tingkat dan gabungan seluruh kelas.',
    pageNumber
  );

  const levels: GradeLevel[] = ['X', 'XI', 'XII'];
  levels.forEach((lvl, lvlIdx) => {
    const x = 0.55 + lvlIdx * 4.15;
    const freqs = computeSubjectFrequencies(ALL_STUDENTS.filter((s) => s.tingkat === lvl)).slice(0, 8);

    slideRekap.addText(`Tingkat ${lvl} TKJ`, {
      x,
      y: 1.42,
      w: 3.9,
      h: 0.28,
      fontFace: FONT_MAIN,
      fontSize: 12,
      bold: true,
      color: COLORS.ink,
      margin: 0,
    });

    const tblRows: PptxGenJS.TableRow[] = [
      [
        { text: 'Mata Pelajaran', options: { bold: true, fill: { color: COLORS.tableHeaderBg } } },
        { text: 'Jumlah Entri', options: { bold: true, fill: { color: COLORS.tableHeaderBg }, align: 'right' } },
      ],
      ...freqs.map((f, idx) => {
        const fill = idx % 2 === 1 ? COLORS.rowAltBg : COLORS.white;
        return [
          { text: f.subject, options: { fill: { color: fill }, color: COLORS.ink } },
          { text: String(f.count), options: { fill: { color: fill }, bold: true, align: 'right' as const, color: COLORS.accent } },
        ];
      }),
    ];

    slideRekap.addTable(tblRows, {
      x,
      y: 1.76,
      w: 3.92,
      colW: [2.72, 1.2],
      rowH: 0.36,
      fontFace: FONT_MAIN,
      fontSize: 9.5,
      border: { type: 'solid', pt: 0.75, color: COLORS.border },
      valign: 'middle',
    });
  });

  // Bottom note box
  slideRekap.addShape('rect', {
    x: 0.55,
    y: 5.5,
    w: 12.23,
    h: 1.25,
    fill: { color: COLORS.bg },
    line: { color: COLORS.border, width: 1 },
  });

  const top5All = computeSubjectFrequencies(ALL_STUDENTS)
    .slice(0, 5)
    .map((f) => `${f.subject} (${f.count} kali)`)
    .join('  ·  ');

  slideRekap.addText('5 Mata Pelajaran Remedial Tertinggi Lintas Tingkat (X, XI, XII)', {
    x: 0.75,
    y: 5.66,
    w: 11.8,
    h: 0.28,
    fontFace: FONT_MAIN,
    fontSize: 11,
    bold: true,
    color: COLORS.ink,
    margin: 0,
  });

  slideRekap.addText(top5All, {
    x: 0.75,
    y: 6.02,
    w: 11.8,
    h: 0.48,
    fontFace: FONT_MAIN,
    fontSize: 11,
    color: COLORS.accent,
    bold: true,
    margin: 0,
  });

  return pptx;
}

export async function downloadMeetingPptx(): Promise<void> {
  const pptx = buildMeetingPptx();
  await pptx.writeFile({ fileName: 'Presentasi_Hasil_Rapat_TKJ.pptx' });
}
