import { NextResponse } from 'next/server';

const ipRateStore = new Map();
const idempotencyStore = new Map();

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;

function sanitizeText(value, maxLength = 250) {
  return String(value || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function checkSameOrigin(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) {
    return true;
  }
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = ipRateStore.get(ip);
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    ipRateStore.set(ip, { count: 1, windowStart: now });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function determineRouting(consultationType) {
  switch (consultationType) {
    case 'consultant-dermatology':
      return {
        routingQueue: 'CONSULTANT_DERMATOLOGY_DESK',
        priority: 'high',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
    case 'aesthetic-medicine':
      return {
        routingQueue: 'AESTHETIC_PHYSICIAN_DESK',
        priority: 'standard',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
    case 'private-gp-screening':
      return {
        routingQueue: 'PRIVATE_GP_DESK',
        priority: 'high',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
    case 'medical-laser-skin':
      return {
        routingQueue: 'LASER_DIAGNOSTICS_DESK',
        priority: 'standard',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
    default:
      return {
        routingQueue: 'MARYLEBONE_RECEPTION_DESK',
        priority: 'standard',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
  }
}

async function triggerErrorAlert(context, error) {
  const webhookUrl = process.env.ALERT_WEBHOOK_URL;
  console.error('[uk-clinic-lead-capture-error]', {
    context,
    message: error?.message || 'Unknown error',
    timestamp: new Date().toISOString(),
  });
  if (!webhookUrl) {
    return;
  }
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service: 'cavendish-harley-clinic-lead-capture',
        context,
        error: error?.message || 'Unknown error',
        timestamp: new Date().toISOString(),
      }),
    });
  } catch (webhookErr) {
    console.error('[alert-webhook-failed]', webhookErr?.message);
  }
}

async function persistAndDispatchLead(record) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const resendKey = process.env.RESEND_API_KEY;

  let mode = 'demo-fallback';

  if (supabaseUrl && supabaseKey) {
    const dbRes = await fetch(`${supabaseUrl}/rest/v1/uk_clinic_consultation_requests`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        reference_id: record.referenceId,
        idempotency_key: record.idempotencyKey,
        routing_queue: record.routingQueue,
        priority: record.priority,
        full_name: record.fullName,
        email: record.email,
        phone: record.phone,
        consultation_type: record.consultationType,
        preferred_window: record.preferredWindow,
        patient_status: record.patientStatus,
        general_notes: record.generalNotes,
        uk_gdpr_consent: record.ukGdprConsent,
        reminder_opt_in: record.reminderOptIn,
        pecr_marketing_opt_in: record.pecrMarketingOptIn,
      }),
    });
    if (!dbRes.ok) {
      throw new Error(`Supabase persistence returned HTTP ${dbRes.status}`);
    }
    mode = 'supabase-postgres';
  } else if (upstashUrl && upstashToken) {
    const queueRes = await fetch(`${upstashUrl}/rpush/uk_clinic_consultation_queue`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${upstashToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([JSON.stringify(record)]),
    });
    if (!queueRes.ok) {
      throw new Error(`Upstash Redis queue returned HTTP ${queueRes.status}`);
    }
    mode = 'upstash-durable-queue';
  }

  if (resendKey && process.env.LEAD_FROM_EMAIL && process.env.LEAD_TO_EMAIL) {
    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL,
        to: [process.env.LEAD_TO_EMAIL],
        subject: `[${record.routingQueue}] ${record.referenceId} (${record.consultationType})`,
        text: `UK Clinic Consultation Request ${record.referenceId}\nPatient: ${record.fullName}\nPhone: ${record.phone}\nEmail: ${record.email}\nType: ${record.consultationType}\nWindow: ${record.preferredWindow}\nStatus: ${record.patientStatus}`,
      }),
    });
    if (!mailRes.ok) {
      await triggerErrorAlert('transactional-email-dispatch', new Error(`HTTP ${mailRes.status}`));
    }
  }

  return mode;
}

export async function POST(request) {
  try {
    // 1. Listener: Same-Origin verification
    if (!checkSameOrigin(request)) {
      return NextResponse.json(
        { error: 'Cross-origin request rejected.' },
        { status: 403 }
      );
    }

    // 2. Listener: IP Rate Limiting
    const clientIp = getClientIp(request);
    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        {
          error:
            'Too many requests received from this connection. Please wait a few minutes or telephone 020 7946 0182 directly.',
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // 3. Listener: Honeypot trap (silent 200 OK on bot fill)
    if (body && typeof body.website_url === 'string' && body.website_url.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: 'CH-ACCEPTED',
          routingQueue: 'MARYLEBONE_RECEPTION_DESK',
          responseSla: 'Within 2 working hours [DEMO SLA]',
          fullName: 'Patient',
          mode: 'demo-fallback',
        },
        { status: 200 }
      );
    }

    // 4. Listener: Idempotency-Key deduplication
    const idempotencyKey = sanitizeText(request.headers.get('idempotency-key'), 100);
    if (idempotencyKey && idempotencyStore.has(idempotencyKey)) {
      return NextResponse.json(idempotencyStore.get(idempotencyKey), { status: 200 });
    }

    // 5. Translator: Server-side sanitization & UK validation
    const fullName = sanitizeText(body?.fullName, 120);
    const email = sanitizeText(body?.email, 160).toLowerCase();
    const phone = sanitizeText(body?.phone, 40);
    const consultationType = sanitizeText(body?.consultationType || 'consultant-dermatology', 60);
    const patientStatus = sanitizeText(body?.patientStatus || 'new-patient', 40);
    const preferredWindow = sanitizeText(body?.preferredWindow || 'morning', 40);
    const generalNotes = sanitizeText(body?.generalNotes || '', 600);
    const ukGdprConsent = Boolean(body?.ukGdprConsent);
    const reminderOptIn = Boolean(body?.reminderOptIn);
    const pecrMarketingOptIn = Boolean(body?.pecrMarketingOptIn);

    const fieldErrors = {};
    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = 'Please provide a valid email address.';
    }
    if (phone.replace(/[^0-9+]/g, '').length < 9) {
      fieldErrors.phone = 'Please provide a valid UK mobile or landline number.';
    }
    if (!ukGdprConsent) {
      fieldErrors.ukGdprConsent = 'Privacy Policy acknowledgement is required under UK GDPR.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { error: 'Please review the highlighted required fields below.', fieldErrors },
        { status: 400 }
      );
    }

    const routing = determineRouting(consultationType);
    const referenceId = `CH-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

    const record = {
      referenceId,
      idempotencyKey: idempotencyKey || null,
      fullName,
      email,
      phone,
      consultationType,
      patientStatus,
      preferredWindow,
      generalNotes,
      ukGdprConsent,
      reminderOptIn,
      pecrMarketingOptIn,
      ...routing,
      receivedAt: new Date().toISOString(),
    };

    // 6. Brain: Durable queue persistence & optional transactional email
    const mode = await persistAndDispatchLead(record);

    const responsePayload = {
      ok: true,
      referenceId: record.referenceId,
      routingQueue: record.routingQueue,
      priority: record.priority,
      responseSla: record.responseSla,
      fullName: record.fullName,
      mode,
    };

    if (idempotencyKey) {
      idempotencyStore.set(idempotencyKey, responsePayload);
    }

    return NextResponse.json(responsePayload, { status: 201 });
  } catch (error) {
    await triggerErrorAlert('uk-clinic-lead-capture-handler', error);
    return NextResponse.json(
      {
        error:
          'We could not submit your request automatically. Please telephone Marylebone reception on 020 7946 0182.',
      },
      { status: 500 }
    );
  }
}
