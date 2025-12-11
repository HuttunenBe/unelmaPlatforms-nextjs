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
  console.log(`Blog id: ${blogId}`);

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
            blog: { connect: [{ id: blogId }] },
            users_permissions_user: { connect: [{ id: session.user?.id }] },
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
