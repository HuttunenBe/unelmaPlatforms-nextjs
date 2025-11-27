/*import {
  NewsletterFormValues,
  UserResponse,
  ResponseMessage,
  Subscriber,
} from '@/types/contact.types';
import ratelimit from '@/lib/security/rateLimit';
import { validateNewsletter } from '@/lib/newsletterValidation';

const updatePreferencesHandler = async (req: Request) => {
  try {
    const body: NewsletterFormValues & {
      email: string;
      preferences: string[];
      unelma?: string;
    } = await req.json();

    const { email, preferences } = body;

    if (body.unelma) return new Response(null, { status: 204 });
    if (!email || !Array.isArray(preferences)) {
      return new Response(JSON.stringify({ error: 'Invalid data' }), {
        status: 400,
      });
    }

    const apiEndpoint = process.env.UNELMA_API_ENDPOINT;
    const apiToken = process.env.YOUR_API_TOKEN;
    const listUid = process.env.UNELMA_LIST_UID;

    if (!apiEndpoint || !apiToken || !listUid) {
      return new Response(
        JSON.stringify({ error: 'Oops something went wrong!' }),
        { status: 500 },
      );
    }

    const fetchUser = await fetch(
      `${apiEndpoint}/subscribers/email/${encodeURIComponent(email)}?api_token=${apiToken}`,
    );

    if (!fetchUser.ok) {
      return new Response(JSON.stringify({ error: 'Subscriber not found' }), {
        status: 404,
      });
    }

    const userData = (await fetchUser.json()) as UserResponse;
    const subscriber = userData.subscribers?.find(s => s.list_uid === listUid);

    if (!subscriber) {
      return new Response(JSON.stringify({ error: 'Subscriber not in list' }), {
        status: 404,
      });
    }

    const updateRes = await fetch(
      `${apiEndpoint}/subscribers/${subscriber.id}?api_token=${apiToken}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ EMAIL: email, PREFERENCE: preferences }),
      },
    );

    const updateData = (await updateRes.json()) as ResponseMessage;

    if (!updateRes.ok) {
      return new Response(
        JSON.stringify({ error: updateData.message || 'Update failed' }),
        { status: updateRes.status },
      );
    }

    return new Response(
      JSON.stringify({ message: 'Preferences updated successfully!' }),
      { status: 200 },
    );
  } catch (error) {
    console.error('Unexpected error in PATCH /preferences:', error);
    return new Response(
      JSON.stringify({ error: 'Unexpected error. Please try again.' }),
      { status: 500 },
    );
  }
};

export const PATCH: (req: Request) => Promise<Response> = ratelimit(
  10,
  60_000,
)(updatePreferencesHandler);
*/ 