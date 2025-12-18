import { validateProductReview } from "@/lib/productReviewValidation";
import { ProductReviewValues, Review } from "@/types/review.types";
//import ratelimit from "@/lib/security/rateLimit";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

const reviewHandler = async (req: Request) => {
  try {
    const body = (await req.json()) as ProductReviewValues & {
      unelma?: string;
      timeStamp?: string;
      productDocumentId?: string | null;
      productId?: string | null;
    };

    const session = await getServerSession(authOptions);

    if (!session || !session.jwt || !session.user?.id) {
      return new Response(
        JSON.stringify({ error: "You must be logged in to leave a review." }),
        { status: 401 },
      );
    }

    if (body.unelma) return new Response(null, { status: 204 });

    const productDocumentId = body.productDocumentId ?? body.productId ?? null;

    const error = validateProductReview({
      ...body,
      productId: productDocumentId ?? undefined,
    });
    if (error)
      return new Response(JSON.stringify({ error }), {
        status: 400,
      });

    const {
      rating = 0,
      review = "",
      date = new Date().toISOString(),
    } = body;

    const apiEndpoint = process.env.NEXT_PUBLIC_STRAPI_URL;

    if (!apiEndpoint)
      return new Response(JSON.stringify({ error: "Server error." }), {
        status: 500,
      });

    const ordersRes = await fetch(
      `${apiEndpoint}/api/orders?populate=products&filters[users_permissions_user][id][$eq]=${session.user.id}&filters[products][documentId][$eq]=${productDocumentId}`,
      {
        headers: {
          Authorization: `Bearer ${session.jwt}`,
        },
      },
    );

    const orders = await ordersRes.json();

    if (!orders.data || orders.data.length === 0) {
      return new Response(
        JSON.stringify({
          error: "You can only review products you have purchased.",
        }),
        { status: 403 },
      );
    }

    const existingReviewRes = await fetch(
      `${apiEndpoint}/api/reviews?filters[users_permissions_user][id][$eq]=${session.user.id}&filters[product][documentId][$eq]=${productDocumentId}`,
      {
        headers: {
          Authorization: `Bearer ${session.jwt}`,
        },
      },
    );

    const existingReviewData = await existingReviewRes.json();
    const existingReview = existingReviewData.data?.[0];

    if (existingReview) {
      return new Response(
        JSON.stringify({
          error:
            "You have already reviewed this product. Use the edit option instead.",
          reviewId: existingReview.documentId,
        }),
        { status: 409 },
      );
    }

    const response = await fetch(`${apiEndpoint}/api/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.jwt}`,
      },
      body: JSON.stringify({
        data: {
          rating,
          review,
          date,
          product: { connect: [{ documentId: productDocumentId }] },
          users_permissions_user: { connect: [{ id: session.user.id }] },
        },
      }),
    });

    const data = await response.json();

    if (!response.ok)
      return new Response(
        JSON.stringify({ error: data.message || "Could not submit review." }),
        { status: response.status },
      );

    const reviewsResponse = await fetch(
      `${apiEndpoint}/api/reviews?populate=product&filters[product][documentId][$eq]=${productDocumentId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.jwt}`,
        },
      },
    );

    const reviewsData = await reviewsResponse.json();

    const ratingSum = reviewsData.data.reduce(
      (acc: number, curr: Review) => acc + curr.rating,
      0,
    );

    const amountOfReviews = reviewsData.data.length;
    const newRating = ratingSum / amountOfReviews;

    await fetch(`${apiEndpoint}/api/products/${productDocumentId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.jwt}`,
      },
      body: JSON.stringify({
        data: {
          rating: newRating.toFixed(1),
        },
      }),
    });

    return new Response(
      JSON.stringify({
        message: "Review sent successfully!",
      }),
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return new Response(
      JSON.stringify({
        error: "Sorry, we encountered an unexpected error. Please try again.",
      }),
      { status: 500 },
    );
  }
};

export const POST = reviewHandler;

/*export const POST: (req: Request) => Promise<Response> = ratelimit(
  10,
  600_000,
)(reviewHandler);*/

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.jwt || !session.user?.id) {
      return new Response(
        JSON.stringify({ error: "You must be logged in." }),
        { status: 401 },
      );
    }

    const body = (await req.json()) as {
      reviewId?: string;
      title?: string;
      rating?: number;
      review?: string;
      date?: string;
      productDocumentId?: string;
      productId?: string;
    };

    const productDocumentId = body.productDocumentId ?? body.productId ?? null;

    if (!body.reviewId) {
      return new Response(
        JSON.stringify({ error: "Missing review ID." }),
        { status: 400 },
      );
    }

    const api = process.env.NEXT_PUBLIC_STRAPI_URL;
    if (!api) {
      return new Response(
        JSON.stringify({ error: "Server configuration error." }),
        { status: 500 },
      );
    }

    const validationError = validateProductReview({
      rating: body.rating ?? 0,
      review: body.review ?? "",
      productId: productDocumentId ?? undefined,
    } as ProductReviewValues);
    if (validationError) {
      return new Response(JSON.stringify({ error: validationError }), {
        status: 400,
      });
    }

    const existingRes = await fetch(
      `${api}/api/reviews/${body.reviewId}?populate=users_permissions_user`,
      {
        headers: {
          Authorization: `Bearer ${session.jwt}`,
        },
      },
    );

    const existingJson = await existingRes.json();

    const ownerId =
      existingJson?.data?.users_permissions_user?.id ??
      existingJson?.data?.attributes?.users_permissions_user?.data?.id;

    if (!ownerId || ownerId !== session.user.id) {
      return new Response(
        JSON.stringify({
          error: "You can only edit your own reviews.",
        }),
        { status: 403 },
      );
    }

    const { reviewId, title, rating, review, date } = body;

    const updateRes = await fetch(`${api}/api/reviews/${reviewId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.jwt}`,
      },
      body: JSON.stringify({
        data: {
          title,
          rating,
          review,
          date: date || new Date().toISOString(),
        },
      }),
    });

    const updateData = await updateRes.json();

    if (!updateRes.ok) {
      return new Response(
        JSON.stringify(
          updateData.error || { error: "Could not update review." },
        ),
        { status: updateRes.status },
      );
    }

    if (productDocumentId) {
      const reviewsResponse = await fetch(
        `${api}/api/reviews?filters[product][documentId][$eq]=${productDocumentId}`,
        {
          headers: { Authorization: `Bearer ${session.jwt}` },
        },
      );

      const reviewsData = await reviewsResponse.json();

      const ratingSum = reviewsData.data.reduce(
        (acc: number, curr: Review) => acc + curr.rating,
        0,
      );
      const newRating = ratingSum / reviewsData.data.length;

      await fetch(`${api}/api/products/${productDocumentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.jwt}`,
        },
        body: JSON.stringify({
          data: { rating: newRating.toFixed(1) },
        }),
      });

    }

    return new Response(
      JSON.stringify({ message: "Your review was updated successfully!" }),
      { status: 200 },
    );
  } catch (err) {
    console.log(err);
    return new Response(
      JSON.stringify({ error: "Server error." }),
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.jwt || !session.user?.id) {
      return new Response(
        JSON.stringify({ error: "You must be logged in to delete a review." }),
        { status: 401 },
      );
    }

    const { reviewId, productDocumentId } = (await req.json()) as {
      reviewId?: string;
      productDocumentId?: string;
    };

    if (!reviewId) {
      return new Response(
        JSON.stringify({ error: "Missing review ID." }),
        { status: 400 },
      );
    }

    const api = process.env.NEXT_PUBLIC_STRAPI_URL;
    if (!api) {
      return new Response(
        JSON.stringify({ error: "Server configuration error." }),
        { status: 500 },
      );
    }

    // Fetch the review to verify ownership
    const existingRes = await fetch(`${api}/api/reviews/${reviewId}?populate=users_permissions_user`, {
      headers: { Authorization: `Bearer ${session.jwt}` },
    });

    const existingJson = await existingRes.json();
    const ownerId =
      existingJson?.data?.users_permissions_user?.id ??
      existingJson?.data?.attributes?.users_permissions_user?.data?.id;

    if (!ownerId || ownerId !== session.user.id) {
      return new Response(
        JSON.stringify({ error: "You can only delete your own reviews." }),
        { status: 403 },
      );
    }

    // Delete the review
    const deleteRes = await fetch(`${api}/api/reviews/${reviewId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${session.jwt}` },
    });

    if (!deleteRes.ok) {
      const deleteData = await deleteRes.json();
      return new Response(
        JSON.stringify(deleteData.error || { error: "Could not delete review." }),
        { status: deleteRes.status },
      );
    }

    // Recalculate product rating if needed
    if (productDocumentId) {
      const reviewsResponse = await fetch(
        `${api}/api/reviews?filters[product][documentId][$eq]=${productDocumentId}`,
        { headers: { Authorization: `Bearer ${session.jwt}` } },
      );
      const reviewsData = await reviewsResponse.json();

      const ratingSum = reviewsData.data.reduce(
        (acc: number, curr: Review) => acc + curr.rating,
        0,
      );
      const newRating = reviewsData.data.length ? ratingSum / reviewsData.data.length : 0;

      await fetch(`${api}/api/products/${productDocumentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.jwt}`,
        },
        body: JSON.stringify({ data: { rating: newRating.toFixed(1) } }),
      });
    }

    return new Response(JSON.stringify({ message: "Review deleted successfully!" }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Server error." }), { status: 500 });
  }
}

