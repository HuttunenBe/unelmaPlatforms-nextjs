import { ContactFormValues } from '@/types/contact.types';
import { validateContact } from '@/lib/contactValidation';

export async function POST(req: Request) {
  try {
    const body: ContactFormValues = await req.json();

    const error = validateContact(body);
    if (error) {
      return new Response(JSON.stringify({ error }), { status: 400 });
    }

    const { name, email, phone, message } = body;
    const apiEndpoint = process.env.NEXT_PUBLIC_STRAPI_URL;

    if (!apiEndpoint) {
      return new Response(JSON.stringify({ error: 'Missing API info' }), {
        status: 500,
      });
    }

    const response = await fetch(`${apiEndpoint}/api/contacts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: {
          name,
          email,
          phone,
          message,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return new Response(
        JSON.stringify({ error: data.message || 'Failed to send message' }),
        { status: response.status },
      );
    }

    return new Response(
      JSON.stringify({ message: 'Thank you! Message sent successfully' }),
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Something went wrong' }), {
      status: 500,
    });
  }
}

/*import { validateContact } from '@/lib/contactValidation';
import { ContactFormValues } from '@/types/contact.types';

export async function POST(req: Request) {
  try {
    const body: ContactFormValues = await req.json();

    const error = validateContact(body);
    if (error) {
      return new Response(JSON.stringify({ error }), { status: 400 });
    }

    const { name, email, phone, message } = body;
    const apiEndpoint = process.env.UNELMA_API_ENDPOINT;
    const apiToken = process.env.YOUR_API_TOKEN;
    const listUid = process.env.UNELMA_LIST_UID_CONTACT;

    if (!apiEndpoint || !apiToken || !listUid) {
      return new Response(JSON.stringify({ error: 'Missing API info' }), {
        status: 500,
      });
    }

    const response = await fetch(`${apiEndpoint}?api_token=${apiToken}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        EMAIL: email,
        NAME: name,
        PHONE: phone,
        MESSAGE: message,
        list_uid: listUid,
        status: 'subscribed',
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return new Response(
        JSON.stringify({ error: data.message || 'Failed to send message' }),
        { status: response.status }
      );
    }

    return new Response(
      JSON.stringify({ message: 'Message sent successfully' }),
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Something went wrong' }), {
      status: 500,
    });
  }
}
*/
