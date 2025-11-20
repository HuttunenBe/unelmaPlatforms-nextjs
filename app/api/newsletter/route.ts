import { validateNewsletter } from '@/lib/newsletterValidation';
import {
  NewsletterFormValues,
  UserResponse,
  ResponseMessage,
} from '@/types/contact.types';
import ratelimit from '@/lib/security/rateLimit';
//import { checkHoneypotTimestamp } from '@/lib/security/honeypot';



const subscribeHandler = async (req: Request) => {
  try {
    const body: NewsletterFormValues & { homepage?: string, timeStamp?: string } = await req.json();
    const { name = '', email = '', source = '' } = body;
    if (body.homepage) return new Response(null, { status: 204 });

       // if (!checkHoneypotTimestamp(body.timeStamp)) {
     // return new Response(null, { status: 204 });
  //  }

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

    let subscribe = true;

    if (fetchUser.ok) {
      const userData = (await fetchUser.json()) as UserResponse;

      if (userData.subscribers) {
        const subscriber = userData.subscribers.find(
          status => status.list_uid === listUid,
        );

        if (subscriber?.status === 'subscribed') {
          subscribe = false;
        } else if (subscriber?.status === 'unsubscribed') {
          const response = await fetch(
            `${apiEndpoint}/lists/${listUid}/subscribers/${subscriber.id}/subscribe?api_token=${apiToken}`,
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
                  data.message || 'Something went wrong. Please try again.',
              }),
              { status: response.status },
            );
          }
          subscribe = false;
        }
      }
    }

    if (subscribe) {
      const response = await fetch(
        `${apiEndpoint}/subscribers?api_token=${apiToken}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            EMAIL: email,
            NAME: name,
            SOURCE: source, // check
            //FIND: source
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
};

export const POST: (req: Request) => Promise<Response> = ratelimit(
  10,
  60_000,
)(subscribeHandler);
