import nodemailer from 'nodemailer';

export async function sendContactConfirmation(email, name) {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      replyTo: process.env.SMTP_REPLY_TO,
      subject: 'We received your message — Unelma',
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Hello ${name || 'there'},</h2>
          <p>Thank you for reaching out to Unelma! Your message has been successfully received.</p>
          <p>We will get back to you as soon as possible.</p>
          <br />
          <p>Best regards,<br/>Unelma Team</p>
        </div>
      `,
    });

    return true;
  } catch (error) {
    return false;
  }
}
