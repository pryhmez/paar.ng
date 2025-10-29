import { NextRequest, NextResponse } from 'next/server';

function validateBasic(fields: Record<string, unknown>) {
  const name = String(fields.name || '').trim();
  const email = String(fields.email || '').trim();
  const phone = String(fields.phone || '').trim();
  const containerNumber = String(fields.containerNumber || '').trim();
  if (!name || !email || !phone || !containerNumber) return false;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
  if (!/^[+0-9\s-]{7,20}$/.test(phone)) return false;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type') || '';
    let payload: Record<string, unknown> = {};

    if (contentType.includes('multipart/form-data')) {
      const form = await req.formData();
      payload = {
        name: form.get('name') as string,
        email: form.get('email') as string,
        phone: form.get('phone') as string,
        containerNumber: form.get('containerNumber') as string,
      };
    } else {
      payload = await req.json();
    }

    if (!validateBasic(payload)) {
      return NextResponse.json({ ok: false, error: 'Invalid payload' }, { status: 400 });
    }

    return NextResponse.json({ ok: true, id: `req_${Date.now()}` });
  } catch (err) {
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}


