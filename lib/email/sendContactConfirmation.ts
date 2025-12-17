import { Resend } from 'resend';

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
