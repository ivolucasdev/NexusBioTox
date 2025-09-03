const nodemailer = require('nodemailer');

// Netlify Function: send-email
// Expects a POST request with JSON body: { to, subject, payload }
// payload can be an object with form fields (name, email, company, phone, service, message)

exports.handler = async (event, context) => {
  // CORS preflight
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: JSON.stringify({ ok: true }) };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch (err) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON body' }) };
  }

  const { to, subject, payload } = body;

  if (!to || !subject || !payload) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Missing required fields: to, subject, payload' }) };
  }

  // Check SMTP configuration in environment variables
  const SMTP_HOST = process.env.SMTP_HOST;
  const SMTP_PORT = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : undefined;
  const SMTP_USER = process.env.SMTP_USER;
  const SMTP_PASS = process.env.SMTP_PASS;
  const FROM_EMAIL = process.env.FROM_EMAIL || SMTP_USER;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !FROM_EMAIL) {
    console.error('SMTP not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and FROM_EMAIL.');
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'SMTP not configured on server. Please set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and FROM_EMAIL.' })
    };
  }

  // Create transporter
  let transporter;
  try {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465, // true for 465, false for other ports
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS
      }
    });
  } catch (err) {
    console.error('Error creating transporter', err);
    return { statusCode: 500, headers, body: JSON.stringify({ error: 'Failed to create email transporter' }) };
  }

  // Build message body (text + html)
  const formatPayloadText = (p) => {
    if (typeof p === 'string') return p;
    if (typeof p !== 'object' || p === null) return String(p);

    const pairs = [];
    for (const key of Object.keys(p)) {
      const value = p[key];
      if (Array.isArray(value)) {
        pairs.push(`${key}: ${value.join(', ')}`);
      } else if (typeof value === 'object' && value !== null) {
        pairs.push(`${key}: ${JSON.stringify(value)}`);
      } else {
        pairs.push(`${key}: ${value}`);
      }
    }
    return pairs.join('\n');
  };

  const textBody = formatPayloadText(payload);
  const htmlBody = `<pre style="font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; white-space: pre-wrap;">${escapeHtml(textBody)}</pre>`;

  async function send() {
    const mailOptions = {
      from: FROM_EMAIL,
      to,
      subject,
      text: textBody,
      html: htmlBody
    };

    return transporter.sendMail(mailOptions);
  }

  try {
    const info = await send();
    console.log('Message sent: %s', info.messageId);
    return { statusCode: 200, headers, body: JSON.stringify({ ok: true, messageId: info.messageId }) };
  } catch (err) {
    console.error('Error sending email', err);
    return { statusCode: 500, headers, body: JSON.stringify({ error: 'Failed to send email' }) };
  }
};

function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
