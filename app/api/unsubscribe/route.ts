import { validateUnSubscribe } from '@/lib/unsubscribeValidation';
import { NewsletterFormValues, UserResponse } from '@/types/contact.types';

export async function PATCH(req: Request) {
  try {
    const body: NewsletterFormValues = await req.json();
    const { email } = body;

    const error = validateUnSubscribe(body);
    if (error) {
      return new Response(JSON.stringify({ error }), { status: 400 });
    }

    const apiEndpoint = process.env.UNELMA_API_ENDPOINT;
    const apiToken = process.env.YOUR_API_TOKEN;
    const listUid = process.env.UNELMA_LIST_UID;

    if (!apiEndpoint || !apiToken || !listUid) {
      return new Response(JSON.stringify({ error: 'Missing API info' }), {
        status: 500,
      });
    }

    const fetchUser = await fetch(
      `${apiEndpoint}/subscribers/email/${encodeURIComponent(email)}?api_token=${apiToken}`,
    );

    const userData = (await fetchUser.json()) as UserResponse;

    if (fetchUser.ok && userData.subscribers) {
      const subscriber = userData.subscribers.find(
        status => status.list_uid === listUid,
      );

      if (!subscriber) {
        return new Response(
          JSON.stringify({ error: 'You are not subscribed' }),
          { status: 200 },
        );
      }

      if (subscriber.status === 'unsubscribed') {
        return new Response(
          JSON.stringify({ message: 'You are already unsubscribed.' }),
          { status: 200 },
        );
      }
    }

    const response = await fetch(
      `${apiEndpoint}/lists/${listUid}/subscribers/email/${encodeURIComponent(email)}/unsubscribe?api_token=${apiToken}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
      },
    );

    const data = await response.json();

    if (!response.ok) {
      return new Response(
        JSON.stringify({ error: data.message || 'Failed to unsubscribe' }),
        { status: response.status },
      );
    }

    return new Response(
      JSON.stringify({ message: 'Unsubscribed successfully' }),
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Something went wrong' }), {
      status: 500,
    });
  }
}
