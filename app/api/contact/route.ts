import { ContactFormValues, ResponseMessage } from '@/types/contact.types';
import { validateContact } from '@/lib/contactValidation';
//import ratelimit from '@/lib/security/rateLimit';
import { verifyCaptcha } from '@/lib/security/verifyCaptcha';
// import { sendContactConfirmation } from '@/lib/email/sendContactConfirmation';
//import { checkHoneypotTimestamp } from '@/lib/security/honeypot';
import sanitizeHtml from 'sanitize-html';

const routeHandler = async (req: Request) => {
  try {
    const body: ContactFormValues & {
      unelma?: string;
      timeStamp?: string;
      captchaToken?: string;
    } = await req.json();

    if (body.unelma) return new Response(null, { status: 204 });

    /*if (!checkHoneypotTimestamp(body.timeStamp)) {
      return new Response(null, { status: 204 });
    }*/
    const captchaResult = await verifyCaptcha(body.captchaToken);

    if (!captchaResult.success) {
      return new Response(JSON.stringify({ error: captchaResult.error }), {
        status: 400,
      });
    }

    const error = validateContact(body);
    if (error) {
      return new Response(JSON.stringify({ error }), { status: 400 });
    }

    const name = sanitizeHtml((body.name || '').trim());
    const email = sanitizeHtml((body.email || '').trim().toLowerCase());
    const phone = sanitizeHtml((body.phone || '').trim());
    const message = sanitizeHtml((body.message || '').trim());
    const date = new Date().toISOString();
    const apiEndpoint = process.env.NEXT_PUBLIC_STRAPI_URL;

    if (!apiEndpoint) {
      return new Response(
        JSON.stringify({
          error:
            'Oops! Server error. We’re working to fix it. Try again later.',
        }),
        {
          status: 500,
        },
      );
    }

    const response = await fetch(`${apiEndpoint}/api/contacts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: {
          name,
          email,
          phone: phone || null,
          message,
          date,
        },
      }),
    });

    const data = (await response.json()) as ResponseMessage;

    if (!response.ok) {
      return new Response(
        JSON.stringify({
          error:
            data.message ||
            'Oops! We couldn’t send your message. Please try again.',
        }),
        { status: response.status },
      );
    }

    // await sendContactConfirmation(email, name); // this line is for the confirm email

    return new Response(
      JSON.stringify({
        message:
          'Thank you for contacting Unelma! We will get back to you asap.',
      }),
      { status: 200 },
    );
  } catch {
    return new Response(
      JSON.stringify({
        error: 'Sorry, we encountered an unexpected error. Please try again.',
      }),
      {
        status: 500,
      },
    );
  }
};

export const POST = routeHandler;

/*export const POST: (req: Request) => Promise<Response> = ratelimit(
  10,
  60_000,
)(routeHandler);
*/