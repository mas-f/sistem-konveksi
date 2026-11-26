export interface BankAccountConfig {
  id: string;
  bankName: string; // BCA, Mandiri, BRI, BNI, BSI, dll.
  accountNumber: string;
  accountHolder: string;
  branch?: string;
  isActive: boolean;
  isDefaultInvoice?: boolean;
}

export interface SystemSettingsConfig {
  company: {
    legalName: string;
    brandName: string;
    tagline: string;
    address: string;
    city: string;
    province: string;
    postalCode: string;
    phone: string;
    whatsapp: string;
    email: string;
    website: string;
    logoUrl?: string;
    stampUrl?: string;
  };
  banks: BankAccountConfig[];
  finance: {
    defaultDpPercent: number;
    defaultCreditTermsDays: number;
    targetProfitMarginPercent: number;
    marketingCommissionPercent: number;
    spkNumberPrefix: string;
    invoiceFooterNote: string;
    autoSyncPnl: boolean;
  };
  hrd: {
    workStartTime: string;
    workEndTime: string;
    overtimeRatePerHour: number;
    latePenaltyAmount: number;
    attendanceGpsRadiusMeters: number;
    officeLatitude: number;
    officeLongitude: number;
  };
  updatedAt?: string;
  updatedBy?: string;
}

export const DEFAULT_SYSTEM_SETTINGS: SystemSettingsConfig = {
  company: {
    legalName: 'PT ARMEY DIGITAMA NUSANTARA',
    brandName: 'ARMEY CUSTOM APPAREL',
    tagline: 'Workshop & Konveksi Apparel Custom Indonesia • Standar SAK EMKM',
    address: 'G-LAND Cilengkrang blok B4 Kel Palasari Kec. Cibiru',
    city: 'Kota Bandung',
    province: 'Jawa Barat',
    postalCode: '40615',
    phone: '0821-2563-3154',
    whatsapp: '6282125633154',
    email: 'finance@armeycustom.com',
    website: 'https://armeycustom.com',
    logoUrl: '',
    stampUrl: '',
  },
  banks: [
    {
      id: 'bank-bca-01',
      bankName: 'BCA',
      accountNumber: '8161177699',
      accountHolder: 'PT ARMEY DIGITAMA NUSANTARA',
      branch: 'KCU Bandung',
      isActive: true,
      isDefaultInvoice: true,
    },
    {
      id: 'bank-mandiri-01',
      bankName: 'MANDIRI',
      accountNumber: '1310019988111',
      accountHolder: 'PT ARMEY DIGITAMA NUSANTARA',
      branch: 'KC Bandung Asia Afrika',
      isActive: true,
      isDefaultInvoice: false,
    },
  ],
  finance: {
    defaultDpPercent: 50,
    defaultCreditTermsDays: 14,
    targetProfitMarginPercent: 20,
    marketingCommissionPercent: 3,
    spkNumberPrefix: 'SPK-',
    invoiceFooterNote: 'Pembayaran dianggap sah setelah dana efektif masuk ke rekening resmi PT ARMEY DIGITAMA NUSANTARA. Konfirmasi transfer ke WhatsApp Finance.',
    autoSyncPnl: true,
  },
  hrd: {
    workStartTime: '08:00',
    workEndTime: '17:00',
    overtimeRatePerHour: 15000,
    latePenaltyAmount: 25000,
    attendanceGpsRadiusMeters: 50,
    officeLatitude: -6.9175,
    officeLongitude: 107.7123,
  },
  updatedAt: new Date().toISOString(),
  updatedBy: 'Sistem Inisial',
};

// Client-side Helper: Ambil Pengaturan dari LocalStorage / Default
export function getSystemSettingsClient(): SystemSettingsConfig {
  if (typeof window === 'undefined') {
    return DEFAULT_SYSTEM_SETTINGS;
  }
  try {
    const raw = localStorage.getItem('armey_system_settings');
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_SYSTEM_SETTINGS,
        ...parsed,
        company: { ...DEFAULT_SYSTEM_SETTINGS.company, ...(parsed.company || {}) },
        banks: Array.isArray(parsed.banks) && parsed.banks.length > 0 ? parsed.banks : DEFAULT_SYSTEM_SETTINGS.banks,
        finance: { ...DEFAULT_SYSTEM_SETTINGS.finance, ...(parsed.finance || {}) },
        hrd: { ...DEFAULT_SYSTEM_SETTINGS.hrd, ...(parsed.hrd || {}) },
      };
    }
  } catch (e) {
    console.warn('Gagal membaca armey_system_settings lokal:', e);
  }
  return DEFAULT_SYSTEM_SETTINGS;
}

// Client-side Helper: Simpan Pengaturan ke LocalStorage & Server
export async function saveSystemSettingsClient(settings: SystemSettingsConfig, updatedBy: string = 'Admin'): Promise<boolean> {
  const payload: SystemSettingsConfig = {
    ...settings,
    updatedAt: new Date().toISOString(),
    updatedBy,
  };

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('armey_system_settings', JSON.stringify(payload));
      // Trigger reactive custom event across windows/tabs
      window.dispatchEvent(new CustomEvent('armey_settings_updated', { detail: payload }));
    } catch (e) {
      console.warn('Gagal menyimpan armey_system_settings ke localStorage:', e);
    }
  }

  try {
    const res = await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch (err) {
    console.warn('Gagal menyimpan armey_system_settings ke API server:', err);
    return false;
  }
}
