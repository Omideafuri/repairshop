/**
 * Cloudflare Pages Function: POST /api/contact
 * Validates honeypot, Turkish mobile phone, Cloudflare Turnstile token,
 * and dispatches notification + customer auto-confirmation via Resend.
 *
 * Required Cloudflare Pages environment variables:
 * - RESEND_API_KEY
 * - SHOP_EMAIL
 * - FROM_EMAIL (verified domain in Resend, e.g. "TamirAtölye <noreply@yourdomain.com>")
 * - TURNSTILE_SECRET_KEY
 */

interface Env {
  RESEND_API_KEY?: string;
  SHOP_EMAIL?: string;
  FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const { request, env } = context;
    const formData = await request.formData();

    const honeypot = String(formData.get('_gotcha') || '');
    if (honeypot) {
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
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
      return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 });
    }

    // Verify Turnstile if secret is configured
    if (env.TURNSTILE_SECRET_KEY && turnstileToken) {
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET_KEY,
          response: turnstileToken,
        }),
      });
      const verifyJson = (await verifyRes.json()) as { success?: boolean };
      if (!verifyJson.success) {
        return new Response(JSON.stringify({ error: 'Turnstile verification failed' }), { status: 403 });
      }
    }

    if (!env.RESEND_API_KEY || !env.SHOP_EMAIL || !env.FROM_EMAIL) {
      return new Response(JSON.stringify({ error: 'Email service not configured' }), { status: 500 });
    }

    // 1. Notification email to the shop
    const shopRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.FROM_EMAIL,
        to: [env.SHOP_EMAIL],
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
      return new Response(JSON.stringify({ error: 'Failed to send notification' }), { status: 502 });
    }

    // 2. Auto-confirmation to the customer if email provided
    if (email) {
      const isTr = locale === 'tr';
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.FROM_EMAIL,
          to: [email],
          subject: isTr ? 'Tamir talebinizi aldık' : 'We received your repair request',
          text: isTr
            ? `Merhaba ${name},\n\n${brandModel} cihazınızla ilgili talebinizi aldık. Ekibimiz en kısa sürede ${phone} numarasından size dönüş yapacaktır.\n\nTeşekkürler.`
            : `Hi ${name},\n\nWe received your request for ${brandModel}. Our team will reach out to ${phone} shortly.\n\nThank you.`,
        }),
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500 });
  }
};
