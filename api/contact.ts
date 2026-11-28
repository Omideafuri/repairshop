/**
 * Vercel Serverless Function: POST /api/contact
 * Validates honeypot, required fields, Cloudflare Turnstile token,
 * and dispatches notification + customer auto-confirmation via Resend.
 *
 * Required Vercel Environment Variables:
 * - RESEND_API_KEY
 * - SHOP_EMAIL
 * - FROM_EMAIL (verified domain in Resend, e.g. "TamirAtölye <noreply@yourdomain.com>")
 * - TURNSTILE_SECRET_KEY (optional in dev; required in production)
 */
export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const honeypot = String(formData.get('_gotcha') || '');
    if (honeypot) {
      return Response.json({ ok: true }, { status: 200 });
    }

    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const deviceType = String(formData.get('deviceType') || '').trim();
    const brandModel = String(formData.get('brandModel') || '').trim();
    const problem = String(formData.get('problem') || '').trim();
    const locale = String(formData.get('locale') || 'tr');
    const turnstileToken = String(formData.get('cf-turnstile-response') || '');

    if (!name || !phone || !brandModel || !problem) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
    if (turnstileSecret && turnstileToken) {
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: turnstileToken,
        }),
      });
      const verifyJson = (await verifyRes.json()) as { success?: boolean };
      if (!verifyJson.success) {
        return Response.json({ error: 'Turnstile verification failed' }, { status: 403 });
      }
    }

    const resendKey = process.env.RESEND_API_KEY;
    const shopEmail = process.env.SHOP_EMAIL;
    const fromEmail = process.env.FROM_EMAIL;

    if (!resendKey || !shopEmail || !fromEmail) {
      return Response.json({ error: 'Email service not configured' }, { status: 500 });
    }

    const shopRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [shopEmail],
        subject: `Yeni Tamir Talebi: ${brandModel} (${name})`,
        text: [
          `Ad Soyad: ${name}`,
          `Telefon: ${phone}`,
          `E-posta: ${email || '-'}`,
          `Cihaz Türü: ${deviceType}`,
          `Marka/Model: ${brandModel}`,
          `Sorun: ${problem}`,
        ].join('\n'),
      }),
    });

    if (!shopRes.ok) {
      return Response.json({ error: 'Failed to send notification' }, { status: 502 });
    }

    if (email) {
      const isTr = locale === 'tr';
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [email],
          subject: isTr ? 'Tamir talebinizi aldık' : 'We received your repair request',
          text: isTr
            ? `Merhaba ${name},\n\n${brandModel} cihazınızla ilgili talebinizi aldık. Ekibimiz en kısa sürede ${phone} numarasından size dönüş yapacaktır.\n\nTeşekkürler.`
            : `Hi ${name},\n\nWe received your request for ${brandModel}. Our team will reach out to ${phone} shortly.\n\nThank you.`,
        }),
      });
    }

    return Response.json({ ok: true }, { status: 200 });
  } catch {
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
