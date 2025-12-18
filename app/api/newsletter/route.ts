import { validateNewsletter } from '@/lib/newsletterValidation';
import {
  NewsletterFormValues,
  UserResponse,
  ResponseMessage,
} from '@/types/contact.types';
import sanitizeHtml from 'sanitize-html';
import { formSafety } from '@/lib/formSafety/formSafetyWrapper';

async function newsletterHandler(body: NewsletterFormValues) {
  try {
    const name = sanitizeHtml(body.name?.trim() || '');
    const email = sanitizeHtml(body.email?.trim().toLowerCase() || '');
    const source = sanitizeHtml(body.source?.trim() || '');

    const error = validateNewsletter(body);
    if (error) {
      return new Response(JSON.stringify({ error }), { status: 400 });
    }

    const apiEndpoint = process.env.UNELMA_API_ENDPOINT;
    const apiToken = process.env.YOUR_API_TOKEN;
    const listUid = process.env.UNELMA_LIST_UID;
    

    if (!apiEndpoint || !apiToken || !listUid) {
      return new Response(
        JSON.stringify({
          error: 'Oops! Server error. We’re working to fix it.',
        }),
        {
          status: 500,
        },
      );
    }

    const fetchUser = await fetch(
      `${apiEndpoint}/subscribers/email/${encodeURIComponent(email)}?api_token=${apiToken}`,
    );

    let existingSubscriber: string | null = null;
    let existingStatus: 'subscribed' | 'unsubscribed' | null = null;

    if (fetchUser.ok) {
      const userData = (await fetchUser.json()) as UserResponse;

      const subscriber = userData.subscribers?.find(
        sub => sub.list_uid === listUid,
      );

      if (subscriber) {
        existingSubscriber = subscriber.id;
        existingStatus = subscriber.status ?? null;
      }
    }

    if (existingSubscriber !== null) {
      const updateRes = await fetch(
        `${apiEndpoint}/subscribers/${existingSubscriber}?api_token=${apiToken}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            EMAIL: email,
            NAME: name,
            FIND: source,
          }),
        },
      );

      await updateRes.json();

      if (existingStatus === 'unsubscribed') {
        const reSubscribe = await fetch(
          `${apiEndpoint}/lists/${listUid}/subscribers/${existingSubscriber}/subscribe?api_token=${apiToken}`,
          {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
          },
        );

        await reSubscribe.json();
      }

      return new Response(
        JSON.stringify({
          message: 'Thank you! You’ve been added to our mailing list.',
        }),
        { status: 200 },
      );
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
    await response.json();

    return new Response(
      JSON.stringify({
        message: 'Thank you! You’ve been added to our newsletter.',
      }),
      { status: 200 },
    );
  } catch {
    return new Response(
      JSON.stringify({
        error: 'Sorry, we encountered an unexpected error. Please try again.',
      }),
      { status: 500 },
    );
  }
}

export const POST = formSafety(newsletterHandler);
