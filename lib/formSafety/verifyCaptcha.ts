export async function verifyCaptcha(token?: string) {
  if (!token) {
    return { success: false, error: 'Missing CAPTCHA token' };
  }

  const secretKey = process.env.RECAPTCHA_SECRET_KEY;
  if (!secretKey) {
    return { success: false, error: 'Missing CAPTCHA key' };
  }

  try {
    const response = await fetch(
      `https://www.google.com/recaptcha/api/siteverify`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `secret=${secretKey}&response=${token}`,
      },
    );

    const data = await response.json();

    if (!data.success) {
      return { success: false, error: 'Invalid CAPTCHA' };
    }

    return { success: true };
  } catch (error) {
    console.error('CAPTCHA verification error:', error);
    return { success: false, error: 'Failed to verify CAPTCHA' };
  }
}
