export type PostComment = {
  id: string
  content: string
  authorId: string
  authorName: string
  createdAt: string
}

export type Post = {
  id: string
  title: string
  content: string
  thumbnailUrl: string | null
  tags: string[]
  authorId: string
  authorName: string
  createdAt: string
  likesCount: number
  commentsCount: number
  likedByMe: boolean
  comments?: PostComment[]
}
