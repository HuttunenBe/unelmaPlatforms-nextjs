/*import { Resend } from 'resend';

// const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactConfirmation(email: string, name: string) {
//   try {
//     await resend.emails.send({
//       from: 'Unelma Contact <contact@beniitta-huttunen.com>',
//       to: [email],
//       subject: 'We received your message — Unelma',
//       html: `
//         <div style="font-family: Arial, sans-serif; line-height: 1.6;">
//           <h2>Hello ${name || 'there'},</h2>
//           <p>Thank you for reaching out to Unelma! Your message has been successfully received.</p>
//           <p>We will get back to you as soon as possible.</p>
          

//           <p>Best regards,
// Unelma Team</p>
//         </div>
//       `,
//     });

//     return true;
//   } catch (err) {
//     console.error('Email error:', err);
//     return false;
//   }
}

/*import nodemailer from 'nodemailer';

export async function sendContactConfirmation(email: string, name: string) {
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
  } catch (err) {
    return false;
  }
}



/*import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactConfirmation(email: string, name: string) {
  try {
    await resend.emails.send({
      from: 'Unelma <huttunenbeniitta@gmail.com>',
      to: [email],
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
  } catch (err) {
    console.error('Email error:', err);
    return false;
  }
}
*/
