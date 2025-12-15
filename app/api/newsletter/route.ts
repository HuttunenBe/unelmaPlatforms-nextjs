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

    // Fetch existing user
    const fetchUser = await fetch(
      `${apiEndpoint}/subscribers/email/${encodeURIComponent(email)}?api_token=${apiToken}`,
    );

    // Check if user already exists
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

    // Update information if needed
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

      const updateData = await updateRes.json();

      if (!updateRes.ok) {
        return new Response(
          JSON.stringify({
            error:
              updateData.message || 'Unable to update subscription details.',
          }),
          { status: updateRes.status },
        );
      }

      // Resubscribe if person is as 'unsubscribed' in the system
      if (existingStatus === 'unsubscribed') {
        const reSubscribe = await fetch(
          `${apiEndpoint}/lists/${listUid}/subscribers/${existingSubscriber}/subscribe?api_token=${apiToken}`,
          {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
          },
        );

        const reSubscribeData = await reSubscribe.json();

        if (!reSubscribe.ok) {
          return new Response(
            JSON.stringify({
              error:
                reSubscribeData.message ||
                'Unable to resubscribe you. Please try again.',
            }),
            { status: reSubscribe.status },
          );
        }

        return new Response(
          JSON.stringify({
            message:
              'You were unsubscribed before, but your subscription has now been restored and updated!',
          }),
          { status: 200 },
        );
      }

      return new Response(
        JSON.stringify({
          message: 'Your subscription details have been updated successfully.',
        }),
        { status: 200 },
      );
    }

    // Create new subscriber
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
        JSON.stringify({
          error:
            data.message || 'Subscription failed. Please try again shortly.',
        }),
        { status: response.status },
      );
    }

    return new Response(
      JSON.stringify({
        message:
          'Welcome! If your email was not already subscribed, it has now been added to our list.',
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

export const POST = formSafety(newsletterHandler);
