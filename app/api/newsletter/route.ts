import { validateNewsletter } from '@/lib/newsletterValidation';
import {
  NewsletterFormValues,
  UserResponse,
  ResponseMessage,
} from '@/types/contact.types';

export async function POST(req: Request) {
  try {
    const body: NewsletterFormValues = await req.json();
    const { name, email, source } = body;

    const error = validateNewsletter(body);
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

    if (!fetchUser.ok) {
      return new Response(
        JSON.stringify({ error: 'Failed to fetch subscriber' }),
        { status: fetchUser.status },
      );
    }

    const userData = (await fetchUser.json()) as UserResponse;

    if (fetchUser.ok && userData.subscribers) {
      const subscriber = userData.subscribers.find(
        status => status.list_uid === listUid,
      );

      if (subscriber) {
        if (subscriber.status === 'subscribed') {
          return new Response(
            JSON.stringify({ message: 'You are already subscribed.' }),
            { status: 200 },
          );
        }

        if (subscriber.status === 'unsubscribed') {
          const toggleStatus = await fetch(
            `${apiEndpoint}/lists/${listUid}/subscribers/${subscriber.id}/subscribe?api_token=${apiToken}`,
            { method: 'PATCH' },
          );

          if (!toggleStatus.ok) {
            const toggleData = (await toggleStatus.json()) as ResponseMessage;
            return new Response(
              JSON.stringify({
                error: toggleData.message || 'Failed to re-subscribe',
              }),
              { status: toggleStatus.status },
            );
          }

          return new Response(
            JSON.stringify({
              message: 'You have been re-subscribed successfully',
            }),
            { status: 200 },
          );
        }
      }
    }

    const response = await fetch(
      `${apiEndpoint}/subscribers?api_token=${apiToken}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          EMAIL: email,
          NAME: name,
          FIND: source,
          list_uid: listUid,
          status: 'subscribed',
        }),
      },
    );

    const data = (await response.json()) as ResponseMessage;

    if (!response.ok) {
      return new Response(
        JSON.stringify({ error: data.message || 'Failed to subscribe' }),
        { status: response.status },
      );
    }

    return new Response(
      JSON.stringify({ message: 'Subscribed successfully' }),
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Something went wrong' }), {
      status: 500,
    });
  }
}
