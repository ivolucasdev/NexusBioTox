const nodemailer = require('nodemailer');

exports.handler = async function(event, context) {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };

  // Se o envio vier como multipart/form-data, Netlify Functions precisam de parsing adicional.
  const contentType = event.headers['content-type'] || event.headers['Content-Type'] || '';

  try {
    let payload = {};
    if (contentType.includes('application/json')) {
      payload = JSON.parse(event.body || '{}');
    } else {
      // Fallback: tentar decodificar forma simples
      payload = { raw: event.body };
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    const message = {
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.SMTP_FROM || process.env.SMTP_USER,
      subject: `Nova solicitação de orçamento - ${payload.name || 'Sem nome'}`,
      text: JSON.stringify(payload, null, 2)
    };

    await transporter.sendMail(message);
    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    console.error('send-quote error', err);
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
