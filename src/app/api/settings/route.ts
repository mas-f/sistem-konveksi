import { NextResponse } from 'next/server';
import { getSystemSettingsDb, saveSystemSettingsDb } from '@/lib/dbClient';
import { DEFAULT_SYSTEM_SETTINGS } from '@/lib/systemSettings';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const settings = getSystemSettingsDb();
    return NextResponse.json(
      { 
        success: true, 
        data: settings || DEFAULT_SYSTEM_SETTINGS 
      },
      { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' } }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: 'Gagal mengambil pengaturan sistem', error: error?.message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Data pengaturan tidak valid' },
        { status: 400 }
      );
    }

    const saved = saveSystemSettingsDb(body);
    return NextResponse.json({
      success: true,
      message: 'Pengaturan sistem berhasil disimpan secara terpusat',
      data: saved,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: 'Gagal menyimpan pengaturan sistem', error: error?.message },
      { status: 500 }
    );
  }
}
