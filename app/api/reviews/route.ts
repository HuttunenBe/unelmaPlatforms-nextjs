import { validateProductReview } from '@/lib/productReviewValidation';
import { ProductReviewValues } from '@/types/review.types';
import ratelimit from '@/lib/security/rateLimit';
//import { checkHoneypotTimestamp } from '@/lib/security/honeypot';

const reviewHandler = async (req: Request) => {
  try {
    const body = (await req.json()) as ProductReviewValues & {
      unelma?: string;
      timeStamp?: string;
    };

    /* if (body.unelma) return new Response(null, { status: 204 });
    if (!checkHoneypotTimestamp(body.timeStamp))
      return new Response(null, { status: 204 });
*/
    const error = validateProductReview(body);
    if (error) return new Response(JSON.stringify({ error }), { status: 400 });

    const {
      //productId,
      productTitle,
      productId,
      rating,
      reviewText = '',
      date = new Date().toISOString(),
    } = body;

    const apiEndpoint = process.env.NEXT_PUBLIC_STRAPI_URL;

    if (!apiEndpoint)
      return new Response(JSON.stringify({ error: 'Server error.' }), {
        status: 500,
      });

    const response = await fetch(`${apiEndpoint}/api/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: {
          productTitle: productTitle,
          rating: rating,
          reviewText: reviewText,
          date: date,
          product: { connect: productId }, 
        },
      }),
    });

    const data = await response.json();

    if (!response.ok)
      return new Response(
        JSON.stringify({ error: data.message || 'Could not submit review.' }),
        { status: response.status },
      );
    return new Response(
      JSON.stringify({
        message: 'Review sent successfully!',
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
  600_000,
)(reviewHandler);
