import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { AuthenticatedUser } from '../auth/current-user.decorator.js';
import { CreateCommentDto } from './dto/create-comment.dto.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import type { PostsQueryDto } from './dto/posts-query.dto.js';
import type {
  CommentResponseDto,
  PostResponseDto,
} from './dto/post-response.dto.js';
import { seedPosts } from './posts.seed.js';
import type { SeedPost, StoredComment, StoredPost } from './posts.types.js';

function normalizeForSearch(value: string) {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('pt-BR');
}

function createStoredPost(post: SeedPost): StoredPost {
  return { ...post, tags: [...post.tags], likes: new Set(), comments: [] };
}

@Injectable()
export class PostsService {
  private readonly posts = new Map<string, StoredPost>(
    seedPosts.map((post) => [post.id, createStoredPost(post)]),
  );

  async findAll(
    query: PostsQueryDto,
    viewer?: AuthenticatedUser,
  ): Promise<PostResponseDto[]> {
    const terms = query.search
      ? normalizeForSearch(query.search).split(/\s+/).filter(Boolean)
      : [];
    const posts = [...this.posts.values()]
      .filter((post) => {
        if (terms.length === 0) return true;
        const searchableText = normalizeForSearch(
          [post.title, post.content, ...post.tags].join(' '),
        );
        return terms.every((term) => searchableText.includes(term));
      })
      .sort((left, right) => {
        const order = left.createdAt.getTime() - right.createdAt.getTime();
        return query.sort === 'oldest' ? order : -order;
      });

    return posts.map((post) => this.toResponse(post, viewer));
  }

  async findOne(
    id: string,
    viewer?: AuthenticatedUser,
  ): Promise<PostResponseDto> {
    const post = this.getPost(id);
    return this.toResponse(post, viewer, true);
  }

  async findByAuthor(authorId: string): Promise<PostResponseDto[]> {
    return [...this.posts.values()]
      .filter((post) => post.authorId === authorId)
      .sort((left, right) => right.createdAt.getTime() - left.createdAt.getTime())
      .map((post) => this.toResponse(post));
  }

  async create(
    input: CreatePostDto,
    author: AuthenticatedUser,
  ): Promise<PostResponseDto> {
    const post = createStoredPost({
      id: randomUUID(),
      title: input.title,
      content: input.content,
      thumbnailUrl: input.thumbnailData ?? input.thumbnailUrl ?? null,
      tags: (input.tags ?? []).map((tag) => tag.trim()).filter(Boolean),
      authorId: author.userId,
      authorName: author.name,
      createdAt: new Date(),
    });
    this.posts.set(post.id, post);
    return this.toResponse(post, author, true);
  }

  async like(postId: string, user: AuthenticatedUser): Promise<void> {
    this.getPost(postId).likes.add(user.userId);
  }

  async unlike(postId: string, user: AuthenticatedUser): Promise<void> {
    this.getPost(postId).likes.delete(user.userId);
  }

  async addComment(
    postId: string,
    input: CreateCommentDto,
    author: AuthenticatedUser,
  ): Promise<CommentResponseDto> {
    const comment: StoredComment = {
      id: randomUUID(),
      content: input.content,
      authorId: author.userId,
      authorName: author.name,
      createdAt: new Date(),
    };
    this.getPost(postId).comments.push(comment);
    return this.toCommentResponse(comment);
  }

  private getPost(id: string): StoredPost {
    const post = this.posts.get(id);
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  private toResponse(
    post: StoredPost,
    viewer?: AuthenticatedUser,
    includeComments = false,
  ): PostResponseDto {
    return {
      id: post.id,
      title: post.title,
      content: post.content,
      thumbnailUrl: post.thumbnailUrl,
      tags: [...post.tags],
      authorId: post.authorId,
      authorName: post.authorName,
      createdAt: post.createdAt,
      likesCount: post.likes.size,
      commentsCount: post.comments.length,
      likedByMe: viewer ? post.likes.has(viewer.userId) : false,
      ...(includeComments
        ? {
            comments: [...post.comments]
              .sort((left, right) => left.createdAt.getTime() - right.createdAt.getTime())
              .map((comment) => this.toCommentResponse(comment)),
          }
        : {}),
    };
  }

  private toCommentResponse(comment: StoredComment): CommentResponseDto {
    return {
      id: comment.id,
      content: comment.content,
      authorId: comment.authorId,
      authorName: comment.authorName,
      createdAt: comment.createdAt,
    };
  }
}
