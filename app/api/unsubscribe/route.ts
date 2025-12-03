import { validateUnSubscribe } from '@/lib/unsubscribeValidation';
import { NewsletterFormValues, UserResponse } from '@/types/contact.types';
//import ratelimit from '@/lib/security/rateLimit';
//import { checkHoneypotTimestamp } from '@/lib/security/honeypot';
import sanitizeHtml from 'sanitize-html';

const unsubscribeHandler = async (req: Request) => {
  try {
    const body: NewsletterFormValues & { unelma?: string; timeStamp?: string } =
      await req.json();
    
    
    const email = sanitizeHtml((body.email || '').trim().toLowerCase());
    if (body.unelma) return new Response(null, { status: 204 });

   /* if (!checkHoneypotTimestamp(body.timeStamp)) {
      return new Response(null, { status: 204 });
    }*/
    
    const error = validateUnSubscribe(body);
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

    let unsubscribe = true;

    if (fetchUser.ok) {
      const userData = (await fetchUser.json()) as UserResponse;

      if (userData.subscribers) {
        const subscriber = userData.subscribers.find(
          status => status.list_uid === listUid,
        );

        if (subscriber?.status !== 'subscribed') {
          unsubscribe = false;
        }
      }
    }
    if (unsubscribe) {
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
          JSON.stringify({
            error:
              data.message || '"We couldn’t process your unsubscribe request',
          }),
          { status: response.status },
        );
      }
    }
    return new Response(
      JSON.stringify({
        message: 'If your email was in the system you’re now unsubscribed.',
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

export const POST = unsubscribeHandler;


/*export const PATCH: (req: Request) => Promise<Response> = ratelimit(
  10,
  60_000,
)(unsubscribeHandler);*/
