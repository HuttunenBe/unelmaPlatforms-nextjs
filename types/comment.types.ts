export type CommentProps = {
  content: string;
  author?: string;
  createdAt: string;
};

export interface CommentItem {
  id: number;
  content: string;
  createdAt: string;
  author: {
    username: string;
    email: string;
  },
  blogId: string;
  documentId: string;
}

