'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  Shirt,
  ShoppingBag, 
  Boxes, 
  Wallet, 
  Users, 
  TrendingUp, 
  Share2, 
  GitMerge, 
  Sparkles, 
  Camera, 
  FileText, 
  ChevronDown, 
  ChevronRight, 
  Bot, 
  Database, 
  DollarSign, 
  Clock, 
  Receipt, 
  Award, 
  Target, 
  QrCode, 
  User,
  UserCheck, 
  Calendar, 
  Palette, 
  Video, 
  MessageSquare, 
  Calculator, 
  Handshake, 
  Truck, 
  Scissors, 
  PanelLeftClose, 
  Compass, 
  Building2, 
  BellRing, 
  ClipboardList, 
  Cpu, 
  UserPlus, 
  Smartphone, 
  Radio, 
  Table, 
  X, 
  LogOut, 
  Menu, 
  Globe, 
  Send,
  Search,
  ExternalLink,
  Tag,
  Scale,
  Settings
} from 'lucide-react';
import { UserRole } from '@/lib/types';
import { ArmeyAppLogo } from '@/components/common/ArmeyAppLogo';
import { syncEngine } from '@/lib/syncEngine';

export type ActiveTab = 
  | 'dashboard'
  | 'relay'
  | 'web_analytics'
  | 'wa_blast'
  | 'vision_mission'
  | 'meeting_schedule'
  | 'armey_branches'
  | 'daily_activity'
  | 'production'
  | 'production_schedule'
  | 'production_calendar'
  | 'design_studio'
  | 'tracking'
  | 'orders'
  | 'inventory'
  | 'mitra_produksi'
  | 'mitra_supplier'
  | 'finance'
  | 'finance_pnl'
  | 'hr_employees'
  | 'hr_payroll'
  | 'hrd_kpi'
  | 'hr_recruitment'
  | 'employee_calendar'
  | 'marketing'
  | 'content_creator'
  | 'reseller'
  | 'armey_ai'
  | 'customer_database'
  | 'feedback_center'
  | 'finance_cashflow'
  | 'finance_accounting'
  | 'finance_neraca'
  | 'finance_neraca_saldo'
  | 'finance_utang_piutang'
  | 'finance_spk_costing'
  | 'finance_aset_tetap'
  | 'finance_invoice'
  | 'hr_overtime'
  | 'hr_reimburse'
  | 'hr_kasbon'
  | 'hr_attendance'
  | 'enterprise_workflows'
  | 'field_radar'
  | 'marketing_canvassing'
  | 'tabel_produk'
  | 'system_settings'
  | 'sponsorship_proposals'
  | 'bardi_cctv'
  | 'owner_commission'
  | 'purchasing_expenses'
  | 'ruang_produksi';

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  currentRole: UserRole;
  pendingRelayCount?: number;
  onOpenAttendance?: () => void;
  onOpenSedekah?: () => void;
  onOpenBarcodeScanner?: () => void;
  onOpenFabricCalc?: () => void;
  onOpenMasterData?: () => void;
  onOpenSuratJalan?: () => void;
  onOpenReceiptOcr?: () => void;
  onOpenShippingLabel?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
  onLogout?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange: rawOnTabChange,
  currentRole,
  pendingRelayCount = 0,
  onOpenAttendance,
  onOpenSedekah,
  onOpenBarcodeScanner,
  onOpenFabricCalc,
  onOpenMasterData,
  onOpenSuratJalan,
  onOpenReceiptOcr,
  onOpenShippingLabel,
  isCollapsed = false,
  onToggleCollapse,
  isMobileOpen = false,
  onCloseMobile,
  onLogout,
}) => {
  const onTabChange = (tab: ActiveTab) => {
    rawOnTabChange(tab);
    if (onCloseMobile) onCloseMobile();
  };

  // Quick Search Filter State
  const [searchQuery, setSearchQuery] = useState('');

  // Accordion State untuk Setiap Grup Menu
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    operational: true,
    owner: false,
    production: true,
    marketing: true,
    finance: false,
    hr: false,
    informationBoard: false,
    employeeRequests: false,
    partners: false,
    purchasingLogistics: false,
    selfService: false,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Otomatis buka accordion jika tab aktif berada di dalam grup terkait
  useEffect(() => {
    if (['bardi_cctv', 'armey_ai', 'owner_commission', 'field_radar', 'customer_database'].includes(activeTab)) {
      setOpenSections((prev) => (prev.owner ? prev : { ...prev, owner: true }));
    }
    if (['production', 'production_calendar', 'design_studio', 'tracking', 'inventory', 'tabel_produk', 'mitra_produksi', 'mitra_supplier'].includes(activeTab)) {
      setOpenSections((prev) => (prev.production ? prev : { ...prev, production: true }));
    }
    if (['web_analytics', 'wa_blast', 'content_creator', 'marketing_canvassing', 'sponsorship_proposals', 'reseller', 'marketing', 'armey_branches'].includes(activeTab)) {
      setOpenSections((prev) => (prev.marketing ? prev : { ...prev, marketing: true }));
    }
    if (['finance_pnl', 'finance_utang_piutang', 'finance_spk_costing', 'finance_neraca', 'finance_cashflow', 'finance_accounting', 'orders'].includes(activeTab)) {
      setOpenSections((prev) => (prev.finance ? prev : { ...prev, finance: true }));
    }
    if (['hr_employees', 'hr_overtime', 'hr_reimburse', 'hr_kasbon', 'hr_attendance', 'hr_payroll', 'hrd_kpi', 'employee_calendar'].includes(activeTab)) {
      setOpenSections((prev) => (prev.hr ? prev : { ...prev, hr: true }));
    }
    if (['vision_mission', 'meeting_schedule', 'daily_activity', 'feedback_center'].includes(activeTab)) {
      setOpenSections((prev) => (prev.informationBoard ? prev : { ...prev, informationBoard: true }));
    }
    if (['purchasing_expenses', 'inventory'].includes(activeTab)) {
      setOpenSections((prev) => (prev.purchasingLogistics ? prev : { ...prev, purchasingLogistics: true }));
    }
    if (['hr_overtime', 'hr_reimburse', 'hr_kasbon'].includes(activeTab)) {
      setOpenSections((prev) => (prev.selfService ? prev : { ...prev, selfService: true }));
    }
  }, [activeTab]);

  const isOwner = currentRole === 'owner';
  const isAdminOrOwner = ['owner', 'admin'].includes(currentRole);

  // Pending Employee Requests Count (Lembur, Reimburse, Kasbon)
  const [pendingRequestsCount, setPendingRequestsCount] = useState<number>(0);

  useEffect(() => {
    const calculatePending = () => {
      try {
        const otRaw = localStorage.getItem('armey_overtime_requests');
        const rmbRaw = localStorage.getItem('armey_reimburse_requests');
        const ksbRaw = localStorage.getItem('armey_kasbon_requests');
        const otList = otRaw ? JSON.parse(otRaw) : [];
        const rmbList = rmbRaw ? JSON.parse(rmbRaw) : [];
        const ksbList = ksbRaw ? JSON.parse(ksbRaw) : [];

        const count = 
          (Array.isArray(otList) ? otList.filter((o: any) => o.status === 'PENDING').length : 0) +
          (Array.isArray(rmbList) ? rmbList.filter((r: any) => r.status === 'SUBMITTED').length : 0) +
          (Array.isArray(ksbList) ? ksbList.filter((k: any) => k.status === 'PENDING_APPROVAL').length : 0);

        setPendingRequestsCount(count);
      } catch {}
    };

    calculatePending();
    const unregisterSync = syncEngine.registerTask('sidebar_pending_calc', calculatePending, 2);
    window.addEventListener('storage', calculatePending);
    window.addEventListener('armey_hr_requests_updated', calculatePending);

    return () => {
      unregisterSync();
      window.removeEventListener('storage', calculatePending);
      window.removeEventListener('armey_hr_requests_updated', calculatePending);
    };
  }, []);

  // Standardized Menu Item Renderer (Executive Enterprise Style)
  const renderMenuItem = ({
    tab,
    label,
    icon: Icon,
    badge,
    badgeType = 'default',
    badgePulse = false,
    onClick,
  }: {
    tab?: ActiveTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | number | React.ReactNode;
    badgeType?: 'default' | 'live' | 'rose' | 'amber' | 'emerald' | 'purple';
    badgePulse?: boolean;
    onClick?: () => void;
  }) => {
    const isActive = tab && activeTab === tab;
    const handleClick = onClick
      ? () => {
          onClick();
          if (onCloseMobile) onCloseMobile();
        }
      : (tab ? () => onTabChange(tab) : undefined);

    return (
      <button
        type="button"
        onClick={handleClick}
        className={`group flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs transition-all cursor-pointer select-none ${
          isActive
            ? 'bg-slate-900 text-white font-bold shadow-xs'
            : 'text-slate-600 hover:text-slate-950 hover:bg-white hover:border-slate-200/80 hover:shadow-2xs border border-transparent font-medium'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Icon className={`h-4 w-4 shrink-0 transition-colors ${
            isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-600'
          }`} />
          <span className="truncate">{label}</span>
        </div>

        {badge !== undefined && badge !== 0 && (
          <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${
            isActive
              ? 'bg-white/20 text-white'
              : badgeType === 'live'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1 font-mono'
                : badgeType === 'rose'
                  ? 'bg-rose-50 text-rose-600 border border-rose-200/80 shadow-2xs'
                  : badgeType === 'purple'
                    ? 'bg-purple-50 text-purple-700 border border-purple-200/80'
                    : badgeType === 'amber'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200/80'
                      : badgeType === 'emerald'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
          } ${badgePulse ? 'animate-pulse' : ''}`}>
            {badge}
          </span>
        )}
      </button>
    );
  };

  // Reusable Dropdown Accordion Group (Enterprise SaaS Style)
  const renderAccordionGroup = ({
    id,
    label,
    icon: Icon,
    badge,
    badgeType = 'default',
    badgePulse = false,
    childTabs = [],
    isNested = false,
    children,
  }: {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | number | React.ReactNode;
    badgeType?: 'default' | 'rose' | 'amber' | 'purple' | 'emerald';
    badgePulse?: boolean;
    childTabs?: ActiveTab[];
    isNested?: boolean;
    children: React.ReactNode;
  }) => {
    const isOpen = !!openSections[id];
    const hasActiveChild = childTabs.includes(activeTab);

    return (
      <div className="space-y-0.5">
        <button
          type="button"
          onClick={() => toggleSection(id)}
          className={`group flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs transition-all cursor-pointer select-none font-semibold ${
            hasActiveChild && !isOpen
              ? 'bg-white text-slate-950 border border-slate-200/90 shadow-2xs font-bold'
              : isOpen
                ? 'bg-white text-slate-950 border border-slate-200/90 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-950 hover:bg-white hover:border-slate-200/80 hover:shadow-2xs border border-transparent font-medium'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Icon className={`h-4 w-4 shrink-0 transition-colors ${
              hasActiveChild || isOpen ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'
            }`} />
            <span className="truncate">{label}</span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {badge !== undefined && badge !== 0 && (
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                badgeType === 'rose'
                  ? 'bg-rose-50 text-rose-600 border border-rose-200/80 shadow-2xs'
                  : badgeType === 'purple'
                    ? 'bg-purple-50 text-purple-700 border border-purple-200/80'
                    : badgeType === 'amber'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200/80'
                      : 'bg-slate-100 text-slate-700 border border-slate-200'
              } ${badgePulse ? 'animate-pulse' : ''}`}>
                {badge}
              </span>
            )}
            <ChevronDown className={`h-3.5 w-3.5 text-slate-400 group-hover:text-slate-600 transition-transform duration-200 ${isOpen ? 'rotate-0' : '-rotate-90'}`} />
          </div>
        </button>

        {isOpen && (
          isNested ? (
            <div className="my-1 p-1 bg-slate-50/80 rounded-xl border border-slate-200/70 space-y-0.5 animate-in fade-in duration-150">
              {children}
            </div>
          ) : (
            <div className="my-1 p-1 bg-white rounded-xl border border-slate-200/90 shadow-2xs space-y-0.5 animate-in fade-in duration-150">
              {children}
            </div>
          )
        )}
      </div>
    );
  };

  // List of all items for Quick Search
  const searchableItems = useMemo(() => {
    const list: Array<{
      label: string;
      category: string;
      tab?: ActiveTab;
      action?: () => void;
      icon: React.ComponentType<{ className?: string }>;
    }> = [
      { label: 'Dashboard Overview', category: 'Operasional', tab: 'dashboard', icon: LayoutDashboard },
      { label: 'Rantai Estafet', category: 'Operasional', tab: 'relay', icon: GitMerge },
      { label: 'Trafik Web (Live)', category: 'Marketing', tab: 'web_analytics', icon: Globe },
      { label: 'WA Blast (Anti-Banned)', category: 'Marketing', tab: 'wa_blast', icon: Send },
      { label: 'Content Planner & Studio', category: 'Marketing', tab: 'content_creator', icon: Video },
      { label: 'Radar Canvassing & Sekolah', category: 'Marketing', tab: 'marketing_canvassing', icon: Target },
      { label: 'Pengajuan Sponsorship Event', category: 'Marketing', tab: 'sponsorship_proposals', icon: Handshake },
      { label: 'Reseller & Kemitraan', category: 'Marketing', tab: 'reseller', icon: Share2 },
      { label: 'Cabang ARMEY Nasional', category: 'Marketing', tab: 'armey_branches', icon: Building2 },
      { label: 'Ranking Marketing', category: 'Marketing', tab: 'marketing', icon: Award },
      { label: 'Tabel Produk & Harga Jual', category: 'Katalog', tab: 'tabel_produk', icon: Tag },
      { label: 'Ruang Produksi (Alokasi & Ongkos)', category: 'Produksi', tab: 'ruang_produksi', icon: Shirt },
      { label: 'Timeline & Jadwal Produksi', category: 'Produksi', tab: 'production_schedule', icon: Clock },
      { label: 'Tabel Progres SPK', category: 'Produksi', tab: 'production', icon: Table },
      { label: 'Kalender Deadline SPK', category: 'Produksi', tab: 'production_calendar', icon: Calendar },
      { label: 'Studio Tim Desain', category: 'Produksi', tab: 'design_studio', icon: Palette },
      { label: 'Tracking Foto Bukti (5 Lini)', category: 'Produksi', tab: 'tracking', icon: Camera },
      { label: 'Gudang & Bahan Baku', category: 'Produksi', tab: 'inventory', icon: Boxes },
      { label: 'Pengeluaran Belanja Purchasing', category: 'Purchasing', tab: 'purchasing_expenses', icon: ShoppingBag },
      { label: 'Bikin Surat Jalan (A4)', category: 'Produksi', action: onOpenSuratJalan, icon: FileText },
      { label: 'Cetak Label Resi (Thermal)', category: 'Produksi', action: onOpenShippingLabel, icon: Truck },
      { label: 'Hitung Kebutuhan Kain (AI Yield)', category: 'Produksi', action: onOpenFabricCalc, icon: Calculator },
      { label: 'Scan Barcode Gudang', category: 'Produksi', action: onOpenBarcodeScanner, icon: QrCode },
      { label: 'Mitra Produksi CMT', category: 'Produksi', tab: 'mitra_produksi', icon: Scissors },
      { label: 'Mitra Supplier Pabrik', category: 'Produksi', tab: 'mitra_supplier', icon: Truck },
      { label: 'Asisten CEO AI 360°', category: 'VIP Owner', tab: 'armey_ai', icon: Bot },
      { label: 'Komisi Sales & Marketing', category: 'VIP Owner', tab: 'owner_commission', icon: DollarSign },
      { label: 'Radar GPS Tim Lapangan', category: 'VIP Owner', tab: 'field_radar', icon: Radio },
      { label: 'Database Konsumen CRM', category: 'VIP Owner', tab: 'customer_database', icon: Database },
      { label: 'Master Data & HPP', category: 'VIP Owner', action: onOpenMasterData, icon: Layers },
      { label: 'Pusat Pengaturan Sistem (Settings)', category: 'VIP Owner', tab: 'system_settings', icon: Settings },
      { label: 'Laporan Laba Rugi (P&L)', category: 'Keuangan', tab: 'finance_pnl', icon: FileText },
      { label: 'Buku Utang & Piutang (AR/AP)', category: 'Keuangan', tab: 'finance_utang_piutang', icon: Wallet },
      { label: 'Laba Rugi per SPK (Costing)', category: 'Keuangan', tab: 'finance_spk_costing', icon: Scale },
      { label: 'Neraca Keuangan', category: 'Keuangan', tab: 'finance_neraca', icon: Building2 },
      { label: 'Cash Flow & Arus Kas', category: 'Keuangan', tab: 'finance_cashflow', icon: DollarSign },
      { label: 'Accounting & Buku Kas', category: 'Keuangan', tab: 'finance_accounting', icon: Receipt },
      { label: 'Invoice & Tagihan DP', category: 'Keuangan', tab: 'orders', icon: ShoppingBag },
      { label: 'Scan AI OCR Nota', category: 'Keuangan', action: onOpenReceiptOcr, icon: Sparkles },
      { label: 'Data Karyawan', category: 'HRD', tab: 'hr_employees', icon: Users },
      { label: 'Pengajuan Lembur', category: 'HRD', tab: 'hr_overtime', icon: Clock },
      { label: 'Klaim Reimburse', category: 'HRD', tab: 'hr_reimburse', icon: Receipt },
      { label: 'Kasbon Karyawan', category: 'HRD', tab: 'hr_kasbon', icon: Wallet },
      { label: 'Absensi Face ID (50m Maps)', category: 'HRD', action: onOpenAttendance, icon: UserCheck },
      { label: 'Riwayat & Denda Presensi', category: 'HRD', tab: 'hr_attendance', icon: UserCheck },
      { label: 'Payroll & Slip Gaji', category: 'HRD', tab: 'hr_payroll', icon: Wallet },
      { label: 'Penilaian KPI & Sanksi', category: 'HRD', tab: 'hrd_kpi', icon: Target },
      { label: 'Kalender Kerja & Libur', category: 'HRD', tab: 'employee_calendar', icon: Calendar },
      { label: 'Sedekah Rutin Team', category: 'Sosial', action: onOpenSedekah, icon: Sparkles },
      { label: 'VISI MISI ARMEY', category: 'Papan Info', tab: 'vision_mission', icon: Compass },
      { label: 'Meeting & Libur', category: 'Papan Info', tab: 'meeting_schedule', icon: BellRing },
      { label: 'Aktivitas & Logbook', category: 'Papan Info', tab: 'daily_activity', icon: ClipboardList },
      { label: 'Kotak Aduan & Saran', category: 'Papan Info', tab: 'feedback_center', icon: MessageSquare },
    ];
    return list;
  }, [
    onOpenSuratJalan,
    onOpenShippingLabel,
    onOpenFabricCalc,
    onOpenBarcodeScanner,
    onOpenMasterData,
    onOpenReceiptOcr,
    onOpenAttendance,
    onOpenSedekah
  ]);

  const filteredSearchItems = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return searchableItems.filter(item => 
      item.label.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    );
  }, [searchQuery, searchableItems]);

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs md:hidden animate-in fade-in duration-200"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`border-r border-slate-200/90 bg-white md:bg-[#f8fafc] flex flex-col justify-between overflow-y-auto transition-all duration-300 ease-in-out select-none shrink-0
          ${isMobileOpen 
            ? 'fixed inset-y-0 left-0 z-[60] w-[85vw] max-w-[320px] p-4 pb-28 shadow-2xl flex md:hidden h-[100dvh] max-h-[100dvh] overscroll-contain animate-in slide-in-from-left duration-250' 
            : 'hidden md:flex sticky top-16 z-20 h-[calc(100vh-4rem)] self-start'
          }
          ${isCollapsed
            ? 'md:w-0 md:min-w-0 md:p-0 md:border-r-0 md:opacity-0 md:-translate-x-full md:pointer-events-none overflow-hidden'
            : 'md:w-64 md:min-w-[16rem] md:p-3.5 md:opacity-100 md:translate-x-0'
          }
        `}
      >
        <div className="space-y-3 relative z-10">
          {/* Header Khusus Mobile: Brand Logo + Close Button */}
          <div className="flex md:hidden items-center justify-between pb-3 mb-1 border-b border-slate-200/80">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-md shadow-indigo-600/25 shrink-0">
                <Shirt className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <span className="font-black text-sm text-slate-900 tracking-wide block leading-tight truncate">ARMEY CUSTOM</span>
                <span className="text-[10px] font-bold text-indigo-600 block uppercase tracking-wider">Garment OS</span>
              </div>
            </div>
            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 active:scale-95 transition-all cursor-pointer"
                title="Tutup Menu"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Header Profil User Executive */}
          <div className="px-2.5 py-2 border border-slate-200/90 flex items-center justify-between bg-slate-50 md:bg-white rounded-xl shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-800">
                <User className="h-3.5 w-3.5 text-slate-600 shrink-0" />
                <span>{isOwner ? 'DIREKTUR / OWNER' : currentRole === 'admin' ? 'ADMINISTRATOR' : currentRole.toUpperCase()}</span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {onToggleCollapse && (
                <button
                  type="button"
                  onClick={onToggleCollapse}
                  className="hidden md:flex p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
                  title="Perluas Layar (Slide Sidebar ke Kiri)"
                >
                  <PanelLeftClose className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari menu & fitur..."
              className="w-full pl-8 pr-7 py-2 text-xs bg-white border border-slate-200/90 rounded-xl placeholder:text-slate-400 font-medium text-slate-800 focus:outline-hidden focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10 shadow-2xs transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 text-[10px] font-bold cursor-pointer"
                title="Hapus pencarian"
              >
                ✕
              </button>
            )}
          </div>

          {/* JIKA SEDANG MENCARI: TAMPILKAN HASIL PENCARIAN CEPAT */}
          {searchQuery.trim() !== '' ? (
            <div className="space-y-1 pt-1">
              <p className="px-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                Hasil Pencarian ({filteredSearchItems.length})
              </p>
              {filteredSearchItems.length === 0 ? (
                <div className="p-4 text-center text-xs text-slate-400 italic bg-white/60 rounded-xl border border-indigo-100">
                  Tidak ada menu &quot;{searchQuery}&quot;
                </div>
              ) : (
                filteredSearchItems.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (item.action) {
                        if (onCloseMobile) onCloseMobile();
                        item.action();
                      } else if (item.tab) {
                        onTabChange(item.tab);
                      }
                      setSearchQuery('');
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      item.tab && activeTab === item.tab
                        ? 'bg-purple-700 text-white shadow-xs'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <item.icon className="h-4 w-4 text-indigo-600" />
                      <span>{item.label}</span>
                    </div>
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {item.category}
                    </span>
                  </button>
                ))
              )}
            </div>
          ) : (
            /* JIKA TIDAK MENCARI: TAMPILKAN MENU TERSTRUKTUR RAPI BERKELOMPOK */
            <>
              {/* JIKA BUKAN ADMIN ATAU OWNER: MENU ISOLASI DIVISI */}
              {!isAdminOrOwner ? (
                <div className="space-y-1">
                  <div className="px-2 py-1 mb-1 rounded-lg bg-indigo-50 border border-indigo-200/60 flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-indigo-900">
                      Divisi: {currentRole.toUpperCase()}
                    </span>
                    <span className="text-[9px] bg-indigo-600 text-white font-bold px-1.5 py-0.2 rounded">
                      Terisolasi
                    </span>
                  </div>

                  {renderMenuItem({
                    tab: currentRole === 'marketing' ? 'marketing' : 'dashboard',
                    label: (currentRole === 'purchasing' || currentRole === 'shipping') ? 'Dashboard Purchasing & Shipping' :
                           currentRole === 'desain' ? 'Dashboard Desain' :
                           currentRole === 'marketing' ? 'Dashboard Marketing' :
                           currentRole === 'digital_marketing' ? 'Dashboard Digital Marketing' :
                           currentRole === 'content' ? 'Studio Konten Kreator' :
                           currentRole === 'produksi' ? 'Dashboard Kepala Produksi' : 'Dashboard Divisi',
                    icon: LayoutDashboard,
                  })}

                  {renderMenuItem({
                    tab: 'relay',
                    label: `Rantai Estafet ${currentRole.toUpperCase()}`,
                    icon: GitMerge,
                    badge: pendingRelayCount > 0 ? pendingRelayCount : undefined,
                    badgeType: 'rose',
                    badgePulse: pendingRelayCount > 0
                  })}

                  {/* Modul Khusus Divisi Terkait */}
                  {currentRole === 'desain' && (
                    <div className="pt-2 space-y-1">
                      <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Studio & Desain</p>
                      {renderMenuItem({ tab: 'design_studio', label: 'Studio Mockup 3D', icon: Palette })}
                      {renderMenuItem({ tab: 'content_creator', label: 'Content Creator', icon: Video })}
                      {renderMenuItem({ tab: 'tabel_produk', label: 'Tabel Produk & Harga', icon: Tag })}
                    </div>
                  )}

                  {(currentRole === 'produksi' || ['cutting', 'sewing', 'cutting_sewing', 'lobang_kancing', 'steam', 'packing', 'buang_benang', 'finishing', 'potong', 'jahit'].includes(currentRole) || currentRole?.toLowerCase().includes('jahit') || currentRole?.toLowerCase().includes('cutting')) && (
                    <div className="pt-2 space-y-1">
                      <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Komando Produksi</p>
                      {renderMenuItem({ tab: 'ruang_produksi', label: 'Ruang Produksi (Alokasi & Ongkos)', icon: Shirt, badge: 'WIP', badgeType: 'purple' })}
                      {renderMenuItem({ tab: 'production_schedule', label: 'Timeline & Jadwal Produksi', icon: Clock })}
                      {renderMenuItem({ tab: 'production_calendar', label: 'Kalender Deadline SPK', icon: Calendar })}
                      {renderMenuItem({ tab: 'tracking', label: 'Tracking Foto Bukti', icon: Camera })}
                      {renderMenuItem({ tab: 'inventory', label: 'Gudang & Bahan Baku', icon: Boxes })}
                      {renderMenuItem({ tab: 'orders', label: 'Daftar SPK Pabrik A4', icon: FileText })}
                    </div>
                  )}

                  {['marketing', 'digital_marketing'].includes(currentRole) && (
                    <div className="pt-2 space-y-1">
                      <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Sales & Marketing</p>
                      {renderMenuItem({ tab: 'web_analytics', label: 'Trafik Web (Live)', icon: Globe })}
                      {renderMenuItem({ tab: 'wa_blast', label: 'WA Blast (Anti-Banned)', icon: Send })}
                      {renderMenuItem({ tab: 'customer_database', label: 'Database Pelanggan CRM', icon: Users })}
                      {renderMenuItem({ tab: 'marketing_canvassing', label: 'Radar Canvassing & Sekolah', icon: Target })}

                      {/* Akses Terbuka Khusus Marketing: Tabel Produksi, Kalender Produksi, Content Creator, Tabel Produk */}
                      <div className="pt-2 border-t border-indigo-100/80 space-y-1">
                        <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Akses Operasional Khusus</p>
                        {renderMenuItem({ tab: 'production', label: 'Tabel Produksi', icon: Table })}
                        {renderMenuItem({ tab: 'production_calendar', label: 'Kalender Produksi', icon: Calendar })}
                        {renderMenuItem({ tab: 'content_creator', label: 'Content Creator', icon: Video })}
                        {renderMenuItem({ tab: 'tabel_produk', label: 'Tabel Produk & Harga', icon: Tag })}
                      </div>
                    </div>
                  )}

                  {currentRole === 'content' && (
                    <div className="pt-2 space-y-1">
                      <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Studio Konten</p>
                      {renderMenuItem({ tab: 'content_creator', label: 'Content Planner & Studio', icon: Video })}
                      {renderMenuItem({ tab: 'tabel_produk', label: 'Tabel Produk & Harga', icon: Tag })}
                    </div>
                  )}

                  {(currentRole === 'purchasing' || currentRole === 'shipping') && (
                    <div className="pt-1">
                      {renderAccordionGroup({
                        id: 'purchasingLogistics',
                        label: 'Logistik & Belanja Bahan',
                        icon: Truck,
                        childTabs: ['purchasing_expenses', 'inventory'],
                        children: (
                          <>
                            {renderMenuItem({
                              tab: 'purchasing_expenses',
                              label: 'Pengeluaran Belanja Purchasing',
                              icon: ShoppingBag,
                            })}
                            {renderMenuItem({
                              tab: 'inventory',
                              label: 'Stok Gudang Bahan Baku',
                              icon: Boxes,
                            })}
                            {onOpenFabricCalc && renderMenuItem({ label: 'Hitung Yard/Kg Kain', icon: Calculator, onClick: onOpenFabricCalc })}
                            {onOpenBarcodeScanner && renderMenuItem({ label: 'Scan Barcode Gudang', icon: QrCode, onClick: onOpenBarcodeScanner })}
                            {onOpenShippingLabel && renderMenuItem({ label: 'Cetak Label Resi', icon: Truck, onClick: onOpenShippingLabel })}
                            {onOpenSuratJalan && renderMenuItem({ label: 'Bikin Surat Jalan', icon: FileText, onClick: onOpenSuratJalan })}
                            {onOpenReceiptOcr && renderMenuItem({ label: 'Scan AI & Catat Nota', icon: Receipt, onClick: onOpenReceiptOcr })}
                          </>
                        ),
                      })}
                    </div>
                  )}

                  {/* Papan Informasi untuk Seluruh Divisi (Desain, Marketing, Konten, dll) */}
                  <div className="pt-1">
                    {renderAccordionGroup({
                      id: 'informationBoard',
                      label: 'Papan Informasi',
                      icon: Compass,
                      childTabs: ['vision_mission', 'meeting_schedule', 'daily_activity', 'feedback_center'],
                      children: (
                        <>
                          {renderMenuItem({ tab: 'vision_mission', label: 'Visi Misi ARMEY', icon: Compass })}
                          {renderMenuItem({ tab: 'meeting_schedule', label: 'Meeting & Libur', icon: BellRing })}
                          {renderMenuItem({ tab: 'daily_activity', label: 'Aktivitas & Logbook', icon: ClipboardList })}
                          {renderMenuItem({ tab: 'feedback_center', label: 'Kotak Aduan & Saran', icon: MessageSquare })}
                        </>
                      ),
                    })}
                  </div>

                  {/* Menu Pengajuan Mandiri Karyawan (Semua Role Karyawan) */}
                  <div className="pt-1">
                    {renderAccordionGroup({
                      id: 'selfService',
                      label: 'Pengajuan Mandiri',
                      icon: UserCheck,
                      badge: pendingRequestsCount > 0 ? pendingRequestsCount : undefined,
                      badgeType: 'purple',
                      badgePulse: pendingRequestsCount > 0,
                      childTabs: ['hr_overtime', 'hr_reimburse', 'hr_kasbon'],
                      children: (
                        <>
                          {renderMenuItem({ tab: 'hr_overtime', label: 'Pengajuan Lembur', icon: Clock })}
                          {renderMenuItem({ tab: 'hr_reimburse', label: 'Klaim Reimburse', icon: Receipt })}
                          {renderMenuItem({ tab: 'hr_kasbon', label: 'Kasbon Karyawan', icon: Wallet })}
                          {onOpenSedekah && renderMenuItem({ label: 'Sedekah Rutin Team', icon: Sparkles, onClick: onOpenSedekah })}
                          {onOpenAttendance && renderMenuItem({ label: 'Absen Face ID (Maps)', icon: UserCheck, onClick: onOpenAttendance })}
                        </>
                      ),
                    })}
                  </div>
                </div>
              ) : (
                /* MENU LENGKAP UNTUK OWNER & ADMIN (STRUKTUR EXECUTIVE SAAS) */
                <div className="space-y-4">
                  
                  {/* SEKSI 1: OPERASIONAL */}
                  <div className="space-y-0.5">
                    <p className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Operasional
                    </p>

                    {renderMenuItem({
                      tab: 'dashboard',
                      label: 'Dashboard Overview',
                      icon: LayoutDashboard,
                    })}

                    {renderMenuItem({
                      tab: 'relay',
                      label: 'Rantai Estafet',
                      icon: GitMerge,
                      badge: pendingRelayCount > 0 ? pendingRelayCount : undefined,
                      badgeType: pendingRelayCount > 0 ? 'rose' : undefined,
                      badgePulse: pendingRelayCount > 0
                    })}

                    {renderAccordionGroup({
                      id: 'informationBoard',
                      label: 'Papan Informasi',
                      icon: Compass,
                      childTabs: ['vision_mission', 'meeting_schedule', 'daily_activity', 'feedback_center'],
                      children: (
                        <>
                          {renderMenuItem({ tab: 'vision_mission', label: 'Visi Misi ARMEY', icon: Compass })}
                          {renderMenuItem({ tab: 'meeting_schedule', label: 'Meeting & Libur', icon: BellRing })}
                          {renderMenuItem({ tab: 'daily_activity', label: 'Aktivitas & Logbook', icon: ClipboardList })}
                          {renderMenuItem({ tab: 'feedback_center', label: 'Kotak Aduan & Saran', icon: MessageSquare })}
                        </>
                      ),
                    })}
                  </div>

                  {/* SEKSI 2: MANAJEMEN & DIVISI */}
                  <div className="space-y-0.5">
                    <p className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Manajemen & Divisi
                    </p>

                    {renderAccordionGroup({
                      id: 'owner',
                      label: isOwner ? 'Eksklusif CEO / Owner' : 'Eksklusif Manajemen',
                      icon: Sparkles,
                      childTabs: ['bardi_cctv', 'armey_ai', 'owner_commission', 'field_radar', 'customer_database'],
                      children: (
                        <>
                          {isOwner && renderMenuItem({
                            tab: 'bardi_cctv',
                            label: 'CCTV Bardi Pabrik',
                            icon: Video,
                          })}
                          {isOwner && renderMenuItem({
                            tab: 'armey_ai',
                            label: 'Asisten CEO AI 360°',
                            icon: Bot,
                          })}
                          {isOwner && renderMenuItem({
                            tab: 'owner_commission',
                            label: 'Komisi Sales & Marketing',
                            icon: DollarSign,
                          })}
                          {renderMenuItem({
                            tab: 'field_radar',
                            label: 'Radar GPS Tim Lapangan',
                            icon: Radio,
                          })}
                          {renderMenuItem({
                            tab: 'customer_database',
                            label: 'Database Konsumen CRM',
                            icon: Database,
                          })}
                          {isOwner && onOpenMasterData && renderMenuItem({
                            label: 'Master Data & HPP',
                            icon: Layers,
                            onClick: onOpenMasterData,
                          })}
                        </>
                      ),
                    })}

                    {renderAccordionGroup({
                      id: 'production',
                      label: 'Produksi & Logistik',
                      icon: Layers,
                      childTabs: ['ruang_produksi', 'production_schedule', 'production', 'production_calendar', 'design_studio', 'tracking', 'inventory', 'tabel_produk', 'mitra_produksi', 'mitra_supplier'],
                      children: (
                        <>
                          {renderMenuItem({ tab: 'ruang_produksi', label: 'Ruang Produksi (Alokasi & Ongkos)', icon: Shirt, badge: 'WIP', badgeType: 'purple' })}
                          {renderMenuItem({ tab: 'production_schedule', label: 'Timeline & Jadwal Produksi', icon: Clock })}
                          {renderMenuItem({ tab: 'production', label: 'Tabel Progres SPK', icon: Table })}
                          {renderMenuItem({ tab: 'production_calendar', label: 'Kalender Deadline SPK', icon: Calendar })}
                          {renderMenuItem({ tab: 'design_studio', label: 'Studio Tim Desain', icon: Palette })}
                          {renderMenuItem({ tab: 'tracking', label: 'Tracking Foto Bukti', icon: Camera })}
                          {onOpenSuratJalan && renderMenuItem({ label: 'Bikin Surat Jalan', icon: FileText, onClick: onOpenSuratJalan })}
                          {onOpenShippingLabel && renderMenuItem({ label: 'Cetak Label Resi', icon: Truck, onClick: onOpenShippingLabel })}
                          {renderMenuItem({ tab: 'inventory', label: 'Gudang & Bahan Baku', icon: Boxes })}
                          {renderMenuItem({ tab: 'tabel_produk', label: 'Tabel Produk & Harga', icon: Tag })}
                          {onOpenFabricCalc && renderMenuItem({ label: 'Hitung Kebutuhan Kain', icon: Calculator, onClick: onOpenFabricCalc })}
                          {onOpenBarcodeScanner && renderMenuItem({ label: 'Scan Barcode Gudang', icon: QrCode, onClick: onOpenBarcodeScanner })}
                          {renderMenuItem({ tab: 'mitra_produksi', label: 'Mitra Produksi (CMT)', icon: Scissors })}
                          {renderMenuItem({ tab: 'mitra_supplier', label: 'Mitra Supplier Pabrik', icon: Truck })}
                          {renderMenuItem({ label: 'Buka Portal Mitra', icon: ExternalLink, onClick: () => window.open('/mitra', '_blank') })}
                        </>
                      ),
                    })}

                    {renderAccordionGroup({
                      id: 'marketing',
                      label: 'Marketing & Sales',
                      icon: TrendingUp,
                      childTabs: ['web_analytics', 'wa_blast', 'content_creator', 'marketing_canvassing', 'sponsorship_proposals', 'reseller', 'marketing', 'armey_branches'],
                      children: (
                        <>
                          {renderMenuItem({ tab: 'web_analytics', label: 'Trafik Web (Live)', icon: Globe })}
                          {renderMenuItem({ tab: 'wa_blast', label: 'WA Blast (Anti-Banned)', icon: Send })}
                          {renderMenuItem({ tab: 'content_creator', label: 'Content Planner & Studio', icon: Video })}
                          {renderMenuItem({ tab: 'marketing_canvassing', label: 'Radar Canvassing & Sekolah', icon: Target })}
                          {renderMenuItem({ tab: 'sponsorship_proposals', label: 'Pengajuan Sponsorship Web', icon: Handshake })}
                          {renderMenuItem({ tab: 'reseller', label: 'Reseller & Kemitraan', icon: Share2 })}
                          {renderMenuItem({ tab: 'marketing', label: 'Ranking Tim Marketing', icon: Award })}
                          {renderMenuItem({ tab: 'armey_branches', label: 'Cabang ARMEY Nasional', icon: Building2 })}
                        </>
                      ),
                    })}

                    {renderAccordionGroup({
                      id: 'finance',
                      label: 'Keuangan & Kas',
                      icon: Wallet,
                      childTabs: ['finance_pnl', 'finance_utang_piutang', 'finance_spk_costing', 'finance_neraca', 'finance_cashflow', 'finance_accounting', 'orders'],
                      children: (
                        <>
                          {renderMenuItem({ tab: 'finance_pnl', label: 'Laporan Laba Rugi (P&L)', icon: FileText })}
                          {renderMenuItem({ tab: 'finance_utang_piutang', label: 'Buku Utang & Piutang (AR/AP)', icon: Wallet })}
                          {renderMenuItem({ tab: 'finance_spk_costing', label: 'Laba Rugi per SPK (Costing)', icon: Scale })}
                          {renderMenuItem({ tab: 'finance_neraca', label: 'Neraca Keuangan', icon: Building2 })}
                          {renderMenuItem({ tab: 'finance_cashflow', label: 'Cash Flow & Arus Kas', icon: DollarSign })}
                          {renderMenuItem({ tab: 'finance_accounting', label: 'Accounting & Buku Kas', icon: Receipt })}
                          {renderMenuItem({ tab: 'orders', label: 'Invoice & Tagihan DP', icon: ShoppingBag })}
                          {onOpenReceiptOcr && renderMenuItem({ label: 'AI Scan OCR Nota', icon: Sparkles, onClick: onOpenReceiptOcr })}
                        </>
                      ),
                    })}

                    {renderAccordionGroup({
                      id: 'hr',
                      label: 'HRD & Karyawan',
                      icon: Users,
                      badge: pendingRequestsCount > 0 ? `${pendingRequestsCount}` : undefined,
                      badgeType: 'purple',
                      badgePulse: pendingRequestsCount > 0,
                      childTabs: ['hr_employees', 'hr_overtime', 'hr_reimburse', 'hr_kasbon', 'hr_attendance', 'hr_payroll', 'hrd_kpi', 'employee_calendar'],
                      children: (
                        <>
                          {renderMenuItem({ tab: 'hr_employees', label: 'Data Karyawan', icon: Users })}
                          {/* Sub-accordion: Pengajuan Karyawan */}
                          {renderAccordionGroup({
                            id: 'employeeRequests',
                            label: 'Pengajuan Karyawan',
                            icon: Receipt,
                            badge: pendingRequestsCount > 0 ? `${pendingRequestsCount}` : undefined,
                            badgeType: 'rose',
                            badgePulse: pendingRequestsCount > 0,
                            childTabs: ['hr_overtime', 'hr_reimburse', 'hr_kasbon'],
                            isNested: true,
                            children: (
                              <>
                                {renderMenuItem({ tab: 'hr_overtime', label: 'Pengajuan Lembur', icon: Clock })}
                                {renderMenuItem({ tab: 'hr_reimburse', label: 'Klaim Reimburse', icon: Receipt })}
                                {renderMenuItem({ tab: 'hr_kasbon', label: 'Kasbon Karyawan', icon: Wallet })}
                              </>
                            ),
                          })}
                          {onOpenAttendance && renderMenuItem({ label: 'Absensi Face ID (Maps)', icon: UserCheck, onClick: onOpenAttendance })}
                          {renderMenuItem({ tab: 'hr_attendance', label: 'Riwayat & Denda Presensi', icon: UserCheck })}
                          {renderMenuItem({ tab: 'hr_payroll', label: 'Payroll & Slip Gaji', icon: Wallet })}
                          {renderMenuItem({ tab: 'hrd_kpi', label: 'Penilaian KPI & Sanksi', icon: Target })}
                          {renderMenuItem({ tab: 'employee_calendar', label: 'Kalender Kerja & Libur', icon: Calendar })}
                          {onOpenSedekah && renderMenuItem({ label: 'Sedekah Rutin Team', icon: Sparkles, onClick: onOpenSedekah })}
                        </>
                      ),
                    })}
                  </div>

                </div>
              )}
            </>
          )}
        </div>

        {/* Ornamen Konveksi & Manufaktur: Mesin Jahit, Gunting & Jarum */}
        <div className="my-auto py-5 flex flex-col items-center justify-center pointer-events-none select-none text-slate-400 opacity-40 hover:opacity-60 transition-opacity">
          <svg width="170" height="135" viewBox="0 0 200 150" fill="none" stroke="currentColor">
            {/* Mesin Jahit Base Table */}
            <rect x="22" y="98" width="112" height="9" rx="2.5" strokeWidth="1.6" />
            {/* Penggaris Meja Jahit */}
            <line x1="34" y1="98" x2="34" y2="102" strokeWidth="1.2" />
            <line x1="44" y1="98" x2="44" y2="104" strokeWidth="1.2" />
            <line x1="54" y1="98" x2="54" y2="102" strokeWidth="1.2" />
            <line x1="64" y1="98" x2="64" y2="104" strokeWidth="1.2" />
            <line x1="74" y1="98" x2="74" y2="102" strokeWidth="1.2" />
            <line x1="84" y1="98" x2="84" y2="104" strokeWidth="1.2" />

            {/* Lengan & Tiang Mesin Jahit (Body) */}
            <path d="M 108 98 L 108 56 C 108 44 98 38 88 38 L 44 38 C 34 38 30 44 30 54 L 30 72 C 30 77 34 80 40 80 L 68 80 C 76 80 82 85 82 92 L 82 98" strokeWidth="1.6" strokeLinejoin="round" />

            {/* Roda Putar Mesin (Handwheel) */}
            <rect x="110" y="52" width="5" height="22" rx="1.5" strokeWidth="1.4" />

            {/* Tiang Benang & Gulungan Benang Spool */}
            <line x1="92" y1="38" x2="92" y2="24" strokeWidth="1.4" />
            <rect x="86" y="24" width="12" height="9" rx="1.5" strokeWidth="1.4" />
            <line x1="86" y1="27" x2="98" y2="27" strokeWidth="1" strokeDasharray="1 1" />
            <line x1="86" y1="30" x2="98" y2="30" strokeWidth="1" strokeDasharray="1 1" />

            {/* Jalur Benang Menuju Jarum */}
            <path d="M 92 24 C 76 16 48 22 42 46 C 38 60 36 72 36 90" strokeWidth="1.2" strokeDasharray="3 2" />

            {/* Batang Jarum & Sepatu Jahit (Presser Foot & Needle) */}
            <line x1="36" y1="80" x2="36" y2="92" strokeWidth="1.5" />
            <line x1="36" y1="92" x2="36" y2="97" strokeWidth="1" />
            <path d="M 32 91 L 40 91 M 32 91 L 32 96 L 38 96" strokeWidth="1.2" strokeLinecap="round" />

            {/* Knop Pengatur Tegangan Benang */}
            <circle cx="52" cy="52" r="3.5" strokeWidth="1.4" />

            {/* Jahitan Benang di Bawah (Stitch Line) */}
            <line x1="12" y1="98" x2="35" y2="98" strokeWidth="1.4" strokeDasharray="3 2" />

            {/* GUNTING POTONG KONVEKSI (Tailor Shears) */}
            {/* Gagang Atas */}
            <ellipse cx="148" cy="98" rx="8" ry="13" transform="rotate(-30 148 98)" strokeWidth="1.5" />
            {/* Gagang Bawah */}
            <ellipse cx="162" cy="110" rx="6" ry="10" transform="rotate(-30 162 110)" strokeWidth="1.5" />
            {/* Baut Poros Gunting */}
            <circle cx="140" cy="80" r="2.5" fill="currentColor" />
            {/* Bilah Gunting 1 */}
            <path d="M 138 78 L 118 42 C 121 43 124 46 142 76 Z" strokeWidth="1.3" />
            {/* Bilah Gunting 2 */}
            <path d="M 142 82 L 124 46 C 122 45 120 47 136 84 Z" strokeWidth="1.3" />

            {/* JARUM JAHIT DI ATAS (Sewing Needle) */}
            <ellipse cx="158" cy="30" rx="1.5" ry="4" transform="rotate(35 158 30)" strokeWidth="1" />
            <line x1="159" y1="33" x2="136" y2="65" strokeWidth="1.3" strokeLinecap="round" />
            {/* Benang masuk ke jarum */}
            <path d="M 172 20 C 165 24 160 28 158 30 C 156 32 162 38 165 44" strokeWidth="1.2" strokeDasharray="2 2" />

            {/* TYPOGRAPHY IDENTITAS WORKSHOP */}
            <text x="96" y="124" textAnchor="middle" fontSize="7.5" fontWeight="700" letterSpacing="1.5" fill="currentColor" stroke="none">ARMEY KONVEKSI</text>
            <text x="96" y="135" textAnchor="middle" fontSize="6" fontWeight="500" letterSpacing="0.8" fill="currentColor" stroke="none">MANUFAKTUR & WORKSHOP</text>
          </svg>
        </div>

        {/* Quick Action Footer: Aplikasi Mobile, Pengaturan Sistem & Logout */}
        <div className="space-y-1 pt-2 border-t border-slate-200/80 my-1 relative z-10">
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('armey_open_pwa_modal'));
              }
            }}
            className="group flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs transition-all cursor-pointer select-none text-slate-600 hover:text-slate-950 hover:bg-white hover:border-slate-200/80 hover:shadow-2xs border border-transparent font-medium"
            title="Pasang Aplikasi ARMEY ERP di HP Android / iPhone"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Smartphone className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-slate-600" />
              <span>Pasang Aplikasi HP</span>
            </div>
          </button>

          {isAdminOrOwner && renderMenuItem({
            tab: 'system_settings',
            label: 'Pengaturan Sistem ERP',
            icon: Settings,
          })}

          {/* Tombol Logout Akun */}
          <button
            type="button"
            onClick={() => {
              if (confirm('Apakah Anda yakin ingin keluar (Logout) dari akun ini?')) {
                if (onLogout) {
                  onLogout();
                } else if (typeof window !== 'undefined') {
                  localStorage.removeItem('armey_is_user_authenticated');
                  localStorage.removeItem('armey_authenticated_employee_id');
                  localStorage.removeItem('armey_auth_division');
                  document.cookie = 'armey_is_user_authenticated=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict';
                  window.location.reload();
                }
              }
            }}
            className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-bold text-rose-700 bg-rose-50/80 hover:bg-rose-100 border border-rose-200 transition-all cursor-pointer text-left shadow-2xs group mt-1"
            title="Keluar dari akun aplikasi ARMEY ERP"
          >
            <span className="flex items-center gap-2">
              <LogOut className="h-3.5 w-3.5 text-rose-600 shrink-0 group-hover:-translate-x-0.5 transition-transform" />
              <span>Logout Akun</span>
            </span>
          </button>
        </div>
      </aside>
    </>
  );
};
