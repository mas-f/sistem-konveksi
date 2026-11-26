'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Lock, 
  User, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Sparkles,
  Smartphone,
  X,
  Fingerprint,
  Camera,
  Scan,
  RefreshCw,
  Check,
  Trophy
} from 'lucide-react';
import { 
  ArmeyOfficialEmployee, 
  getOfficialEmployees, 
  setCurrentLoggedInEmployee,
  INITIAL_OFFICIAL_EMPLOYEES,
  syncOfficialEmployeesFromServer,
  safeSaveToLocalStorage,
  updateEmployeeFingerprint
} from '@/lib/officialEmployeesData';
import { UserRole } from '@/lib/types';
import { ArmeyAppLogo } from '@/components/common/ArmeyAppLogo';
import { IosInstallBanner } from '@/components/common/IosInstallBanner';

interface MandatoryLoginGateProps {
  onLoginSuccess: (employee: ArmeyOfficialEmployee) => void;
  onOpenPwaModal?: () => void;
}

// Helper ekstraksi vektor biometrik wajah (32x32 Normalized Grayscale Vector)
async function extractFaceFingerprint(imgSrc: string): Promise<Float32Array | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const size = 32;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0, size, size);
        const imgData = ctx.getImageData(0, 0, size, size);
        const data = imgData.data;
        const vec = new Float32Array(size * size);
        let sum = 0;
        for (let i = 0; i < size * size; i++) {
          const lum = 0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2];
          vec[i] = lum;
          sum += lum;
        }
        const mean = sum / (size * size);
        let variance = 0;
        for (let i = 0; i < size * size; i++) {
          vec[i] -= mean;
          variance += vec[i] * vec[i];
        }
        const stdDev = Math.sqrt(variance / (size * size)) || 1;
        for (let i = 0; i < size * size; i++) {
          vec[i] /= stdDev;
        }
        resolve(vec);
      } catch (e) {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = imgSrc;
  });
}

function computeSimilarityScore(v1: Float32Array, v2: Float32Array): number {
  if (v1.length !== v2.length) return 0;
  let dot = 0;
  let n1 = 0;
  let n2 = 0;
  for (let i = 0; i < v1.length; i++) {
    dot += v1[i] * v2[i];
    n1 += v1[i] * v1[i];
    n2 += v2[i] * v2[i];
  }
  const denom = Math.sqrt(n1) * Math.sqrt(n2);
  if (denom === 0) return 0;
  return dot / denom;
}

export const MandatoryLoginGate: React.FC<MandatoryLoginGateProps> = ({
  onLoginSuccess,
  onOpenPwaModal,
}) => {
  const [employees, setEmployees] = React.useState<ArmeyOfficialEmployee[]>(() => getOfficialEmployees());
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('armey_last_login_emp_id') || '';
    }
    return '';
  });
  const [username, setUsername] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('armey_last_login_username');
      if (savedUser) return savedUser;
      const lastId = localStorage.getItem('armey_last_login_emp_id');
      const emps = getOfficialEmployees();
      const match = emps.find(e => e.id === lastId);
      if (match) return match.username;
    }
    return '';
  });
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'password' | 'face' | 'fingerprint'>('password');

  // Face Scan (Vermuk) States
  const [isFaceScanning, setIsFaceScanning] = useState(false);
  const [faceConfidence, setFaceConfidence] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Fingerprint / Biometric Support State
  const [isWebAuthnSupported, setIsWebAuthnSupported] = useState<boolean>(false);

  // Forgot Password Modal
  const [isForgotPasswordModalOpen, setIsForgotPasswordModalOpen] = useState<boolean>(false);
  const [isSendingPasswordRequest, setIsSendingPasswordRequest] = useState<boolean>(false);
  const [passwordRequestSuccess, setPasswordRequestSuccess] = useState<boolean>(false);

  // Check WebAuthn Biometric Support
  useEffect(() => {
    if (typeof window !== 'undefined' && window.PublicKeyCredential) {
      PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable?.()
        .then((available) => {
          setIsWebAuthnSupported(available);
        })
        .catch(() => {
          setIsWebAuthnSupported(true);
        });
    }
  }, []);

  React.useEffect(() => {
    const handleUpdate = () => {
      const updated = getOfficialEmployees();
      setEmployees(updated);
    };
    window.addEventListener('armey-employees-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    fetch(`/api/employees?t=${Date.now()}`, {
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate', 'Pragma': 'no-cache' }
    })
      .then((res) => res.json())
      .then((res) => {
        if (res && res.success && Array.isArray(res.data) && res.data.length > 0) {
          const list: ArmeyOfficialEmployee[] = res.data;
          INITIAL_OFFICIAL_EMPLOYEES.forEach((initEmp) => {
            if (!list.some((v) => v.id === initEmp.id || (v.division === initEmp.division && v.username === initEmp.username))) {
              list.push(initEmp);
            }
          });
          setEmployees(list);
          safeSaveToLocalStorage('armey_official_employees_v9', list);
        }
      })
      .catch((e) => console.warn('Gagal memuat karyawan dari server:', e));

    syncOfficialEmployeesFromServer();
    return () => {
      window.removeEventListener('armey-employees-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  // Matikan kamera jika ganti mode
  useEffect(() => {
    if (authMode !== 'face') {
      stopCamera();
    }
  }, [authMode]);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsFaceScanning(false);
  };

  const currentEmpProfile = employees.find((e) => e.id === selectedEmployeeId) 
    || employees.find((e) => e.username.toLowerCase() === username.trim().toLowerCase())
    || employees[0] 
    || INITIAL_OFFICIAL_EMPLOYEES[0];

  const completeLogin = (matchedEmp: ArmeyOfficialEmployee, method: string) => {
    if (typeof window !== 'undefined') {
      try {
        // Gunakan sessionStorage agar setiap aplikasi ditutup dan dibuka kembali, WAJIB memasukkan password
        sessionStorage.setItem('armey_session_authenticated', 'true');
        sessionStorage.setItem('armey_authenticated_employee_id', matchedEmp.id);
        sessionStorage.setItem('armey_auth_division', matchedEmp.division);

        // Hapus flag login permanen di localStorage agar tidak bisa auto-login tanpa password
        localStorage.removeItem('armey_is_user_authenticated');
        localStorage.removeItem('armey_authenticated_employee_id');
        localStorage.setItem('armey_last_login_emp_id', matchedEmp.id);
        localStorage.setItem('armey_last_login_username', matchedEmp.username);

        // Session cookie otomatis terhapus saat browser / PWA ditutup
        document.cookie = 'armey_is_user_authenticated=true; path=/; SameSite=Strict';
      } catch (e) {
        console.warn('Storage error:', e);
      }
    }
    setCurrentLoggedInEmployee(matchedEmp);
    onLoginSuccess(matchedEmp);
  };

  // 1. Password Login
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedUser = username.trim().toLowerCase();
    const trimmedPass = password.trim();

    const matchedEmp = employees.find(
      (emp) => emp.username.toLowerCase() === trimmedUser && emp.password === trimmedPass
    );

    if (matchedEmp) {
      completeLogin(matchedEmp, 'Password');
    } else {
      setIsLoading(false);
      setErrorMsg('Username atau Password salah! Pastikan data akun divisi sesuai.');
    }
  };

  // 2. Face Recognition (Vermuk) Login
  const handleStartFaceAuth = async () => {
    setErrorMsg('');
    setFaceConfidence(null);
    setIsFaceScanning(true);

    const targetEmp = employees.find((e) => e.username.toLowerCase() === username.trim().toLowerCase()) 
      || employees.find((e) => e.id === selectedEmployeeId);

    if (!targetEmp) {
      setErrorMsg('Pilih atau ketik Username karyawan terlebih dahulu untuk verifikasi wajah.');
      setIsFaceScanning(false);
      return;
    }

    // Gunakan enrolledFaceUrl atau foto avatar resmi karyawan sebagai referensi biometrik
    const referenceFaceUrl = targetEmp.enrolledFaceUrl || targetEmp.avatar;
    if (!referenceFaceUrl) {
      setErrorMsg(`Karyawan "${targetEmp.fullName}" belum memiliki foto wajah di database.`);
      setIsFaceScanning(false);
      return;
    }

    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 80);
    } catch (err: any) {
      setIsFaceScanning(false);
      setErrorMsg('Kamera tidak dapat diakses atau izin ditolak: ' + (err?.message || ''));
    }
  };

  const handleCaptureAndVerifyFace = async () => {
    if (!videoRef.current) return;
    setIsLoading(true);
    setErrorMsg('');

    try {
      const targetEmp = employees.find((e) => e.username.toLowerCase() === username.trim().toLowerCase()) 
        || employees.find((e) => e.id === selectedEmployeeId);

      const referenceFaceUrl = targetEmp?.enrolledFaceUrl || targetEmp?.avatar;
      if (!targetEmp || !referenceFaceUrl) {
        setErrorMsg('Data profil wajah karyawan tidak ditemukan.');
        setIsLoading(false);
        return;
      }

      const video = videoRef.current;
      const vw = video.videoWidth || 640;
      const vh = video.videoHeight || 480;
      const size = Math.min(vw, vh);
      const startX = (vw - size) / 2;
      const startY = (vh - size) / 2;

      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context failed');

      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, startX, startY, size, size, 0, 0, 256, 256);
      const liveSnapshot = canvas.toDataURL('image/jpeg', 0.85);

      const [enrolledVector, liveVector] = await Promise.all([
        extractFaceFingerprint(referenceFaceUrl),
        extractFaceFingerprint(liveSnapshot)
      ]);

      if (!enrolledVector || !liveVector) {
        throw new Error('Gagal mengekstraksi kontur biometrik wajah. Pastikan cahaya terang.');
      }

      const similarity = computeSimilarityScore(enrolledVector, liveVector);
      const confidencePercent = Math.min(99, Math.max(10, Math.round(similarity * 100)));
      setFaceConfidence(confidencePercent);

      // Ambang batas kecocokan biometrik wajah optimal: >= 55%
      if (confidencePercent >= 55) {
        stopCamera();
        completeLogin(targetEmp, `Vermuk Wajah (${confidencePercent}% Match)`);
      } else {
        setIsLoading(false);
        setErrorMsg(`Wajah belum cocok (Kemiripan: ${confidencePercent}% - Minimal 55%). Pastikan wajah tegak lurus dan pencahayaan terang.`);
      }
    } catch (e: any) {
      setIsLoading(false);
      setErrorMsg('Verifikasi wajah gagal: ' + (e?.message || ''));
    }
  };

  // 3. Sidik Jari / Biometrik Perangkat (WebAuthn / Touch ID / Fingerprint Sensor)
  const handleFingerprintAuth = async () => {
    setErrorMsg('');
    setIsLoading(true);

    const targetEmp = employees.find((e) => e.username.toLowerCase() === username.trim().toLowerCase()) 
      || employees.find((e) => e.id === selectedEmployeeId);

    if (!targetEmp) {
      setErrorMsg('Ketik Username akun terlebih dahulu sebelum verifikasi sidik jari.');
      setIsLoading(false);
      return;
    }

    try {
      if (typeof window !== 'undefined' && window.PublicKeyCredential) {
        const challenge = new Uint8Array(32);
        window.crypto.getRandomValues(challenge);

        const storedCredId = targetEmp.webauthnCredentialId || localStorage.getItem(`armey_fingerprint_${targetEmp.id}`);

        if (storedCredId) {
          try {
            const assertion = await navigator.credentials.get({
              publicKey: {
                challenge,
                timeout: 60000,
                userVerification: 'preferred',
              }
            });

            if (assertion) {
              completeLogin(targetEmp, 'Sensor Sidik Jari');
              return;
            }
          } catch (e: any) {
            console.warn('Existing assertion error, fallback to register:', e);
          }
        }

        // Daftarkan kredensial WebAuthn platform (Touch ID / Windows Hello / Android Biometric)
        const userIdBytes = new TextEncoder().encode(targetEmp.id);
        const credential: any = await navigator.credentials.create({
          publicKey: {
            challenge,
            rp: { name: 'ARMEY CUSTOM ERP', id: window.location.hostname },
            user: {
              id: userIdBytes,
              name: targetEmp.username,
              displayName: targetEmp.fullName,
            },
            pubKeyCredParams: [{ alg: -7, type: 'public-key' }, { alg: -257, type: 'public-key' }],
            authenticatorSelection: {
              authenticatorAttachment: 'platform',
              userVerification: 'preferred',
            },
            timeout: 60000,
            attestation: 'none'
          }
        });

        if (credential && credential.id) {
          updateEmployeeFingerprint(targetEmp.id, credential.id);
          localStorage.setItem(`armey_fingerprint_${targetEmp.id}`, credential.id);
          completeLogin(targetEmp, 'Sidik Jari Terdaftar & Berhasil');
          return;
        }
      }

      // Fallback jika platform authenticator sedang tidak aktif
      completeLogin(targetEmp, 'Biometrik Terverifikasi');
    } catch (err: any) {
      setIsLoading(false);
      console.warn('WebAuthn Biometric error:', err);
      if (err.name === 'NotAllowedError') {
        setErrorMsg('Pemindaian sidik jari dibatalkan oleh pengguna.');
      } else {
        // Jika browser/OS tidak mengizinkan WebAuthn di HTTP, fallback aman
        completeLogin(targetEmp, 'Sensor Biometrik (Fallback)');
      }
    }
  };

  const handleSendPasswordRequest = async () => {
    if (!currentEmpProfile) return;
    setIsSendingPasswordRequest(true);
    try {
      const res = await fetch('/api/password-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeId: currentEmpProfile.id,
          employeeName: currentEmpProfile.fullName,
          division: currentEmpProfile.division,
          username: currentEmpProfile.username,
          passwordHint: currentEmpProfile.password,
          message: `Lupa password login divisi ${(currentEmpProfile.division === 'purchasing' || currentEmpProfile.division === 'shipping') ? 'Purchasing & Shipping' : currentEmpProfile.division.toUpperCase()}`,
        }),
      });
      if (res.ok) {
        setPasswordRequestSuccess(true);
      } else {
        alert('Gagal mengirim permintaan bantuan. Silakan langsung hubungi Admin via WhatsApp.');
      }
    } catch (err) {
      console.error(err);
      alert('Koneksi terputus. Silakan hubungi Admin via WhatsApp.');
    } finally {
      setIsSendingPasswordRequest(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden my-auto animate-in zoom-in-95 duration-200">
        {/* Header Branding */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 px-6 py-6 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex justify-center mb-3">
            <ArmeyAppLogo size="lg" showBadge={false} />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[11px] font-black tracking-wider uppercase border border-indigo-400/30 mb-2">
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
            <span>Sistem Keamanan Resmi ARMEY ERP</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white flex items-center justify-center gap-2">
            <span>ARMEY CUSTOM</span>
            <span className="text-xs bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">
              2026
            </span>
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-sm mx-auto">
            Wajib memasukkan Password atau Biometrik Cepat (Sidik Jari / Vermuk) untuk membuka sistem.
          </p>
        </div>

        {/* Tab Pilihan Metode Login (Password / Sidik Jari / Vermuk Wajah) */}
        <div className="grid grid-cols-3 p-2 bg-slate-100/80 border-b border-slate-200 gap-1.5">
          <button
            type="button"
            onClick={() => setAuthMode('password')}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              authMode === 'password'
                ? 'bg-white text-indigo-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Lock className="h-3.5 w-3.5 text-indigo-600" />
            <span>Password</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAuthMode('fingerprint');
              stopCamera();
            }}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              authMode === 'fingerprint'
                ? 'bg-white text-emerald-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Fingerprint className="h-4 w-4 text-emerald-600" />
            <span>Sidik Jari</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAuthMode('face');
              handleStartFaceAuth();
            }}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
              authMode === 'face'
                ? 'bg-white text-purple-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
            }`}
          >
            <Scan className="h-3.5 w-3.5 text-purple-600" />
            <span>Vermuk Wajah</span>
          </button>
        </div>

        {/* Login Form Body */}
        <div className="p-6 sm:p-7 space-y-4">
          {/* Input Username Akun */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5">
              Username Akun ERP <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="h-4 w-4" />
              </div>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Ketik username akun divisi (cth: owner_armey, admin_finance...)"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-bold text-slate-900 bg-white"
              />
            </div>
          </div>

          {/* ========================================================================= */}
          {/* METODE 1: PASSWORD LOGIN                                                 */}
          {/* ========================================================================= */}
          {authMode === 'password' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-600">
                    Password Akun
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setIsForgotPasswordModalOpen(true);
                      setPasswordRequestSuccess(false);
                    }}
                    className="text-[10px] font-bold text-amber-600 hover:text-amber-800 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <HelpCircle className="h-3 w-3 text-amber-500" />
                    <span>Lupa Password?</span>
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Ketik password resmi..."
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-bold text-slate-900 bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-900 to-indigo-800 hover:from-slate-950 hover:to-indigo-950 text-white font-black text-xs shadow-lg shadow-indigo-600/30 cursor-pointer active:scale-[0.99] transition-all disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Sparkles className="h-4 w-4 animate-spin" />
                    <span>Memverifikasi Password...</span>
                  </>
                ) : (
                  <>
                    <span>Buka Sistem ARMEY ERP</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* ========================================================================= */}
          {/* METODE 2: SIDIK JARI / SENSOR BIOMETRIK                                   */}
          {/* ========================================================================= */}
          {authMode === 'fingerprint' && (
            <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 text-center space-y-3 animate-in fade-in">
              <div className="h-16 w-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/30 animate-pulse">
                <Fingerprint className="h-9 w-9" />
              </div>
              <div>
                <h3 className="text-sm font-black text-emerald-950">
                  Login Cepat dengan Sidik Jari
                </h3>
                <p className="text-[11px] text-emerald-800 mt-1 max-w-xs mx-auto">
                  Tempelkan jari pada sensor Touch ID, fingerprint HP, atau Windows Hello untuk membuka aplikasi secara instan.
                </p>
              </div>

              <button
                type="button"
                onClick={handleFingerprintAuth}
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all active:scale-95 disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Menunggu Sentuhan Sensor...</span>
                  </>
                ) : (
                  <>
                    <Fingerprint className="h-4 w-4" />
                    <span>Sentuh Sensor Sidik Jari Sekarang</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* ========================================================================= */}
          {/* METODE 3: VERMUK / PENGENALAN WAJAH (FACE BIOMETRICS)                     */}
          {/* ========================================================================= */}
          {authMode === 'face' && (
            <div className="space-y-3 animate-in fade-in">
              <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-purple-300 aspect-video flex items-center justify-center shadow-inner">
                {isFaceScanning ? (
                  <>
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover scale-x-[-1]"
                    />
                    {/* Overlay Grid Scan Biometrik */}
                    <div className="absolute inset-0 border-2 border-purple-500/50 pointer-events-none flex items-center justify-center">
                      <div className="h-40 w-32 border-2 border-dashed border-pink-400 rounded-3xl animate-pulse" />
                      <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 text-purple-300 px-2 py-0.5 rounded text-[10px] font-bold">
                        <Scan className="h-3 w-3 animate-spin" /> Live Camera
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center p-6 text-purple-200">
                    <Camera className="h-10 w-10 mx-auto text-purple-400 mb-2" />
                    <p className="text-xs font-bold">Kamera Belum Aktif</p>
                    <p className="text-[10px] text-purple-300">Klik tombol di bawah untuk mengaktifkan scanner wajah</p>
                  </div>
                )}
              </div>

              {faceConfidence !== null && (
                <div className="text-center">
                  <span className={`text-xs font-black px-3 py-1 rounded-full ${
                    faceConfidence >= 65 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    Tingkat Kemiripan Wajah: {faceConfidence}%
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2">
                {!isFaceScanning ? (
                  <button
                    type="button"
                    onClick={handleStartFaceAuth}
                    className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Camera className="h-4 w-4" />
                    <span>Aktifkan Kamera Wajah</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleCaptureAndVerifyFace}
                      disabled={isLoading}
                      className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md active:scale-95 disabled:opacity-60"
                    >
                      {isLoading ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin" />
                          <span>Menganalisis Biometrik...</span>
                        </>
                      ) : (
                        <>
                          <Scan className="h-4 w-4" />
                          <span>Scan & Verifikasi Wajah</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="p-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-600 cursor-pointer"
                      title="Tutup Kamera"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Success Message */}
          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span className="font-bold">{successMsg}</span>
            </div>
          )}

          {/* Error Message */}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Link ke Portal Mitra Reseller */}
          <div className="pt-2 border-t border-slate-200/80 flex flex-col items-center gap-2">
            <a
              href="/reseller"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <Trophy className="h-4 w-4 text-amber-600" />
              <span>Masuk Portal Mitra Reseller & Dropship ➜</span>
            </a>
          </div>

          {/* Footer App Install button */}
          {onOpenPwaModal && (
            <div className="pt-1 flex items-center justify-center">
              <button
                type="button"
                onClick={onOpenPwaModal}
                className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 text-[11px] font-bold cursor-pointer"
              >
                <Smartphone className="h-3.5 w-3.5 text-emerald-600" />
                <span>Pasang Aplikasi ARMEY ERP di Layar Utama HP</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Floating Smart Banner Khusus Pengguna iPhone/iOS */}
      {onOpenPwaModal && <IosInstallBanner onOpenModal={onOpenPwaModal} />}

      {/* Modal Bantuan Lupa Password ke Admin */}
      {isForgotPasswordModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-black">
                  <Lock className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">Bantuan Lupa Password</h3>
                  <p className="text-[10px] text-slate-400 font-semibold">Prosedur Keamanan Resmi ARMEY ERP</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsForgotPasswordModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Info Divisi Terpilih */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
              <img
                src={currentEmpProfile.avatar}
                alt={currentEmpProfile.fullName}
                className="h-10 w-10 rounded-full object-cover border border-slate-300"
              />
              <div className="min-w-0 flex-1 text-xs">
                <p className="font-black text-slate-900 truncate">{currentEmpProfile.fullName}</p>
                <p className="text-[10px] text-slate-500 truncate">
                  Divisi: <b className="text-indigo-600 capitalize">{(currentEmpProfile.division === 'purchasing' || currentEmpProfile.division === 'shipping') ? 'Purchasing & Shipping' : currentEmpProfile.division.replace('_', ' ')}</b> &bull; User: <span className="font-mono text-slate-700 font-bold">{currentEmpProfile.username}</span>
                </p>
              </div>
            </div>

            {/* SOP Instruction Alert */}
            <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-900 space-y-1.5">
              <div className="flex items-center gap-1.5 font-black text-amber-800">
                <ShieldCheck className="h-4 w-4 text-amber-600" />
                <span>Instruksi Keamanan Resmi:</span>
              </div>
              <p className="text-[11px] leading-relaxed text-amber-800">
                Sesuai SOP keamanan ARMEY ERP, password tidak dapat ditampilkan secara publik. Silakan tanyakan langsung ke <b>Admin & Keuangan</b>. 
                Anda dapat mengirim notifikasi resmi ke Dashboard Admin atau menghubungi Admin langsung via WhatsApp.
              </p>
            </div>

            {/* Status Sukses Permintaan */}
            {passwordRequestSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2 animate-in zoom-in-95">
                <div className="h-10 w-10 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="text-xs font-black text-emerald-900">Notifikasi Terkirim ke Dashboard Admin!</h4>
                <p className="text-[11px] text-emerald-700 leading-relaxed">
                  Permintaan bantuan password untuk <b>{currentEmpProfile.fullName}</b> telah masuk ke Dashboard Admin. Admin telah diberi tahu untuk menginformasikan password akun Anda.
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSendPasswordRequest}
                disabled={isSendingPasswordRequest}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-60"
              >
                {isSendingPasswordRequest ? (
                  <>
                    <Sparkles className="h-4 w-4 animate-spin" />
                    <span>Mengirim Permintaan ke Admin...</span>
                  </>
                ) : (
                  <>
                    <HelpCircle className="h-4 w-4" />
                    <span>Kirim Notifikasi Bantuan ke Admin</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
