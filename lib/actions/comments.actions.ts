'use server';

import { authOptions } from '@/auth';
import { getServerSession } from 'next-auth';
import { revalidatePath } from 'next/cache';

export async function postCommentAction(
  prevState: unknown,
  formData: FormData,
) {
  const content = formData.get('content') as string;
  const blogId = formData.get('blogId') as string;

  if (!content?.trim()) {
    return { success: false, message: 'Comment cannot be empty.' };
  }

  const session = await getServerSession(authOptions);

  if (!session || !session.jwt) {
    return { success: false, message: 'You must be logged in to comment.' };
  }

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/comments`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.jwt}`,
        },
        body: JSON.stringify({
          data: {
            content,
            blog: { connect: [{ documentId: blogId }] },
            author: { connect: [{ id: session.user?.id }] },
          },
        }),
      },
    );

    if (!res.ok) {
      const err = await res.json();
      console.error('Failed to post comment:', err);
      return { success: false, message: 'Failed to post comment.' };
    }

    revalidatePath(`/blog/${blogId}`);

    return { success: true, message: 'Comment posted successfully!' };
  } catch (error) {
    console.error('Error posting comment:', error);
    return { success: false, message: 'Unexpected error occurred.' };
  }
}

export async function deleteCommentAction(commentId: string) {
  const session = await getServerSession(authOptions);

  if (!session || !session.jwt) {
    return { success: false, message: 'You must be logged in to delete.' };
  }

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/comments/${commentId}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${session.jwt}`,
        },
      },
    );

    if (!res.ok) {
      const err = await res.json();
      console.error('Failed to delete comment:', err);
      return { success: false, message: 'Failed to delete comment.' };
    }

    revalidatePath('/blog');

    return { success: true, message: 'Comment deleted successfully!' };
  } catch (error) {
    console.error('Error deleting comment:', error);
    return { success: false, message: 'Unexpected error occurred.' };
  }
}


export async function likeCommentAction(commentId: string) {
  const session = await getServerSession(authOptions);

  if (!session?.jwt || !session.user?.id) {
    return { success: false, message: 'You must be logged in to like a comment.' };
  }

  try {
    const likeRes = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/likes?filters[user][id][$eq]=${session.user.id}&filters[comment][documentId][$eq]=${commentId}`,
      {
        headers: {
          Authorization: `Bearer ${session.jwt}`,
        },
        cache: 'no-store',
      }
    );

    const likeData = await likeRes.json();
    const existingLike = likeData.data?.[0];

    if (existingLike) {
      const deleteRes = await fetch(
        `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/likes/${existingLike.documentId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${session.jwt}`,
          },
        }
      );

      if (!deleteRes.ok) {
        const err = await deleteRes.json();
        console.error('Failed to unlike:', err);
        return { success: false, message: 'Failed to unlike comment.' };
      }

      revalidatePath('/blog');
      return { success: true, liked: false };
    }

    const createRes = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/likes`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.jwt}`,
        },
        body: JSON.stringify({
          data: {
            user: session.user.id,
            comment: commentId,
          },
        }),
      }
    );

    if (!createRes.ok) {
      const err = await createRes.json();
      console.error('Failed to like:', err);
      return { success: false, message: 'Failed to like comment.' };
    }

    revalidatePath('/blog');
    return { success: true, liked: true };
  } catch (error) {
    console.error('Error toggling like:', error);
    return { success: false, message: 'Unexpected error occurred.' };
  }
}

export async function editCommentAction(
  commentId: string,
  content: string,
) {
  const session = await getServerSession(authOptions);

  if (!session?.jwt || !session.user?.id) {
    return { success: false, message: 'You must be logged in to edit.' };
  }

  try {
    const commentRes = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/comments/${commentId}?populate=author`,
      {
        headers: {
          Authorization: `Bearer ${session.jwt}`,
        },
        cache: 'no-store',
      }
    );

    if (!commentRes.ok) {
      return { success: false, message: 'Failed to fetch comment.' };
    }

    const commentData = await commentRes.json();
    const authorId =
      commentData.data.author?.id;

    if (authorId !== session.user.id) {
      return { success: false, message: 'Not allowed to edit this comment.' };
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/comments/${commentId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.jwt}`,
        },
        body: JSON.stringify({
          data: { content },
        }),
      }
    );

    if (!res.ok) {
      const err = await res.json();
      console.error('Failed to edit comment:', err);
      return { success: false, message: 'Failed to edit comment.' };
    }

    revalidatePath(`/blog`);

    return { success: true, message: 'Comment updated!' };
  } catch (error) {
    console.error('Error editing comment:', error);
    return { success: false, message: 'Unexpected error occurred.' };
  }
}

export async function getCommentLikeCount(commentId: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/likes?filters[comment][documentId][$eq]=${commentId}&pagination[pageSize]=1`,
    { cache: 'no-store' }
  );

  if (!res.ok) return 0;

  const data = await res.json();
  return data.meta.pagination.total as number;
}

export async function getCommentLikesAction(commentId: string) {
  const session = await getServerSession(authOptions);

  if (!session?.jwt || !session.user?.id) {
    return { likedByUser: false };
  }

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/likes?filters[comment][documentId][$eq]=${commentId}&filters[user][id][$eq]=${session.user.id}`,
    {
      headers: {
        Authorization: `Bearer ${session.jwt}`,
      },
      cache: 'no-store',
    }
  );

  if (!res.ok) throw new Error('Failed to fetch user like status');

  const data = await res.json();
  const likedByUser = data.data.length > 0;

  return { likedByUser };
}
