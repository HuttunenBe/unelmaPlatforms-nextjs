import { ContactFormValues, ResponseMessage } from '@/types/contact.types';
import { validateContact } from '@/lib/contactValidation';

export async function POST(req: Request) {
  try {
    const body: ContactFormValues = await req.json();

    const error = validateContact(body);
    if (error) {
      return new Response(JSON.stringify({ error }), { status: 400 });
    }

    const { name = '', email = '', phone = '', message = '', date = new Date().toISOString() } = body;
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
}
