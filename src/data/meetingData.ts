export type GradeLevel = 'X' | 'XI' | 'XII';

export interface StudentRecord {
  id: string;
  noSource: string; // Exact NO column from PDF (may be empty if blank in source)
  nama: string;
  kelas: string;
  tingkat: GradeLevel;
  poin: string; // Exact POIN text from PDF (e.g., "300", ">1000", "")
  poinNumeric: number | null;
  catatan: string;
  semester1: string;
  semester2: string;
  semester3: string;
  semester4: string;
  semester5: string;
  jumlahMapel: string; // Exact JUMLAH MAPEL text from PDF
  jumlahMapelNumeric: number | null;
}

export interface ClassGroup {
  kelas: string;
  tingkat: GradeLevel;
  sourceFile: string;
  activeSemesters: ('semester1' | 'semester2' | 'semester3' | 'semester4' | 'semester5')[];
  students: StudentRecord[];
}

function makeRecord(
  id: string,
  tingkat: GradeLevel,
  noSource: string,
  nama: string,
  kelas: string,
  poin: string,
  catatan: string,
  semesters: {
    s1?: string;
    s2?: string;
    s3?: string;
    s4?: string;
    s5?: string;
  },
  jumlahMapel: string
): StudentRecord {
  let poinNumeric: number | null = null;
  if (poin.trim() !== '') {
    if (poin.includes('>')) {
      const parsed = parseInt(poin.replace(/[^0-9]/g, ''), 10);
      poinNumeric = Number.isNaN(parsed) ? null : parsed + 1;
    } else {
      const parsed = parseInt(poin, 10);
      poinNumeric = Number.isNaN(parsed) ? null : parsed;
    }
  }

  const jmParsed = jumlahMapel.trim() !== '' ? parseInt(jumlahMapel, 10) : NaN;

  return {
    id,
    noSource,
    nama,
    kelas,
    tingkat,
    poin,
    poinNumeric,
    catatan,
    semester1: semesters.s1 ?? '',
    semester2: semesters.s2 ?? '',
    semester3: semesters.s3 ?? '',
    semester4: semesters.s4 ?? '',
    semester5: semesters.s5 ?? '',
    jumlahMapel,
    jumlahMapelNumeric: Number.isNaN(jmParsed) ? null : jmParsed,
  };
}

export const ALL_STUDENTS: StudentRecord[] = [
  // ==========================================
  // KELAS X TKJ (24 Siswa - Sumber: Data_Ketuntasan_kelas_x)
  // ==========================================
  makeRecord('x-1', 'X', '1', 'ADINDA SHELA NAVITA', 'X TKJ1', '', '', { s1: 'Informatika, KKA' }, '2'),
  makeRecord('x-2', 'X', '2', 'APRILLISHA NURHAMIDAH', 'X TKJ1', '', '', { s1: 'Informatika, KKA' }, '2'),
  makeRecord('x-3', 'X', '3', 'BAY HAQQI KHAIZAN SAINI', 'X TKJ1', '', '', { s1: 'Informatika' }, '1'),
  makeRecord('x-4', 'X', '4', 'CALVIN QIANO', 'X TKJ1', '300', 'Kehadiran', { s1: 'Informatika' }, '1'),
  makeRecord('x-5', 'X', '5', 'GRACIA HANA YANIS SIMANJUNTAK', 'X TKJ1', '', '', { s1: 'Informatika, KKA' }, '2'),
  makeRecord('x-6', 'X', '6', 'JESSICA CAROLINA SINULINGGA', 'X TKJ1', '600', 'HP, mencontek, Bohong', { s1: 'Informatika, KKA' }, '2'),
  makeRecord('x-7', 'X', '7', 'NADHIFA LUQYANNA FAROH', 'X TKJ1', '', '', { s1: 'Informatika' }, '1'),
  makeRecord('x-8', 'X', '8', 'RAIHAN HENDRIK', 'X TKJ1', '275', 'Kehadiran', { s1: 'Informatika' }, '1'),
  makeRecord('x-9', 'X', '9', 'MUHAMMAD ALVINO', 'X TKJ1', '375', 'Kehadiran', { s1: 'KKA' }, '1'),

  makeRecord('x-10', 'X', '10', 'AQILAH MELANI PUTRI', 'X TKJ2', '', '', { s1: 'Informatika, KKA, DDTJKT' }, '3'),
  makeRecord('x-11', 'X', '11', 'CHELLY OLIVIA', 'X TKJ2', '', '', { s1: 'Informatika, KKA, DDTJKT' }, '3'),
  makeRecord('x-12', 'X', '12', 'HENGKY BAYU APRILLIO', 'X TKJ2', '', '', { s1: 'Informatika, KKA' }, '2'),
  makeRecord('x-13', 'X', '13', 'JIHAN SALSABILA', 'X TKJ2', '', '', { s1: 'KKA, IPAS' }, '2'),

  makeRecord('x-14', 'X', '14', 'ASLIANI FITRI', 'X TKJ3', '', '', { s1: 'Informatika, KKA, PIPAS' }, '3'),
  makeRecord('x-15', 'X', '15', 'DARA SUCI RIZKULLAH', 'X TKJ3', '', '', { s1: 'Informatika, KKA, PIPAS' }, '3'),
  makeRecord('x-16', 'X', '16', 'DESTA ONIA KAMITA', 'X TKJ3', '', '', { s1: 'Informatika, KKA' }, '2'),
  makeRecord('x-17', 'X', '17', 'KEYLA ZAHRA OLIVIA SILALAHI', 'X TKJ3', '', '', { s1: 'Informatika, KKA, Sejarah' }, '3'),
  makeRecord('x-18', 'X', '18', 'M. KHAIRUL MUSTHAFHA SOBANDI', 'X TKJ3', '', '', { s1: 'Informatika, KKA, PIPAS' }, '3'),
  makeRecord('x-19', 'X', '19', "TEUKU KSATRIA SYAHRUL MA'ANI", 'X TKJ3', '', '', { s1: 'Informatika, KKA' }, '2'),
  makeRecord('x-20', 'X', '20', 'FAULA NOVIANTI BATUARA', 'X TKJ3', '', '', { s1: 'KKA, Sejarah' }, '2'),
  makeRecord('x-21', 'X', '21', 'SHENDY ABI GAIL SIRAIT', 'X TKJ3', '', '', { s1: 'KKA' }, '1'),
  makeRecord('x-22', 'X', '22', 'ARIFAH SAKHIYAH AZZAHRA', 'X TKJ3', '125', 'HP dan Kehadiran', {}, ''),
  makeRecord('x-23', 'X', '23', 'AUFA DANADYAKSA', 'X TKJ3', '250', 'HP', {}, ''),

  makeRecord(
    'x-24',
    'X',
    '24',
    'ARIF DARMAWAN',
    'X TKJ4',
    '>1000',
    '-Kehadiran · -Sudah menyerahkan surat pindah',
    { s1: 'PAI, Ppancasila, BINDO, PJOK, MATK, STEA, INFORMATIKA, PIPAS,DDTJKT, KKA' },
    '10'
  ),

  // ==========================================
  // KELAS XI TKJ (61 Siswa - Sumber: Data_Ketuntasan_kelas_XI)
  // ==========================================
  // XI TKJ1 (17 Siswa)
  makeRecord('xi1-1', 'XI', '1', 'DIAVA OKTA FIANI', 'XI TKJ1', '', '', { s2: 'Informatika, KKA', s3: 'AIJ, ASJ, TWA, MTK LANJ' }, '6'),
  makeRecord('xi1-2', 'XI', '2', 'IHSAN ALFANO KHOIRIKA', 'XI TKJ1', '', '- Sering sakit', { s2: 'Informatika, KKA', s3: 'PPKN, AIJ, ASJ, TWA, KIK, JEPANG, MTK LANJ' }, '9'),
  makeRecord('xi1-3', 'XI', '3', 'Jhon Pebrianto Binjori', 'XI TKJ1', '', '', { s2: 'Informatika, KKA', s3: 'PPKN, MTK LANJ, MTK WAJIB, AIJ, ASJ, TWA' }, '8'),
  makeRecord('xi1-4', 'XI', '4', 'KARIN ASIFA MENTARI PUTRI', 'XI TKJ1', '', '- sering dikantin', { s2: 'Informatika, KKA', s3: 'AIJ, ASJ, TWA, JEPANG, MTK LANJ' }, '7'),
  makeRecord('xi1-5', 'XI', '5', 'KERIN YULIANA SIBUEA', 'XI TKJ1', '', '- sering dikantin', { s2: 'Informatika, KKA', s3: 'AIJ, ASJ, TWA, JEPANG, MTK LANJ' }, '7'),
  makeRecord('xi1-6', 'XI', '6', 'Marito Exlesia Silalahi', 'XI TKJ1', '400', '- Uang PIP ditilap, sering dikantin', { s2: 'Informatika, KKA', s3: 'AIJ, ASJ, TWA, KIK, JEPANG, MTK LANJ' }, '8'),
  makeRecord('xi1-7', 'XI', '7', 'Ray Wenly Christian Simanjuntak', 'XI TKJ1', '1175', '- Anggap remeh guru', { s2: 'Informatika, KKA', s3: 'AIJ, ASJ, TWA, KIK, JEPANG, MTK LANJ' }, '8'),
  makeRecord('xi1-8', 'XI', '8', 'SESILYA BR GINTING MUNTHE', 'XI TKJ1', '', '', { s2: 'Informatika, KKA', s3: 'AIJ, ASJ, JEPANG, MTK LANJ' }, '6'),
  makeRecord('xi1-9', 'XI', '9', 'STANISLAUS CAPTUAN SITONGGOR LAGAN', 'XI TKJ1', '', '- Ada masalah keluarga', { s3: 'PPKN, Bahasa Indonesia, AIJ, ASJ, TWA, KIK, JEPANG, MTK LANJ' }, '8'),
  makeRecord('xi1-10', 'XI', '10', 'NAZLA BALQIS RAMADHANI', 'XI TKJ1', '', '', { s3: 'AIJ, ASJ, TWA' }, '3'),
  makeRecord('xi1-11', 'XI', '11', 'RAIHAN YUSUF TIANTO', 'XI TKJ1', '', '', { s3: 'AIJ, TWA' }, '2'),
  makeRecord('xi1-12', 'XI', '12', 'Rini Febriani', 'XI TKJ1', '', 'Diam tapi tak bergerak', { s3: 'AIJ, ASJ, TWA, KIK, MTK WAJIB' }, '5'),
  makeRecord('xi1-13', 'XI', '13', 'Waldo Herlino Sihombing', 'XI TKJ1', '', '', { s3: 'AIJ, ASJ, TWA, JEPANG, MTK LANJ' }, '5'),
  makeRecord('xi1-14', 'XI', '14', 'FARHAN AHMAD FAUZAN', 'XI TKJ1', '600', 'Merokok', { s3: 'JEPANG, MTK LANJ' }, '2'),
  makeRecord('xi1-15', 'XI', '15', 'SEBASTIAN JULI LAGU AMBARITA', 'XI TKJ1', '', '', { s3: 'JEPANG, MTK LANJ' }, '2'),
  makeRecord('xi1-16', 'XI', '16', 'Teofilus Padang', 'XI TKJ1', '600', 'Kelas X', {}, ''),
  makeRecord('xi1-17', 'XI', '17', 'LUTHFIYYAH AZ ZAHRA PUTRI DEWANTI', 'XI TKJ1', '', '', { s3: 'AIJ' }, '1'),

  // XI TKJ2 (21 Siswa)
  makeRecord('xi2-1', 'XI', '1', 'ADINDA PUTRI BR DAMANIK', 'XI TKJ2', '', '', { s3: 'AIJ' }, '1'),
  makeRecord('xi2-2', 'XI', '2', 'ASHA DWI ZIVANA', 'XI TKJ2', '', '', { s3: 'ASJ, AIJ, TWAN' }, '3'),
  makeRecord('xi2-3', 'XI', '3', 'ATILLA RIZQI ADITAMA', 'XI TKJ2', '', '', { s3: 'AIJ' }, '1'),
  makeRecord('xi2-4', 'XI', '4', 'BINTANG PADILAH RITONGA', 'XI TKJ2', '', '', { s3: 'ASJ' }, '1'),
  makeRecord('xi2-5', 'XI', '5', 'BONA JOHNLIN HUTASOIT', 'XI TKJ2', '', '', { s3: 'ASJ' }, '1'),
  makeRecord('xi2-6', 'XI', '6', 'Christin Novyta Turnip', 'XI TKJ2', '', '', { s3: 'ASJ, AIJ, TWAN, MTK WAJIB, MTK LANJUT, SEJARAH, KIK, JEPANG' }, '8'),
  makeRecord('xi2-7', 'XI', '7', 'ERWIN', 'XI TKJ2', '', '', { s3: 'ASJ, AIJ, MTK WAJIB, MTK LANJUT' }, '4'),
  makeRecord('xi2-8', 'XI', '8', 'INTAN WALIYA', 'XI TKJ2', '', '', { s2: 'INFORMATIKA, KKA', s3: 'ASJ, AIJ' }, '4'),
  makeRecord('xi2-9', 'XI', '9', 'Mikha Wilhelmina Putri Takndare', 'XI TKJ2', '', '', { s3: 'ASJ' }, '1'),
  makeRecord('xi2-10', 'XI', '10', 'MUHAMMAD FAHRI', 'XI TKJ2', '', '', { s3: 'ASJ, AIJ, TWAN, KIK' }, '4'),
  makeRecord('xi2-11', 'XI', '11', 'MUHAMMAD FAIZ HARIANSAL', 'XI TKJ2', '', '', { s3: 'ASJ, AIJ, TWAN, MTK WAJIB, MTK LANJUT, KIK' }, '6'),
  makeRecord('xi2-12', 'XI', '12', 'MUHAMMAD FAREL ARIFIN', 'XI TKJ2', '', '', { s3: 'AIJ' }, '1'),
  makeRecord('xi2-13', 'XI', '13', 'Mutiara Haya Nurjihan', 'XI TKJ2', '', '', { s3: 'ASJ' }, '1'),
  makeRecord('xi2-14', 'XI', '14', 'NABILAH PUTRI DAVINA', 'XI TKJ2', '', '', { s3: 'AIJ' }, '1'),
  makeRecord('xi2-15', 'XI', '15', 'Petrus Benkafstar Nggala', 'XI TKJ2', '', '', { s3: 'ASJ, AIJ' }, '2'),
  makeRecord('xi2-16', 'XI', '16', 'PRAYUDHO KUSUMO NUGROHO', 'XI TKJ2', '', '', { s2: 'INFORMATIKA, KKA', s3: 'ASJ, AIJ, KIK' }, '5'),
  makeRecord('xi2-17', 'XI', '17', 'QKAIRURRAZIQKIN AL KADERI', 'XI TKJ2', '', '', { s3: 'ASJ, AIJ' }, '2'),
  makeRecord('xi2-18', 'XI', '18', 'SARA SHALEHA HARAHAP', 'XI TKJ2', '', '', { s3: 'ASJ' }, '1'),
  makeRecord('xi2-19', 'XI', '19', 'STEVEN BURJU SIANIPAR', 'XI TKJ2', '', '', { s3: 'ASJ' }, '1'),
  makeRecord('xi2-20', 'XI', '20', 'SUZI ANANDA PUTRI', 'XI TKJ2', '', '', { s3: 'ASJ' }, '1'),
  makeRecord('xi2-21', 'XI', '21', 'Taskiyatul Hafizah', 'XI TKJ2', '', '', { s3: 'ASJ, AIJ' }, '2'),

  // XI TKJ3 (8 Siswa)
  makeRecord('xi3-1', 'XI', '', 'ALIF BINTANG PRANATA', 'XI TKJ3', '100', '', { s3: 'AIJ, ASJ' }, '2'),
  makeRecord('xi3-2', 'XI', '', 'CENSIO CAROLUS NADAPDAP', 'XI TKJ3', '1000', 'PERJANJIAN TERAKHIR', { s2: 'INFORMATIKA, KKA', s3: 'PPKN, MTK WAJIB, MTK LANT, AIJ, ASJ, TWAN, SEJARAH, JEPANG' }, '8'),
  makeRecord('xi3-3', 'XI', '', 'DARISWAN IBRAHIM', 'XI TKJ3', '450', 'TIDAK APEL', { s3: 'ASJ' }, '1'),
  makeRecord('xi3-4', 'XI', '', 'Farras Ahmad Fauzan', 'XI TKJ3', '125', 'ADA RENCANA MAU PINDAH', { s2: 'INFORMATIKA', s3: 'AIJ, ASJ, TWAN, SEJARAH, JEPANG' }, '6'),
  makeRecord('xi3-5', 'XI', '', 'Muhammad Arif', 'XI TKJ3', '225', '', { s2: 'INFORMATIKA, KKA', s3: 'MTK WAJIB, MTK LANJ, AIJ, ASJ, TWAN, SEJARAH, BAHASA INDO' }, '10'),
  makeRecord('xi3-6', 'XI', '', 'Muhammad Sakti Dylandwinugraha Abindanie', 'XI TKJ3', '75', '', { s3: 'AIJ, ASJ' }, '2'),
  makeRecord('xi3-7', 'XI', '', 'Puan Maharani Hsb', 'XI TKJ3', '125', '', { s2: 'INFORMATIKA', s3: 'ASJ, MTK LANJT, MTK WAJIB' }, '4'),
  makeRecord('xi3-8', 'XI', '', 'Sigit Priyando', 'XI TKJ3', '600', 'PERJANJIAN TERAKHIR', { s2: 'INFORMATIKA', s3: 'ASJ' }, '2'),

  // XI TKJ4 (15 Siswa)
  makeRecord('xi4-1', 'XI', '1', 'Jihan Aprilia', 'XI TKJ4', '', '', { s3: 'MTK LANJT' }, '1'),
  makeRecord('xi4-2', 'XI', '2', 'MUHAMAD FADHLI', 'XI TKJ4', '', '', { s3: 'TWAN, MTK WAJIB, AIJ, ASJ' }, '4'),
  makeRecord('xi4-3', 'XI', '3', 'Muhamad Rangga Wibowo', 'XI TKJ4', '', '', { s3: 'TWAN, MTK LANJT, JEPANG' }, '3'),
  makeRecord('xi4-4', 'XI', '4', 'MUHAMMAD ARJUNA WIBAWA', 'XI TKJ4', '', '', { s3: 'TWAN, MTK LANJT, JEPANG, MTK WAJIB, BAHASA INDONESIA, AIJ, ASJ' }, '7'),
  makeRecord('xi4-5', 'XI', '5', 'Muhammad Nabil Ramadhan', 'XI TKJ4', '', '', { s3: 'TWAN, MTK LANJT, JEPANG, MTK WAJIB, BAHASA INDONESIA, AIJ, ASJ' }, '7'),
  makeRecord('xi4-6', 'XI', '6', 'Muhammad Taqi Nayani', 'XI TKJ4', '500', '', { s3: 'TWAN, MTK LANJT, JEPANG, MTK WAJIB, BAHASA INDONESIA, AIJ, ASJ' }, '7'),
  makeRecord('xi4-7', 'XI', '7', 'NATHASA GOLDA CASELIA BR SITOMPUL', 'XI TKJ4', '', '', { s3: 'TWAN, MTK LANJT, ASJ' }, '3'),
  makeRecord('xi4-8', 'XI', '8', 'RAFAEL CARLWILSON MANURUNG', 'XI TKJ4', '', '', { s3: 'TWAN, MTK LANJT, JEPANG, MTK WAJIB, BAHASA INDONESIA, AIJ, ASJ' }, '7'),
  makeRecord('xi4-9', 'XI', '9', 'RAMADHAN LUTHFIALDIANSYAH GANI', 'XI TKJ4', '', '', { s3: 'TWAN, MTK LANJT, JEPANG, MTK WAJIB, BAHASA INDONESIA, AIJ, ASJ' }, '7'),
  makeRecord('xi4-10', 'XI', '10', 'Widayu alifano', 'XI TKJ4', '', '', { s3: 'TWAN, MTK LANJT, JEPANG, MTK WAJIB, AIJ, ASJ' }, '6'),
  makeRecord('xi4-11', 'XI', '', 'BINTANG TRIHADI', 'XI TKJ4', '', '', { s3: 'MTK LANJ,' }, '1'),
  makeRecord('xi4-12', 'XI', '', 'SYIFA RAMADHANI ALFITRI', 'XI TKJ4', '', '', { s3: 'MTK LANJ, PPKN' }, '2'),
  makeRecord('xi4-13', 'XI', '', 'ZALIANA FEBRIYANTI', 'XI TKJ4', '', '', { s2: 'INFORMATIKA', s3: 'MTK LANJ, AIJ' }, '3'),
  makeRecord('xi4-14', 'XI', '', 'Jhon Roy Samosir', 'XI TKJ4', '', '', { s2: 'INFORMATIKA, KKA', s3: 'TWAN, JEPANG, MTK WAJIB, BAHASA INDONESIA, AIJ, ASJ' }, '8'),
  makeRecord('xi4-15', 'XI', '', 'Alif Khairul Azzam', 'XI TKJ4', '', '', { s3: 'MTK WAJIB' }, '1'),

  // ==========================================
  // KELAS XII TKJ (23 Siswa - Sumber: Data_Ketuntasan_dan_Poin_Kelas_XII)
  // ==========================================
  // XII TKJ2 (11 Siswa)
  makeRecord('xii2-1', 'XII', '1', 'ANDRA ADITYA', 'XII TKJ2', '', '', { s5: 'MTK Wajib,' }, '1'),
  makeRecord('xii2-2', 'XII', '2', 'BISMI ORIZA', 'XII TKJ2', '', '', { s4: 'ASJ', s5: 'ASJ, MTK Wajib' }, '3'),
  makeRecord('xii2-3', 'XII', '3', 'CANTIKA PUTRI AYU', 'XII TKJ2', '75', '', { s4: 'ASJ', s5: 'ASJ, MTK Wajib' }, '3'),
  makeRecord('xii2-4', 'XII', '4', 'ELIMA ERTATI PASARIBU', 'XII TKJ2', '', '', { s5: 'ASJ' }, '1'),
  makeRecord('xii2-5', 'XII', '5', 'Fadhilah Anindita', 'XII TKJ2', '125', '', { s5: 'MTK Wajib' }, '2'),
  makeRecord('xii2-6', 'XII', '6', 'GAVIN DIHYAN SAPUTRA', 'XII TKJ2', '500', '', { s5: 'ASJ' }, '1'),
  makeRecord('xii2-7', 'XII', '7', 'MEYLISA CAHYANI PUTRI', 'XII TKJ2', '', '', { s5: 'TLJ' }, '1'),
  makeRecord('xii2-8', 'XII', '8', 'SALSABILLAH RAMADHANI', 'XII TKJ2', '', '', { s5: 'MTK Wajib,' }, '1'),
  makeRecord('xii2-9', 'XII', '9', 'SELLY CAHAYA PUTRI', 'XII TKJ2', '', '', { s5: 'ASJ' }, '1'),
  makeRecord('xii2-10', 'XII', '10', 'WELDONE PRATAMA SIAHAAN', 'XII TKJ2', '175', '', { s5: 'ASJ, B. Indonesia' }, '3'),
  makeRecord('xii2-11', 'XII', '11', 'WENDY MEISYA AINUL MARDIYAH', 'XII TKJ2', '60', '', { s5: 'ASJ, TLJ,' }, '2'),

  // XII TKJ3 (12 Siswa)
  makeRecord('xii3-1', 'XII', '1', 'Karina aura maharani', 'XII TKJ3', '525', '', { s4: 'ASJ', s5: 'ASJ, AIJ' }, '3'),
  makeRecord('xii3-2', 'XII', '2', 'MANGGALA FADHIL ELIYANTA', 'XII TKJ3', '', '', { s5: 'ASJ' }, '1'),
  makeRecord('xii3-3', 'XII', '3', 'MUHAMMAD AGHITYA', 'XII TKJ3', '325', '', { s4: 'ASJ', s5: 'ASJ, AIJ' }, '3'),
  makeRecord('xii3-4', 'XII', '4', 'MUHAMMAD FAUZAN ALKHAIRI', 'XII TKJ3', '', '', { s5: 'ASJ' }, '1'),
  makeRecord('xii3-5', 'XII', '5', 'MUHAMMAD ROFIQ AZIZI', 'XII TKJ3', '1150', '', { s3: 'ASJ', s4: 'ASJ', s5: 'ASJ, AIJ, TLJ' }, '5'),
  makeRecord('xii3-6', 'XII', '6', 'NABILA', 'XII TKJ3', '325', '', { s4: 'ASJ', s5: 'ASJ, MTK Wajib' }, '3'),
  makeRecord('xii3-7', 'XII', '7', 'NAYLA CAHAYA PUTRI', 'XII TKJ3', '', '', { s5: 'ASJ' }, '1'),
  makeRecord('xii3-8', 'XII', '8', 'NICKY BRYAN BAKKARA', 'XII TKJ3', '175', '', { s4: 'ASJ', s5: 'ASJ' }, '2'),
  makeRecord('xii3-9', 'XII', '9', 'RATU AULIA KARAENG NGANANG', 'XII TKJ3', '', '', { s5: 'ASJ, MTK Wajib, AIJ, TLJ' }, '4'),
  makeRecord('xii3-10', 'XII', '10', 'SHEVARIANO ALFIANSYAH', 'XII TKJ3', '175', '', { s4: 'ASJ', s5: 'ASJ, AIJ, TLJ' }, '4'),
  makeRecord('xii3-11', 'XII', '11', 'TIARA NUR ANNISA', 'XII TKJ3', '25', '', { s5: 'ASJ, AIJ' }, '2'),
  makeRecord('xii3-12', 'XII', '12', 'TIARLITA OLIVIA PANDIANGAN', 'XII TKJ3', '', '', { s5: 'ASJ, MTK Wajib' }, '2'),
];

export const CLASS_GROUPS: ClassGroup[] = [
  {
    kelas: 'X TKJ1',
    tingkat: 'X',
    sourceFile: 'Data_Ketuntasan_kelas_x_878cfbe4.pdf',
    activeSemesters: ['semester1'],
    students: ALL_STUDENTS.filter((s) => s.kelas === 'X TKJ1'),
  },
  {
    kelas: 'X TKJ2',
    tingkat: 'X',
    sourceFile: 'Data_Ketuntasan_kelas_x_878cfbe4.pdf',
    activeSemesters: ['semester1'],
    students: ALL_STUDENTS.filter((s) => s.kelas === 'X TKJ2'),
  },
  {
    kelas: 'X TKJ3',
    tingkat: 'X',
    sourceFile: 'Data_Ketuntasan_kelas_x_878cfbe4.pdf',
    activeSemesters: ['semester1'],
    students: ALL_STUDENTS.filter((s) => s.kelas === 'X TKJ3'),
  },
  {
    kelas: 'X TKJ4',
    tingkat: 'X',
    sourceFile: 'Data_Ketuntasan_kelas_x_878cfbe4.pdf',
    activeSemesters: ['semester1'],
    students: ALL_STUDENTS.filter((s) => s.kelas === 'X TKJ4'),
  },
  {
    kelas: 'XI TKJ1',
    tingkat: 'XI',
    sourceFile: 'Data_Ketuntasan_kelas_XI_c30ab950.pdf',
    activeSemesters: ['semester1', 'semester2', 'semester3'],
    students: ALL_STUDENTS.filter((s) => s.kelas === 'XI TKJ1'),
  },
  {
    kelas: 'XI TKJ2',
    tingkat: 'XI',
    sourceFile: 'Data_Ketuntasan_kelas_XI_c30ab950.pdf',
    activeSemesters: ['semester1', 'semester2', 'semester3'],
    students: ALL_STUDENTS.filter((s) => s.kelas === 'XI TKJ2'),
  },
  {
    kelas: 'XI TKJ3',
    tingkat: 'XI',
    sourceFile: 'Data_Ketuntasan_kelas_XI_c30ab950.pdf',
    activeSemesters: ['semester1', 'semester2', 'semester3'],
    students: ALL_STUDENTS.filter((s) => s.kelas === 'XI TKJ3'),
  },
  {
    kelas: 'XI TKJ4',
    tingkat: 'XI',
    sourceFile: 'Data_Ketuntasan_kelas_XI_c30ab950.pdf',
    activeSemesters: ['semester1', 'semester2', 'semester3'],
    students: ALL_STUDENTS.filter((s) => s.kelas === 'XI TKJ4'),
  },
  {
    kelas: 'XII TKJ2',
    tingkat: 'XII',
    sourceFile: 'Data_Ketuntasan_dan_Poin_Kelas_XII_62c6f18c.pdf',
    activeSemesters: ['semester1', 'semester2', 'semester3', 'semester4', 'semester5'],
    students: ALL_STUDENTS.filter((s) => s.kelas === 'XII TKJ2'),
  },
  {
    kelas: 'XII TKJ3',
    tingkat: 'XII',
    sourceFile: 'Data_Ketuntasan_dan_Poin_Kelas_XII_62c6f18c.pdf',
    activeSemesters: ['semester1', 'semester2', 'semester3', 'semester4', 'semester5'],
    students: ALL_STUDENTS.filter((s) => s.kelas === 'XII TKJ3'),
  },
];

export interface SlideDefinition {
  id: string;
  index: number;
  type: 'cover' | 'priority' | 'class' | 'rekap';
  title: string;
  subtitle: string;
  kicker: string;
  tingkat?: GradeLevel;
  classGroup?: ClassGroup;
}

export const SLIDES: SlideDefinition[] = [
  {
    id: 'cover',
    index: 1,
    type: 'cover',
    kicker: 'Rapat Evaluasi Akademik & Kesiswaan · TKJ',
    title: 'Ketuntasan Mapel & Rekap Poin Siswa',
    subtitle: 'Penyajian lengkap hasil rapat per kelas untuk Tingkat X, XI, dan XII Teknik Komputer dan Jaringan.',
  },
  {
    id: 'priority',
    index: 2,
    type: 'priority',
    kicker: 'Ringkasan Tindak Lanjut · Poin Tinggi & Catatan Khusus',
    title: 'Daftar Kasus Prioritas & Perjanjian',
    subtitle: 'Siswa dengan akumulasi poin tinggi (≥ 400) atau catatan khusus hasil rapat lintas tingkat.',
  },
  ...CLASS_GROUPS.map((group, idx) => ({
    id: `class-${group.kelas.toLowerCase().replace(/\s+/g, '-')}`,
    index: idx + 3,
    type: 'class' as const,
    kicker: `Data Lengkap Kelas ${group.tingkat} · ${group.students.length} Siswa Tercatat`,
    title: `Kelas ${group.kelas}`,
    subtitle: `Seluruh daftar ketuntasan mata pelajaran remedial dan rekapitulasi poin siswa ${group.kelas}.`,
    tingkat: group.tingkat,
    classGroup: group,
  })),
  {
    id: 'rekap-mapel',
    index: CLASS_GROUPS.length + 3,
    type: 'rekap',
    kicker: 'Analisis Agregat · Sebaran Remedial',
    title: 'Rekapitulasi Mata Pelajaran & Penutup',
    subtitle: 'Distribusi mata pelajaran remedial terbanyak per tingkat serta daftar catatan pembinaan wali kelas.',
  },
];

// Helper to normalize subject names for aggregate statistics (non-destructive: table always shows exact raw string)
export function computeSubjectFrequencies(students: StudentRecord[]): { subject: string; count: number }[] {
  const counts = new Map<string, number>();

  const normalizeToken = (raw: string): string => {
    const cleaned = raw.trim().replace(/,+$/, '').trim();
    if (!cleaned) return '';
    const upper = cleaned.toUpperCase();
    if (upper === 'MTK LANJ' || upper === 'MTK LANJT' || upper === 'MTK LANT' || upper === 'MTK LANJUT') {
      return 'MTK Lanjut';
    }
    if (upper === 'MTK WAJIB') return 'MTK Wajib';
    if (upper === 'MATK') return 'Matematika';
    if (upper === 'INFORMATIKA') return 'Informatika';
    if (upper === 'B. INDONESIA' || upper === 'BAHASA INDONESIA' || upper === 'BAHASA INDO' || upper === 'BINDO') {
      return 'Bahasa Indonesia';
    }
    if (upper === 'PPANCASILA') return 'Pendidikan Pancasila';
    if (upper === 'SEJARAH') return 'Sejarah';
    if (upper === 'JEPANG') return 'Bahasa Jepang';
    if (upper === 'TWA' || upper === 'TWAN') return 'TWA / TWAN';
    if (upper === 'PPKN') return 'PPKN';
    if (upper === 'KKA') return 'KKA';
    if (upper === 'AIJ') return 'AIJ';
    if (upper === 'ASJ') return 'ASJ';
    if (upper === 'KIK') return 'KIK';
    if (upper === 'TLJ') return 'TLJ';
    if (upper === 'TLK') return 'TLK';
    if (upper === 'PIPAS') return 'PIPAS';
    if (upper === 'IPAS') return 'IPAS';
    if (upper === 'DDTJKT') return 'DDTJKT';
    if (upper === 'PAI') return 'PAI';
    if (upper === 'PJOK') return 'PJOK';
    if (upper === 'STEA') return 'STEA';
    return cleaned;
  };

  for (const s of students) {
    const fields = [s.semester1, s.semester2, s.semester3, s.semester4, s.semester5];
    for (const f of fields) {
      if (!f) continue;
      if (f.toLowerCase().includes('selain bahasa inggris')) {
        counts.set('Selain B. Inggris & Sejarah', (counts.get('Selain B. Inggris & Sejarah') ?? 0) + 1);
        continue;
      }
      const tokens = f.split(',');
      for (const t of tokens) {
        const norm = normalizeToken(t);
        if (norm) {
          counts.set(norm, (counts.get(norm) ?? 0) + 1);
        }
      }
    }
  }

  return Array.from(counts.entries())
    .map(([subject, count]) => ({ subject, count }))
    .sort((a, b) => b.count - a.count);
}
