import { validateProductReview } from '@/lib/productReviewValidation';
import { ProductReviewValues, Review } from '@/types/review.types';
import ratelimit from '@/lib/security/rateLimit';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';
//import { checkHoneypotTimestamp } from '@/lib/security/honeypot';


const reviewHandler = async (req: Request) => {
  try {
    const body = (await req.json()) as ProductReviewValues & {
      unelma?: string;
      timeStamp?: string;
    };

    const session = await getServerSession(authOptions);

    if (!session || !session.jwt || !session.user?.id) {
      return new Response(JSON.stringify({ error: 'You must be logged in to leave a review.' }), {
        status: 401,
      });
    }

    if (body.unelma) return new Response(null, { status: 204 });

    const error = validateProductReview(body);
    if (error) return new Response(JSON.stringify({ error }), { status: 400 });

    const {
      title = '',
      rating = 0,
      review = '',
      date = new Date().toISOString(),
      productDocumentId = null
    } = body;

    const apiEndpoint = process.env.NEXT_PUBLIC_STRAPI_URL;

    if (!apiEndpoint)
      return new Response(JSON.stringify({ error: 'Server error.' }), {
        status: 500,
      });


    const ordersRes = await fetch(
      `${apiEndpoint}/api/orders?populate=products&filters[users_permissions_user][id][$eq]=${session.user.id}&filters[products][documentId][$eq]=${productDocumentId}`,
      {
        headers: {
          Authorization: `Bearer ${session.jwt}`,
        },
      }
    );

    const orders = await ordersRes.json();

    if (!orders.data || orders.data.length === 0) {
      return new Response(
        JSON.stringify({
          error: "You can only review products you have purchased.",
        }),
        { status: 403 }
      );
    }

    const response = await fetch(`${apiEndpoint}/api/reviews`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.jwt}`,
      },
      body: JSON.stringify({
        data: {
          title,
          rating,
          review,
          date,
          product: { connect: [{ documentId: productDocumentId }] },
        },
      }),
    });

    const data = await response.json();

    if (!response.ok)
      return new Response(
        JSON.stringify({ error: data.message || 'Could not submit review.' }),
        { status: response.status },
      );

        const reviewsResponse = await fetch(`${apiEndpoint}/api/reviews?populate=product&filters[product][documentId][$eq]=${productDocumentId}`, {
          method: 'GET',
          headers: {
          'Content-Type': 'application/json',
            Authorization: `Bearer ${session.jwt}`,
          },
        })

        const reviewsData = await reviewsResponse.json()

        console.log("REVIEWS DATA IS", reviewsData)

        const ratingSum = reviewsData.data.reduce(
          (acc: number, curr: Review) => acc + curr.rating, 0
        )

        const amountOfReviews = reviewsData.data.length


        console.log("rating Sum is", ratingSum)
        console.log("amount of reviews", amountOfReviews)

        const newRating = ratingSum / amountOfReviews

        console.log("NEW RATING IS", newRating)


        const ratingResponse = await fetch(`${apiEndpoint}/api/products/${productDocumentId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.jwt}`,
          },
          body: JSON.stringify({
            data: {
              rating: newRating.toFixed(1)
            }
          })
        })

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
      { status: 500 },
    );
  }
};


export const POST: (req: Request) => Promise<Response> = ratelimit(
  10,
  600_000,
)(reviewHandler);
