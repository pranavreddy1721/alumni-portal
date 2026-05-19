// sendEmail.js — Brevo API using Node built-in https (no extra packages)
const https = require('https');

const sendEmail = async ({ to, subject, html }) => {
  const apiKey     = process.env.BREVO_API_KEY;
  const fromAddress = process.env.EMAIL_FROM_ADDRESS;
  const fromName   = process.env.EMAIL_FROM_NAME || 'Alumni Portal';

  if (!apiKey) {
    console.warn('⚠️  BREVO_API_KEY not set');
    const m = html.match(/letter-spacing:14px[^>]*>(\d{6})/);
    console.log('📧 TO:', to, '| OTP:', m ? m[1] : '(check html)');
    return { success: true };
  }

  const body = JSON.stringify({
    sender:      { name: fromName, email: fromAddress },
    to:          [{ email: to }],
    subject,
    htmlContent: html,
  });

  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.brevo.com',
      port:     443,
      path:     '/v3/smtp/email',
      method:   'POST',
      headers: {
        'api-key':        apiKey,
        'Content-Type':   'application/json',
        'Accept':         'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          console.log(`✅ Email sent via Brevo → ${to}`);
          resolve({ success: true });
        } else {
          console.error(`❌ Brevo error [${res.statusCode}]:`, data);
          reject(new Error(`Brevo ${res.statusCode}: ${data}`));
        }
      });
    });

    req.setTimeout(15000, () => {
      req.destroy();
      reject(new Error('Brevo request timed out after 15s'));
    });

    req.on('error', err => {
      console.error('❌ Brevo request error:', err.message);
      reject(new Error(`Email could not be sent: ${err.message}`));
    });

    req.write(body);
    req.end();
  });
};

module.exports = sendEmail;
