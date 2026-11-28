export type StoredComment = {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: Date;
};

export type StoredPost = {
  id: string;
  title: string;
  content: string;
  thumbnailUrl: string | null;
  tags: string[];
  authorId: string;
  authorName: string;
  createdAt: Date;
  likes: Set<string>;
  comments: StoredComment[];
};

export type SeedPost = Omit<StoredPost, 'likes' | 'comments'>;
