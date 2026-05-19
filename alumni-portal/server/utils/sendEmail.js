// sendEmail.js — Brevo API via axios (already installed)
const axios = require('axios');

const sendEmail = async ({ to, subject, html }) => {
  const apiKey = process.env.BREVO_API_KEY;

  if (!apiKey) {
    console.warn('⚠️  BREVO_API_KEY not set — OTP printed below:');
    const otpMatch = html.match(/letter-spacing:14px[^>]*>(\d{6})/);
    console.log('📧 TO:', to, '| OTP:', otpMatch ? otpMatch[1] : '(see html)');
    return { success: true };
  }

  const fromAddress = process.env.EMAIL_FROM_ADDRESS;
  const fromName    = process.env.EMAIL_FROM_NAME || 'Alumni Portal';

  try {
    const response = await axios.post(
      'https://api.brevo.com/v3/smtp/email',
      {
        sender:      { name: fromName, email: fromAddress },
        to:          [{ email: to }],
        subject:     subject,
        htmlContent: html,
      },
      {
        headers: {
          'api-key':      apiKey,
          'Content-Type': 'application/json',
          'Accept':       'application/json',
        },
        timeout: 15000,
      }
    );

    console.log(`✅ Email sent via Brevo → ${to} (messageId: ${response.data?.messageId})`);
    return { success: true };

  } catch (err) {
    const status = err.response?.status;
    const detail = JSON.stringify(err.response?.data || err.message);
    console.error(`❌ Brevo error [${status}]: ${detail}`);
    throw new Error(`Email could not be sent: ${detail}`);
  }
};

module.exports = sendEmail;
