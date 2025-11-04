export type CommentProps = {
  content: string;
  author?: string;
  createdAt: string;
};

export interface CommentItem {
  id: number;
  content: string;
  createdAt: string;
  users_permissions_user: {
    username: string;
  },
  blogId: string;
}

