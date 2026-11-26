import { UserRole } from '@/lib/types';

export interface ArmeyOfficialEmployee {
  id: string;               // e.g. "ARM-EMP-001"
  fullName: string;         // e.g. "Andi Pratama, S.T."
  address: string;          // Alamat Lengkap Domisili / KTP
  nik: string;              // NIK 16 Digit
  joinDate: string;         // Tanggal Masuk (YYYY-MM-DD)
  contractDuration: string; // Masa Kontrak (e.g. "PKWTT (Karyawan Tetap)", "1 Tahun (s/d 31 Des 2026)")
  bankName: string;         // Nama Bank (BCA, Mandiri, BRI, BSI)
  bankAccount: string;      // Nomor Rekening
  bankHolder: string;       // Nama Pemilik Rekening
  position: string;         // Nama Jabatan Resmi
  division: UserRole;       // Divisi / Role ERP
  username: string;         // Username Login ERP
  password: string;         // Password Login ERP
  status: 'AKTIF' | 'CUTI' | 'NONAKTIF';
  phone: string;
  email: string;
  avatar: string;
  emergencyContact?: string;
  baseSalary: number;       // Gaji Pokok
  salaryType?: 'BULANAN' | 'HARIAN' | 'BORONGAN'; // Tipe Gaji: Bulanan / Harian / Borongan
  employmentStatus?: 'TETAP' | 'PKWT' | 'BURUH_LEPAS' | string; // Karyawan Tetap / PKWT / Buruh Lepas
  isDaily?: boolean;        // Apakah hitungan gaji harian (e.g. Konten)
  dailyRate?: number;       // Tarif harian
  mealAllowancePerDay: number; // Uang makan per hari (default: Rp 8.500)
  enrolledFaceUrl?: string; // Biometrik Wajah Terdaftar untuk Absensi Vermuk
  webauthnCredentialId?: string; // ID Kredensial Sidik Jari / Touch ID WebAuthn
  webauthnPublicKey?: string; // Public Key WebAuthn
}

// Master Admin Owner (Satu-satunya akun default agar pemilik selalu dapat login ke ERP & mendaftarkan staf baru)
// Master Admin Owner & Staf 9 Divisi Resmi ARMEY CUSTOM ERP
export const INITIAL_OFFICIAL_EMPLOYEES: ArmeyOfficialEmployee[] = [
  {
    id: 'ARM-EMP-001',
    fullName: 'Ardiansyah Saputra, S.E (Direktur Utama)',
    address: 'G-LAND Cilengkrang blok B4 Kel Palasari Kec. Cibiru Kota Bandung',
    nik: '3217152609010002',
    joinDate: '2026-01-01',
    contractDuration: 'Founder / Direksi Tetap',
    bankName: 'BCA',
    bankAccount: '8090407105',
    bankHolder: 'Ardiansyah Saputra',
    position: 'Owner & Direktur Utama ARMEY CUSTOM (CEO)',
    division: 'owner',
    username: 'owner_armey',
    password: 'ceo2026password',
    status: 'AKTIF',
    phone: '0821-2563-3154',
    email: 'ceo@armeycustom.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    emergencyContact: '0812-9988-7700 (Ibu Direktur)',
    baseSalary: 4800000,
    mealAllowancePerDay: 8500,
    enrolledFaceUrl: '',
  },
  {
    id: 'ARM-EMP-002',
    fullName: 'Fariz Arsy',
    address: 'Rancapanggung',
    nik: '373839393937378',
    joinDate: '2026-10-02',
    contractDuration: '1 Tahun (PKWT)',
    bankName: 'BRI',
    bankAccount: '411601031400531',
    bankHolder: 'Fariz Arsy',
    position: 'Desain Grafis',
    division: 'desain',
    username: 'desain_armey',
    password: 'corel010203!',
    status: 'AKTIF',
    phone: '',
    email: '',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    baseSalary: 2500000,
    mealAllowancePerDay: 8500,
    isDaily: false,
    dailyRate: 85000,
    enrolledFaceUrl: '',
  },
  {
    id: 'ARM-EMP-364746',
    fullName: 'Dinda Andani, SE',
    address: 'Kp Mekar sari 005/004 Kec Kadungpra Kota Garut',
    nik: '3205105608020003',
    joinDate: '2026-10-02',
    contractDuration: '1 Tahun (PKWT)',
    bankName: 'BCA',
    bankAccount: '2833449761',
    bankHolder: 'Dinda Andani',
    position: 'Admin & Keuangan',
    division: 'admin',
    username: 'admin_armey',
    password: 'minmey010203!',
    status: 'AKTIF',
    phone: '',
    email: '',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    baseSalary: 1500000,
    mealAllowancePerDay: 8500,
    isDaily: false,
    dailyRate: 85000,
    enrolledFaceUrl: '',
  },
  {
    id: 'ARM-EMP-243354',
    fullName: 'Faisal Akbar',
    address: 'Cililin KBB',
    nik: '3215273937623293',
    joinDate: '2026-10-02',
    contractDuration: '1 Tahun (PKWT)',
    bankName: 'BCA',
    bankAccount: '2780842124',
    bankHolder: 'Faisal Akbar',
    position: 'Purchasing & Shipping',
    division: 'purchasing',
    username: 'purchasing_armey',
    password: 'bahan010203!',
    status: 'AKTIF',
    phone: '',
    email: '',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    baseSalary: 1800000,
    mealAllowancePerDay: 8500,
    isDaily: false,
    dailyRate: 85000,
    enrolledFaceUrl: '',
  },
  {
    id: 'ARM-EMP-766418',
    fullName: 'Muhammad Lutfhi Fauzan',
    address: 'Kp Sinagar 001/014 Bojong Karang tengah Cianjur',
    nik: '3275072310010007',
    joinDate: '2026-10-02',
    contractDuration: '1 Tahun (PKWT)',
    bankName: 'BCA',
    bankAccount: '5681051377',
    bankHolder: 'Muhammad Lutfhi Fauzan',
    position: 'Kepala Produksi',
    division: 'produksi',
    username: 'produksi_armey',
    password: 'deadline010203!',
    status: 'AKTIF',
    phone: '',
    email: '',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    baseSalary: 2500000,
    mealAllowancePerDay: 8500,
    isDaily: false,
    dailyRate: 85000,
    enrolledFaceUrl: '',
  },
  {
    id: 'ARM-EMP-084272',
    fullName: 'Sandi Pamungkas S.I.Kom',
    address: 'RONGGA KAB BANDUNG BARAT',
    nik: '2137936923620320',
    joinDate: '2026-10-02',
    contractDuration: '1 Tahun (PKWT)',
    bankName: 'Mandiri',
    bankAccount: '1300020943596',
    bankHolder: 'Sandi Pamungkas',
    position: 'Digital Marketing',
    division: 'marketing',
    username: 'digital_armey',
    password: 'ads010203!',
    status: 'AKTIF',
    phone: '0813-9977-166',
    email: 'armeycustom@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    baseSalary: 1000000,
    mealAllowancePerDay: 8500,
    isDaily: false,
    dailyRate: 85000,
    enrolledFaceUrl: '',
  },
  {
    id: 'ARM-EMP-947829',
    fullName: 'Rapi Adriansyah, S.Sos',
    address: 'KP SUKAMANIS RT/RW 002/007 BUNGBULANG GARUT',
    nik: '3205312012030003',
    joinDate: '2026-10-02',
    contractDuration: '1 Tahun (PKWT)',
    bankName: 'BCA',
    bankAccount: '2833299603',
    bankHolder: 'Rapi Adriansyah',
    position: 'Marketing',
    division: 'marketing',
    username: 'marketing_armey',
    password: 'cuan010203!',
    status: 'AKTIF',
    phone: '0831-7310-3143',
    email: 'armeycustom@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    baseSalary: 2500000,
    mealAllowancePerDay: 8500,
    isDaily: false,
    dailyRate: 85000,
    enrolledFaceUrl: '',
  },
  {
    id: 'ARM-EMP-198317',
    fullName: 'Siti Lizami',
    address: 'CIJENUK KBB',
    nik: '3469462398634036',
    joinDate: '2026-10-02',
    contractDuration: '1 Tahun (PKWT)',
    bankName: 'SEABANK',
    bankAccount: '901606456488',
    bankHolder: 'Siti Lizami',
    position: 'Konten Creator (Model)',
    division: 'content',
    username: 'model_armey',
    password: 'ambasador010203!',
    status: 'AKTIF',
    phone: '',
    email: '',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    baseSalary: 85000,
    mealAllowancePerDay: 8500,
    isDaily: false,
    dailyRate: 85000,
    enrolledFaceUrl: '',
  },
  {
    id: 'ARM-EMP-032656',
    fullName: 'Mufti Ali Alqorni',
    address: 'Kp bojongranca cijenuk rancapnggung KBB',
    nik: '32171201046008',
    joinDate: '2026-10-02',
    contractDuration: '1 Tahun (PKWT)',
    bankName: 'SEABANK',
    bankAccount: '901889303233',
    bankHolder: 'Mufti Ali Alqorni',
    position: 'Konten Creator (Editor)',
    division: 'content',
    username: 'editor_armey',
    password: 'capcut010203!',
    status: 'AKTIF',
    phone: '',
    email: '',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    baseSalary: 85000,
    mealAllowancePerDay: 8500,
    isDaily: false,
    dailyRate: 85000,
    enrolledFaceUrl: '',
  },
  {
    id: 'ARM-EMP-892177',
    fullName: 'Pak Engkas',
    address: 'Cikajang, Garut',
    nik: '3212675382372929',
    joinDate: '2026-11-06',
    contractDuration: '1 Tahun (PKWT)',
    bankName: 'SEABANK',
    bankAccount: '901416742966',
    bankHolder: 'ENGKAS',
    position: 'Cutting & Jahit',
    division: 'produksi',
    username: 'jahit_armey',
    password: 'engkas010203!',
    status: 'AKTIF',
    phone: '082118968023',
    email: '',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    baseSalary: 0,
    salaryType: 'BORONGAN',
    employmentStatus: 'PKWT',
    mealAllowancePerDay: 8000,
    isDaily: false,
    enrolledFaceUrl: '',
  },
  {
    id: 'ARM-EMP-451730',
    fullName: 'Khalih',
    address: 'Cikajang, Garut',
    nik: '23720372033232',
    joinDate: '2026-11-04',
    contractDuration: 'PKWT (1 Tahun)',
    bankName: 'BCA',
    bankAccount: '5y474',
    bankHolder: 'KHALIH',
    position: 'Penjahit',
    division: 'jahit',
    username: 'd3r',
    password: 'armey2026',
    status: 'AKTIF',
    phone: '082839030302',
    email: '',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
    baseSalary: 0,
    salaryType: 'BORONGAN',
    employmentStatus: 'PKWT',
    mealAllowancePerDay: 50000,
    isDaily: false,
    enrolledFaceUrl: '',
  },
];

const STORAGE_KEY = 'armey_official_employees_v9';
const LOGGED_IN_KEY = 'armey_current_logged_in_user_v9';
const EMPLOYEE_SERVER_SYNCED_KEY = 'armey_employees_server_synced_v1';
let lastLocalSaveTime = 0;
let hasSyncedEmployeesInMemory = false;

export function markEmployeeServerSynced(): void {
  hasSyncedEmployeesInMemory = true;
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.setItem(EMPLOYEE_SERVER_SYNCED_KEY, '1');
    } catch {}
  }
}

export function hasCompletedEmployeeServerSync(): boolean {
  if (hasSyncedEmployeesInMemory) return true;
  if (typeof window !== 'undefined') {
    try {
      return sessionStorage.getItem(EMPLOYEE_SERVER_SYNCED_KEY) === '1';
    } catch {}
  }
  return false;
}

/**
 * Penyimpanan Quota-Safe ke LocalStorage:
 * Mencegah QuotaExceededError (5MB limit) jika terdapat string base64 gambar besar
 */
export function safeSaveToLocalStorage(key: string, data: any) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn('LocalStorage QuotaExceeded, membersihkan foto base64 berukuran raksasa (>1.5MB)...', e);
    try {
      const stripped = Array.isArray(data)
        ? data.map((item: any) => ({
            ...item,
            // Hanya ganti jika foto lebih dari 1.5MB (> 1,500,000 karakter)
            avatar: (typeof item.avatar === 'string' && item.avatar.length > 1500000)
              ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80'
              : item.avatar,
            enrolledFaceUrl: (typeof item.enrolledFaceUrl === 'string' && item.enrolledFaceUrl.length > 1500000)
              ? ''
              : item.enrolledFaceUrl,
          }))
        : data;
      localStorage.setItem(key, JSON.stringify(stripped));
    } catch (e2) {
      console.error('Safe save fallback gagal:', e2);
    }
  }
}

export const isRealEnrolledFace = (url?: string): boolean => {
  return Boolean(url && typeof url === 'string' && url.trim() !== '' && !url.includes('unsplash.com'));
};

export function getOfficialEmployees(): ArmeyOfficialEmployee[] {
  if (typeof window === 'undefined') return INITIAL_OFFICIAL_EMPLOYEES;
  try {
    // Bersihkan cache lama versi dummy (v1 s/d v8) agar tidak mengotori penyimpanan lokal di HP/PC
    ['armey_official_employees_v1', 'armey_official_employees_v2', 'armey_official_employees_v3', 
     'armey_official_employees_v4', 'armey_official_employees_v5', 'armey_official_employees_v6', 
     'armey_official_employees_v7', 'armey_official_employees_v8'].forEach((oldKey) => {
      try { localStorage.removeItem(oldKey); } catch {}
    });

    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== null) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const valid = parsed.filter((item): item is ArmeyOfficialEmployee => 
            Boolean(item && typeof item === 'object' && item.id && item.division && (item.fullName || (item as any).name))
          );
          // Pastikan akun master owner selalu ada
          if (!valid.some((e) => e.division === 'owner')) {
            valid.unshift(INITIAL_OFFICIAL_EMPLOYEES[0]);
          }
          // Pastikan semua 9 akun resmi dari INITIAL_OFFICIAL_EMPLOYEES selalu tersedia
          let hasMissing = false;
          INITIAL_OFFICIAL_EMPLOYEES.forEach((initEmp) => {
            if (!valid.some((v) => v.id === initEmp.id || (v.division === initEmp.division && v.username === initEmp.username))) {
              valid.push(initEmp);
              hasMissing = true;
            }
          });

          // PERMANEN BIOMETRIK: Bersihkan dummy unsplash & pulihkan data wajah master dari backup
          valid.forEach((emp) => {
            if (emp.enrolledFaceUrl && emp.enrolledFaceUrl.includes('unsplash.com')) {
              emp.enrolledFaceUrl = '';
            }
            const backupFace = localStorage.getItem('armey_enrolled_face_' + emp.id);
            if (!isRealEnrolledFace(emp.enrolledFaceUrl) && isRealEnrolledFace(backupFace || '')) {
              emp.enrolledFaceUrl = backupFace!;
            } else if (isRealEnrolledFace(emp.enrolledFaceUrl) && emp.enrolledFaceUrl) {
              try { localStorage.setItem('armey_enrolled_face_' + emp.id, emp.enrolledFaceUrl); } catch {}
            }
          });

          if (hasMissing) {
            safeSaveToLocalStorage(STORAGE_KEY, valid);
          }
          return valid;
        }
      } catch {}
    }

    // Jika belum ada data v9, inisialisasi default seluruh 9 staf resmi
    const list: ArmeyOfficialEmployee[] = [...INITIAL_OFFICIAL_EMPLOYEES];
    // Pulihkan dari backup biometrik jika ada
    list.forEach((emp) => {
      const backupFace = localStorage.getItem('armey_enrolled_face_' + emp.id);
      if (isRealEnrolledFace(backupFace || '')) {
        emp.enrolledFaceUrl = backupFace!;
      }
    });
    safeSaveToLocalStorage(STORAGE_KEY, list);
    return list;
  } catch {
    return INITIAL_OFFICIAL_EMPLOYEES;
  }
}

export function resetOfficialEmployeesToFresh(): ArmeyOfficialEmployee[] {
  lastLocalSaveTime = Date.now();
  const freshList: ArmeyOfficialEmployee[] = [...INITIAL_OFFICIAL_EMPLOYEES];
  if (typeof window !== 'undefined') {
    try {
      safeSaveToLocalStorage(STORAGE_KEY, freshList);
      window.dispatchEvent(new Event('armey-employees-updated'));
      window.dispatchEvent(new Event('storage'));
      // Reset juga di server cloud pusat
      fetch('/api/employees', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employees: freshList, overrideAll: true })
      }).catch(() => {});
    } catch {}
  }
  return freshList;
}

export async function saveOfficialEmployees(employees: ArmeyOfficialEmployee[]): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  lastLocalSaveTime = Date.now();

  // Pastikan akun master owner tidak pernah hilang
  let toSave = [...employees];
  if (!toSave.some((e) => e.division === 'owner')) {
    toSave = [INITIAL_OFFICIAL_EMPLOYEES[0], ...toSave];
  }

  try {
    safeSaveToLocalStorage(STORAGE_KEY, toSave);
    window.dispatchEvent(new Event('armey-employees-updated'));
    window.dispatchEvent(new Event('storage'));
  } catch (err) {
    console.error('Failed to save official employees:', err);
  }

  // Kirim secara instan ke server cloud pusat agar semua perangkat (HP & PC) langsung terupdate
  try {
    const res = await fetch('/api/employees', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ employees: toSave, overrideAll: true }),
    });
    if (res.ok) {
      console.log('[Sync] Data karyawan berhasil disinkronkan ke server cloud!');
      return true;
    }
  } catch (err) {
    console.warn('[Sync] Gagal kirim karyawan ke server (offline?):', err);
  }
  return false;
}

export async function deleteOfficialEmployee(empId: string): Promise<ArmeyOfficialEmployee[]> {
  lastLocalSaveTime = Date.now();
  const current = getOfficialEmployees();
  // Cegah menghapus owner
  const toSave = current.filter((e) => e.id !== empId || e.division === 'owner');

  if (typeof window !== 'undefined') {
    try {
      safeSaveToLocalStorage(STORAGE_KEY, toSave);
      window.dispatchEvent(new Event('armey-employees-updated'));
      window.dispatchEvent(new Event('storage'));
    } catch {}

    try {
      await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employees: toSave, overrideAll: true }),
      });
    } catch (err) {
      console.warn('[Sync] Gagal hapus karyawan di server:', err);
    }
  }

  return toSave;
}

let isSyncing = false;

/**
 * Sinkronisasi Data Karyawan dari Server Cloud ke Perangkat Lokal (HP / PC)
 * Menggunakan Smart Merge dua arah agar data yang baru diinput di HP atau PC tidak pernah hilang
 */
export async function syncOfficialEmployeesFromServer(): Promise<ArmeyOfficialEmployee[]> {
  if (typeof window === 'undefined') return INITIAL_OFFICIAL_EMPLOYEES;
  if (isSyncing) return getOfficialEmployees();

  // Proteksi race condition: jika baru saja menyimpan data secara lokal dalam 15 detik terakhir,
  // jangan timpa dari GET background polling
  if (Date.now() - lastLocalSaveTime < 15000) {
    return getOfficialEmployees();
  }

  try {
    isSyncing = true;
    const res = await fetch(`/api/employees?t=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        'Pragma': 'no-cache',
      },
    });

    if (res.ok) {
      const result = await res.json();
      if (result.success && Array.isArray(result.data) && result.data.length > 0) {
        const serverList: ArmeyOfficialEmployee[] = result.data;
        const localList = getOfficialEmployees();

        // 1. SMART MERGE: Cek apakah ada data lokal yang belum ada di server (misal baru diinput)
        const localOnlyEmployees = localList.filter(
          (loc) => loc.id && loc.division !== 'owner' && !serverList.some((srv) => srv.id === loc.id)
        );

        let mergedList = [...serverList];
        if (localOnlyEmployees.length > 0) {
          // JANGAN PERNAH HAPUS KARYAWAN LOKAL! Masukkan ke daftar gabungan
          mergedList = [...localOnlyEmployees, ...serverList];
          // Kirim segera ke server agar server juga menyimpan karyawan yang baru diinput ini
          fetch('/api/employees', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ employees: mergedList, overrideAll: true }),
          }).catch(() => {});
        }

        // 2. AVATAR & BIOMETRICS PERSISTENCE:
        // Jika staf telah mengganti foto profil atau mendaftarkan wajah biometrik (enrolledFaceUrl),
        // pastikan data tersebut selalu dipertahankan dan tidak pernah hilang/tertimpa
        mergedList = mergedList.map((srvEmp) => {
          const locEmp = localList.find((l) => l.id === srvEmp.id);
          if (!locEmp) return srvEmp;
          
          let updatedSrvEmp = { ...srvEmp };

          const locHasCustomAvatar = locEmp.avatar && !locEmp.avatar.includes('unsplash.com');
          const srvHasCustomAvatar = srvEmp.avatar && !srvEmp.avatar.includes('unsplash.com');

          if (locHasCustomAvatar && !srvHasCustomAvatar) {
            updatedSrvEmp.avatar = locEmp.avatar;
            fetch('/api/employees', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ employee: { id: locEmp.id, avatar: locEmp.avatar } }),
            }).catch(() => {});
          }

          // Proteksi Biometrik Wajah:
          // Pastikan wajah asli biometrik (!unsplash.com) selalu permanen dan tidak tertimpa
          const locBackupFace = typeof window !== 'undefined' ? localStorage.getItem('armey_enrolled_face_' + srvEmp.id) : null;
          const locEffectiveFace = isRealEnrolledFace(locEmp.enrolledFaceUrl)
            ? locEmp.enrolledFaceUrl
            : (isRealEnrolledFace(locBackupFace || '') ? locBackupFace! : '');
          const srvEffectiveFace = isRealEnrolledFace(srvEmp.enrolledFaceUrl)
            ? srvEmp.enrolledFaceUrl
            : '';

          if (locEffectiveFace && !srvEffectiveFace) {
            updatedSrvEmp.enrolledFaceUrl = locEffectiveFace;
            try { localStorage.setItem('armey_enrolled_face_' + srvEmp.id, locEffectiveFace); } catch {}
            fetch('/api/employees', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ employee: { id: locEmp.id, enrolledFaceUrl: locEffectiveFace } }),
            }).catch(() => {});
          } else if (srvEffectiveFace) {
            updatedSrvEmp.enrolledFaceUrl = srvEffectiveFace;
            try { localStorage.setItem('armey_enrolled_face_' + srvEmp.id, srvEffectiveFace); } catch {}
          } else {
            updatedSrvEmp.enrolledFaceUrl = '';
          }

          return updatedSrvEmp;
        });

        // Pastikan Master Owner selalu ada di urutan teratas/tercatat
        if (!mergedList.some((e) => e.division === 'owner')) {
          mergedList.unshift(INITIAL_OFFICIAL_EMPLOYEES[0]);
        }

        // Pastikan semua 9 akun resmi dari INITIAL_OFFICIAL_EMPLOYEES selalu ada
        INITIAL_OFFICIAL_EMPLOYEES.forEach((initEmp) => {
          if (!mergedList.some((v) => v.id === initEmp.id || (v.division === initEmp.division && v.username === initEmp.username))) {
            mergedList.push(initEmp);
          }
        });

        const mergedStr = JSON.stringify(mergedList);
        const currentLocalStr = localStorage.getItem(STORAGE_KEY) || '';

        // Terapkan jika ada data baru / perbedaan
        if (mergedStr !== currentLocalStr) {
          safeSaveToLocalStorage(STORAGE_KEY, mergedList);
          window.dispatchEvent(new Event('armey-employees-updated'));
          window.dispatchEvent(new Event('storage'));
          console.log('[Sync] Sinkronisasi karyawan & foto profil sukses!');
        }
        markEmployeeServerSynced();
        return mergedList;
      }
    }
  } catch (err) {
    // Offline / kendala jaringan - tetap gunakan data lokal
  } finally {
    isSyncing = false;
  }

  return getOfficialEmployees();
}

/**
 * Memulai Real-Time Polling & Event Listener untuk Sinkronisasi Otomatis Antar-Perangkat (HP & PC)
 */
export function startRealtimeEmployeeSync(intervalMs = 3000): () => void {
  if (typeof window === 'undefined') return () => {};

  // 1. Sinkronisasi instan saat pertama dijalankan
  syncOfficialEmployeesFromServer();

  // 2. Interval polling berkala (setiap 3 detik)
  const timer = setInterval(() => {
    syncOfficialEmployeesFromServer();
  }, intervalMs);

  // 3. Listener instan saat user membuka tab / unlock layar HP / kembali ke browser
  const handleVisibility = () => {
    if (!document.hidden) {
      syncOfficialEmployeesFromServer();
    }
  };

  const handleFocus = () => {
    syncOfficialEmployeesFromServer();
  };

  const handleOnline = () => {
    syncOfficialEmployeesFromServer();
  };

  window.addEventListener('focus', handleFocus);
  document.addEventListener('visibilitychange', handleVisibility);
  window.addEventListener('online', handleOnline);

  return () => {
    clearInterval(timer);
    window.removeEventListener('focus', handleFocus);
    document.removeEventListener('visibilitychange', handleVisibility);
    window.removeEventListener('online', handleOnline);
  };
}

export function updateEmployeeBiometrics(empId: string, faceDataUrl: string) {
  if (typeof window !== 'undefined' && faceDataUrl && !faceDataUrl.includes('unsplash.com')) {
    try {
      localStorage.setItem('armey_enrolled_face_' + empId, faceDataUrl);
    } catch (e) {
      console.warn('Gagal backup enrolled face:', e);
    }
  }
  const employees = getOfficialEmployees();
  const updated = employees.map((e) => {
    if (e.id === empId) {
      return { ...e, enrolledFaceUrl: faceDataUrl };
    }
    return e;
  });
  saveOfficialEmployees(updated);
  return updated;
}

export function updateEmployeeFingerprint(empId: string, credentialId: string, publicKey?: string) {
  const employees = getOfficialEmployees();
  const updated = employees.map((e) => {
    if (e.id === empId) {
      return { ...e, webauthnCredentialId: credentialId, webauthnPublicKey: publicKey };
    }
    return e;
  });
  saveOfficialEmployees(updated);
  return updated;
}

export function updateEmployeeSalary(empId: string, newBaseSalary: number, newMealAllowance: number = 8500, dailyRate?: number) {
  const employees = getOfficialEmployees();
  const updated = employees.map((e) => {
    if (e.id === empId) {
      return { 
        ...e, 
        baseSalary: newBaseSalary, 
        mealAllowancePerDay: newMealAllowance,
        ...(dailyRate !== undefined ? { dailyRate, isDaily: true } : {})
      };
    }
    return e;
  });
  saveOfficialEmployees(updated);
  return updated;
}

export async function updateEmployeeAvatar(empId: string, newAvatarUrl: string): Promise<ArmeyOfficialEmployee[]> {
  lastLocalSaveTime = Date.now();
  const employees = getOfficialEmployees();
  const updated = employees.map((e) => {
    if (e.id === empId) {
      return { ...e, avatar: newAvatarUrl };
    }
    return e;
  });

  // 1. Simpan segera secara lokal (Quota-Safe)
  safeSaveToLocalStorage(STORAGE_KEY, updated);
  window.dispatchEvent(new Event('armey-employees-updated'));
  window.dispatchEvent(new Event('storage'));

  // 2. Jika yang diupdate adalah user yang sedang aktif login, perbarui juga sesi login
  try {
    const current = getCurrentLoggedInEmployee();
    if (current && current.id === empId) {
      setCurrentLoggedInEmployee({ ...current, avatar: newAvatarUrl });
    }
  } catch {}

  // 3. Simpan langsung ke server cloud pusat secara instan
  try {
    const res = await fetch('/api/employees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ employee: { id: empId, avatar: newAvatarUrl } }),
    });
    if (res.ok) {
      console.log(`[Avatar] Foto profil ${empId} berhasil disimpan permanen di cloud server!`);
    }
  } catch (err) {
    console.warn('[Avatar] Gagal kirim foto profil ke server:', err);
  }

  // 4. Pastikan sinkronisasi menyeluruh ke server
  saveOfficialEmployees(updated).catch(() => {});

  return updated;
}

export function getCurrentLoggedInEmployee(roleFallback?: UserRole): ArmeyOfficialEmployee {
  if (typeof window === 'undefined') return INITIAL_OFFICIAL_EMPLOYEES[0];
  const all = getOfficialEmployees();

  try {
    // Bersihkan sesi lama versi dummy
    ['armey_current_logged_in_user_v1', 'armey_current_logged_in_user_v2', 'armey_current_logged_in_user_v3',
     'armey_current_logged_in_user_v4', 'armey_current_logged_in_user_v5', 'armey_current_logged_in_user_v6',
     'armey_current_logged_in_user_v7', 'armey_current_logged_in_user_v8'].forEach((k) => {
      try { localStorage.removeItem(k); } catch {}
    });

    const raw = localStorage.getItem(LOGGED_IN_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.id) {
        const matched = all.find((e) => e.id === parsed.id || e.username === parsed.username);
        if (matched) {
          return matched;
        }
      }
    }
  } catch {}

  if (roleFallback) {
    const match = all.find((e) => e && e.division === roleFallback);
    if (match) return match;
  }
  return all[0] || INITIAL_OFFICIAL_EMPLOYEES[0];
}

export function setCurrentLoggedInEmployee(employee: ArmeyOfficialEmployee) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOGGED_IN_KEY, JSON.stringify(employee));
  } catch (err) {
    console.error('Failed to set current logged in user:', err);
  }
}

export function clearCurrentLoggedInEmployee() {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(LOGGED_IN_KEY);
    localStorage.removeItem('armey_is_user_authenticated');
  } catch (err) {
    console.error('Failed to logout user:', err);
  }
}
