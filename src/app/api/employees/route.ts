import { NextResponse } from 'next/server';
import { getOfficialEmployeesDb, saveOfficialEmployeesDb } from '@/lib/dbClient';
import { ArmeyOfficialEmployee, INITIAL_OFFICIAL_EMPLOYEES } from '@/lib/officialEmployeesData';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const employees = getOfficialEmployeesDb();
    return NextResponse.json({
      success: true,
      data: employees,
      count: employees.length,
      timestamp: Date.now(),
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
      }
    });
  } catch (error: any) {
    console.error('[API Employees GET] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal memuat data karyawan dari server', error: error?.message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    let employeesToSave: ArmeyOfficialEmployee[] = [];
    const current = getOfficialEmployeesDb();

    if (body && body.overrideAll && Array.isArray(body.employees)) {
      employeesToSave = body.employees;
    } else if (Array.isArray(body)) {
      employeesToSave = body;
    } else if (body && Array.isArray(body.employees)) {
      // Smart Merge di Server: Jangan hilangkan karyawan yang sudah ada
      const incoming: ArmeyOfficialEmployee[] = body.employees;
      const map = new Map<string, ArmeyOfficialEmployee>();
      current.forEach((e) => map.set(e.id, e));
      incoming.forEach((e) => map.set(e.id, { ...(map.get(e.id) || {}), ...e }));
      employeesToSave = Array.from(map.values());
    } else if (body && body.employee) {
      const existingIdx = current.findIndex((e) => e.id === body.employee.id);
      if (existingIdx >= 0) {
        current[existingIdx] = { ...current[existingIdx], ...body.employee };
      } else {
        current.unshift(body.employee);
      }
      employeesToSave = current;
    }

    // Pastikan akun Master Owner tidak hilang agar tidak terkunci
    const hasOwner = employeesToSave.some((e) => e.division === 'owner');
    if (!hasOwner) {
      employeesToSave = [INITIAL_OFFICIAL_EMPLOYEES[0], ...employeesToSave];
    }

    // Simpan ke database disk server secara persisten
    saveOfficialEmployeesDb(employeesToSave);

    return NextResponse.json({
      success: true,
      message: 'Data karyawan berhasil disinkronkan ke server cloud',
      data: employeesToSave,
      count: employeesToSave.length,
      timestamp: Date.now(),
    });
  } catch (error: any) {
    console.error('[API Employees POST] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal menyimpan data karyawan ke server', error: error?.message },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    // Reset data karyawan ke fresh (hanya master owner)
    saveOfficialEmployeesDb(INITIAL_OFFICIAL_EMPLOYEES);
    return NextResponse.json({
      success: true,
      message: 'Data karyawan berhasil di-reset ke akun master owner',
      data: INITIAL_OFFICIAL_EMPLOYEES,
      count: INITIAL_OFFICIAL_EMPLOYEES.length,
      timestamp: Date.now(),
    });
  } catch (error: any) {
    console.error('[API Employees DELETE] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal mereset data karyawan', error: error?.message },
      { status: 500 }
    );
  }
}
