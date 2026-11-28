import { describe, expect, it } from 'vitest';
import { PostsService } from './posts.service.js';

const author = {
  userId: 'user-id',
  email: 'ada@example.com',
  name: 'Ada',
};

describe('PostsService', () => {
  it('starts with mock posts and searches title, content, and tags without a database', async () => {
    const service = new PostsService();
    const results = await service.findAll({ search: 'tela LOGIN', sort: 'recent' });

    expect(results).toHaveLength(1);
    expect(results[0]).toMatchObject({
      id: 'b1f9d97a-38fa-4f86-9381-9dfb165a1111',
      title: 'Como desenhar uma tela de login acessível',
      likesCount: 0,
      commentsCount: 0,
      likedByMe: false,
    });
  });

  it('creates comments and applies likes idempotently in memory', async () => {
    const service = new PostsService();
    const [post] = await service.findAll({ sort: 'recent' });

    await service.like(post.id, author);
    await service.like(post.id, author);
    await service.addComment(post.id, { content: 'Gostei!' }, author);

    expect(await service.findOne(post.id, author)).toMatchObject({
      likesCount: 1,
      commentsCount: 1,
      likedByMe: true,
      comments: [{ content: 'Gostei!', authorName: 'Ada' }],
    });
  });

  it('creates a post in memory with its author and empty interactions', async () => {
    const service = new PostsService();
    const thumbnailData = 'data:image/png;base64,iVBORw0KGgo=';
    const post = await service.create(
      {
        title: 'Novo post',
        content: 'Conteúdo',
        tags: ['React'],
        thumbnailData,
      },
      author,
    );

    expect(post).toMatchObject({
      title: 'Novo post',
      authorId: author.userId,
      authorName: author.name,
      tags: ['React'],
      thumbnailUrl: thumbnailData,
      likesCount: 0,
      commentsCount: 0,
      comments: [],
    });
    expect(await service.findByAuthor(author.userId)).toEqual([
      expect.objectContaining({
        id: post.id,
        title: 'Novo post',
        thumbnailUrl: thumbnailData,
      }),
    ]);
  });

  it('rejects an unknown post', async () => {
    const service = new PostsService();

    await expect(service.findOne('missing')).rejects.toThrow('Post not found');
  });
});
